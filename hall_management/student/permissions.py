from rest_framework.permissions import BasePermission

class IsStudentApproved(BasePermission):
    def has_permission(self, request, view):
        u = request.user
        return bool(u and u.is_authenticated and hasattr(u, "profile") and u.profile.role=="student" and u.profile.approved)
