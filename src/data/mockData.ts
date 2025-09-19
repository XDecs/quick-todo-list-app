export interface Activity {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  estimatedTime: number; // in minutes
  completed: boolean;
  dueDate?: string;
  completedDate?: string;
  assignedTo?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  time?: string;
  activityId: string;
  completed: boolean;
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Clean the kitchen',
    description: 'Wash dishes, wipe counters, and sweep the floor',
    category: 'Household',
    priority: 'high',
    estimatedTime: 30,
    completed: false,
    dueDate: '2024-01-15',
    assignedTo: 'Demo User',
  },
  {
    id: '2',
    title: 'Do laundry',
    description: 'Wash, dry, and fold clothes',
    category: 'Household',
    priority: 'medium',
    estimatedTime: 60,
    completed: false,
    dueDate: '2024-01-16',
    assignedTo: 'Demo User',
  },
  {
    id: '3',
    title: 'Grocery shopping',
    description: 'Buy groceries for the week',
    category: 'Shopping',
    priority: 'high',
    estimatedTime: 45,
    completed: true,
    dueDate: '2024-01-14',
    completedDate: '2024-01-14',
    assignedTo: 'Demo User',
  },
  {
    id: '4',
    title: 'Water plants',
    description: 'Water all indoor plants',
    category: 'Garden',
    priority: 'low',
    estimatedTime: 15,
    completed: false,
    dueDate: '2024-01-17',
    assignedTo: 'Demo User',
  },
  {
    id: '5',
    title: 'Vacuum living room',
    description: 'Vacuum the living room carpet',
    category: 'Household',
    priority: 'medium',
    estimatedTime: 20,
    completed: true,
    dueDate: '2024-01-13',
    completedDate: '2024-01-13',
    assignedTo: 'Demo User',
  },
  {
    id: '6',
    title: 'Organize closet',
    description: 'Sort and organize bedroom closet',
    category: 'Organization',
    priority: 'low',
    estimatedTime: 90,
    completed: false,
    dueDate: '2024-01-20',
    assignedTo: 'Demo User',
  },
];

export const mockCalendarEvents: CalendarEvent[] = [
  {
    id: '1',
    title: 'Clean kitchen',
    date: '2024-01-15',
    time: '09:00',
    activityId: '1',
    completed: false,
  },
  {
    id: '2',
    title: 'Do laundry',
    date: '2024-01-16',
    time: '14:00',
    activityId: '2',
    completed: false,
  },
  {
    id: '3',
    title: 'Grocery shopping',
    date: '2024-01-14',
    time: '10:00',
    activityId: '3',
    completed: true,
  },
  {
    id: '4',
    title: 'Water plants',
    date: '2024-01-17',
    time: '08:00',
    activityId: '4',
    completed: false,
  },
  {
    id: '5',
    title: 'Vacuum living room',
    date: '2024-01-13',
    time: '16:00',
    activityId: '5',
    completed: true,
  },
];
