import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import type { Trip } from '../types/trip';
import { TripCard } from '../components/TripCard';
import { AddTripForm } from '../components/AddTripForm';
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

    function handleTripDeleted(deletedTripId: number) {
        setTrips(prev => prev.filter(trip => trip.id !== deletedTripId));
    }

    function handleAddTrip() {
        setShowAddTripForm(prev => !prev);
    }

    return (
        <div className="trips-container">
            <button onClick={handleAddTrip} className="add-trip-button">Add trip</button>
            {showAddTripForm && (
                <div>
                    <AddTripForm onTripCreated={handleTripCreated}/>
                </div>)}
            {trips.map((trip) => {
                return (
                    <TripCard key={trip.id} trip={trip} onTripDeleted={handleTripDeleted}/>
                )
            })}
        </div>
    );
};