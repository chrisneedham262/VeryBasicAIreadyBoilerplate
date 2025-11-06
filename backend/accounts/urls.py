from django.urls import path
from .views import customerRegister, CustomTokenObtainPairView, CustomTokenRefreshView, currentUser

app_name = 'accounts'

urlpatterns = [
    path('register/', customerRegister.as_view(), name='register'),
    path('login/', CustomTokenObtainPairView.as_view(), name='login'),
    path('token/refresh/', CustomTokenRefreshView.as_view(), name='token_refresh'),
    path('current-user/', currentUser.as_view(), name='current_user'),
]

