import type { Trip } from '../types/trip';
import './TripCard.css';

interface TripCardProps {
    trip: Trip
}

export function TripCard({ trip }: TripCardProps) {
    return (
        <>
            <p>{trip.name}</p>
            <p>{trip.start_date} to {trip.end_date}</p>
            <p>{trip.country}</p>
        </>
    );
}