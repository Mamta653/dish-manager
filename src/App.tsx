import { useEffect, useState } from 'react';
import axios from 'axios';
import { io } from 'socket.io-client';

const API = 'http://localhost:3000';
const socket = io(API);

interface Dish {
  dishId: string;
  dishName: string;
  imageUrl: string;
  isPublished: boolean;
}

function App() {
  const [dishes, setDishes] = useState<Dish[]>([]);

  useEffect(() => {
    fetchDishes();

    socket.on('dishUpdated', (updatedDish: Dish) => {
      setDishes(prev =>
        prev.map(d => d.dishId === updatedDish.dishId ? updatedDish : d)
      );
    });

    return () => {
      socket.off('dishUpdated');
    };
  }, []);

  const fetchDishes = async () => {
    const res = await axios.get(`${API}/dishes`);
    setDishes(res.data);
  };

  const toggleDish = async (dishId: string) => {
    const res = await axios.patch(`${API}/dishes/${dishId}/toggle`);
    setDishes(prev =>
      prev.map(d => d.dishId === dishId ? res.data : d)
    );
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>🍽️ Dish Management Dashboard</h1>
      <p style={{ color: 'gray' }}>Dashboard auto-updates in real-time via WebSocket</p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
        {dishes.map(dish => (
          <div key={dish.dishId} style={{
            border: '1px solid #ddd',
            borderRadius: '10px',
            padding: '15px',
            width: '200px',
            textAlign: 'center',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
          }}>
            <img
              src={dish.imageUrl}
              alt={dish.dishName}
              style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px' }}
            />
            <h3>{dish.dishName}</h3>
            <p style={{ color: dish.isPublished ? 'green' : 'red' }}>
              {dish.isPublished ? '✅ Published' : '❌ Unpublished'}
            </p>
            <button
              onClick={() => toggleDish(dish.dishId)}
              style={{
                padding: '8px 16px',
                backgroundColor: dish.isPublished ? '#ff4444' : '#44bb44',
                color: 'white',
                border: 'none',
                borderRadius: '5px',
                cursor: 'pointer'
              }}
            >
              {dish.isPublished ? 'Unpublish' : 'Publish'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
