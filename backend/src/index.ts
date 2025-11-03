import express from 'express';
import type { Request, Response } from 'express';

const app = express();
const port = 3002; // Different port from the frontend and json-server

interface Event {
  id: number;
  name: string;
  date: string;
  location: string;
  description: string;
  price: number;
  image: string;
  category: string;
}

const events: Event[] = [
  {
    id: 1,
    name: 'Beach Party',
    date: '2025-12-24T22:00:00',
    location: 'Playa de las Teresitas',
    description: 'The biggest beach party of the year!',
    price: 25,
    image: 'https://picsum.photos/seed/picsum/400/300',
    category: 'Parties'
  },
  {
    id: 2,
    name: "New Year's Eve Gala",
    date: '2025-12-31T20:00:00',
    location: 'Auditorio de Tenerife',
    description: 'Celebrate the new year in style.',
    price: 150,
    image: 'https://picsum.photos/seed/picsum/400/300',
    category: 'Parties'
  },
  {
    id: 3,
    name: 'Summer Music Festival',
    date: '2026-07-15T18:00:00',
    location: 'Parque Marítimo César Manrique',
    description: 'Three days of non-stop music.',
    price: 75,
    image: 'https://picsum.photos/seed/picsum/400/300',
    category: 'Festivals'
  },
  {
    id: 4,
    name: 'Tenerife Carnival 2026',
    date: '2026-02-17T20:00:00',
    location: 'Santa Cruz de Tenerife',
    description: 'One of the biggest carnivals in the world!',
    price: 50,
    image: 'https://picsum.photos/seed/carnival/400/300',
    category: 'Festivals'
  },
  {
    id: 5,
    name: 'Phe Festival 2025',
    date: '2025-09-05T18:00:00',
    location: 'Puerto de la Cruz',
    description: 'Independent music and culture festival.',
    price: 40,
    image: 'https://picsum.photos/seed/phe/400/300',
    category: 'Festivals'
  },
  {
    id: 6,
    name: 'San Andrés Festival 2025',
    date: '2025-11-29T19:00:00',
    location: 'Puerto de la Cruz',
    description: 'Traditional festival celebrating the new wine season.',
    price: 10,
    image: 'https://picsum.photos/seed/sanandres/400/300',
    category: 'Festivals'
  }
];

const categories = ['Festivals', 'Parties', 'Movies', 'Concerts', 'Sports'];

app.get('/api/categories', (req: Request, res: Response) => {
  res.json(categories);
});

app.get('/api/events', (req: Request, res: Response) => {
  let filteredEvents = events;

  const { category, search } = req.query;

  if (category) {
    filteredEvents = filteredEvents.filter(event => event.category === category);
  }

  if (search) {
    filteredEvents = filteredEvents.filter(event =>
      event.name.toLowerCase().includes((search as string).toLowerCase()) ||
      event.description.toLowerCase().includes((search as string).toLowerCase())
    );
  }

  res.json(filteredEvents);
});

app.listen(port, () => {
  console.log(`Backend server is running at http://localhost:${port}`);
});