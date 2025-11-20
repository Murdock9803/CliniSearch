import { motion } from "framer-motion";
import { Play, Zap, ChevronRight } from 'lucide-react';
import { AIAgentPanel } from './AIAgentPanel';

export function HomeWorkspace() {
  const workflowTasks = [
    { id: 1, title: 'Review Patient Case #A-2847', status: 'In Progress', priority: 'High' },
    { id: 2, title: 'Validate Treatment Protocol', status: 'Pending', priority: 'Medium' },
    { id: 3, title: 'Analyze Tumor Markers', status: 'Completed', priority: 'High' },
  ];

  return (
    <div className="lg:pl-20 xl:pr-80 pt-16 min-h-screen neural-bg">
      <AIAgentPanel />
      
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Hero Section */}
        <div className="mb-12 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-white text-2xl">Current Workspace :</h1>
            <p className="text-[#B8C5D3]">
              Oncology Clinical Evidence Summarizer.
            </p>
          </motion.div>
        </div>

        {/* Main Browser Window */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong rounded-2xl p-4 md:p-6 mb-12"
        >
          {/* Browser Header */}
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-white border-opacity-5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF6B5A] transition-transform hover:scale-110" />
              <div className="w-3 h-3 rounded-full bg-[#FFC107] transition-transform hover:scale-110" />
              <div className="w-3 h-3 rounded-full bg-[#00E5C1] transition-transform hover:scale-110" />
            </div>
            <div className="flex-1 ml-4 hidden md:block">
              <div className="glass rounded-lg px-4 py-2 text-[#B8C5D3] text-sm border border-white border-opacity-10">
                clinisearch-ai.browser/workflows/clinical-evidence-summarizer
              </div>
            </div>
          </div>

          {/* Command Input */}
          <div className="mb-6">
            <div className="relative">
              <input
                type="text"
                placeholder="Describe your workflow or ask the AI agent..."
                className="w-full h-14 px-6 rounded-xl glass-strong border border-[#00E5C1] border-opacity-20 text-white placeholder-[#B8C5D3] focus:outline-none focus:border-[#00E5C1] focus:border-opacity-50 transition-all duration-200"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong rounded-2xl p-4 md:p-6 mb-6"
        >
          {/* Workflow Tasks */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white">Active Workflows</h3>
              <button className="text-[#00E5C1] cursor-pointer text-sm hover:underline transition-all">View All</button>
            </div>
            
            <div className="space-y-3">
              {workflowTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="glass rounded-xl p-4 border border-white border-opacity-5 hover:border-[#00E5C1] hover:border-opacity-30 transition-all duration-200 group cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h4 className="text-white truncate">{task.title}</h4>
                        <span
                          className={`rounded-full h-3 w-3 ${
                            task.priority === 'High'
                              ? 'bg-[#FF6B5A] bg-opacity-20 text-[#FF6B5A]'
                              : task.priority === 'Medium'
                              ? 'bg-[#FFC107] bg-opacity-20 text-[#FFC107]'
                              : 'bg-[#B8C5D3] bg-opacity-20 text-[#B8C5D3]'
                          }`}
                        >
                        </span>
                      </div>
                      <p className="text-[#B8C5D3] text-sm">Status: {task.status}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#B8C5D3] group-hover:text-[#00E5C1] group-hover:translate-x-1 transition-all duration-200 shrink-0" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Command Composer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="glass-strong rounded-2xl p-4 md:p-6"
        >
          <h3 className="text-white mb-4">Quick Actions</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="flex-1 h-12 rounded-xl bg-linear-to-r from-[#00E5C1] to-[#00A896] text-white flex items-center justify-center gap-2 hover:opacity-90 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
              <Play className="w-4 h-4" />
              <span>Run Automation</span>
            </button>
            <button className="flex-1 h-12 rounded-xl glass border border-white border-opacity-10 text-white flex items-center justify-center gap-2 hover:border-[#00E5C1] hover:border-opacity-50 hover:scale-[1.02] transition-all duration-200 cursor-pointer">
              <Zap className="w-4 h-4 text-[#00E5C1]" />
              <span>Create Workflow</span>
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}