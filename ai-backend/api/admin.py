from django.contrib import admin
from .models import MoodEntry, JournalEntry, ChatMessage

@admin.register(MoodEntry)
class MoodEntryAdmin(admin.ModelAdmin):
    list_display = ('user', 'mood', 'date')
    list_filter = ('mood', 'date')
    search_fields = ('user__username',)

@admin.register(JournalEntry)
class JournalEntryAdmin(admin.ModelAdmin):
    list_display = ('user', 'created_at')
    search_fields = ('user__username', 'content')

@admin.register(ChatMessage)
class ChatMessageAdmin(admin.ModelAdmin):
    list_display = ('user', 'sender', 'created_at')
    list_filter = ('sender', 'created_at')
    search_fields = ('user__username', 'message')

