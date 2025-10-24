from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics
from users.models import Profile
from users.serializers import ProfileSerializer
from bills.models import Payment
from bills.serializers import PaymentSerializer
from complaints.models import Complaint
from complaints.serializers import ComplaintSerializer
from .permissions import IsWarden
from django.http import HttpResponse
import pandas as pd
from django.utils import timezone
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework.exceptions import ValidationError
from django.utils.crypto import get_random_string
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, status
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from rest_framework.exceptions import ValidationError
from django.utils.crypto import get_random_string
from django.http import HttpResponse
import pandas as pd

from users.models import Profile
from users.serializers import ProfileSerializer
from .permissions import IsWarden

# List all students / Export Excel
class AllStudentsView(APIView):
    permission_classes = [IsWarden]

    def get(self, request):
        qs = Profile.objects.filter(role="student").select_related("user")
        status_param = request.query_params.get("status")
        if status_param == "pending":
            qs = qs.filter(approved=False)
        if status_param == "approved":
            qs = qs.filter(approved=True)

        # Export Excel
        if request.query_params.get("export") == "xlsx":
            rows = []
            for p in qs:
                rows.append({
                    "username": p.user.username,
                    "name": p.name or "",
                    "student_id": p.student_id or "",
                    "department": p.department or "",
                    "session": p.session or "",
                    "room": p.room_number or "",
                    "mobile": p.mobile or "",
                    "approved": p.approved,
                })
            df = pd.DataFrame(rows)
            resp = HttpResponse(
                content_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            )
            resp["Content-Disposition"] = 'attachment; filename="students.xlsx"'
            with pd.ExcelWriter(resp, engine="openpyxl") as writer:
                df.to_excel(writer, index=False, sheet_name="Students")
            return resp

        data = ProfileSerializer(qs, many=True).data
        return Response(data)


# Add student
class AddStudentView(APIView):
    permission_classes = [IsWarden]

    def post(self, request):
        data = request.data

        username = data.get("student_id")
        email = data.get("email")
        password = data.get("password") or get_random_string(8)
        name = data.get("name", "")
        session = data.get("session", "")
        department = data.get("department", "")
        room = data.get("room_number", "")
        phone = data.get("phone", "")
        photo = request.FILES.get("photo")

        if User.objects.filter(username=username).exists():
            return Response({"detail": "Student ID already exists"}, status=400)

        try:
            validate_password(password)
        except ValidationError as e:
            return Response({"detail": e.messages}, status=400)

        # Create user
        user = User.objects.create(username=username, email=email)
        user.set_password(password)
        user.save()

        # Create profile
        profile = Profile.objects.create(
            user=user,
            role="student",
            name=name,
            student_id=username,
            session=session,
            department=department,
            room_number=room,
            mobile=phone,
            photo=photo,
            approved=True
        )

        return Response(ProfileSerializer(profile).data, status=201)


# Approve student
class ApproveStudentView(APIView):
    permission_classes = [IsWarden]

    def post(self, request, username):
        try:
            profile = Profile.objects.get(username=username, role="student")
        except Profile.DoesNotExist:
            return Response({"detail": "Not found"}, status=404)
        profile.approved = True
        profile.save()
        return Response({"approved": True})


# Delete student
class DeleteStudentView(APIView):
    permission_classes = [IsWarden]

    def delete(self, request, id):
        try:
            profile = Profile.objects.get(user__id=id, role="student")
        except Profile.DoesNotExist:
            return Response({"detail": "Not found"}, status=404)
        profile.user.delete()
        return Response(status=204)

class TransactionsView(generics.ListAPIView):
    permission_classes = [IsWarden]
    serializer_class = PaymentSerializer
    def get_queryset(self):
        qs = Payment.objects.all().order_by("-created_at")
        student_id = self.request.query_params.get("student_id")
        if student_id:
            qs = qs.filter(student__username=student_id)
        return qs

class ComplaintsAdminView(generics.ListAPIView):
    permission_classes = [IsWarden]
    serializer_class = ComplaintSerializer
    queryset = Complaint.objects.all().order_by("-created_at")

class ResolveComplaintView(APIView):
    permission_classes = [IsWarden]
    def post(self, request, complaint_id):
        try:
            c = Complaint.objects.get(id=complaint_id)
        except Complaint.DoesNotExist:
            return Response({"detail":"Not found"}, status=404)
        c.status = "RESOLVED"
        c.resolved_at = timezone.now()
        c.save()
        return Response({"resolved":True})
    
# warden/views.py
from rest_framework import generics, permissions
from .models import Notice
from .serializers import NoticeSerializer

# Warden can add notice
class NoticeListCreateView(generics.ListCreateAPIView):
    queryset = Notice.objects.all().order_by("-created_at")
    serializer_class = NoticeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(creator=self.request.user)

# Warden can delete notice
class NoticeDeleteView(generics.DestroyAPIView):
    queryset = Notice.objects.all()
    serializer_class = NoticeSerializer
    permission_classes = [permissions.IsAuthenticated]


# Public/Student: list notices
class NoticeListPublic(generics.ListAPIView):
    serializer_class = NoticeSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Notice.objects.all().order_by("-pinned", "-created_at")
