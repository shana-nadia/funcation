import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../config';
import type { Trip } from '../types/trip';
import { TripCard } from '../components/TripCard';
import './HomePage.css';

export function HomePage() {
    const [trips, setTrips] = useState<Trip[]>([]);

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

    return (
        <>
            <button>Add trip</button>
            {trips.map((trip) => {
                return (
                    <TripCard key={trip.id} trip={trip}/>
                )
            })}
        </>
    );
};