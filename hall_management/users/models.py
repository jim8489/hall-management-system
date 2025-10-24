from django.db import models
#from django.contrib.auth.models import AbstractUser
from django.contrib.auth.models import User


# class User(AbstractUser):
#     ROLES = (("student","Student"), ("warden","Warden"))
#     role = models.CharField(max_length=10, choices=ROLES)
#     approved = models.BooleanField(default=False)
    
class Profile(models.Model):
    ROLE_CHOICES = (("student","Student"),("warden","Warden"))
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="profile")
    role = models.CharField(max_length=20, choices=ROLE_CHOICES, default="student")
    name = models.CharField(max_length=150, blank=True)
    student_id = models.CharField(max_length=50, unique=True, null=True, blank=True)
    session = models.CharField(max_length=50, blank=True)
    department = models.CharField(max_length=120, blank=True)
    room_number = models.CharField(max_length=20, blank=True)
    mobile = models.CharField(max_length=20, blank=True)
    photo = models.ImageField(upload_to="profiles/", null=True, blank=True)
    approved = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.user.username} ({self.role})"
    