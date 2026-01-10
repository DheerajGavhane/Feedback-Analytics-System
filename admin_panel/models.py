

#admin_panel/models.py
from django.db import models

class FeedbackForm(models.Model):
    title = models.CharField(max_length=255)
    form_type = models.CharField(
        max_length=50,
        choices=[
            ('Class', 'Class'),
            ('Course', 'Course'),
            ('Teacher', 'Teacher'),
            ('Event', 'Event'),  
            ('Session', 'Session'),  
            ('Custom', 'Custom')  
        ],
        default='Class'
    )
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title

class Question(models.Model):
    feedback_form = models.ForeignKey(FeedbackForm, related_name="questions", on_delete=models.CASCADE)
    text = models.TextField()
    question_type = models.CharField(
        max_length=50,
        choices=[
            ('MCQ', 'MCQ'),
            ('Short Answer', 'Short Answer'), 
            ('Long Answer', 'Long Answer'),
            ('Comment Only', 'Comment Only')
        ],
        default='MCQ'
    )
    comment = models.TextField(blank=True, null=True)
    summary = models.TextField(blank=True, null=True)
    summary_updated_at = models.DateTimeField(blank=True, null=True)
    sentiment_analysis = models.JSONField(blank=True, null=True)
    category = models.CharField(max_length=50, blank=True, null=True)

    def __str__(self):
        return self.text

    class Meta:
        indexes = [
            models.Index(fields=['feedback_form']),
            models.Index(fields=['question_type']),
        ]