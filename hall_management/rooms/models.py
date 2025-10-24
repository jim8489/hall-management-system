from django.db import models
from django.contrib.auth.models import User
    
class Room(models.Model):
    room_number = models.IntegerField(null=True)
    block = models.CharField(max_length=100,blank=True)
    capacity = models.PositiveIntegerField(default=1,blank=True)
    occupied = models.IntegerField(default=0,blank=True)
    description = models.TextField(blank=True)
    
    def __str__(self):
        return f"Room {self.room_number} · Block {self.block}"
