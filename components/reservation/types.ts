export interface ReservationData {
  name: string;
  phone: string;
  location: string;
  date: string;
  time: string;
  guests: string;
  seating?: string;
  notes?: string;
}

export const LOCATION_OPTIONS = ["Abu Dhabi — Lulu Island"];

export const TIME_SLOTS = [
  "12:00 PM",
  "12:30 PM",
  "1:00 PM",
  "1:30 PM",
  "2:00 PM",
  "6:00 PM",
  "6:30 PM",
  "7:00 PM",
  "7:30 PM",
  "8:00 PM",
  "8:30 PM",
  "9:00 PM",
  "9:30 PM",
  "10:00 PM",
];

export const GUEST_OPTIONS = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4 Guests",
  "5 Guests",
  "6 Guests",
  "7 Guests",
  "8 Guests",
  "10+ Guests (Group)",
];
