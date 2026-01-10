#admin_panel/urls.py
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import FeedbackFormViewSet, QuestionViewSet, admin_profile

# ✅ Router for automatic CRUD routes
router = DefaultRouter()
router.register(r'forms', FeedbackFormViewSet, basename='feedbackform')
router.register(r'questions', QuestionViewSet, basename='questions')

# ✅ Define the correct URL patterns
urlpatterns = [
    path("admin_profile/", admin_profile, name="admin_profile"),
    path("", include(router.urls)),  
]
