from rest_framework.authtoken.models import Token
from django.contrib.auth import get_user_model
from django.http import JsonResponse
from django.contrib.auth import logout, authenticate, login
from django.contrib.auth.decorators import login_required
from django.views.decorators.csrf import csrf_exempt
import json
from .models import CustomUser

def index(request):
    return JsonResponse({"message": "Welcome to the Teacher Performance Analytics Web Application"}, status=200)

@csrf_exempt
def loginuser(request):
    if request.method == "POST":
        try:
            data = json.loads(request.body)
            username = data.get('username')
            password = data.get('password')

            user = authenticate(username=username, password=password)
            if user is not None:
                login(request, user)

                # Generate or get existing token
                token, created = Token.objects.get_or_create(user=user)

                # Redirect based on role
                role_redirects = {
                    'student': "/student/profile",  
                    'teacher': "/teacher_profile",
                    'admin': "/admin_panel"
                }
                redirect_url = role_redirects.get(user.role, None)

                if redirect_url:
                    return JsonResponse({
                        "message": "Login successful",
                        "token": token.key,
                        "redirect": redirect_url
                    }, status=200)
                else:
                    logout(request)
                    return JsonResponse({"error": "Invalid role assigned"}, status=403)

            return JsonResponse({"error": "Invalid username or password"}, status=401)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON payload"}, status=400)

        except Exception as e:
            return JsonResponse({"error": f"An error occurred: {str(e)}"}, status=500)

    return JsonResponse({"error": "GET method not allowed"}, status=405)

@login_required
def teacher_profile(request):
    return JsonResponse({"message": "Teacher profile page"}, status=200)

@login_required
def admin_profile(request):
    return JsonResponse({"message": "Admin profile page"}, status=200)

def logoutuser(request):
    logout(request)
    return JsonResponse({"message": "Logged out successfully"}, status=200)

@csrf_exempt
def get_token(request):
    if request.method == "POST":
        try:
            print("Request body:", request.body)  # Debugging
            data = json.loads(request.body)
            
            username = data.get('username')
            password = data.get('password')

            if not username or not password:
                return JsonResponse({"error": "Username and password required"}, status=400)

            user = authenticate(username=username, password=password)
            if user is not None:
                token, created = Token.objects.get_or_create(user=user)
                return JsonResponse({"token": str(token)}, status=200)

            return JsonResponse({"error": "Invalid username or password"}, status=401)

        except json.JSONDecodeError:
            return JsonResponse({"error": "Invalid JSON payload"}, status=400)

    return JsonResponse({"error": "GET method not allowed"}, status=405)
