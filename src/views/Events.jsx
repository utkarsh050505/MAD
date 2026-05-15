import React from 'react';

const Events = ({ eventsData }) => {
  return (
    <div className="animate-slide-up">
      <header className="page-header">
        <h1 className="page-title">Campus Events</h1>
        <p className="page-subtitle">Join hands with others to make a bigger impact</p>
      </header>

      <div className="events-list">
        {eventsData.map(event => {
          const dateObj = new Date(event.date); // For demo, we just split it visually if we want.
          const dateStr = event.date.split(',')[0];
          const timeStr = event.date.split(',')[1] || '';
          const month = dateStr.split(' ')[0] || 'Oct';
          const day = dateStr.split(' ')[1] || '15';

          return (
            <div key={event.id} className="event-card">
               <div className="event-date-box">
                 <div className="event-month">{month}</div>
                 <div className="event-day">{day}</div>
               </div>
               <div className="event-details">
                 <h3 className="event-title">{event.title}</h3>
                 <div className="event-meta">
                   📍 {event.location}
                 </div>
                 <div className="event-meta">
                   ⏰ {timeStr.trim()}
                 </div>
                 <button className="btn-rsvp">Count me in!</button>
               </div>
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Events;
