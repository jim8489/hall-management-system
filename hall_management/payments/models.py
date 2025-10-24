from django.db import models
from bills.models import Bill

class Transaction(models.Model):
    STATUS_CHOICES = [("pending", "Pending"), ("success", "Success"), ("failed", "Failed")]

    bill = models.ForeignKey(Bill, on_delete=models.CASCADE)  # link to Payment
    txn_id = models.CharField(max_length=100, unique=True)
    gateway = models.CharField(max_length=20)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default="pending")
    student_username = models.CharField(max_length=100)
    student_name = models.CharField(max_length=100, blank=True)
    student_student_id = models.CharField(max_length=50, blank=True)
    student_room = models.CharField(max_length=50, blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def mark_success(self, gateway_txn_id=""):
        self.status = "success"
        self.save()

    def mark_failed(self):
        self.status = "failed"
        self.save()

    def __str__(self):
        return f"Txn {self.txn_id} - {self.student_username}"
