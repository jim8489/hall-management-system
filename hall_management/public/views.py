from rest_framework import generics
from rest_framework.views import APIView
from .models import Employee, GalleryImage, Provost
from .serializers import EmployeeSerializer, GallerySerializer
from rest_framework.permissions import AllowAny
from warden.permissions import IsWarden
from rest_framework.response import Response


from rest_framework.parsers import MultiPartParser, FormParser

# public/views.py
from rest_framework import generics, permissions
from warden.models import Notice
from warden.serializers import NoticeSerializer

# List all notices (for students/public)
class NoticeListPublic(generics.ListAPIView):
    serializer_class = NoticeSerializer
    permission_classes = [permissions.AllowAny]

    def get_queryset(self):
        return Notice.objects.all().order_by("-pinned", "-created_at")

# Single notice detail
class NoticeDetailPublic(generics.RetrieveAPIView):
    serializer_class = NoticeSerializer
    permission_classes = [permissions.AllowAny]
    queryset = Notice.objects.all()

class EmployeeList(generics.ListAPIView):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [AllowAny]

class GalleryList(generics.ListAPIView):
    queryset = GalleryImage.objects.all().order_by("-created_at")
    serializer_class = GallerySerializer
    permission_classes = [AllowAny]
    
class ProvostView(generics.ListAPIView):
    queryset = Provost.objects.all()
    serializer_class = EmployeeSerializer
    permission_classes = [AllowAny]
