#student_panel/api_urls.py
from django.urls import path
from .views import (
    StudentFormsListView,
    StudentFormQuestionsView,
    SubmitFeedbackView,
    GetStudentFeedbackView
)

urlpatterns = [
    path('forms/', StudentFormsListView.as_view(), name='available_feedback_forms'),
    path('forms/<int:form_id>/questions/', StudentFormQuestionsView.as_view(), name='form_questions'),
    path('forms/<int:form_id>/submit-feedback/', SubmitFeedbackView.as_view(), name='submit_feedback'),  # ✅ Fixed
    path('get-feedback/', GetStudentFeedbackView.as_view(), name='get_student_feedback'),
]

