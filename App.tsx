import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  Target, 
  Phone, 
  Briefcase, 
  Sparkles,
  LayoutDashboard,
  PieChart
} from 'lucide-react';

import StatCard from './components/StatCard';
import PerformanceTable from './components/PerformanceTable';
import SkillGapMatrix from './components/SkillGapMatrix';
import FunnelChart from './components/FunnelChart';
import AIAssistant from './components/AIAssistant';

import { SALES_DATA, COACHING_DATA } from './constants';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'coaching' | 'funnel'>('dashboard');
  const [isAIHealthOpen, setIsAIHealthOpen] = useState(false);

  // High-level Calculations
  const totalDials = SALES_DATA.reduce((acc, curr) => acc + curr.dials, 0);
  const totalPaid = SALES_DATA.reduce((acc, curr) => acc + curr.paid, 0);
  const avgConversion = (SALES_DATA.reduce((acc, curr) => acc + curr.conversionRate, 0) / SALES_DATA.length).toFixed(1);
  const coachingCount = COACHING_DATA.length;

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col md:flex-row font-sans text-gray-900">
      
      {/* Sidebar */}
      <aside className="w-full md:w-64 bg-white border-r border-gray-200 flex-shrink-0 z-10">
        <div className="h-16 flex items-center px-6 border-b border-gray-200">
          <div className="flex items-center gap-2 font-bold text-xl text-indigo-700">
            <BarChart3 className="h-6 w-6" />
            <span>SalesPulse</span>
          </div>
        </div>
        
        <nav className="p-4 space-y-1">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'dashboard' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <LayoutDashboard size={18} />
            Overview
          </button>
          <button
            onClick={() => setActiveTab('funnel')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'funnel' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <PieChart size={18} />
            Funnel Analysis
          </button>
          <button
            onClick={() => setActiveTab('coaching')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'coaching' 
                ? 'bg-indigo-50 text-indigo-700' 
                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <Users size={18} />
            Skill Gap & Coaching
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-gray-200">
          <div className="bg-indigo-600 rounded-xl p-4 text-white">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-yellow-300" />
              <span className="font-semibold text-sm">AI Analyst</span>
            </div>
            <p className="text-xs text-indigo-100 mb-3">
              Get deep insights on performance and coaching needs.
            </p>
            <button 
              onClick={() => setIsAIHealthOpen(true)}
              className="w-full py-2 bg-white text-indigo-600 rounded-lg text-sm font-medium hover:bg-indigo-50 transition-colors"
            >
              Open Chat
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        {/* Header */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-8 sticky top-0 z-0">
          <h1 className="text-lg font-semibold text-gray-800">
            {activeTab === 'dashboard' && 'Dashboard Overview'}
            {activeTab === 'funnel' && 'Sales Funnel Analytics'}
            {activeTab === 'coaching' && 'Coaching & Skill Gaps'}
          </h1>
          <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 text-sm text-gray-500 bg-gray-100 px-3 py-1.5 rounded-full">
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                Live Data
             </div>
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto space-y-8">
          
          {/* Key Metrics Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total Paid Conversions" 
              value={totalPaid} 
              icon={Target} 
              trend="+12%" 
              trendUp={true} 
              color="green" 
            />
             <StatCard 
              title="Total Dials (MTD)" 
              value={totalDials.toLocaleString()} 
              icon={Phone} 
              trend="+5.4%" 
              trendUp={true} 
              color="blue" 
            />
             <StatCard 
              title="Avg. Conversion Rate" 
              value={`${avgConversion}%`} 
              icon={Briefcase} 
              trend="-2.1%" 
              trendUp={false} 
              color="purple" 
            />
             <StatCard 
              title="Identified Skill Gaps" 
              value={coachingCount} 
              icon={Users} 
              color="amber" 
            />
          </div>

          {/* Conditional Content */}
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <PerformanceTable data={SALES_DATA} />
              </div>
              <div className="space-y-8">
                <FunnelChart data={SALES_DATA} />
                <div className="bg-gradient-to-br from-indigo-900 to-indigo-700 rounded-xl p-6 text-white shadow-lg">
                  <h3 className="font-bold text-lg mb-2">Team Highlight</h3>
                  <p className="text-indigo-100 text-sm leading-relaxed mb-4">
                    Manish Sharma is leading the pack with a 46.15% conversion rate despite lower volume dials.
                  </p>
                  <button 
                    onClick={() => {
                        setIsAIHealthOpen(true);
                    }}
                    className="text-xs font-semibold uppercase tracking-wider bg-indigo-500 hover:bg-indigo-400 px-4 py-2 rounded-lg transition-colors"
                  >
                    Analyze Strategy
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'funnel' && (
            <div className="grid grid-cols-1 gap-8">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
                <h2 className="text-xl font-bold mb-6">Full Funnel Visualization</h2>
                <FunnelChart data={SALES_DATA} />
              </div>
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">Top Converting Agents</h3>
                    <div className="space-y-4">
                        {SALES_DATA.sort((a,b) => b.conversionRate - a.conversionRate).slice(0, 5).map((agent, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <span className="font-medium text-gray-700">{agent.name}</span>
                                <span className="font-bold text-green-600">{agent.conversionRate.toFixed(2)}%</span>
                            </div>
                        ))}
                    </div>
                 </div>
                 <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-800 mb-4">High Volume Dialers</h3>
                    <div className="space-y-4">
                        {SALES_DATA.sort((a,b) => b.dials - a.dials).slice(0, 5).map((agent, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                <span className="font-medium text-gray-700">{agent.name}</span>
                                <span className="font-bold text-blue-600">{agent.dials}</span>
                            </div>
                        ))}
                    </div>
                 </div>
               </div>
            </div>
          )}

          {activeTab === 'coaching' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <SkillGapMatrix data={COACHING_DATA} />
              </div>
              <div className="space-y-6">
                <div className="bg-amber-50 border border-amber-100 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-amber-800 mb-2">Team Narendra Alert</h3>
                    <p className="text-amber-700 text-sm mb-4">
                        This team has the highest concentration of Skill and Will gaps (6 identified cases). Immediate intervention suggested.
                    </p>
                    <button 
                        onClick={() => setIsAIHealthOpen(true)}
                        className="w-full py-2 bg-amber-200 text-amber-800 font-medium rounded-lg hover:bg-amber-300 transition-colors text-sm"
                    >
                        Ask AI for Coaching Plan
                    </button>
                </div>
              </div>
            </div>
          )}

        </div>
      </main>

      <AIAssistant isOpen={isAIHealthOpen} onClose={() => setIsAIHealthOpen(false)} />
    </div>
  );
};

export default App;