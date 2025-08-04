import React, { createContext, useContext, useState, useEffect } from 'react';

const MoodContext = createContext();

export const useMood = () => {
  const context = useContext(MoodContext);
  if (!context) {
    throw new Error('useMood must be used within a MoodProvider');
  }
  return context;
};

export const MoodProvider = ({ children }) => {
  const [moodEntries, setMoodEntries] = useState(() => {
    const saved = localStorage.getItem('moodGarden-entries');
    return saved ? JSON.parse(saved) : [];
  });

  const [journalEntries, setJournalEntries] = useState(() => {
    const saved = localStorage.getItem('moodGarden-journal');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('moodGarden-entries', JSON.stringify(moodEntries));
  }, [moodEntries]);

  useEffect(() => {
    localStorage.setItem('moodGarden-journal', JSON.stringify(journalEntries));
  }, [journalEntries]);

  const addMoodEntry = (mood, note = '') => {
    const newEntry = {
      id: Date.now(),
      mood,
      note,
      date: new Date().toISOString(),
      plantType: getPlantType(mood)
    };
    setMoodEntries(prev => [newEntry, ...prev]);
  };

  const addJournalEntry = (mood, note) => {
    const newEntry = {
      id: Date.now(),
      mood,
      note,
      date: new Date().toISOString()
    };
    setJournalEntries(prev => [newEntry, ...prev]);
  };

  const deleteMoodEntry = (id) => {
    setMoodEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const deleteJournalEntry = (id) => {
    setJournalEntries(prev => prev.filter(entry => entry.id !== id));
  };

  const clearAllData = () => {
    setMoodEntries([]);
    setJournalEntries([]);
    localStorage.removeItem('moodGarden-entries');
    localStorage.removeItem('moodGarden-journal');
  };

  const getPlantType = (mood) => {
    const plantMap = {
      happy: 'sunflower',
      sad: 'bluebell',
      angry: 'cactus',
      confused: 'mushroom',
      neutral: 'fern',
      excited: 'rose',
      calm: 'lavender',
      anxious: 'dandelion'
    };
    return plantMap[mood] || 'fern';
  };

  const getMoodStats = () => {
    const lastWeek = moodEntries.filter(entry => {
      const entryDate = new Date(entry.date);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entryDate >= weekAgo;
    });

    const moodCounts = lastWeek.reduce((acc, entry) => {
      acc[entry.mood] = (acc[entry.mood] || 0) + 1;
      return acc;
    }, {});

    return {
      totalEntries: moodEntries.length,
      weeklyEntries: lastWeek.length,
      moodDistribution: moodCounts,
      currentStreak: calculateStreak(moodEntries)
    };
  };

  const calculateStreak = (entries) => {
    if (entries.length === 0) return 0;
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < entries.length; i++) {
      const entryDate = new Date(entries[i].date);
      entryDate.setHours(0, 0, 0, 0);
      
      const diffTime = today - entryDate;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === streak) {
        streak++;
      } else {
        break;
      }
    }
    
    return streak;
  };

  const value = {
    moodEntries,
    journalEntries,
    addMoodEntry,
    addJournalEntry,
    deleteMoodEntry,
    deleteJournalEntry,
    clearAllData,
    getMoodStats,
    getPlantType
  };

  return (
    <MoodContext.Provider value={value}>
      {children}
    </MoodContext.Provider>
  );
}; 