# student_panel/views.py
from django.shortcuts import get_object_or_404
from django.http import JsonResponse
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from rest_framework import status
import json
import logging
from .models import StudentFeedback, StudentResponse
from admin_panel.models import FeedbackForm, Question
from .serializers import StudentFeedbackSerializer, StudentResponseSerializer

logger = logging.getLogger(__name__)

def get_background_updater():
    """Lazy import to prevent circular imports"""
    from teacher_panel.tasks import background_update_question_analysis
    return background_update_question_analysis

class StudentDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response({"message": "Welcome to the Student Dashboard"}, status=status.HTTP_200_OK)

class StudentFormsListView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        feedback_forms = FeedbackForm.objects.all()
        data = [
            {"id": form.id, "title": form.title, "form_type": form.form_type}
            for form in feedback_forms
        ]
        return Response(data, status=status.HTTP_200_OK)

class StudentFormQuestionsView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request, form_id):
        feedback_form = get_object_or_404(FeedbackForm, id=form_id)
        questions = Question.objects.filter(feedback_form=feedback_form)

        mcq_options = [
            {"value": 5, "label": "Excellent"},
            {"value": 4, "label": "Very Good"},
            {"value": 3, "label": "Good"},
            {"value": 2, "label": "Fair"},
            {"value": 1, "label": "Poor"},
        ]

        data = [
            {
                "id": q.id,
                "text": q.text,
                "question_type": q.question_type,
                "options": mcq_options if q.question_type == "MCQ" else []
            }
            for q in questions
        ]
        return Response(data, status=status.HTTP_200_OK)

class SubmitFeedbackView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request, form_id):
        try:
            data = request.data
            responses = data.get("responses", [])

            logger.debug("\n🔍 Incoming Request Data: %s", json.dumps(data, indent=4))

            feedback_form = get_object_or_404(FeedbackForm, id=form_id)
            student_feedback, created = StudentFeedback.objects.get_or_create(
                student=request.user, form=feedback_form
            )

            updated_question_ids = set()

            for response in responses:
                question = get_object_or_404(Question, id=response.get("question_id"))
                updated_question_ids.add(question.id)

                mcq_value = (
                    int(response.get("mcq_answer")) 
                    if response.get("mcq_answer") not in [None, ""] 
                    else None
                )
                text_value = response.get("text_answer", None)
                comment_value = response.get("comment", None)

                logger.debug(
                    "🛠 Debugging Extracted Values -> QID: %s, MCQ: %s, Text: %s, Comment: %s",
                    question.id, mcq_value, text_value, comment_value
                )

                if question.question_type == "MCQ":
                    text_value = text_value if text_value else comment_value
                    comment_value = None

                if question.question_type == "Comment Only":
                    mcq_value = None
                    text_value = None

                logger.debug(
                    "📌 Saving Response: QID=%s, MCQ=%s, Text=%s, Comment=%s",
                    question.id, mcq_value, text_value, comment_value
                )

                StudentResponse.objects.update_or_create(
                    feedback=student_feedback,
                    question=question,
                    defaults={
                        "mcq_answer": mcq_value,
                        "text_answer": text_value,
                        "comment": comment_value,
                    }
                )

            
            background_updater = get_background_updater()
            for qid in updated_question_ids:
                try:
                    background_updater(qid)
                except Exception as e:
                    logger.error("Failed to trigger background update for Q%s: %s", qid, str(e))

            return Response(
                {"message": "Feedback submitted successfully!"}, 
                status=status.HTTP_201_CREATED
            )

        except Exception as e:
            logger.error("Feedback submission error: %s", str(e))
            return Response(
                {"error": "Failed to submit feedback. Please try again."},
                status=status.HTTP_400_BAD_REQUEST
            )

class GetStudentFeedbackView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        try:
            student_feedback = StudentFeedback.objects.filter(student=request.user)
            serializer = StudentFeedbackSerializer(student_feedback, many=True)
            return Response(serializer.data, status=status.HTTP_200_OK)
        except Exception as e:
            logger.error("Failed to fetch student feedback: %s", str(e))
            return Response(
                {"error": "Failed to retrieve feedback data."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )