import React, { useEffect } from 'react';

const ITEMS_TOYOTA = [
  { cod: 'TR-T 001', desc: 'Acelerador Toyota Corta', det: 'Resorte de retorno acelerador • Acero templado', precio: '$1.500', img: '/productos/TR-T-01.png' },
  { cod: 'TR-T 002', desc: 'Pedal Acelerador Toyota', det: 'Resorte tensión pedal • Acabado zincado', precio: '$2.200', img: '/productos/TR-T-02.png' },
  { cod: 'TR-T 003', desc: 'Clutch Toyota', det: 'Resorte retorno embrague • Alta fatiga', precio: '$2.200', img: '/productos/TR-T-03.png' },
  { cod: 'TR-T 004', desc: 'Banda Toyota M. Viejo Doble', det: 'Corto verde y largo negro • Sistema de freno', precio: '$2.500', img: '/productos/TR-T-04.png' },
  { cod: 'TR-T 005', desc: 'Banda Hilux Toyota Doble 4.5', det: 'Modelo nuevo largo negro • Servicio pesado', precio: '$2.500', img: '/productos/TR-T-05.png' },
  { cod: 'TR-T 006', desc: 'Banda Toyota Modelo Nuevo', det: 'Doble corta 4.5 azul • Precisión OEM', precio: '$2.500', img: '/productos/TR-T-06.png' },
  { cod: 'TR-T 007', desc: 'Banda Toyota Sencillo', det: 'Graduación 2 mm • Freno trasero', precio: '$1.500', img: '/productos/TR-T-07.png' },
  { cod: 'TR-T 008', desc: 'Resorte Freno de Mano Toyota', det: 'Dos clases • Acero al carbono', precio: '$1.500', img: '/productos/TR-T-08.png' },
  { cod: 'TR-T 009', desc: 'Resorte Caja Toyota', det: 'Selector de cambios • Alta resistencia', precio: '$1.300', img: '/productos/TR-T-09.png' },
  { cod: 'TR-T 010', desc: 'Pin Balinera Clutch Toyota', det: 'Seguro de horquilla / collarín', precio: '$1.200', img: '/productos/TR-T-10.png' },
  { cod: 'TR-T 011', desc: 'Gancho Ventanillas Toyota', det: 'Izquierdo y derecho • Acero templado', precio: '$1.300', img: '/productos/TR-T-11.png' },
  { cod: 'TR-T 012', desc: 'Pin Pastillas Toyota', det: 'Clases M1 y Liso 2 • Mordaza de freno', precio: '$1.500', img: '/productos/TR-T-12.png' },
  { cod: 'TR-T 013', desc: 'Puntillas Freno Toyota', det: 'Kit de sujeción bandas • Calidad tipo original', precio: '$1.500', img: '/productos/TR-T-13.png' },
];

