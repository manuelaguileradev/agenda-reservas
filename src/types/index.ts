export type BookingStatus = "pending" | "confirmed" | "cancelled"

export interface Service {
    id: number;
    name: string;
    price: number;
    durationMinutes: number;
    description?: string;
}

export interface Booking {
    id: number;
    serviceId: number;
    date: string;
    time: string;
    customerName: string;
    customerPhone: string;
    email: string;
    status: BookingStatus;
}

