from django.urls import path
from .views import InitiatePaymentView, SSLSuccessView, SSLFailView, SSLIPNView, WardenTransactionsView

urlpatterns = [
    path("pay/<int:bill_id>/", InitiatePaymentView.as_view(), name="initiate-payment"),
    path("ssl/success/<int:txn_pk>/", SSLSuccessView.as_view(), name="ssl-success"),
    path("ssl/fail/<int:txn_pk>/", SSLFailView.as_view(), name="ssl-fail"),
    path("ssl/ipn/", SSLIPNView.as_view(), name="ssl-ipn"),
    path("warden/transactions/", WardenTransactionsView.as_view(), name="warden-transactions"),
]
