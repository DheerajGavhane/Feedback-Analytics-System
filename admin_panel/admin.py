#admin_panel/admin.py
from django.contrib import admin
from .models import FeedbackForm

admin.site.register(FeedbackForm)
