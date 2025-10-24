from django.urls import path
from .views import MyProfileView, MyBillsView, MyPaymentsView, MyComplaintsView
# from bills.views import PayBillView

urlpatterns = [
    path("profile/", MyProfileView.as_view()),
    path("bills/", MyBillsView.as_view()),
    # path("bills/<int:pk>/pay/", PayBillView.as_view()),
    path("payments/", MyPaymentsView.as_view()),
    path("complaints/", MyComplaintsView.as_view()),
]
