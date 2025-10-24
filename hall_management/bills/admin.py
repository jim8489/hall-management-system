from django.contrib import admin
from bills.models import Bill,Payment

class BillAdmin(admin.ModelAdmin):
    list_display = ("student","month","amount", "status")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
class PaymentAdmin(admin.ModelAdmin):
    list_display = ("student","bill","amount","method")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
admin.site.register(Bill, BillAdmin),
admin.site.register(Payment, PaymentAdmin)

