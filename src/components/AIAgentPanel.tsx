import { motion } from "framer-motion";
import { Sparkles, Clock } from 'lucide-react';
import logoimg from '../assets/clinisearch-logo.png';

export function AIAgentPanel() {
  const taskHistory = [
    { id: 1, text: 'Patient case review completed', time: '2 min ago', status: 'success' },
    { id: 2, text: 'Clinical evidence retrieved', time: '5 min ago', status: 'success' },
  ];

  const suggestedActions = [
    { icon: Sparkles, label: 'Automate Case Review', color: '#00E5C1' },
    { icon: Sparkles, label: 'Retrieve Clinical Evidence', color: '#00E5C1' },
    { icon: Sparkles, label: 'Generate Summary', color: '#00E5C1' },
  ];

  return (
    <div className="w-70 mr-4 glass-strong h-[calc(100vh-96px)] fixed right-0 top-20 p-6
    hidden xl:flex xl:flex-col xl:gap-6 rounded-2xl">
      {/* Agent Avatar */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative">
          <motion.div
            animate={{
              boxShadow: [
                '0 0 15px rgba(0, 229, 193, 0.2)',
                '0 0 25px rgba(0, 229, 193, 0.3)',
                '0 0 15px rgba(0, 229, 193, 0.2)',
              ],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            className="w-20 h-20 rounded-full flex items-center justify-center"
          >
            <img src={logoimg} alt="" />
          </motion.div>
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-[#678fc9] border-opacity-20"
          />
        </div>
        <div className="text-center">
          <h4 className="text-white">AI Agent</h4>
          <p className="text-[#B8C5D3] text-xs">Active & Learning</p>
        </div>
      </div>

      {/* Suggested Actions */}
      <div>
        <h4 className="text-white mb-3 text-sm">Suggested Actions</h4>
        <div className="flex flex-col gap-2">
          {suggestedActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                className="w-full px-4 py-3 rounded-lg glass border border-white border-opacity-10 hover:border-[#00E5C1] hover:border-opacity-30 transition-all duration-200 flex items-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-lg flex items-center justify-center group-hover:bg-opacity-20 transition-all duration-200">
                  <Icon className="w-4 h-4 text-[#00E5C1]" />
                </div>
                <span className="text-white text-sm flex-1 text-left">{action.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Task History */}
      <div className="flex-1 overflow-hidden flex flex-col">
        <h4 className="text-white mb-3 text-sm">Recent Activity</h4>
        <div className="flex-1 overflow-y-auto space-y-3 pr-2">
          {taskHistory.map((task) => (
            <div key={task.id} className="flex gap-3 group">
              <div className="w-2 h-2 rounded-full bg-[#00E5C1] mt-2 shrink-0 transition-all group-hover:scale-125" />
              <div>
                <p className="text-white text-sm">{task.text}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Clock className="w-3 h-3 text-[#B8C5D3]" />
                  <span className="text-[#B8C5D3] text-xs">{task.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}