import React, { useState } from 'react';
import { seedDatabase, clearDatabase } from '../utils/seedData';

const AdminPanel = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeedDatabase = async () => {
    setIsLoading(true);
    setMessage('');
    
    try {
      const success = await seedDatabase();
      if (success) {
        setMessage('✅ Database seeded successfully! Check the Dashboard to see the new candidates.');
      } else {
        setMessage('❌ Failed to seed database. Please check your Firebase configuration.');
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearDatabase = async () => {
    if (!window.confirm('⚠️ Are you sure you want to clear all data? This action cannot be undone.')) {
      return;
    }
    
    setIsLoading(true);
    setMessage('');
    
    try {
      const success = await clearDatabase();
      if (success) {
        setMessage('🗑️ Database cleared successfully!');
      } else {
        setMessage('❌ Failed to clear database.');
      }
    } catch (error) {
      setMessage('❌ Error: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="admin-panel-container">
      <div className="admin-panel-header">
        <h3>🔧 Admin Panel</h3>
        <p>Manage your internship portal database</p>
      </div>

      <div className="admin-actions">
        <div className="admin-card">
          <h4>🌱 Seed Database</h4>
          <p>Add sample candidates to test the portal functionality</p>
          <button
            onClick={handleSeedDatabase}
            disabled={isLoading}
            className="admin-btn seed-btn"
          >
            {isLoading ? 'Seeding...' : '🌱 Add Sample Data'}
          </button>
        </div>

        <div className="admin-card">
          <h4>🗑️ Clear Database</h4>
          <p>Remove all candidates (use with caution)</p>
          <button
            onClick={handleClearDatabase}
            disabled={isLoading}
            className="admin-btn clear-btn"
          >
            {isLoading ? 'Clearing...' : '🗑️ Clear All Data'}
          </button>
        </div>
      </div>

      {message && (
        <div className={`admin-message ${message.includes('❌') ? 'error' : 'success'}`}>
          {message}
        </div>
      )}

      <div className="admin-info">
        <h4>📋 Instructions:</h4>
        <ol>
          <li><strong>Set up Firebase:</strong> Create a Firebase project and enable Firestore</li>
          <li><strong>Update config:</strong> Replace the Firebase config in <code>src/firebase.js</code></li>
          <li><strong>Seed data:</strong> Click "Add Sample Data" to populate the database</li>
          <li><strong>Test features:</strong> Navigate through all tabs to see real-time updates</li>
          <li><strong>Add candidates:</strong> Use the "Add Candidate" tab to add new entries</li>
        </ol>
      </div>
    </div>
  );
};

export default AdminPanel; 