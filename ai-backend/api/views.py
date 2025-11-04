from rest_framework import viewsets, permissions, generics, status
from rest_framework.response import Response
from rest_framework.decorators import api_view, permission_classes
from rest_framework_simplejwt.tokens import RefreshToken
from django.db.models import Count
from .models import MoodEntry, JournalEntry, ChatMessage
from .serializers import MoodEntrySerializer, JournalEntrySerializer, ChatMessageSerializer, RegisterSerializer, LoginSerializer
import google.generativeai as genai
from django.conf import settings

class MoodEntryViewSet(viewsets.ModelViewSet):
    queryset = MoodEntry.objects.all()
    serializer_class = MoodEntrySerializer
    permission_classes = [permissions.IsAuthenticated]
    ordering = ['-date']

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

@api_view(['POST'])
@permission_classes([])  # Allow unauthenticated access for registration
def register_user(request):
    if request.method == 'POST':
        serializer = RegisterSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.save()
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': serializer.data,
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            }, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['POST'])
def login_user(request):
    if request.method == 'POST':
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user = serializer.validated_data
            refresh = RefreshToken.for_user(user)
            return Response({
                'user': {
                    'id': user.id,
                    'username': user.username,
                    'email': user.email,
                },
                'tokens': {
                    'refresh': str(refresh),
                    'access': str(refresh.access_token),
                }
            }, status=status.HTTP_200_OK)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def get_user(request):
    user = request.user
    return Response({
        'id': user.id,
        'username': user.username,
        'email': user.email,
    })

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

        # call Gemini AI with updated API
        try:
            model = genai.GenerativeModel('gemini-pro')
            response = model.generate_content(user_message)
            assistant_text = response.text
        except Exception as e:
            assistant_text = "Sorry, I'm having trouble generating a response."

        # save assistant message
        assistant_msg = ChatMessage.objects.create(user=user, sender='assistant', message=assistant_text)

        # No analytics update since Analytics model removed

        return Response({
            'user_message': user_msg.message,
            'assistant_message': assistant_msg.message
        }, status=status.HTTP_201_CREATED)

class ChatHistoryView(generics.ListAPIView):
    serializer_class = ChatMessageSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        return ChatMessage.objects.filter(user=self.request.user).order_by('created_at')

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def mood_analytics(request):
    user = request.user
    moods = MoodEntry.objects.filter(user=user)
    mood_counts = moods.values('mood').annotate(count=Count('mood'))
    total_entries = moods.count()
    most_common_mood = None
    if mood_counts:
        most_common_mood = max(mood_counts, key=lambda x: x['count'])['mood']

    return Response({
        'mood_counts': list(mood_counts),
        'total_entries': total_entries,
        'most_common_mood': most_common_mood
    }, status=status.HTTP_200_OK)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def journal_analytics(request):
    user = request.user
    journals = JournalEntry.objects.filter(user=user)
    total_entries = journals.count()

    # Calculate average length
    if total_entries > 0:
        total_length = sum(len(journal.content) for journal in journals)
        average_length = total_length / total_entries
    else:
        average_length = 0

    # Find most active day (simplified - just count by date)
    from django.db.models.functions import TruncDate
    most_active_day = journals.annotate(date=TruncDate('created_at')).values('date').annotate(count=Count('id')).order_by('-count').first()

    return Response({
        'total_entries': total_entries,
        'average_length': average_length,
        'most_active_day': most_active_day['date'] if most_active_day else None
    }, status=status.HTTP_200_OK)

@api_view(['POST'])
@permission_classes([permissions.IsAuthenticated])
def generate_tips(request):
    user = request.user
    mood = request.data.get('mood', 'neutral')
    try:
        model = genai.GenerativeModel('gemini-pro')
        prompt = f"Provide 3 short, empathetic stress management tips for someone feeling {mood}."
        response = model.generate_content(prompt)
        tips = response.text
    except Exception as e:
        tips = "Take deep breaths, go for a walk, and talk to a friend."
    return Response({'tips': tips}, status=status.HTTP_200_OK)

class TipsView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        tips = [
            "Take deep breaths when feeling stressed.",
            "Practice mindfulness for 5 minutes daily.",
            "Stay hydrated and eat balanced meals.",
            "Get regular exercise to boost your mood.",
            "Talk to a friend or loved one about your feelings."
        ]
        return Response({'tips': tips})

class MotivationView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request, *args, **kwargs):
        motivations = [
            "You are stronger than you think.",
            "Every day is a new opportunity.",
            "Progress, not perfection.",
            "Believe in yourself.",
            "You've got this!"
        ]
        return Response({'motivations': motivations})
