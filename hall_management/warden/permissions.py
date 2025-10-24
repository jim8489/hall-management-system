from rest_framework.permissions import BasePermission

class IsWarden(BasePermission):
    def has_permission(self, request, view):
        u = request.user
        return bool(u and u.is_authenticated and hasattr(u,"profile") and u.profile.role=="warden")
from rest_framework.permissions import BasePermission

# class IsWarden(BasePermission):
#     """
#     Allows access only to users with role 'warden'.
#     """
#     def has_permission(self, request, view):
#         profile = getattr(request.user, "profile", None)
#         return profile is not None and profile.role == "warden"
