export interface Client {
  id: string;
  name: string;
  email: string;
  company: string;
  status: 'prospect' | 'rendez-vous' | 'closing' | 'abonnement';
  createdAt: string;
  lastContact: string;
  value: number;
}

export interface PipelineStats {
  name: string;
  value: number;
  color: string;
}

export interface RevenueData {
  month: string;
  revenue: number;
}

export interface Activity {
  id: string;
  type: 'email' | 'call' | 'meeting' | 'task';
  title: string;
  date: string;
  client: string;
  status: 'completed' | 'pending' | 'scheduled';
}

export interface Task {
  id: string;
  title: string;
  dueDate: string;
  priority: 'high' | 'medium' | 'low';
  status: 'completed' | 'pending';
}

export interface NotificationItem {
  id: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'warning' | 'success';
}
