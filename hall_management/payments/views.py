import uuid
import requests
from django.conf import settings
from django.shortcuts import redirect
from django.utils import timezone
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status, permissions
from sslcommerz_lib import SSLCOMMERZ

from warden.permissions import IsWarden
from .models import Transaction
from bills.models import Bill as BillPayment
from .serializers import TransactionSerializer
from django.template.loader import render_to_string
from weasyprint import HTML
from django.http import HttpResponse


def gen_txn():
    return str(uuid.uuid4())


class InitiatePaymentView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, bill_id):
        """
        Create an internal Transaction and return gateway_url (for SSLCommerz).
        Client should redirect user to that URL.
        """
        try:
            bill = BillPayment.objects.get(id=bill_id, student=request.user)
        except BillPayment.DoesNotExist:
            return Response({"detail": "Bill not found"}, status=404)

        gateway = request.data.get("gateway", "ssl")
        txn_id = gen_txn()

        txn = Transaction.objects.create(
            bill=bill,
            txn_id=txn_id,
            gateway=gateway,
            amount=bill.amount,
            student_username=request.user.username,
            student_name=getattr(request.user, "profile", None) and request.user.profile.name or request.user.username,
            student_student_id=getattr(request.user, "profile", None) and request.user.profile.student_id or "",
            student_room=getattr(request.user, "profile", None) and request.user.profile.room_number or "",
            status="pending"
        )

        # ========== SSLCommerz bKash-only integration ==========
        if gateway == "ssl":
            settings_dict = {
                'store_id': settings.SSLCOMMERZ_STORE_ID,
                'store_pass': settings.SSLCOMMERZ_STORE_PASS,
                'issandbox': getattr(settings, "SSLCOMMERZ_SANDBOX", True)
            }

            # Manual request to enforce only bKash
            gateway_url = "https://sandbox.sslcommerz.com/gwprocess/v4/api.php" if settings_dict['issandbox'] \
                else "https://securepay.sslcommerz.com/gwprocess/v4/api.php"

            post_body = {
                'store_id': settings_dict['store_id'],
                'store_passwd': settings_dict['store_pass'],
                'total_amount': str(txn.amount),
                'currency': "BDT",
                'tran_id': txn.txn_id,
                'success_url': request.build_absolute_uri(f"/api/payments/ssl/success/{txn.id}/"),
                'fail_url': request.build_absolute_uri(f"/api/payments/ssl/fail/{txn.id}/"),
                'cancel_url': request.build_absolute_uri(f"/api/payments/ssl/cancel/{txn.id}/"),
                'emi_option': 0,

                # Customer details
                'cus_name': txn.student_name or txn.student_username,
                'cus_email': request.user.email or "",
                'cus_phone': getattr(request.user, "profile", None) and request.user.profile.mobile or "01315199939",
                'cus_add1': f"Room: {txn.student_room}",
                'cus_city': "Rangpur",
                'cus_country': "Bangladesh",

                # Product info
                'shipping_method': 'NO',
                'product_profile': 'general',
                'product_category': "HallBill",
                'product_name': f"Bill-{bill.id}",

                # bKash-only restriction
                'multi_card_name': 'bkash',
                'allowed_bin': 'bkash',  # <— helps force bKash only (even sandbox sometimes)
                
                # Custom values
                'value_a': str(bill.id),
            }

            response = requests.post(gateway_url, data=post_body)
            try:
                response_data = response.json()
            except Exception:
                return Response({"detail": "Failed to parse SSLCommerz response."}, status=400)

            print("SSLCommerz createSession response:", response_data)

            if response_data.get("status") == "SUCCESS":
                gateway_page = response_data.get("GatewayPageURL")
                return Response({
                    "gateway_url": gateway_page,
                    "txn_id": txn.txn_id,
                    "txn_pk": txn.id
                })
            else:
                return Response({
                    "detail": "SSLCommerz session failed",
                    "response": response_data
                }, status=400)

        else:
            return Response({"detail": "bKash direct integration not implemented."}, status=501)


class SSLSuccessView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request, txn_pk):
        return self._handle(request, txn_pk)

    def get(self, request, txn_pk):
        return self._handle(request, txn_pk)

    def _handle(self, request, txn_pk):
        try:
            txn = Transaction.objects.get(id=txn_pk)
        except Transaction.DoesNotExist:
            return Response({"detail": "Transaction not found"}, status=404)

        # Validate txn here in production with SSLCommerz Order Validation API
        txn.mark_success(
            gateway_txn_id=request.data.get("val_id") or
            request.data.get("tran_id") or
            request.GET.get("val_id") or
            request.GET.get("tran_id")
        )

        bill = txn.bill
        context = {"bill": bill, "txn": txn}
        html_string = render_to_string("payments/invoice.html", context)
        pdf = HTML(string=html_string).write_pdf()
        response = HttpResponse(pdf, content_type="application/pdf")
        response["Content-Disposition"] = f'attachment; filename=invoice_{txn.txn_id}.pdf'
        return response


class SSLFailView(APIView):
    permission_classes = [permissions.AllowAny]

    def get(self, request, txn_pk):
        try:
            txn = Transaction.objects.get(id=txn_pk)
        except Transaction.DoesNotExist:
            return Response({"detail": "Transaction not found"}, status=404)
        txn.mark_failed()
        return Response({"detail": "Payment failed or cancelled"}, status=400)


class SSLIPNView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        data = request.data
        tran_id = data.get("tran_id")
        try:
            txn = Transaction.objects.get(txn_id=tran_id)
        except Transaction.DoesNotExist:
            return Response({"detail": "Transaction not found"}, status=404)

        status_str = data.get("status")
        if status_str and status_str.lower() in ("valid", "validated", "completed", "success"):
            txn.mark_success(gateway_txn_id=data.get("val_id") or tran_id)
        else:
            txn.mark_failed()
        return Response({"ok": True})


class WardenTransactionsView(APIView):
    permission_classes = [IsWarden]

    def get(self, request):
        qs = Transaction.objects.select_related("bill").all().order_by("-created_at")
        serializer = TransactionSerializer(qs, many=True)
        return Response(serializer.data)
