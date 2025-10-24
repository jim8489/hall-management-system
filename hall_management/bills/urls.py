from django.urls import path
from .views import PayBillView

urlpatterns = [
    path("pay/<int:pk>/", PayBillView.as_view(), name="pay-bill"),
]
