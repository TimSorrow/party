import React from 'react';

interface CalendarProps {
  selectedDate: Date | null;
  setSelectedDate: (date: Date | null) => void;
}

const Calendar: React.FC<CalendarProps> = ({ selectedDate, setSelectedDate }) => {
  const days = [];
  const today = new Date();

  for (let i = 0; i < 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    days.push(date);
  }

  const handleDateClick = (date: Date) => {
    if (selectedDate && selectedDate.getTime() === date.getTime()) {
      setSelectedDate(null); // Deselect if the same date is clicked again
    } else {
      setSelectedDate(date);
    }
  };

  return (
    <div className="container px-4 py-5">
      <h2 className="pb-2 border-bottom">Calendar</h2>
      <div className="d-flex justify-content-between">
        {days.map((day, index) => (
          <button
            key={index}
            className={`btn ${selectedDate && selectedDate.getTime() === day.getTime() ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => handleDateClick(day)}
          >
            <p className="fw-bold">{day.toLocaleDateString('en-US', { weekday: 'short' })}</p>
            <p>{day.toLocaleDateString('en-US', { day: 'numeric' })}</p>
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calendar;
