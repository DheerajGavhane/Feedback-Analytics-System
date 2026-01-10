#teacher_panel/views.py
from rest_framework.permissions import IsAuthenticated
from rest_framework.authentication import TokenAuthentication
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from admin_panel.models import FeedbackForm, Question
from transformers import pipeline
from .serializers import FeedbackFormSerializer
from django.utils import timezone

# Load NLP models
summarizer = pipeline("summarization", model="facebook/bart-large-cnn") #summarizer and insight model
sentiment_analyzer = pipeline("sentiment-analysis")  # Sentiment analysis model
classifier = pipeline("zero-shot-classification")  # Zero-shot classification model


CANDIDATE_LABELS = [
    "Teaching Methodology",
    "Course Content",
    "Infrastructure Issues",
    "General Inquiry"
]


class FeedbackAnalysisView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request, form_id):
        try:
            form = FeedbackForm.objects.get(id=form_id)
            questions = form.questions.all()

            analysis_data = []
            for question in questions:
                avg_rating = None
                responses = question.studentresponse_set.all()

                if question.question_type == "MCQ":
                    ratings = [int(resp.mcq_answer) for resp in responses if resp.mcq_answer and resp.mcq_answer.isdigit()]
                    avg_rating = sum(ratings) / len(ratings) if ratings else None
                
                
                analysis_data.append({
                    "question": question.text,
                    "question_type": question.question_type,
                    "average_rating": avg_rating,
                    "comments": [resp.comment for resp in responses if resp.comment],
                    "summary": question.summary,
                    "sentiment": question.sentiment_analysis,
                    "summary_updated": question.summary_updated_at
                })

            return Response({
                "form_title": form.title,
                "analysis": analysis_data,
                "last_updated": timezone.now()
            }, status=status.HTTP_200_OK)
        
        except FeedbackForm.DoesNotExist:
            return Response({"error": "Feedback form not found"}, status=status.HTTP_404_NOT_FOUND)
        
class FeedbackFormsView(APIView):
    authentication_classes = [TokenAuthentication]
    permission_classes = [IsAuthenticated]

    def get(self, request):
        forms = FeedbackForm.objects.all()
        serializer = FeedbackFormSerializer(forms, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
