import type { SubmitEvent } from 'react';
import type { Trip } from '../types/trip';
import { API_BASE_URL } from '../config';
import './TripForm.css';

interface TripFormProps {
    trip?: Trip;
    onTripSaved: (trip: Trip) => void;
}

export function TripForm({ trip, onTripSaved }: TripFormProps) {
    const isEditing = trip !== undefined;

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        const url = isEditing
            ? `${API_BASE_URL}/api/trips/${trip.id}/`
            : `${API_BASE_URL}/api/trips/`;

        try {
            const formData = new FormData(event.currentTarget);

            const tripData = Object.fromEntries(formData.entries());

            const response = await fetch(url, {
                method: isEditing ? "PATCH" : "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(tripData),
            });

            if (!response.ok) {
                throw new Error(`Failed to save trip: ${response.status} `);
            }

            const savedTrip = await response.json();
            onTripSaved(savedTrip);
        } catch (error) {
            console.error('Error saving trips', error);
        }
    }

    return (
        <form className="trip-form" onSubmit={handleSubmit}>
            <label htmlFor="trip-name">Trip name</label>
            <input 
                id="trip-name"
                name="name"
                type="text"
                placeholder="Enter trip name"
                defaultValue={trip?.name ?? ""}
                required 
            />
            <label htmlFor="start-date">Start Date</label>
            <input 
                id="start-date" 
                name="start_date" 
                type="date" 
                defaultValue={trip?.start_date ?? ""}
                required 
            />
            <label htmlFor="end-date">End Date</label>
            <input 
                id="end-date"
                name="end_date"
                type="date"
                defaultValue={trip?.end_date ?? ""}
                required 
            />
            <label htmlFor="country">Country of visit</label>
            <select 
                id="country"
                name="country"
                defaultValue={trip?.country ?? ""}
                required
            >
                <option value="">Select a country</option>
                <option value="Japan">Japan</option>
                <option value="China">China</option>
                <option value="Indonesia">Indonesia</option>
            </select>
            <button 
                type="submit" 
                className="create-trip-button"
            >
                {isEditing ? "Save Changes" : "Create Trip"}
            </button>
        </form>
    );
}