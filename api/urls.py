from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import MoodEntryViewSet, JournalEntryViewSet
from .views import ChatWithAIView

router = DefaultRouter()
router.register('moods', MoodEntryViewSet)
router.register('journals', JournalEntryViewSet)

urlpatterns = [
    path('', include(router.urls)),
    path('chat/', ChatWithAIView.as_view(), name='chat-with-ai'),
]