export default function TodoResorteHojaFisica() {
  useEffect(() => {
    document.title = 'TODO RESORTE | Catálogo Oficial 2027 - Línea Toyota';
  }, []);

  return (
    <div style={{ background: '#111318', minHeight: '100vh', padding: '20px 12px', fontFamily: 'system-ui, sans-serif' }}>
      {/* Barra superior de control (no sale al imprimir si usas Ctrl+P) */}
      <div style={{ maxWidth: '820px', margin: '0 auto 14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '13px', fontWeight: 700, color: '#fde047' }}>
          Edición Exclusiva 2027 • Negro Carbón & Oro (Formato Carta)
        </span>
        <button
          type="button"
          onClick={() => window.print()}
          style={{
            background: 'linear-gradient(135deg, #eab308 0%, #ca8a04 100%)',
            color: '#0b0d10',
            border: '1px solid #fef08a',
            padding: '10px 18px',
            borderRadius: '8px',
            fontWeight: 800,
            cursor: 'pointer',
          }}
        >
          Guardar / Imprimir en PDF
        </button>
      </div>

      {/* Hoja Carta Ejecutiva */}
      <div
        style={{
          maxWidth: '820px',
          margin: '0 auto',
          background: '#fffdf7',
          border: '2px solid #eab308',
          boxShadow: '0 14px 35px rgba(0, 0, 0, 0.55)',
          borderRadius: '6px',
          overflow: 'hidden',
        }}
      >
        {/* Encabezado Negro & Oro */}
        <div
          style={{
            background: 'linear-gradient(135deg, #0b0d10 0%, #1c1f26 100%)',
            color: '#ffffff',
            padding: '20px 26px',
            borderBottom: '4px solid #eab308',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <img
              src="/TR-2-logo.png"
              alt="TODO RESORTE"
              style={{ height: '70px', width: 'auto', objectFit: 'contain', background: '#rgba(0, 0, 0, 0.55)', padding: '4px 5px 4px 0', borderRadius: '4px' }}
              >
              </img>
              <span
                style={{
                  background: '#eab308',
                  color: '#0b0d10',
                  fontSize: '11px',
                  fontWeight: 800,
                  padding: '3px 10px',
                  borderRadius: '99px',
                }}
              >
                40 AÑOS • EDICIÓN 2027
              </span>
            </div>
            <p style={{ margin: '7px 0 0', fontSize: '12px', color: '#fef08a' }}>
              Fabricamos toda clase de RESORTES y PINES • Calidad Tipo Original
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '14px', fontWeight: 800, color: '#fde047', letterSpacing: '0.04em' }}>
              LÍNEA AUTOMOTRIZ: TOYOTA
            </div>
            <div style={{ fontSize: '11px', color: '#d1d5db', marginTop: '2px' }}>
              CATÁLOGO OFICIAL 2027 • PÁGINA 01
            </div>
          </div>
        </div>

        {/* Tabla Técnica con Acentos Dorados */}
        <div style={{ padding: '18px 26px', background: 'radial-gradient(circle at top right, #fefce8 0%, #ffffff 65%)' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12.5px' }}>
            <thead>
              <tr style={{ background: '#14171d', color: '#fde047', textAlign: 'left', borderBottom: '2px solid #eab308' }}>
                <th style={{ padding: '9px 10px', width: '15%', letterSpacing: '0.04em' }}>CÓDIGO</th>
                <th style={{ padding: '9px 10px', width: '48%', letterSpacing: '0.04em' }}>REFERENCIA Y ESPECIFICACIÓN</th>
                <th style={{ padding: '9px 10px', width: '22%', textAlign: 'center', letterSpacing: '0.04em' }}>MUESTRA</th>
                <th style={{ padding: '9px 10px', width: '15%', textAlign: 'right', letterSpacing: '0.04em' }}>VALOR LISTA</th>
              </tr>
            </thead>
            <tbody>
              {ITEMS_TOYOTA.map((item, idx) => (
                <tr
                  key={item.cod}
                  style={{
                    borderBottom: '1px solid #fde68a',
                    background: idx % 2 === 0 ? '#ffffff' : '#fefce8',
                  }}
                >
                  {/* COLUMNA 1: CÓDIGO */}
                  <td style={{ padding: '7px 10px', fontWeight: 800, color: '#0b0d10', whiteSpace: 'nowrap' }}>
                    <span style={{ borderLeft: '3px solid #eab308', paddingLeft: '6px' }}>{item.cod}</span>
                  </td>

                  {/* COLUMNA 2: REFERENCIA */}
                  <td style={{ padding: '7px 10px' }}>
                    <div style={{ fontWeight: 700, color: '#111827' }}>{item.desc}</div>
                    <div style={{ fontSize: '11px', color: '#6b7280' }}>{item.det}</div>
                  </td>

                  {/* COLUMNA 3: MUESTRA */}
                  <td style={{ padding: '5px 10px', textAlign: 'center', verticalAlign: 'middle' }}>
                    {item.img ? (
                      <img
                        src={item.img}
                        alt={item.cod}
                        style={{ height: '90px', maxWidth: '115px', width: 'auto', objectFit: 'contain', display: 'inline-block' }}
                      />
                    ) : (
                      <span
                        style={{
                          display: 'inline-block',
                          border: '1px dashed #d97706',
                          background: '#fffbeb',
                          borderRadius: '4px',
                          padding: '4px 10px',
                          fontSize: '10px',
                          color: '#92400e',
                        }}
                      >
                        Foto limpia {item.cod}
                      </span>
                    )}
                  </td>

                  {/* COLUMNA 4: VALOR LISTA */}
                  <td style={{ padding: '7px 10px', textAlign: 'right', fontWeight: 800, color: '#92400e', whiteSpace: 'nowrap' }}>
                    {item.precio}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pie de Página Negro & Oro */}
        <div
          style={{
            background: '#0b0d10',
            color: '#f3f4f6',
            borderTop: '3px solid #eab308',
            padding: '12px 26px',
            fontSize: '11px',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '8px',
          }}
        >
          <span>
            <strong style={{ color: '#fde047' }}>Fábrica Bogotá:</strong> Calle 16 A Sur No. 24 F - 02, Barrio Restrepo
          </span>
          <span>
            <strong style={{ color: '#fde047' }}>Pedidos WhatsApp:</strong> 310 202 5439 • 315 310 9309 • (601) 278 2676
          </span>
        </div>
      </div>
    </div>
  );
}
