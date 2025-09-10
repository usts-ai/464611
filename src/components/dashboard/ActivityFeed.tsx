import React from 'react';
import { motion } from 'framer-motion';
import { Activity } from '../../types';

interface ActivityFeedProps {
  activities: Activity[];
  title: string;
}

const activityIcons = {
  'email': '✉️',
  'call': '📞',
  'meeting': '🗓️',
  'task': '✅'
};

const statusColors = {
  'completed': 'bg-green-100 text-green-800',
  'pending': 'bg-yellow-100 text-yellow-800',
  'scheduled': 'bg-blue-100 text-blue-800'
};

const ActivityFeed: React.FC<ActivityFeedProps> = ({ activities, title }) => {
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
    >
      <div className="p-4 border-b border-gray-100 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-gray-800">{title}</h2>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="text-sm text-blue-600 hover:text-blue-800"
        >
          Voir toutes
        </motion.button>
      </div>
      <div className="p-4 max-h-96 overflow-auto">
        <ul className="space-y-4">
          {activities.map((activity, index) => (
            <motion.li 
              key={activity.id}
              className="flex space-x-3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 * index }}
            >
              <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-xl ${activity.type === 'email' ? 'bg-blue-100' : activity.type === 'call' ? 'bg-green-100' : activity.type === 'meeting' ? 'bg-purple-100' : 'bg-yellow-100'}`}>
                {activityIcons[activity.type]}
              </div>
              <div className="flex-1 min-w-0 pt-1">
                <p className="text-sm font-medium text-gray-900">
                  {activity.title}
                </p>
                <div className="flex mt-1 text-xs text-gray-500">
                  <p>Client: {activity.client}</p>
                  <span className="mx-2">•</span>
                  <p>{new Date(activity.date).toLocaleString('fr-FR', { 
                    day: 'numeric', 
                    month: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                  })}</p>
                </div>
              </div>
              <div className="flex-shrink-0 self-center">
                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[activity.status]}`}>
                  {activity.status === 'completed' ? 'Terminé' : 
                   activity.status === 'pending' ? 'En attente' : 'Programmé'}
                </span>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="bg-gray-50 px-4 py-3 border-t border-gray-100">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full py-2 flex items-center justify-center text-sm text-blue-600 hover:text-blue-800"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Ajouter une activité
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ActivityFeed;
