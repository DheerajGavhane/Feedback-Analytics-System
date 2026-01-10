#teacher_panel/api_urls.py
from django.urls import path
from .views import FeedbackFormsView, FeedbackAnalysisView

urlpatterns = [
    path('feedback_forms/', FeedbackFormsView.as_view(), name='feedback_forms'),
    path('feedback_analysis/<int:form_id>/', FeedbackAnalysisView.as_view(), name='feedback_analysis'),
]
