import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = useState('dashboard');
  const [expanded, setExpanded] = useState(true);

  const menuItems = [
    { id: 'dashboard', icon: '📊', label: 'Tableau de bord' },
    { id: 'clients', icon: '👥', label: 'Clients' },
    { id: 'pipeline', icon: '🔄', label: 'Pipeline' },
    { id: 'calendar', icon: '📅', label: 'Calendrier' },
    { id: 'emails', icon: '📧', label: 'Emails' },
    { id: 'tasks', icon: '✅', label: 'Tâches' },
    { id: 'reports', icon: '📈', label: 'Rapports' },
    { id: 'integrations', icon: '🔌', label: 'Intégrations' },
    { id: 'settings', icon: '⚙️', label: 'Paramètres' },
  ];

  const sidebarVariants = {
    expanded: { width: '240px' },
    collapsed: { width: '70px' }
  };

  const toggleSidebar = () => {
    setExpanded(!expanded);
  };

  return (
    <motion.div 
      className="bg-[#1C2033] h-screen sticky top-0 shadow-lg overflow-hidden"
      initial="expanded"
      animate={expanded ? "expanded" : "collapsed"}
      variants={sidebarVariants}
      transition={{ duration: 0.3, ease: "easeInOut" }}
    >
      <div className="p-4 flex justify-between items-center border-b border-gray-700">
        <motion.div 
          className="text-white flex items-center"
          initial={{ opacity: 1 }}
          animate={{ opacity: expanded ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <span className="font-bold text-xl">ExpertCRM</span>
        </motion.div>
        <button 
          onClick={toggleSidebar}
          className="text-gray-400 hover:text-white transition-colors"
        >
          {expanded ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
            </svg>
          )}
        </button>
      </div>

      <nav className="py-4">
        <ul>
          {menuItems.map(item => (
            <motion.li key={item.id} className="mb-1">
              <button 
                onClick={() => setActiveItem(item.id)}
                className={`w-full flex items-center p-3 ${activeItem === item.id 
                  ? 'bg-gradient-to-r from-[#007BFF] to-[#40E0D0] text-white' 
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'} 
                  transition-all rounded-lg mx-2`}
              >
                <span className="text-xl">{item.icon}</span>
                <motion.span 
                  className="ml-3 whitespace-nowrap"
                  initial={{ opacity: 1, x: 0 }}
                  animate={{ 
                    opacity: expanded ? 1 : 0,
                    x: expanded ? 0 : -10,
                    display: expanded ? "inline-block" : "none"
                  }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              </button>
            </motion.li>
          ))}
        </ul>
      </nav>

      <motion.div 
        className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-700"
        initial={{ opacity: 1, y: 0 }}
        animate={{ 
          opacity: expanded ? 1 : 0,
          y: expanded ? 0 : 20,
          display: expanded ? "block" : "none"
        }}
        transition={{ duration: 0.2 }}
      >
        <div className="bg-gray-800 rounded-lg p-3">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#007BFF] to-[#40E0D0] flex items-center justify-center text-white font-bold">
              AD
            </div>
            <div className="ml-3">
              <div className="text-sm font-medium text-white">Admin</div>
              <div className="text-xs text-gray-400">admin@expertcrm.fr</div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Sidebar;
