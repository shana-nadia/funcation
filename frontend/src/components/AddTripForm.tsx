import type { SubmitEvent } from 'react';
import type { Trip } from '../types/trip';
import { API_BASE_URL } from '../config';
import './AddTripForm.css';

interface AddTripFormProps {
    onTripCreated: (trip: Trip) => void;
}

export function AddTripForm({ onTripCreated }: AddTripFormProps) {
    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        try {
            const formData = new FormData(event.currentTarget);

            const tripData = Object.fromEntries(formData.entries());

            const response = await fetch(`${API_BASE_URL}/api/trips/`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(tripData),
            });

            if (!response.ok) {
                throw new Error(`Failed to create trip: ${response.status}`);
            }

            const createdTrip = await response.json();
            onTripCreated(createdTrip);
        } catch (error) {
            console.error('Error creating trips:', error);
        }
    }

    return (
        <form className="add-trip-form" onSubmit={handleSubmit}>
            <label htmlFor="trip-name">Trip name</label>
            <input id="trip-name" name="name" type="text" placeholder="Enter trip name" required />
            <label htmlFor="start-date">Start Date</label>
            <input id="start-date" name="start_date" type="date" required />
            <label htmlFor="end-date">End Date</label>
            <input id="end-date" name="end_date" type="date" required />
            <label htmlFor="country">Country of visit</label>
            <select id="country" name="country" required>
                <option value="">Select a country</option>
                <option value="Japan">Japan</option>
                <option value="China">China</option>
                <option value="Indonesia">Indonesia</option>
            </select>
            <button type="submit" className="create-trip-button">Create Trip</button>
        </form>
    );
}