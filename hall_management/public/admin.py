from django.contrib import admin
from public.models import *

# class NoticeAdmin(admin.ModelAdmin):
#     list_display = ("title","body","created_at")
#     # list_filter = ("role","approved","department","session")
#     # search_fields = ("user__username","student_id","name")
    
class EmployeeAdmin(admin.ModelAdmin):
    list_display = ("name","designation","phone")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")

class ProvostAdmin(admin.ModelAdmin):
    list_display = ("name","designation","phone")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
class GalleryImageAdmin(admin.ModelAdmin):
    list_display = ("title","created_at")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
#admin.site.register(Employee, EmployeeAdmin),
admin.site.register(Provost, ProvostAdmin),
admin.site.register(GalleryImage, GalleryImageAdmin)
