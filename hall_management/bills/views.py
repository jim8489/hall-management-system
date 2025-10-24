from rest_framework.views import APIView
from rest_framework.response import Response
from .models import Bill, Payment
from .serializers import BillSerializer, PaymentSerializer
from student.permissions import IsStudentApproved

class PayBillView(APIView):
    permission_classes = [IsStudentApproved]
    def post(self, request, pk):
        try:
            bill = Bill.objects.get(id=pk, student=request.user)
        except Bill.DoesNotExist:
            return Response({"detail":"Not found"}, status=404)
        if bill.status == "Paid":
            return Response({"detail":"Already paid"}, status=400)
        Payment.objects.create(student=request.user, bill=bill, amount=bill.amount, method=request.data.get("method","Card"), reference=request.data.get("reference",""))
        bill.status = "Paid"
        bill.save()
        return Response({"status":"ok"})
