import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Task } from '../../types';

interface TasksListProps {
  tasks: Task[];
  title: string;
}

const priorityColors = {
  'high': 'bg-red-100 text-red-800 border-red-200',
  'medium': 'bg-yellow-100 text-yellow-800 border-yellow-200',
  'low': 'bg-green-100 text-green-800 border-green-200'
};

const TasksList: React.FC<TasksListProps> = ({ tasks, title }) => {
  const [hoveredTask, setHoveredTask] = useState<string | null>(null);
  
  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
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
      <div className="p-4">
        <ul className="space-y-3">
          {tasks.map((task) => (
            <motion.li 
              key={task.id}
              className="border border-gray-200 rounded-lg overflow-hidden"
              onMouseEnter={() => setHoveredTask(task.id)}
              onMouseLeave={() => setHoveredTask(null)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
              whileHover={{ 
                scale: 1.02, 
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            >
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center">
                  <motion.div
                    initial={{ scale: 1 }}
                    whileTap={{ scale: 0.8 }}
                    className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center mr-3 cursor-pointer"
                  >
                    {task.status === 'completed' && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="w-3 h-3 rounded-full bg-green-500"
                      />
                    )}
                  </motion.div>
                  <div>
                    <p className={`text-sm font-medium ${task.status === 'completed' ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                      {task.title}
                    </p>
                    <div className="flex items-center mt-1 space-x-2">
                      <span className={`px-2 py-1 inline-flex text-xs leading-4 font-semibold rounded-full ${priorityColors[task.priority]}`}>
                        {task.priority === 'high' ? 'Haute' : task.priority === 'medium' ? 'Moyenne' : 'Basse'}
                      </span>
                      <span className="text-xs text-gray-500">
                        Échéance: {new Date(task.dueDate).toLocaleDateString('fr-FR')}
                      </span>
                    </div>
                  </div>
                </div>
                
                <motion.div 
                  className="flex space-x-2"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: hoveredTask === task.id ? 1 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    ✏️
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="text-red-600 hover:text-red-800"
                  >
                    🗑️
                  </motion.button>
                </motion.div>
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
          Ajouter une tâche
        </motion.button>
      </div>
    </motion.div>
  );
};

export default TasksList;
