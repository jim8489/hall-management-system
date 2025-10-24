from rest_framework import generics
from rest_framework.parsers import MultiPartParser, FormParser
from .permissions import IsStudentApproved
from users.serializers import ProfileSerializer
from users.models import Profile
from bills.models import Bill, Payment
from bills.serializers import BillSerializer, PaymentSerializer
from complaints.models import Complaint
from complaints.serializers import ComplaintSerializer

class MyProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [IsStudentApproved]
    serializer_class = ProfileSerializer
    parser_classes = [MultiPartParser, FormParser]
    def get_object(self):
        return Profile.objects.get(user=self.request.user)

class MyBillsView(generics.ListAPIView):
    permission_classes = [IsStudentApproved]
    serializer_class = BillSerializer
    def get_queryset(self):
        return Bill.objects.filter(student=self.request.user)

class MyPaymentsView(generics.ListAPIView):
    permission_classes = [IsStudentApproved]
    serializer_class = PaymentSerializer
    def get_queryset(self):
        return Payment.objects.filter(student=self.request.user).order_by("-created_at")

class MyComplaintsView(generics.ListCreateAPIView):
    permission_classes = [IsStudentApproved]
    serializer_class = ComplaintSerializer
    def get_queryset(self):
        return Complaint.objects.filter(student=self.request.user).order_by("-created_at")
    def perform_create(self, serializer):
        serializer.save(student=self.request.user)
