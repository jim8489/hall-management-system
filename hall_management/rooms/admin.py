from django.contrib import admin
from rooms.models import Room

class RoomAdmin(admin.ModelAdmin):
    list_display = ("room_number","block","capacity","occupied","description")
    # list_filter = ("role","approved","department","session")
    # search_fields = ("user__username","student_id","name")
    
admin.site.register(Room, RoomAdmin)
