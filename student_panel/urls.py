#student_panel/urls.py
'''
from django.urls import path, include
from .views import (
    StudentDashboardView,
    StudentFormsListView,
    SubmitFeedbackView,
    GetStudentFeedbackView,
)

urlpatterns = [
    path('dashboard/', StudentDashboardView.as_view(), name='student_dashboard'),
    
    # Feedback APIs
    path('api/', include('student_panel.api_urls')),
]'''
from django.urls import path, include
from .views import StudentDashboardView

urlpatterns = [
    path('dashboard/', StudentDashboardView.as_view(), name='student_dashboard'),
    path('api/', include('student_panel.api_urls')),
]
