#student_panel/serializers.py
from rest_framework import serializers
from .models import StudentFeedback, StudentResponse

class StudentResponseSerializer(serializers.ModelSerializer):
    class Meta:
        model = StudentResponse
        fields = ['id', 'question', 'mcq_answer', 'text_answer', 'comment']  # ✅ Ensure 'comment' is included

class StudentFeedbackSerializer(serializers.ModelSerializer):
    responses = StudentResponseSerializer(many=True)

    class Meta:
        model = StudentFeedback
        fields = ['id', 'student', 'form', 'submitted_at', 'responses']


    def create(self, validated_data):
        responses_data = validated_data.pop('responses')
        student_feedback = StudentFeedback.objects.create(**validated_data)
        
        for response_data in responses_data:
            StudentResponse.objects.create(feedback=student_feedback, **response_data)
        
        return student_feedback
