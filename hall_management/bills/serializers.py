from rest_framework import serializers
from .models import Payment, Bill
from payments.models import Transaction

class BillSerializer(serializers.ModelSerializer):
    class Meta:
        model = Bill
        fields = ['id', 'month', 'amount', 'status']

class PaymentSerializer(serializers.ModelSerializer):
    bill = BillSerializer(read_only=True)
    transaction_id = serializers.SerializerMethodField()
    status = serializers.SerializerMethodField()

    class Meta:
        model = Payment
        fields = ['id', 'bill', 'amount', 'method', 'created_at', 'transaction_id', 'status']

    def get_transaction_id(self, obj):
        txn = Transaction.objects.filter(bill=obj.bill).first()
        return txn.id if txn else None

    def get_status(self, obj):
        txn = Transaction.objects.filter(bill=obj.bill).first()
        return txn.status if txn else "pending"
