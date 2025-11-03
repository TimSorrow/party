import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Calendar from './Calendar';
import Content from './Content';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <div>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero />
      <Calendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      <Content selectedDate={selectedDate} />
    </div>
  );
}

export default App;
