# from django.urls import path
# from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
# from .views import RegisterView, MeView

# urlpatterns = [
#     path("register/", RegisterView.as_view()),
#     path("token/", TokenObtainPairView.as_view()),   # POST { username: student_id, password }
#     path("token/refresh/", TokenRefreshView.as_view()),
#     path("me/", MeView.as_view()),
# ]
from django.urls import path
from rest_framework_simplejwt.views import TokenRefreshView
from .views import RegisterView, MeView, LoginView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("token/", LoginView.as_view(), name="login"),             # custom login
    path("token/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("me/", MeView.as_view(), name="me"),
]
