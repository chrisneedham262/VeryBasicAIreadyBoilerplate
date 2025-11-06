from django.contrib import admin
from .models import User, UserProfile


class UserProfileAdmin(admin.ModelAdmin):
    list_display = ['user', 'phone_number', 'countries']
    search_fields = ['user__username', 'user__email', 'phone_number']
    list_filter = ['countries']


admin.site.register(User)
admin.site.register(UserProfile, UserProfileAdmin)
