import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { fetchEvents } from '../firebase/firebase';
import EventCard from './EventCard';
import SearchBar from './SearchBar';
import LoadingSkeleton from './LoadingSkeleton';
import toast from 'react-hot-toast';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [lastClickedEventId, setLastClickedEventId] = useLocalStorage('lastClickedEventId', null);

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true);
      const eventsData = await fetchEvents();
      setEvents(eventsData);
      setFilteredEvents(eventsData);
    } catch (error) {
      console.error('Error loading events:', error);
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredEvents(events);
      return;
    }
    const filtered = events.filter(event =>
      event.name.toLowerCase().includes(searchTerm.toLowerCase().trim())
    );
    setFilteredEvents(filtered);
  }, [searchTerm, events]);

  const handleEventClick = (eventId) => {
    setLastClickedEventId(eventId);
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>📅 Events Dashboard</h1>
          <div className="user-info">
            <span>Loading events...</span>
          </div>
        </div>
        <LoadingSkeleton />
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>📅 Events Dashboard</h1>
        <div className="user-info">
          <span>👤 {user?.email}</span>
          <button onClick={handleLogout} className="logout-button">
            Logout
          </button>
        </div>
      </div>
      
      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
      
      <div className="events-grid">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard
              key={event.id}
              event={event}
              isHighlighted={event.id === lastClickedEventId}
              onClick={handleEventClick}
            />
          ))
        ) : (
          <div className="no-events">
            <p>{searchTerm ? `No events found matching "${searchTerm}"` : 'No events available'}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;