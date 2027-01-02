import { useState } from 'react';
import { Link } from 'react-router';
import type { Trip } from '../types/trip';
import { API_BASE_URL } from '../config';
import { TripForm } from './TripForm';
import { formatDateRange } from '../utils/date';
import './TripCard.css';

interface TripCardProps {
    trip: Trip;
    onTripDeleted: (tripId: number) => void;
    onTripSaved: (trip: Trip) => void;
}

export function TripCard({ trip, onTripDeleted, onTripSaved }: TripCardProps) {
    const [showMenu, setShowMenu] = useState(false);
    const [showEditTripForm, setShowEditTripForm] = useState(false);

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

    function toggleShowMenu() {
        setShowMenu(prev => !prev);
    }

    function openEditTripForm() {
        setShowMenu(false);
        setShowEditTripForm(prev => !prev);
    }

    function handleTripSaved(savedTrip: Trip) {
        onTripSaved(savedTrip);
        setShowMenu(false);
        setShowEditTripForm(false);
    }

    return (
        <div className="trip-card">
            <div className="trip-menu-button-container">
                <button onClick={toggleShowMenu} className="trip-menu-button">⋮</button>
                {showMenu && (
                    <div className="trip-menu">
                        <button className="edit-trip-button" onClick={openEditTripForm}>Edit Trip</button>
                        <button className="delete-trip-button" onClick={handleDeleteTrip}>Delete Trip</button>
                    </div>
                )}
            </div>
            {showEditTripForm && <TripForm trip={trip} onTripSaved={handleTripSaved} />}
            {!showEditTripForm && (
                <div className="trip-info">
                    <Link to={`/trips/${trip.id}`} className="trip-name">{trip.name}</Link>
                    <p>{formatDateRange(trip.start_date, trip.end_date)}</p>
                    <p>{trip.country}</p>
                </div>
            )}
        </div>
    );
}