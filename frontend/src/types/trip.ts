export interface Trip {
    id: number;
    name: string;
    country: string;
    start_date: string;
    end_date: string;
};

export interface Itinerary {
    id: number;
    trip: number;
    date: string;
    name: string;
};

export interface Activity {
    id: number;
    itinerary: number;
    picture: string;
    name: string;
    country: string;
    start_date: string;
    end_date: string;
};