// Statistics utilities for tracking Pomodoro completion data

export const getDateString = (date = new Date()) => {
  return date.toISOString().split('T')[0];
};

export const getWeekString = (date = new Date()) => {
  const year = date.getFullYear();
  const startOfYear = new Date(year, 0, 1);
  const weekNumber = Math.ceil(((date - startOfYear) / (24 * 60 * 60 * 1000) + startOfYear.getDay() + 1) / 7);
  return `${year}-W${weekNumber.toString().padStart(2, '0')}`;
};

export const getMonthString = (date = new Date()) => {
  const year = date.getFullYear();
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${year}-${month}`;
};

export const initializeStats = () => ({
  daily: {},
  weekly: {},
  monthly: {},
  totalPomodoros: 0,
  streak: 0,
  lastSessionDate: null
});

export const addPomodoroToStats = (stats, date = new Date()) => {
  const dateStr = getDateString(date);
  const weekStr = getWeekString(date);
  const monthStr = getMonthString(date);
  
  const newStats = {
    ...stats,
    daily: {
      ...stats.daily,
      [dateStr]: (stats.daily[dateStr] || 0) + 1
    },
    weekly: {
      ...stats.weekly,
      [weekStr]: (stats.weekly[weekStr] || 0) + 1
    },
    monthly: {
      ...stats.monthly,
      [monthStr]: (stats.monthly[monthStr] || 0) + 1
    },
    totalPomodoros: stats.totalPomodoros + 1,
    lastSessionDate: dateStr
  };
  
  // Calculate streak
  newStats.streak = calculateStreak(newStats.daily, date);
  
  return newStats;
};

export const calculateStreak = (dailyStats, currentDate = new Date()) => {
  let streak = 0;
  let date = new Date(currentDate);
  
  while (true) {
    const dateStr = getDateString(date);
    const pomodorosToday = dailyStats[dateStr] || 0;
    
    if (pomodorosToday > 0) {
      streak++;
      date.setDate(date.getDate() - 1);
    } else {
      break;
    }
  }
  
  return streak;
};

export const getTodayStats = (stats) => {
  const today = getDateString();
  return stats.daily[today] || 0;
};

export const getThisWeekStats = (stats) => {
  const thisWeek = getWeekString();
  return stats.weekly[thisWeek] || 0;
};

export const getThisMonthStats = (stats) => {
  const thisMonth = getMonthString();
  return stats.monthly[thisMonth] || 0;
};

export const getLast30DaysData = (stats) => {
  const data = [];
  const today = new Date();
  
  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = getDateString(date);
    
    data.push({
      date: dateStr,
      pomodoros: stats.daily[dateStr] || 0,
      dayName: date.toLocaleDateString('en', { weekday: 'short' })
    });
  }
  
  return data;
};

export const getWeeklyData = (stats, weeksBack = 4) => {
  const data = [];
  const today = new Date();
  
  for (let i = weeksBack - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - (i * 7));
    const weekStr = getWeekString(date);
    
    data.push({
      week: weekStr,
      pomodoros: stats.weekly[weekStr] || 0,
      startDate: getWeekStartDate(date).toLocaleDateString('en', { month: 'short', day: 'numeric' })
    });
  }
  
  return data;
};

const getWeekStartDate = (date) => {
  const d = new Date(date);
  const day = d.getDay();
  const diff = d.getDate() - day;
  return new Date(d.setDate(diff));
};

export const exportStatsToCSV = (stats) => {
  const dailyEntries = Object.entries(stats.daily)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, count]) => `${date},${count}`)
    .join('\n');
  
  const header = 'Date,Pomodoros';
  return `${header}\n${dailyEntries}`;
};

export const getProductivityInsights = (stats) => {
  const last30Days = getLast30DaysData(stats);
  const totalLast30Days = last30Days.reduce((sum, day) => sum + day.pomodoros, 0);
  const avgPerDay = totalLast30Days / 30;
  
  const workingDays = last30Days.filter(day => day.pomodoros > 0).length;
  const productivityRate = (workingDays / 30) * 100;
  
  const bestDay = last30Days.reduce((best, day) => 
    day.pomodoros > best.pomodoros ? day : best, 
    { date: '', pomodoros: 0 }
  );
  
  return {
    avgPerDay: Math.round(avgPerDay * 10) / 10,
    totalLast30Days,
    productivityRate: Math.round(productivityRate),
    streak: stats.streak,
    bestDay: bestDay.pomodoros > 0 ? bestDay : null,
    totalPomodoros: stats.totalPomodoros
  };
};
