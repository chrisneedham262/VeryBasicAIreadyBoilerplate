from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from django.contrib.auth import get_user_model
from django.contrib.auth.hashers import make_password
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer, TokenRefreshSerializer

User = get_user_model()


class SignUpSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, validators=[validate_password])
    
    class Meta:
        model = User
        fields = ('email', 'first_name', 'last_name', 'password', 'is_customer')
    
    def validate_email(self, value):
        if User.objects.filter(email=value).exists():
            raise serializers.ValidationError("A user with this email already exists.")
        return value
    
    def create(self, validated_data):
        password = validated_data.pop('password')
        validated_data['password'] = make_password(password)
        validated_data['username'] = validated_data['email']
        user = User.objects.create(**validated_data)
        return user


class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
   """Custom serializer to accept email instead of username"""


   def validate(self, attrs):
       email = attrs.get("email")
       password = attrs.get("password")
       user = None
       # Check if user exists by email
       user = User.objects.filter(email=email).first()
       # If no user is found, raise validation error
       if user is None:
           raise serializers.ValidationError(
               "No active account found with the given credentials"
           )
       # Check if the password is correct
       if not user.check_password(password):
           raise serializers.ValidationError("Incorrect password")
       # Set email as username for parent validation
       attrs["email"] = user.email
       return super().validate(attrs)

class CustomTokenRefreshSerializer(TokenRefreshSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        return data


class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ('id', 'email', 'first_name', 'last_name', 'is_customer', 'is_staff')

