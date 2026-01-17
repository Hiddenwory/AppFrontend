import React, { useState } from 'react';
import { initialHouseholds } from '../data/mockData';
import { BarChart3, Briefcase, Users2, Heart, PieChart } from 'lucide-react';

const StatsPage = () => {
  const [chartType, setChartType] = useState('Age'); // Age, Gender, Status

  // Flatten members array
  const allMembers = initialHouseholds.flatMap(h => h.members || []);
  const totalPopulation = allMembers.length;

  // Helper to count by key
  const countBy = (key) => {
    const counts = {};
    allMembers.forEach(m => {
      let val = m[key] || 'Unknown';
      // Age Group Logic
      if (key === 'age') {
        if (m.age <= 18) val = '0-18';
        else if (m.age <= 35) val = '19-35';
        else if (m.age <= 60) val = '36-60';
        else val = '60+';
      }
      counts[val] = (counts[val] || 0) + 1;
    });
    return counts;
  };

  const getData = () => {
    switch (chartType) {
      case 'Gender': return countBy('gender');
      case 'Status': return countBy('residenceStatus');
      default: return countBy('age');
    }
  };

  const chartData = getData();

  return (
    <div className="stats-page animate-fade-in">
      <header className="page-header">
        <h1>Demographic Statistics</h1>
        <div className="chart-controls">
          <span>View by:</span>
          <select
            value={chartType}
            onChange={(e) => setChartType(e.target.value)}
            className="chart-select"
          >
            <option value="Age">Age Group</option>
            <option value="Gender">Gender</option>
            <option value="Status">Residence Status</option>
          </select>
        </div>
      </header>

      <div className="stats-grid">
        {/* Key Metrics */}
        <div className="glass-panel metric-card">
          <div className="icon-wrapper primary"><Users2 size={24} /></div>
          <div className="metric-info">
            <h3>Total Population</h3>
            <p className="value">{totalPopulation}</p>
          </div>
        </div>

        <div className="glass-panel metric-card">
          <div className="icon-wrapper success"><Briefcase size={24} /></div>
          <div className="metric-info">
            <h3>Labor Force</h3>
            <p className="value">
              {allMembers.filter(m => m.age >= 18 && m.age <= 60).length}
            </p>
          </div>
        </div>

        <div className="glass-panel metric-card">
          <div className="icon-wrapper warning"><Heart size={24} /></div>
          <div className="metric-info">
            <h3>Families</h3>
            <p className="value">{initialHouseholds.length}</p>
          </div>
        </div>
      </div>

      <div className="charts-container">
        {/* Main Dynamic Chart */}
        <div className="glass-panel chart-panel full-width">
          <h3><PieChart size={20} /> Distribution by {chartType}</h3>
          <div className="chart-content">
            {Object.entries(chartData).map(([label, count]) => (
              <div key={label} className="bar-row">
                <div className="label">
                  <span>{label}</span>
                  <span className="count">{count} ({Math.round(count / totalPopulation * 100)}%)</span>
                </div>
                <div className="bar-track">
                  <div
                    className="bar-fill primary"
                    style={{ width: `${(count / totalPopulation) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .stats-page {
          padding-bottom: 2rem;
        }
        
        .page-header {
          margin-bottom: 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .chart-controls {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255,255,255,0.5);
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
        }

        .chart-select {
          padding: 0.5rem;
          border: 1px solid var(--glass-border);
          border-radius: 0.25rem;
          font-family: inherit;
        }
        
        .page-header h1 {
          color: var(--color-primary);
        }
        
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 1.5rem;
          margin-bottom: 2rem;
        }
        
        .metric-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        
        .icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        
        .icon-wrapper.primary { background: var(--color-primary); }
        .icon-wrapper.success { background: #10b981; }
        .icon-wrapper.warning { background: #f59e0b; }
        .icon-wrapper.info { background: #3b82f6; }
        
        .metric-info h3 {
          font-size: 0.9rem;
          color: var(--color-text-muted);
          margin-bottom: 0.25rem;
        }
        
        .metric-info .value {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--color-text-main);
        }
        
        .charts-container {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        
        .chart-panel {
          padding: 1.5rem;
        }
        
        .chart-panel h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
          color: var(--color-text-main);
        }
        
        .chart-content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .bar-row .label {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          margin-bottom: 0.25rem;
        }
        
        .bar-track {
          height: 24px;
          background: rgba(0,0,0,0.05);
          border-radius: 4px;
          overflow: hidden;
        }
        
        .bar-fill {
          height: 100%;
          border-radius: 4px;
          transition: width 0.5s ease-out;
        }
        
        .bar-fill.primary { background: linear-gradient(90deg, var(--color-primary), var(--color-secondary)); }
      `}</style>
    </div>
  );
};

export default StatsPage;
