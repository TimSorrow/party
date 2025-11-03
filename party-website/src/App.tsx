import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Hero from './Hero';
import Calendar from './Calendar';
import Categories from './Categories';
import Content from './Content';

function App() {
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [theme, setTheme] = useState('light');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  const handleSelectCategory = (category: string | null) => {
    setSelectedCategory(category);
  };

  return (
    <div>
      <Navbar theme={theme} setTheme={setTheme} />
      <Hero onSearch={handleSearch} />
      <Calendar selectedDate={selectedDate} setSelectedDate={setSelectedDate} />
      <Categories onSelectCategory={handleSelectCategory} />
      <Content selectedDate={selectedDate} searchQuery={searchQuery} selectedCategory={selectedCategory} />
    </div>
  );
}

export default App;
