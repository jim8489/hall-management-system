from django.contrib import admin
from .models import Notice

class NoticeAdmin(admin.ModelAdmin):
    list_display = ("title", "created_at")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
admin.site.register(Notice, NoticeAdmin)
