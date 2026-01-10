#student_panel/models.py
from django.db import models
from home.models import CustomUser  
from admin_panel.models import FeedbackForm, Question  

class StudentFeedback(models.Model):
    student = models.ForeignKey(CustomUser, on_delete=models.CASCADE, limit_choices_to={'role': 'student'})
    form = models.ForeignKey(FeedbackForm, on_delete=models.CASCADE)
    submitted_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.student.username} - {self.form.title}"

class StudentResponse(models.Model):
    feedback = models.ForeignKey(StudentFeedback, on_delete=models.CASCADE, related_name="responses")
    question = models.ForeignKey(Question, on_delete=models.CASCADE)

    mcq_answer = models.CharField(max_length=255, blank=True, null=True)  # Stores MCQ answers
    text_answer = models.TextField(blank=True, null=True)  # Stores short/long answers
    comment = models.TextField(blank=True, null=True)  # Stores comment-only responses

    def __str__(self):
        return f"Response by {self.feedback.student.username} for {self.question.text}"
