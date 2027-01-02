import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import type { Trip } from '../types/trip';
import { TripCard } from '../components/TripCard';
import { TripForm } from '../components/TripForm';
import './HomePage.css';

export function HomePage() {
    const [trips, setTrips] = useState<Trip[]>([]);
    const [showAddTripForm, setShowAddTripForm] = useState(false);

    useEffect(() => {
        async function fetchTrips() {
            try {
                const response = await fetch(`${API_BASE_URL}/api/trips/`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch trips: ${response.status}`);
                }

                const data = await response.json();

                setTrips(data);
            } catch (error) {
                console.error('Error fetching trips:', error);
            }
        }

        fetchTrips();
    }, []);

    function handleTripCreated(createdTrip: Trip) {
        setTrips(prev => [...prev, createdTrip]);
        setShowAddTripForm(false);
    }

    function handleTripEdited(editedTrip: Trip) {
        setTrips(prev => 
            prev.map(trip => 
                trip.id === editedTrip.id ? editedTrip : trip
            )
        );
    }

    function handleTripDeleted(deletedTripId: number) {
        setTrips(prev => prev.filter(trip => trip.id !== deletedTripId));
    }

    function toggleAddTrip() {
        setShowAddTripForm(prev => !prev);
    }

    return (
        <div className="trips-container">
            <button onClick={toggleAddTrip} className="add-trip-button">Add trip +</button>
            {showAddTripForm && (
                <div>
                    <TripForm onTripSaved={handleTripCreated}/>
                </div>)}
            {trips.map((trip) => {
                return (
                    <TripCard 
                        key={trip.id}
                        trip={trip}
                        onTripDeleted={handleTripDeleted}
                        onTripSaved={handleTripEdited}
                    />
                )
            })}
        </div>
    );
};