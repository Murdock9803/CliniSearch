import { motion } from "framer-motion";
import { Clock, TrendingUp, CheckCircle, Zap, Calendar, Filter, ChevronDown } from 'lucide-react';
import { KPICard } from "./KPICard";
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export function AnalyticsDashboard() {
  const successRateData = [
    { month: 'Jan', rate: 78 },
    { month: 'Feb', rate: 82 },
    { month: 'Mar', rate: 85 },
    { month: 'Apr', rate: 88 },
    { month: 'May', rate: 91 },
    { month: 'Jun', rate: 94 },
  ];

  const taskDistributionData = [
    { category: 'Jan', human: 42, ai: 158 },
    { category: 'Feb', human: 38, ai: 175 },
    { category: 'Mar', human: 35, ai: 192 },
    { category: 'Apr', human: 28, ai: 215 },
    { category: 'May', human: 24, ai: 238 },
    { category: 'Jun', human: 18, ai: 267 },
  ];

  const interventionData = [
    { name: 'Low Confidence', value: 12, color: '#FF6B5A' },
    { name: 'Missing Data', value: 8, color: '#FFC107' },
    { name: 'Complex Case', value: 15, color: '#00E5C1' },
    { name: 'User Override', value: 5, color: '#B8C5D3' },
  ];

  const activityTimeline = [
    { id: 1, event: 'Automated case review for Patient #A-2947', time: '3 minutes ago', type: 'success' },
    { id: 2, event: 'AI agent retrieved 47 clinical evidence documents', time: '12 minutes ago', type: 'success' },
    { id: 3, event: 'Treatment protocol validated successfully', time: '28 minutes ago', type: 'success' },
    { id: 4, event: 'Human intervention required for complex biomarker analysis', time: '1 hour ago', type: 'warning' },
    { id: 5, event: 'Generated comprehensive pathology summary', time: '2 hours ago', type: 'success' },
    { id: 6, event: 'Cross-referenced 12 active clinical trials', time: '3 hours ago', type: 'success' },
  ];

  return (
    <div className="lg:pl-20 pt-16 min-h-screen neural-bg">
      <div className="p-4 md:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6 md:mb-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-white mb-2">Analytics Dashboard</h1>
            <p className="text-[#B8C5D3]">
              Monitor AI agent performance and workflow optimization insights
            </p>
          </motion.div>

          {/* Filters */}
          <div className="flex gap-3 flex-wrap">
            <button className="h-10 px-4 rounded-lg glass border border-white border-opacity-10 text-white flex items-center gap-2 hover:border-[#00E5C1] hover:border-opacity-50 hover:scale-[1.02] transition-all duration-200">
              <Calendar className="w-4 h-4" />
              <span className="text-sm">Last 30 Days</span>
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="h-10 px-4 rounded-lg glass border border-white border-opacity-10 text-white flex items-center gap-2 hover:border-[#00E5C1] hover:border-opacity-50 hover:scale-[1.02] transition-all duration-200">
              <Filter className="w-4 h-4" />
              <span className="text-sm">All Agents</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Insight Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass-strong rounded-2xl p-4 md:p-6 mb-6 md:mb-8 border-l-4 border-[#00E5C1] hover:border-[#00E5C1] transition-all duration-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0">
              <TrendingUp className="w-6 h-6 text-[#00E5C1]" />
            </div>
            <div>
              <h3 className="text-white mb-1">87% tasks automated this week — trending up</h3>
              <p className="text-[#B8C5D3] text-sm">Your AI agents handled 267 workflows with 94% success rate. 15% improvement from last month.</p>
            </div>
          </div>
        </motion.div>

        {/* KPI Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-6 md:mb-8">
          <KPICard
            icon={Clock}
            label="Time Saved"
            value="142.5 hrs"
            change="+23%"
            changeType="positive"
            delay={0.1}
          />
          <KPICard
            icon={CheckCircle}
            label="Agent Success Rate"
            value="94.2%"
            change="+5.8%"
            changeType="positive"
            delay={0.15}
          />
          <KPICard
            icon={Zap}
            label="Interventions Avoided"
            value="248"
            change="+18%"
            changeType="positive"
            delay={0.2}
          />
          <KPICard
            icon={TrendingUp}
            label="Workflow Throughput"
            value="267"
            change="+31%"
            changeType="positive"
            delay={0.25}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 md:gap-6 mb-6 md:mb-8">
          {/* Success Rate Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-strong rounded-2xl p-4 md:p-6 hover:border hover:border-[#00E5C1] hover:border-opacity-20 transition-all duration-200"
          >
            <h3 className="text-white mb-4">Success Rate Over Time</h3>
            <ResponsiveContainer width="100%" height={240}>
              <LineChart data={successRateData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" stroke="#B8C5D3" style={{ fontSize: '12px' }} />
                <YAxis stroke="#B8C5D3" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 28, 46, 0.95)',
                    border: '1px solid rgba(0, 229, 193, 0.3)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#F5F9FF' }}
                />
                <Line
                  type="monotone"
                  dataKey="rate"
                  stroke="#00E5C1"
                  strokeWidth={3}
                  dot={{ fill: '#00E5C1', r: 4 }}
                  activeDot={{ r: 6, fill: '#00E5C1' }}
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Task Distribution Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="glass-strong rounded-2xl p-4 md:p-6 hover:border hover:border-[#00E5C1] hover:border-opacity-20 transition-all duration-200"
          >
            <h3 className="text-white mb-4">Human vs AI Tasks</h3>
            <ResponsiveContainer width="100%" height={240}>
              <BarChart data={taskDistributionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="category" stroke="#B8C5D3" style={{ fontSize: '12px' }} />
                <YAxis stroke="#B8C5D3" style={{ fontSize: '12px' }} />
                <Tooltip
                  contentStyle={{
                    background: 'rgba(15, 28, 46, 0.95)',
                    border: '1px solid rgba(0, 229, 193, 0.3)',
                    borderRadius: '8px',
                  }}
                  labelStyle={{ color: '#F5F9FF' }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#B8C5D3' }} />
                <Bar dataKey="human" fill="#FF6B5A" radius={[8, 8, 0, 0]} />
                <Bar dataKey="ai" fill="#00E5C1" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Intervention Reasons Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="glass-strong rounded-2xl p-4 md:p-6 hover:border hover:border-[#00E5C1] hover:border-opacity-20 transition-all duration-200 lg:col-span-2 xl:col-span-1"
          >
            <h3 className="text-white mb-4">Intervention Reasons</h3>
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={interventionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="value"
                >
                  {interventionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: 'rgba(105, 200, 200, 0.95)',
                    border: '1px solid rgba(0, 229, 193, 0.3)',
                    borderRadius: '8px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '12px', color: '#B8C5D3' }} />
              </PieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Activity Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="glass-strong rounded-2xl p-4 md:p-6"
        >
          <h3 className="text-white mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {activityTimeline.map((activity, index) => (
              <motion.div
                key={activity.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.05 }}
                className="flex gap-4 items-start group hover:bg-[#1f3c5a] hover:bg-opacity-5 p-2 rounded-lg -ml-2 transition-all duration-200 cursor-pointer"
              >
                <div className="flex flex-col items-center shrink-0">
                  <div
                    className={`w-3 h-3 rounded-full transition-transform group-hover:scale-125 ${
                      activity.type === 'success' ? 'bg-[#00E5C1]' : 'bg-[#FFC107]'
                    }`}
                  />
                  {index < activityTimeline.length - 1 && (
                    <div className="w-0.5 h-12 bg-white bg-opacity-10 my-1" />
                  )}
                </div>
                <div className="flex-1 pb-4 min-w-0">
                  <p className="text-white text-sm mb-1">{activity.event}</p>
                  <p className="text-[#B8C5D3] text-xs">{activity.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
