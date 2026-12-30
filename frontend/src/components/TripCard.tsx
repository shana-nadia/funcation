import { useState } from 'react';
import type { Trip } from '../types/trip';
import { API_BASE_URL } from '../config';
import './TripCard.css';

interface TripCardProps {
    trip: Trip;
    onTripDeleted: (tripId: number) => void;
}

export function TripCard({ trip, onTripDeleted }: TripCardProps) {
    const [showMenu, setShowMenu] = useState(false);

    async function handleEditTrip() {
        try {
            const response = await fetch(`${API_BASE_URL}/api/trips/${trip.id}/`, {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                body: "",
            });
            
            if (!response.ok) {
                throw new Error(`Failed to edit trip: ${response.status}`);
            }

            const editedTrip = await response.json();
            return editedTrip;
        } catch (error) {
            console.error("Error editing trip:", error);
        }
    }

    async function handleDeleteTrip() {
        if (!window.confirm(
                `Are you sure you want to delete "${trip.name}"? This cannot be undone.`
            )) {
            setShowMenu(false);
            return;
        }

        try {
            const response = await fetch(`${API_BASE_URL}/api/trips/${trip.id}/`, {
                method: "DELETE",
            });

            if (!response.ok) {
                throw new Error(`Failed to delete trip: ${response.status}`);
            }

            onTripDeleted(trip.id);
        } catch (error) {
            console.error("Error deleting trip:", error);
        }
    }

    function handleShowMenu() {
        setShowMenu(prev => !prev);
    }

    return (
        <div className="trip-card">
            <div className="trip-menu-button-container">
                <button onClick={handleShowMenu} className="trip-menu-button">⋮</button>
            </div>
            {showMenu && (
                <div className="trip-menu">
                    <button className="edit-trip-button" onClick={handleEditTrip}>Edit Trip</button>
                    <button className="delete-trip-button" onClick={handleDeleteTrip}>Delete Trip</button>
                </div>
            )}
            <p>{trip.name}</p>
            <p>{trip.start_date} to {trip.end_date}</p>
            <p>{trip.country}</p>
        </div>
    );
}