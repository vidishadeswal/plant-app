import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Settings as SettingsIcon, 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  Trash2, 
  Download,
  Upload,
  Info,
  Shield
} from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useMood } from '../contexts/MoodContext';
import './Settings.css';

const Settings = () => {
  const { isDarkMode, isMusicEnabled, toggleTheme, toggleMusic } = useTheme();
  const { clearAllData, moodEntries, journalEntries } = useMood();
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all your data? This action cannot be undone.')) {
      clearAllData();
      setShowClearConfirm(false);
    }
  };

  const exportData = () => {
    const data = {
      moodEntries,
      journalEntries,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mood-garden-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        if (data.moodEntries && data.journalEntries) {
          // Store the imported data
          localStorage.setItem('moodGarden-entries', JSON.stringify(data.moodEntries));
          localStorage.setItem('moodGarden-journal', JSON.stringify(data.journalEntries));
          
          // Reload the page to apply the imported data
          window.location.reload();
        } else {
          alert('Invalid backup file format.');
        }
      } catch (error) {
        alert('Error reading backup file. Please make sure it\'s a valid JSON file.');
      }
    };
    reader.readAsText(file);
  };

  const settingsSections = [
    {
      title: 'Appearance',
      icon: isDarkMode ? Moon : Sun,
      items: [
        {
          label: 'Dark Mode',
          description: 'Switch between light and dark themes',
          type: 'toggle',
          value: isDarkMode,
          onChange: toggleTheme,
          icon: isDarkMode ? Moon : Sun
        }
      ]
    },
    {
      title: 'Audio',
      icon: isMusicEnabled ? Volume2 : VolumeX,
      items: [
        {
          label: 'Background Music',
          description: 'Enable ambient music for a relaxing experience',
          type: 'toggle',
          value: isMusicEnabled,
          onChange: toggleMusic,
          icon: isMusicEnabled ? Volume2 : VolumeX
        }
      ]
    },
    {
      title: 'Data Management',
      icon: Shield,
      items: [
        {
          label: 'Export Data',
          description: 'Download a backup of your mood and journal entries',
          type: 'button',
          onClick: exportData,
          icon: Download,
          disabled: moodEntries.length === 0 && journalEntries.length === 0
        },
        {
          label: 'Import Data',
          description: 'Restore your data from a backup file',
          type: 'file',
          onChange: importData,
          icon: Upload,
          accept: '.json'
        },
        {
          label: 'Clear All Data',
          description: 'Permanently delete all your mood and journal entries',
          type: 'button',
          onClick: () => setShowClearConfirm(true),
          icon: Trash2,
          variant: 'danger',
          disabled: moodEntries.length === 0 && journalEntries.length === 0
        }
      ]
    },
    {
      title: 'About',
      icon: Info,
      items: [
        {
          label: 'Version',
          description: 'My Mood Garden v1.0.0',
          type: 'info'
        },
        {
          label: 'Data Storage',
          description: 'Your data is stored locally in your browser',
          type: 'info'
        }
      ]
    }
  ];

  return (
    <div className="settings-page">
      <motion.div
        className="settings-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="header-content">
          <div className="header-icon">
            <SettingsIcon size={32} />
          </div>
          <div className="header-text">
            <h1>Settings</h1>
            <p>Customize your mood garden experience</p>
          </div>
        </div>
      </motion.div>

      <div className="settings-content">
        {settingsSections.map((section, sectionIndex) => (
          <motion.div
            key={section.title}
            className="settings-section"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: sectionIndex * 0.1 }}
          >
            <div className="section-header">
              <div className="section-icon">
                <section.icon size={24} />
              </div>
              <h3>{section.title}</h3>
            </div>

            <div className="section-items">
              {section.items.map((item, itemIndex) => (
                <motion.div
                  key={item.label}
                  className="setting-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: (sectionIndex * 0.1) + (itemIndex * 0.05) }}
                >
                  <div className="item-content">
                    <div className="item-icon">
                      <item.icon size={20} />
                    </div>
                    <div className="item-details">
                      <h4>{item.label}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>

                  <div className="item-control">
                    {item.type === 'toggle' && (
                      <button
                        className={`toggle-btn ${item.value ? 'active' : ''}`}
                        onClick={item.onChange}
                        disabled={item.disabled}
                      >
                        <div className="toggle-slider" />
                      </button>
                    )}

                    {item.type === 'button' && (
                      <button
                        className={`btn ${item.variant === 'danger' ? 'btn-danger' : 'btn-primary'}`}
                        onClick={item.onClick}
                        disabled={item.disabled}
                      >
                        {item.icon && <item.icon size={16} />}
                        {item.label}
                      </button>
                    )}

                    {item.type === 'file' && (
                      <label className="file-input-label">
                        <input
                          type="file"
                          accept={item.accept}
                          onChange={item.onChange}
                          style={{ display: 'none' }}
                        />
                        <span className="btn btn-primary">
                          {item.icon && <item.icon size={16} />}
                          Choose File
                        </span>
                      </label>
                    )}

                    {item.type === 'info' && (
                      <div className="info-value">
                        {item.description}
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Clear Data Confirmation Modal */}
      {showClearConfirm && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowClearConfirm(false)}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <Trash2 size={24} />
              <h3>Clear All Data</h3>
            </div>
            <div className="modal-body">
              <p>
                Are you sure you want to permanently delete all your mood and journal entries? 
                This action cannot be undone.
              </p>
              <div className="data-summary">
                <div className="summary-item">
                  <span className="summary-label">Mood Entries:</span>
                  <span className="summary-value">{moodEntries.length}</span>
                </div>
                <div className="summary-item">
                  <span className="summary-label">Journal Entries:</span>
                  <span className="summary-value">{journalEntries.length}</span>
                </div>
              </div>
            </div>
            <div className="modal-actions">
              <button
                className="btn btn-warning"
                onClick={() => setShowClearConfirm(false)}
              >
                Cancel
              </button>
              <button
                className="btn btn-danger"
                onClick={handleClearData}
              >
                Clear All Data
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Settings; 