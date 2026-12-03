import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import Navbar from './components/Navbar';
import EventCreate from './components/EventCreate';
import EventDetail from './components/EventDetail';
import EventUpdate from './components/EventUpdate';
import Footer from './components/Footer';
import { Auth, EventReport } from './components/Auth';

// Automatically attach JWT token to every Axios request
axios.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/events" />} />
        <Route path="/login" element={<Auth />} />
        <Route path="/events" element={<EventDetail />} />
        <Route path="/event-detail" element={<EventDetail />} />
        <Route path="/event-create" element={<EventCreate />} />
        <Route path="/event-update" element={<EventUpdate />} />
        <Route path="/reports" element={<EventReport />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;