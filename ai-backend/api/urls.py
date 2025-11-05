from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MoodEntryViewSet, JournalEntryViewSet
from .views import ChatWithAIView, register_user, login_user, get_user, ChatHistoryView, TipsView, MotivationView, mood_analytics, journal_analytics, generate_tips

router = DefaultRouter()
router.register('moods', MoodEntryViewSet)
router.register('journals', JournalEntryViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('auth/register/', register_user, name='register'),
    path('auth/login/', login_user, name='login'),
    path('auth/user/', get_user, name='get-user'),
    path('chat/', ChatWithAIView.as_view(), name='chat-with-ai'),
    path('chat/history/', ChatHistoryView.as_view(), name='chat-history'),
    path('analytics/mood/', mood_analytics, name='mood-analytics'),
    path('analytics/journal/', journal_analytics, name='journal-analytics'),
    path('tips/', TipsView.as_view(), name='tips'),
    path('tips/generate/', generate_tips, name='generate-tips'),
    path('motivation/', MotivationView.as_view(), name='motivation'),
]
