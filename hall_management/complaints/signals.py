# complaints/signals.py
from django.db.models.signals import post_save
from django.dispatch import receiver
from django.core.mail import send_mail
from django.conf import settings
from .models import Complaint
from django.contrib.auth.models import User

@receiver(post_save, sender=Complaint)
def complaint_notifications(sender, instance, created, **kwargs):
    if created:
        # New complaint: notify admin
        admin_emails = User.objects.filter(is_staff=True).values_list('email', flat=True)
        send_mail(
            subject=f"New Complaint Submitted: {instance.title}",
            message=f"Student: {instance.student.username}\n\nDescription:\n{instance.description}",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=list(admin_emails),
            fail_silently=False
        )
    elif instance.is_solved:
        # Complaint solved: notify student
        send_mail(
            subject=f"Your Complaint has been Solved: {instance.title}",
            message=f"Hi {instance.student.username},\n\nYour complaint has been resolved by the admin.\n\nDescription:\n{instance.description}",
            from_email=settings.DEFAULT_FROM_EMAIL,
            recipient_list=[instance.student.email],
            fail_silently=False
        )
