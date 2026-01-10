from rest_framework import viewsets
from rest_framework.response import Response
from rest_framework.decorators import action
from django.shortcuts import get_object_or_404
from .models import FeedbackForm, Question
from .serializers import FeedbackFormSerializer, QuestionSerializer
from django.http import JsonResponse
from rest_framework import status

# ✅ Admin Profile View (Just a test endpoint)
def admin_profile(request):
    return JsonResponse({"message": "Admin profile view"})

# ✅ FeedbackForm ViewSet
class FeedbackFormViewSet(viewsets.ModelViewSet):
    queryset = FeedbackForm.objects.all()
    serializer_class = FeedbackFormSerializer

class QuestionViewSet(viewsets.ModelViewSet):
    queryset = Question.objects.all()
    serializer_class = QuestionSerializer

    def list(self, request):
        """ Fetch questions for a specific form (GET /api/questions/?form_id=8) """
        form_id = request.query_params.get("form_id")
        if not form_id:
            return Response({"error": "form_id is required"}, status=400)

        questions = Question.objects.filter(feedback_form_id=form_id)

        if not questions.exists():
            return Response({"error": f"No questions found for form_id={form_id}"}, status=404)  # ✅ Debugging response

        serializer = self.get_serializer(questions, many=True)
        return Response(serializer.data)


    def create(self, request):
        """✅ Create new questions for a feedback form (POST /api/questions/)"""
        form_id = request.data.get("form_id")
        if not form_id:
            return Response({"error": "form_id is required"}, status=status.HTTP_400_BAD_REQUEST)

        questions_data = request.data.get("questions", [])
        saved_questions = []

        for question_data in questions_data:
            question = Question.objects.create(
                feedback_form_id=form_id,
                text=question_data["text"],
                question_type=question_data.get("question_type", "MCQ"),
                comment=question_data.get("comment", "")
            )
            saved_questions.append(question)

        serializer = self.get_serializer(saved_questions, many=True)
        return Response(serializer.data, status=status.HTTP_201_CREATED)

    def update(self, request, *args, **kwargs):
        """✅ Update a question (PUT /api/questions/{id}/)"""
        instance = self.get_object()
        data = request.data
        instance.text = data.get('text', instance.text)
        instance.question_type = data.get('question_type', instance.question_type)
        instance.comment = data.get('comment', instance.comment)
        instance.save()
        return Response(QuestionSerializer(instance).data)

