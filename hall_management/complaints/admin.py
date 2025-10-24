from django.contrib import admin
from complaints.models import Complaint

class ComplaintAdmin(admin.ModelAdmin):
    list_display = ("student","subject","status","created_at")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
admin.site.register(Complaint, ComplaintAdmin)
