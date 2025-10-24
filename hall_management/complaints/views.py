from rest_framework import generics, permissions, status
from rest_framework.response import Response
from django.utils.timezone import now
from django.core.mail import send_mail
from django.conf import settings

from .models import Complaint
from .serializers import ComplaintSerializer
from django.contrib.auth import get_user_model

User = get_user_model()


# Student create + list own complaints
class StudentComplaintListCreate(generics.ListCreateAPIView):
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Complaint.objects.filter(student=self.request.user).order_by("-created_at")

    def perform_create(self, serializer):
        complaint = serializer.save(student=self.request.user)

        # Send email to admins/wardens
        admin_emails = User.objects.filter(is_staff=True).values_list("email", flat=True)
        if admin_emails:
            send_mail(
                subject=f"New Complaint Submitted: {complaint.title}",
                message=(
                    f"Student: {complaint.student.username}\n"
                    f"Email: {complaint.student.email}\n\n"
                    f"Complaint:\n{complaint.description}\n\n"
                    f"View complaint in admin panel."
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=list(admin_emails),
                fail_silently=False
            )


# Warden can view ALL complaints
class WardenComplaintList(generics.ListAPIView):
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return Complaint.objects.all().order_by("-created_at")


# Warden can mark a complaint as resolved
class ResolveComplaintView(generics.UpdateAPIView):
    queryset = Complaint.objects.all()
    serializer_class = ComplaintSerializer
    permission_classes = [permissions.IsAuthenticated]

    def update(self, request, *args, **kwargs):
        complaint = self.get_object()
        complaint.status = "RESOLVED"
        complaint.resolved_at = now()
        complaint.save()

        # Send email to student
        if complaint.student.email:
            send_mail(
                subject=f"Your Complaint has been Resolved: {complaint.title}",
                message=(
                    f"Hi {complaint.student.username},\n\n"
                    f"Your complaint has been resolved by the admin/warden.\n\n"
                    f"Complaint details:\n{complaint.description}\n\n"
                    "Thank you."
                ),
                from_email=settings.DEFAULT_FROM_EMAIL,
                recipient_list=[complaint.student.email],
                fail_silently=False
            )

        return Response(ComplaintSerializer(complaint).data, status=status.HTTP_200_OK)
