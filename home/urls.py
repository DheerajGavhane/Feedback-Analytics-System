#home/urls.py
'''
from django.contrib import admin
from django.urls import path,include
from home import views   
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', views.loginuser, name='loginuser'),
    path('logout/', views.logoutuser, name='logoutuser'),
    path('student/', include('student_panel.urls')),
    path('teacher_profile/', views.teacher_profile, name='teacher_profile'),
    #path('admin_profile/', views.admin_profile, name='admin_profile'),
    path('get_token/', obtain_auth_token, name='get_token'),
    path('get_token/', views.get_token, name='get_token'),

]
'''
from django.urls import path, include
from home import views
from rest_framework.authtoken.views import obtain_auth_token

urlpatterns = [
    path('', views.index, name='index'),
    path('login/', views.loginuser, name='loginuser'),
    path('logout/', views.logoutuser, name='logoutuser'),
    path('student/', include('student_panel.urls')),
    path('teacher_profile/', views.teacher_profile, name='teacher_profile'),
    path('get_token/', obtain_auth_token, name='get_token'),
    path('get_token/', views.get_token, name='get_token'),
]
