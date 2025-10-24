from django.db import models
from django.contrib.auth.models import User

class Bill(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="bills")
    month = models.DateField(max_length=50)
    amount = models.PositiveIntegerField()
    status = models.CharField(max_length=10, default="Unpaid")
    created_at = models.DateTimeField(auto_now_add=True)

class Payment(models.Model):
    student = models.ForeignKey(User, on_delete=models.CASCADE, related_name="payments")
    bill = models.ForeignKey(Bill, on_delete=models.SET_NULL, null=True, blank=True)
    amount = models.PositiveIntegerField()
    method = models.CharField(max_length=32, default="Card")
    reference = models.CharField(max_length=128, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
