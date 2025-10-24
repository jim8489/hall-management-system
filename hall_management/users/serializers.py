from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .models import Profile

from rest_framework import serializers
from django.contrib.auth.models import User
from django.contrib.auth.password_validation import validate_password
from .models import Profile

class RegisterSerializer(serializers.ModelSerializer):
    # Profile extra fields
    name = serializers.CharField(write_only=True)
    student_id = serializers.CharField(write_only=True)
    session = serializers.CharField(write_only=True)
    department = serializers.CharField(write_only=True)
    room_number = serializers.CharField(write_only=True, required=False, allow_blank=True)
    mobile = serializers.CharField(write_only=True, required=False, allow_blank=True)
    photo = serializers.ImageField(write_only=True, required=False)
    password = serializers.CharField(write_only=True, validators=[validate_password])
    email = serializers.EmailField(write_only=True)

    class Meta:
        model = User
        fields = ["student_id", "email", "password", "name", "session", "department", "room_number", "mobile", "photo"]

    def create(self, validated_data):
        # Extract profile fields
        name = validated_data.pop("name")
        student_id = validated_data.pop("student_id")
        session = validated_data.pop("session")
        department = validated_data.pop("department")
        room_number = validated_data.pop("room_number", "")
        mobile = validated_data.pop("mobile", "")
        photo = validated_data.pop("photo", None)
        password = validated_data.pop("password")
        email = validated_data.pop("email")

        # Create User with username = student_id
        user = User.objects.create(username=student_id, email=email)
        user.set_password(password)
        user.save()

        # Update profile (auto-created by signal)
        profile = user.profile
        profile.name = name
        profile.student_id = student_id
        profile.session = session
        profile.department = department
        profile.room_number = room_number
        if mobile:
            profile.mobile = mobile
        if photo:
            profile.photo = photo
        profile.role = "student"
        profile.approved = False
        profile.save()

        return user

class ProfileSerializer(serializers.ModelSerializer):
    user = serializers.StringRelatedField()
    class Meta:
        model = Profile
        fields = ["user","role","name","student_id","session","department",
                  "room_number","mobile","photo","approved"]
