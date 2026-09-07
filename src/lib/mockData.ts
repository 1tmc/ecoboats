export type Location = 'Zandhoek' | 'Borneosteiger' | 'Westerpark' | 'Kantoor' | 'All Locations';
export type UserRole = 'crew' | 'operations' | 'management';

export interface Booking {
  id: string;
  customerName: string;
  location: Location;
  startTime: string;
  endTime: string;
  duration: string;
  peopleCount: number;
  amount: number;
  status: 'ready' | 'active' | 'completed';
  isOnline: boolean;
  boatNumber?: string;
  lateNotice?: string;
}

export const MOCK_BOOKINGS: Booking[] = [
  {
    id: '1',
    customerName: 'Pavel Skalin',
    location: 'Zandhoek',
    startTime: '14:00',
    endTime: '16:00',
    duration: '2 hours',
    peopleCount: 2,
    amount: 105.40,
    status: 'ready',
    isOnline: true,
    lateNotice: 'Late by 34 min',
  },
  {
    id: '2',
    customerName: 'David Iannella',
    location: 'Zandhoek',
    startTime: '14:30',
    endTime: '16:30',
    duration: '2 hours',
    peopleCount: 6,
    amount: 116.20,
    status: 'ready',
    isOnline: true,
    lateNotice: 'Late by 4 min',
  },
  {
    id: '3',
    customerName: 'Birgit Bahr',
    location: 'Borneosteiger',
    startTime: '10:00',
    endTime: '13:00',
    duration: '3 hours',
    peopleCount: 2,
    amount: 155.40,
    status: 'active',
    isOnline: true,
    boatNumber: 'Boat #1',
    lateNotice: 'Late by 94 min',
  },
];