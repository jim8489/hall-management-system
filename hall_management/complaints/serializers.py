from rest_framework import serializers
from .models import Complaint

class ComplaintSerializer(serializers.ModelSerializer):
    student_id = serializers.SerializerMethodField()

    class Meta:
        model = Complaint
        fields = ["id", "student", "student_id", "subject", "message", "status", "created_at", "resolved_at"]
        read_only_fields = ["id", "student", "student_id", "status", "created_at", "resolved_at"]

    def get_student_id(self, obj):
        profile = getattr(obj.student, "profile", None)
        return profile.student_id if profile else obj.student.username
