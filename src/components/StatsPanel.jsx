import React from 'react';
import { useTasks } from '../context/TasksContext';
import { getTodayStats, getThisWeekStats, getThisMonthStats, getLast30DaysData, getProductivityInsights } from '../utils/statsUtils';

/**
 * StatsPanel - Displays productivity statistics and charts
 */
export default function StatsPanel() {
  const { stats } = useTasks();
  
  const todayCount = getTodayStats(stats);
  const weekCount = getThisWeekStats(stats);
  const monthCount = getThisMonthStats(stats);
  const last30Days = getLast30DaysData(stats);
  const insights = getProductivityInsights(stats);

  const maxDayCount = Math.max(...last30Days.map(d => d.pomodoros), 1);

  return (
    <div className="stats-panel">
      <h2>Statistics</h2>
      
      {/* Summary Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-number">{todayCount}</div>
          <div className="stat-label">Today</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{weekCount}</div>
          <div className="stat-label">This Week</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{monthCount}</div>
          <div className="stat-label">This Month</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{insights.streak}</div>
          <div className="stat-label">Day Streak</div>
        </div>
      </div>

      {/* Desktop: Side-by-side layout, Mobile: Stacked */}
      <div className="stats-content-grid">
        {/* 30-day chart */}
        <div className="chart-section">
          <h3>Last 30 Days Activity</h3>
          <div className="chart-container">
            <div className="chart" role="img" aria-label="30-day pomodoro chart">
              {last30Days.map((day, index) => (
                <div key={day.date} className="chart-bar-container">
                  <div 
                    className="chart-bar"
                    style={{ 
                      height: `${(day.pomodoros / maxDayCount) * 100}%`,
                      opacity: day.pomodoros > 0 ? 1 : 0.2
                    }}
                    title={`${day.date}: ${day.pomodoros} pomodoros`}
                  />
                  {index % 7 === 0 && (
                    <div className="chart-label">{day.dayName}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="insights-section">
          <h3>Productivity Insights</h3>
          <div className="insight-items">
            <div className="insight-item">
              <strong>Total Pomodoros:</strong> {insights.totalPomodoros}
            </div>
            <div className="insight-item">
              <strong>Daily Average:</strong> {insights.avgPerDay} pomodoros
            </div>
            <div className="insight-item">
              <strong>Productivity Rate:</strong> {insights.productivityRate}% (last 30 days)
            </div>
            {insights.bestDay && (
              <div className="insight-item">
                <strong>Best Day:</strong> {insights.bestDay.pomodoros} pomodoros ({insights.bestDay.date})
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
