import React from 'react';

const EventCard = ({ event, isHighlighted, onClick }) => {
  const { id, name, date, location, description, imageUrl } = event;

  return (
    <div 
      className={`event-card ${isHighlighted ? 'highlighted' : ''}`}
      onClick={() => onClick(id)}
    >
      <div className="event-card-image">
        <img src={imageUrl || 'https://via.placeholder.com/300x200'} alt={name} />
      </div>
      <div className="event-card-content">
        <h3 className="event-title">{name}</h3>
        <p className="event-date">{date}</p>
        <p className="event-location">{location}</p>
        <p className="event-description">{description}</p>
        <button className="event-button">View Details</button>
      </div>
    </div>
  );
};

export default EventCard;