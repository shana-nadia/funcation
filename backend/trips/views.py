from rest_framework import viewsets
from trips.serializers import TripSerializer
from trips.models import Trip

# Create your views here.
class TripViewSet(viewsets.ModelViewSet):
    queryset = Trip.objects.all()
    serializer_class = TripSerializer


