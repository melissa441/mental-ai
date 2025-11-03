from rest_framework import viewsets, permissions
from .models import MoodEntry, JournalEntry
from .serializers import MoodEntrySerializer, JournalEntrySerializer
import google.generativeai as genai
from django.conf import settings
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from .models import ChatMessage
from .serializers import ChatMessageSerializer

class MoodEntryViewSet(viewsets.ModelViewSet):
    queryset = MoodEntry.objects.all()
    serializer_class = MoodEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return MoodEntry.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class JournalEntryViewSet(viewsets.ModelViewSet):
    queryset = JournalEntry.objects.all()
    serializer_class = JournalEntrySerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return JournalEntry.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

genai.configure(api_key=settings.GEMINI_API_KEY)

class ChatWithAIView(generics.CreateAPIView):
    serializer_class = ChatMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def create(self, request, *args, **kwargs):
        user = request.user
        user_message = request.data.get('message')
        if not user_message:
            return Response({'detail': 'Message is required.'}, status=status.HTTP_400_BAD_REQUEST)

        # save user message
        user_msg = ChatMessage.objects.create(user=user, sender='user', message=user_message)

        # call Gemini AI
        try:
            response = genai.chat.create(
                model="gemini-pro",
                messages=[
                    {"author": "user", "content": [{"type": "text", "text": user_message}]}
                ],
            )
            assistant_text = response.choices[0].message["content"][0]["text"]
        except Exception as e:
            assistant_text = "Sorry, I'm having trouble generating a response."

        # save assistant message
        assistant_msg = ChatMessage.objects.create(user=user, sender='assistant', message=assistant_text)

        return Response({
            'user_message': user_msg.message,
            'assistant_message': assistant_msg.message
        }, status=status.HTTP_201_CREATED)