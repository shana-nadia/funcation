from rest_framework import serializers
from trips.models import Trip, Itinerary, Activity

class TripSerializer(serializers.ModelSerializer):
    class Meta:
        model = Trip
        fields = ["id", "name", "country", "start_date", "end_date"]


class ItinerarySerializer(serializers.ModelSerializer):
    class Meta:
        model = Itinerary
        fields = ["id", "trip", "date", "name"]

class ActivitySerializer(serializers.ModelSerializer):
    class Meta:
        model = Activity
        fields = ["id", "itinerary", "picture", "name", "start_time", "end_time"]

