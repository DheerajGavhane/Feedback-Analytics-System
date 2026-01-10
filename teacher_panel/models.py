#teacher_panel/models.py
from django.db import models
from home.models import CustomUser
from admin_panel.models import FeedbackForm

class FeedbackAccess(models.Model):
    teacher = models.ForeignKey(CustomUser, on_delete=models.CASCADE, limit_choices_to={'role': 'teacher'})
    feedback_form = models.ForeignKey(FeedbackForm, on_delete=models.CASCADE)

    def __str__(self):
        return f"{self.teacher.username} - {self.feedback_form.title}"
