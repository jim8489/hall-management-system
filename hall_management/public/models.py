from django.db import models

# class Notice(models.Model):
#     title = models.CharField(max_length=200)
#     body = models.TextField(blank=True)
#     file = models.FileField(upload_to="notices/", null=True, blank=True)
#     created_at = models.DateTimeField(auto_now_add=True)
#     pinned = models.BooleanField(default=False)

class Employee(models.Model):
    name = models.CharField(max_length=120)
    designation = models.CharField(max_length=120)
    phone = models.CharField(max_length=20, blank=True)
    photo = models.ImageField(upload_to="employees/", null=True, blank=True)

class Provost(models.Model):
    name = models.CharField(max_length=120)
    designation = models.CharField(max_length=120)
    phone = models.CharField(max_length=20, blank=True)
    photo = models.ImageField(upload_to="provost/", null=True, blank=True)

class GalleryImage(models.Model):
    title = models.CharField(max_length=120, blank=True)
    image = models.ImageField(upload_to="gallery/")
    created_at = models.DateTimeField(auto_now_add=True)
