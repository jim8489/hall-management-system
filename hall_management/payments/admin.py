from django.contrib import admin
from .models import Transaction

class TransactionAdmin(admin.ModelAdmin):
    list_display = ("bill","amount","status","created_at","student_username","student_room")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    

admin.site.register(Transaction, TransactionAdmin)

