import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, MessageCircle, Trash2 } from 'lucide-react';
import { useMood } from '../contexts/MoodContext';
import './PlantCard.css';

const PlantCard = ({ entry, onDelete, isPreview = false }) => {
  const { getPlantType } = useMood();

  const getMoodEmoji = (mood) => {
    const emojiMap = {
      happy: '😊',
      sad: '😢',
      angry: '😠',
      confused: '😕',
      neutral: '😐',
      excited: '🤩',
      calm: '😌',
      anxious: '😰'
    };
    return emojiMap[mood] || '😐';
  };

  const getPlantColor = (mood) => {
    const colorMap = {
      happy: 'var(--plant-happy)',
      sad: 'var(--plant-sad)',
      angry: 'var(--plant-angry)',
      confused: 'var(--plant-confused)',
      neutral: 'var(--plant-neutral)',
      excited: 'var(--plant-excited)',
      calm: 'var(--plant-calm)',
      anxious: 'var(--plant-anxious)'
    };
    return colorMap[mood] || 'var(--plant-neutral)';
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === yesterday.toDateString()) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString('en-US', { 
        month: 'short', 
        day: 'numeric' 
      });
    }
  };

  const plantType = entry.plantType || getPlantType(entry.mood);
  const plantColor = getPlantColor(entry.mood);

  return (
    <motion.div
      className={`plant-card ${isPreview ? 'preview' : ''}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.2 }
      }}
      layout
    >
      <div className="plant-card-header">
        <div className="plant-info">
          <div 
            className="plant-icon"
            style={{ color: plantColor }}
          >
            {getPlantEmoji(plantType)}
          </div>
          <div className="mood-emoji">
            {getMoodEmoji(entry.mood)}
          </div>
        </div>
        
        {!isPreview && (
          <motion.button
            className="delete-btn"
            onClick={() => onDelete(entry.id)}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            title="Delete entry"
          >
            <Trash2 size={16} />
          </motion.button>
        )}
      </div>

      <div className="plant-card-content">
        <div className="plant-details">
          <h4 className="plant-name">
            {plantType.charAt(0).toUpperCase() + plantType.slice(1)}
          </h4>
          <p className="mood-label">
            {entry.mood.charAt(0).toUpperCase() + entry.mood.slice(1)}
          </p>
        </div>

        <div className="plant-meta">
          <div className="date-info">
            <Calendar size={14} />
            <span>{formatDate(entry.date)}</span>
          </div>
          
          {entry.note && (
            <div className="note-preview">
              <MessageCircle size={14} />
              <span>{entry.note.length > 50 ? `${entry.note.substring(0, 50)}...` : entry.note}</span>
            </div>
          )}
        </div>
      </div>

      <motion.div
        className="plant-glow"
        style={{ backgroundColor: plantColor }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.1 }}
        transition={{ duration: 1, repeat: Infinity, repeatType: "reverse" }}
      />
    </motion.div>
  );
};

const getPlantEmoji = (plantType) => {
  const plantEmojiMap = {
    sunflower: '🌻',
    bluebell: '🔵',
    cactus: '🌵',
    mushroom: '🍄',
    fern: '🌿',
    rose: '🌹',
    lavender: '💜',
    dandelion: '🌼'
  };
  return plantEmojiMap[plantType] || '🌱';
};

export default PlantCard; 