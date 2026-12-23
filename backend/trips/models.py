from django.db import models

# Create your models here.

class Trip(models.Model):
    name = models.CharField(max_length=200)
    country = models.CharField(max_length=200)
    start_date = models.DateField()
    end_date = models.DateField()


class Itinerary(models.Model):
    trip = models.ForeignKey(Trip, on_delete=models.CASCADE, related_name="itineraries")
    date = models.DateField()
    name = models.CharField(max_length=200)


class Activity(models.Model):
    itinerary = models.ForeignKey(Itinerary, on_delete=models.CASCADE, related_name="activities")
    picture = models.URLField(blank=True)
    name = models.CharField(max_length=500)
    start_time = models.TimeField()
    end_time = models.TimeField()


