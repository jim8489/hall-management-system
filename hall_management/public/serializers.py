from rest_framework import serializers
from .models import Employee, GalleryImage, Provost

# class NoticeSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Notice
#         fields = "__all__"

class EmployeeSerializer(serializers.ModelSerializer):
    class Meta:
        model = Employee
        fields = "__all__"
        
class ProvostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Provost
        fields = "__all__"
        
class GallerySerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryImage
        fields = "__all__"
