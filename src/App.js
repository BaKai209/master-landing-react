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
import TodoResorteHojaFisica from './components/TodoResorteHojaFisica';
import SayGabTienda from './components/SayGabTienda';


function App() {

  // Detecta Si el enlace Viene con ?escuela=
  const isDrivingSchool = new URLSearchParams(window.location.search).has('escuela');
  const params = new URLSearchParams(window.location.search);
if (params.get('escuela') === 'Todo-Resorte' || params.get('cliente') === 'Todo-Resorte') {
  return <TodoResorteCatalog />;
}

if (params.get('cliente') === 'Todo-Resorte-Hoja') {
  return <TodoResorteHojaFisica />;
}

if (params.get('cliente') === 'SayGab') {
  return <SayGabTienda />;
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
