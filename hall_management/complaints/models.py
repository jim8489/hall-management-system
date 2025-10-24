from django.db import models
from django.contrib.auth.models import User

class Complaint(models.Model):
    STATUS = (("OPEN","Open"),("RESOLVED","Resolved"))
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="complaints")
    subject = models.CharField(max_length=200)
    message = models.TextField()
    status = models.CharField(max_length=10, choices=STATUS, default="OPEN")
    created_at = models.DateTimeField(auto_now_add=True)
    resolved_at = models.DateTimeField(null=True, blank=True)
