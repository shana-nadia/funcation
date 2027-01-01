import { useState, useEffect } from 'react';
import { useParams } from 'react-router';
import type { Trip } from '../types/trip';
import { API_BASE_URL } from '../config';
import './TripDetailPage.css';

export function TripDetailPage() {
    const { id } = useParams();

    const [trip, setTrip] = useState<Trip | null>(null);

    useEffect(() => {
        async function fetchTrip() {
            if (!id) return;
            try {
                const response = await fetch(`${API_BASE_URL}/api/trips/${id}/`);

                if (!response.ok) {
                    throw new Error(`Failed to fetch trip: ${response.status}`);
                }

                const fetchedTrip = await response.json();
                setTrip(fetchedTrip);
            } catch (error) {
                console.error("Error fetching trip", error);
            }
        }

        fetchTrip();
    }, [id]);

    return (
        <h1>{trip?.name}</h1>
    );
}