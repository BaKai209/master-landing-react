import React from 'react';
import './App.css';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Features from './components/features/Features';
import Analytics from './components/Analitytics/Analytics';
import Infrastructure from './components/Infrastructure/Infrastructure';
import PreCalificadorEstetico from './components/PrecalificadorEstetico';
import {Analytics as VercelAnalytics} from '@vercel/analytics/react';
import DrivingSchoolModule from './components/DrivingSchoolModule';
import TodoResorteCatalog from './components/TodoResorteCatalog';
function App() {

  // Detecta Si el enlace Viene con ?escuela=
  const isDrivingSchool = new URLSearchParams(window.location.search).has('escuela');
  const params = new URLSearchParams(window.location.search);
if (params.get('escuela') === 'Todo-Resorte' || params.get('cliente') === 'Todo-Resorte') {
  return <TodoResorteCatalog />;
}



  return (
    <div className="App">
      
      
      {isDrivingSchool ? (<DrivingSchoolModule/>
      ) : (<>
      <Navbar />
      <Hero />
      <Features/>
      <Analytics />
      <Infrastructure />
      <PreCalificadorEstetico />
      <DrivingSchoolModule />
      </>)}
      <VercelAnalytics />
    </div>
  );
}

export default App;
