# Backend Improvements TODO

- [ ] Update requirements.txt: Add djangorestframework-simplejwt
- [ ] Update backend/settings.py: Add JWT authentication, restrict CORS, move API key to env
- [ ] Update api/serializers.py: Add UserSerializer for authentication
- [ ] Update api/views.py: Fix Gemini API integration to use GenerativeModel, add analytics views (mood trends, journal stats), add tips/motivation view
- [ ] Update api/urls.py: Add authentication routes (register, login), analytics routes, tips route
- [ ] Update api/admin.py: Register ChatMessage model
- [ ] Create .env file with GEMINI_API_KEY if not exists
- [ ] Run migrations if needed
- [ ] Test endpoints
