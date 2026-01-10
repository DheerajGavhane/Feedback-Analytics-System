#feedback/urls.py
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('home.urls')),  # Home app routes
    path('admin_panel/', include('admin_panel.urls')),  # Admin panel (not APIs)
    path('api/admin/', include('admin_panel.api_urls')),  # Admin API routes
    path('api/student/', include('student_panel.api_urls')),  # Student API routes
    path('api/teacher/', include('teacher_panel.urls')),
]

