#teachet_panel/serializers.py
from rest_framework import serializers
from admin_panel.models import FeedbackForm

class FeedbackFormSerializer(serializers.ModelSerializer):
    class Meta:
        model = FeedbackForm
        fields = ['id', 'title']

class FeedbackAnalysisSerializer(serializers.Serializer):
    question_id = serializers.IntegerField()
    question_text = serializers.CharField()
    average_rating = serializers.FloatField()