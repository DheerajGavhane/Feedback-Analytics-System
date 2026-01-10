#admin_panel/serializers.py
from rest_framework import serializers
from .models import FeedbackForm, Question

class FeedbackFormSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeedbackForm
        fields = ['id', 'title', 'form_type', 'created_at']

class QuestionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Question
        fields = ['id', 'feedback_form', 'text', 'question_type', 'comment']
