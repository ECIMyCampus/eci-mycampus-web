import React from 'react';
import { HomeGate } from '../components/home/HomeGate';

export default function HomePage() {
  // Con sesión: el radar de la comunidad. Sin sesión: la portada del campus.
  return <HomeGate />;
}
