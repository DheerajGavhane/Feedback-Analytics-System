# admin_panel/api_urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FeedbackFormViewSet, QuestionViewSet

# Creating router
router = DefaultRouter()

# Registering API endpoints
router.register(r'forms', FeedbackFormViewSet, basename='feedbackform')
router.register(r'questions', QuestionViewSet, basename='questions')

# Defining URL patterns
urlpatterns = [
    path("", include(router.urls)),  # Including router-generated URLs
]
