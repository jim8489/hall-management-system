from django.urls import path
from .views import StudentComplaintListCreate, WardenComplaintList, ResolveComplaintView

urlpatterns = [
    path("student/complaints/", StudentComplaintListCreate.as_view(), name="student-complaints"),
    path("warden/complaints/", WardenComplaintList.as_view(), name="warden-complaints"),
    path("complaints/<int:pk>/resolve/", ResolveComplaintView.as_view(), name="resolve-complaint"),
]
