from django.contrib import admin
from users.models import Profile

class ProfileAdmin(admin.ModelAdmin):
    list_display = ("user","role","student_id","approved","department","session","room_number")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
admin.site.register(Profile, ProfileAdmin)
