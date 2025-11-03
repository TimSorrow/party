import React, { useState, useEffect } from 'react';

interface Event {
  id: number;
  name: string;
  date: string;
  location: string;
  description: string;
  price: number;
  image: string;
}

interface ContentProps {
  selectedDate: Date | null;
}

const Content: React.FC<ContentProps> = ({ selectedDate }) => {
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    fetch('http://localhost:3001/events')
      .then(response => response.json())
      .then(data => setEvents(data));
  }, []);

  const filteredEvents = selectedDate
    ? events.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate.toDateString() === selectedDate.toDateString();
      })
    : events;

  return (
    <div className="container px-4 py-5">
      <h2 className="pb-2 border-bottom">Upcoming Events</h2>
      <div className="row g-4 py-5 row-cols-1 row-cols-lg-3">
        {filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <div className="col d-flex align-items-start" key={event.id}>
              <div className="card p-3 bg-body-tertiary">
                <img src={event.image} alt={event.name} className="img-fluid mb-3" />
                <h2>{event.name}</h2>
                <p>{event.description}</p>
                <ul className="list-unstyled">
                  <li><strong>Date:</strong> {new Date(event.date).toLocaleDateString()}</li>
                  <li><strong>Location:</strong> {event.location}</li>
                  <li><strong>Price:</strong> ${event.price}</li>
                </ul>
                <a href="#" className="btn btn-primary">
                  Buy Tickets
                </a>
              </div>
            </div>
          ))
        ) : (
          <p>No events found for the selected date.</p>
        )}
      </div>
    </div>
  );
};

export default Content;
