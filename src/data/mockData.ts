import { Client, PipelineStats, RevenueData, Activity, Task, NotificationItem } from '../types';

export const clients: Client[] = [
  {
    id: '1',
    name: 'Thomas Durand',
    email: 'thomas.durand@entreprise.fr',
    company: 'TechSolutions SA',
    status: 'prospect',
    createdAt: '2025-08-15',
    lastContact: '2025-09-08',
    value: 2500
  },
  {
    id: '2',
    name: 'Marie Laurent',
    email: 'marie.laurent@digitech.com',
    company: 'DigiTech',
    status: 'rendez-vous',
    createdAt: '2025-08-20',
    lastContact: '2025-09-09',
    value: 5000
  },
  {
    id: '3',
    name: 'Julien Petit',
    email: 'j.petit@innovatech.fr',
    company: 'InnovaTech',
    status: 'closing',
    createdAt: '2025-08-10',
    lastContact: '2025-09-07',
    value: 7500
  },
  {
    id: '4',
    name: 'Sophie Moreau',
    email: 'sophie@startupexpress.fr',
    company: 'Startup Express',
    status: 'abonnement',
    createdAt: '2025-07-25',
    lastContact: '2025-09-05',
    value: 10000
  },
  {
    id: '5',
    name: 'Pierre Dubois',
    email: 'pierre.dubois@techinnovate.fr',
    company: 'Tech Innovate',
    status: 'prospect',
    createdAt: '2025-09-01',
    lastContact: '2025-09-08',
    value: 3500
  },
  {
    id: '6',
    name: 'Claire Lefebvre',
    email: 'claire@futurenow.fr',
    company: 'Future Now',
    status: 'rendez-vous',
    createdAt: '2025-08-28',
    lastContact: '2025-09-09',
    value: 6000
  }
];

export const pipelineStats: PipelineStats[] = [
  { name: 'Prospects', value: 45, color: '#007BFF' },
  { name: 'Rendez-vous', value: 28, color: '#40E0D0' },
  { name: 'Closing', value: 15, color: '#7B1FA2' },
  { name: 'Abonnements', value: 22, color: '#00C9FF' }
];

export const revenueData: RevenueData[] = [
  { month: 'Jan', revenue: 15000 },
  { month: 'Fév', revenue: 18000 },
  { month: 'Mar', revenue: 22000 },
  { month: 'Avr', revenue: 25000 },
  { month: 'Mai', revenue: 27000 },
  { month: 'Juin', revenue: 32000 },
  { month: 'Juil', revenue: 38000 },
  { month: 'Août', revenue: 41000 },
  { month: 'Sep', revenue: 45000 }
];

export const recentActivities: Activity[] = [
  {
    id: '1',
    type: 'email',
    title: 'Email de suivi envoyé à TechSolutions',
    date: '2025-09-10T10:30:00',
    client: 'Thomas Durand',
    status: 'completed'
  },
  {
    id: '2',
    type: 'meeting',
    title: 'Réunion de présentation avec DigiTech',
    date: '2025-09-10T14:00:00',
    client: 'Marie Laurent',
    status: 'scheduled'
  },
  {
    id: '3',
    type: 'call',
    title: 'Appel de closing avec InnovaTech',
    date: '2025-09-11T11:00:00',
    client: 'Julien Petit',
    status: 'pending'
  },
  {
    id: '4',
    type: 'task',
    title: 'Préparation du contrat d\'abonnement',
    date: '2025-09-12T09:00:00',
    client: 'Sophie Moreau',
    status: 'pending'
  }
];

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Relance des prospects inactifs',
    dueDate: '2025-09-11',
    priority: 'high',
    status: 'pending'
  },
  {
    id: '2',
    title: 'Mise à jour des fiches clients',
    dueDate: '2025-09-12',
    priority: 'medium',
    status: 'pending'
  },
  {
    id: '3',
    title: 'Préparation de la campagne email',
    dueDate: '2025-09-15',
    priority: 'high',
    status: 'pending'
  },
  {
    id: '4',
    title: 'Analyse des performances mensuelles',
    dueDate: '2025-09-30',
    priority: 'medium',
    status: 'pending'
  }
];

export const notifications: NotificationItem[] = [
  {
    id: '1',
    message: 'Nouveau prospect ajouté : Tech Innovate',
    time: '2025-09-10T08:45:00',
    read: false,
    type: 'info'
  },
  {
    id: '2',
    message: 'Réunion confirmée avec Marie Laurent',
    time: '2025-09-10T09:15:00',
    read: false,
    type: 'success'
  },
  {
    id: '3',
    message: 'Échéance de tâche : Relance des prospects inactifs',
    time: '2025-09-09T16:30:00',
    read: true,
    type: 'warning'
  }
];

export const conversionStats = {
  'Prospects convertis': '68%',
  'Taux de réunions': '85%',
  'Taux de closing': '72%',
  'Renouvellement': '91%'
};

export const topIntegrations = [
  { name: 'Calendly', status: 'Connecté', icon: '📅' },
  { name: 'Mailerlite', status: 'Connecté', icon: '✉️' },
  { name: 'Pennylane', status: 'Connecté', icon: '💰' },
  { name: 'Zapier', status: 'Connecté', icon: '🔄' }
];
