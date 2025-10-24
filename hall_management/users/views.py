from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import generics, permissions, status
from django.contrib.auth import authenticate
from .serializers import RegisterSerializer
from .models import Profile
from rest_framework_simplejwt.tokens import RefreshToken
from django.contrib.auth.models import User

# from .models import Profile

from rest_framework.response import Response
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        return Response({
            "message": "User registered successfully",
            "user": serializer.data
        }, status=status.HTTP_201_CREATED)

class MeView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        prof = getattr(request.user, "profile", None)
        if not prof:
            return Response({"detail":"Profile not found"}, status=404)
        return Response({
            "id": request.user.id,
            "username": request.user.username,
            "email": request.user.email,
            "role": prof.role,
            "approved": prof.approved,
            "name": prof.name,
            "student_id": prof.student_id,
            "session": prof.session,
            "department": prof.department,
            "room_number": prof.room_number,
            "mobile": prof.mobile,
        })

class LoginView(APIView):
    permission_classes = [permissions.AllowAny]

    def post(self, request):
        identifier = request.data.get("username")
        password = request.data.get("password")
        user = None

        # Student login by student_id
        try:
            profile = Profile.objects.get(student_id=identifier)
            user = profile.user
        except Profile.DoesNotExist:
            # Warden login by username
            try:
                user = User.objects.get(username=identifier)
            except User.DoesNotExist:
                return Response({"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        if not user.check_password(password):
            return Response({"detail": "Invalid credentials"}, status=status.HTTP_401_UNAUTHORIZED)

        refresh = RefreshToken.for_user(user)
        prof = getattr(user, "profile", None)

        return Response({
            "refresh": str(refresh),
            "access": str(refresh.access_token),
            "role": prof.role if prof else None,
            "name": prof.name if prof else user.username,
            "id": user.id
        })


# Optional: logout by blacklisting refresh token
class LogoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request):
        try:
            refresh_token = request.data["refresh"]
            token = RefreshToken(refresh_token)
            token.blacklist()
            return Response({"detail":"Logged out"})
        except Exception as e:
            return Response({"detail":"Invalid token"}, status=400)
