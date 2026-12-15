import React, { useState, useEffect } from 'react';

const PRODUCTOS_SAYGAB = [
  {
    id: 'SG-01',
    nombre: 'Camiseta Oversize AMIRI Edition',
    tela: 'Poliéster de Alta Densidad • Caída Estructurada',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-01.png',
  },
  {
    id: 'SG-02',
    nombre: 'Camiseta Oversize PRADA Edition',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-02.png',
  },
  {
    id: 'SG-03',
    nombre: 'Camiseta Oversize GUCCI Edition',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-03.png',
  },{
    id: 'SG-04',
    nombre: 'Buso Tipo Importacion - Texturizado BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-04.png',
  },
  {
    id: 'SG-05',
    nombre: 'Buso Tipo Importacion - BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-05.png',
  },
  {
    id: 'SG-06',
    nombre: 'Buso Tipo Importacion - Texturizado BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-06.png',
  },
  {
    id: 'SG-07',
    nombre: 'Buso Tipo Importacion - Texturizado BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-07.png',
  },
  {
    id: 'SG-08',
    nombre: 'Buso Tipo Importacion - Texturizado BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-08.png',
  },
  {
    id: 'SG-09',
    nombre: 'Buso Tipo Importacion - Texturizado BLUE-MOON',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$80.000',
    precioMayor: '$60.000 (desde 6 und)',
    img: '/productosSayGab/saygab-09.png',
  },
  {
    id: 'SG-10',
    nombre: 'Camiseta Oversize CLEMONT Edition',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-10.png',
  },
  {
    id: 'SG-11',
    nombre: 'Camiseta Oversize FENDI Edition',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-11.png',
  },
  {
    id: 'SG-12',
    nombre: 'Camiseta Oversize GOLD Edition',
    tela: 'Poliéster Alta Densidad • Cero Deformación',
    precioDetal: '$60.000',
    precioMayor: '$45.000 (desde 6 und)',
    img: '/productosSayGab/saygab-12.png',
  },

];

export default function SayGabTienda() {
  const [talla, setTalla] = useState('M');
  const [modalidad, setModalidad] = useState('Al Detal');

  // Reemplaza este número por el WhatsApp real de la dueña de SAYGAB (con 57 adelante)
  const WHATSAPP_SAYGAB = '573108173741';

  useEffect(() => {
    document.title = 'SAYGAB | Catálogo Oficial & Pedidos WhatsApp';
  }, []);

  const pedirProducto = (prod) => {
    const mensaje = `Hola SAYGAB 👋 Quiero pedir:\n• Prenda: *${prod.nombre}* (${prod.id})\n• Modalidad: *${modalidad}*\n• Talla: *${talla}*\n¿Me confirman disponibilidad y envío?`;
    window.open(`https://wa.me/${WHATSAPP_SAYGAB}?text=${encodeURIComponent(mensaje)}`, '_blank');
  };

  return (
    <div style={{ background: '#F4EFEA', minHeight: '100vh', fontFamily: 'system-ui, sans-serif', color: '#18181B' }}>
      {/* Encabezado Editorial */}
      <header style={{ background: '#18181B', color: '#F4EFEA', padding: '22px 16px', textAlign: 'center', borderBottom: '2px solid #B5A89B' }}>
        <div style={{ fontSize: '11px', letterSpacing: '0.22em', color: '#D6CCC2', marginBottom: '6px' }}>
          COLECCIÓN ESPECIAL DECEMBRINA
        </div>
        <h1 style={{ margin: 0, fontSize: '28px', letterSpacing: '0.16em', fontWeight: 800 }}>SAYGAB</h1>
        <p style={{ margin: '6px 0 0', fontSize: '12.5px', color: '#E5E7EB' }}>
          Poliéster de Alta Densidad • Ventas al Por Mayor y al Detal
        </p>
      </header>

      {/* Selector Rápido de Modalidad y Talla */}
      <section style={{ maxWidth: '520px', margin: '18px auto 8px', padding: '0 16px' }}>
        <div style={{ background: '#FFFFFF', border: '1px solid #D6CCC2', borderRadius: '10px', padding: '14px' }}>
          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#5C534A', marginBottom: '8px' }}>
            1. ELIGE MODALIDAD DE COMPRA:
          </div>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
            {['Al Detal', 'Al Por Mayor (6+ und)'].map((opcion) => (
              <button
                key={opcion}
                type="button"
                onClick={() => setModalidad(opcion)}
                style={{
                  flex: 1,
                  padding: '9px',
                  borderRadius: '6px',
                  border: modalidad === opcion ? '1.5px solid #18181B' : '1px solid #D6CCC2',
                  background: modalidad === opcion ? '#18181B' : '#FAF8F5',
                  color: modalidad === opcion ? '#FFFFFF' : '#18181B',
                  fontWeight: 700,
                  fontSize: '12px',
                  cursor: 'pointer',
                }}
              >
                {opcion}
              </button>
            ))}
          </div>

          <div style={{ fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em', color: '#5C534A', marginBottom: '8px' }}>
            2. SELECCIONA TU TALLA:
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            {['S', 'M', 'L', 'XL', 'XXL'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTalla(t)}
                style={{
                  flex: 1,
                  padding: '8px',
                  borderRadius: '6px',
                  border: talla === t ? '1.5px solid #18181B' : '1px solid #D6CCC2',
                  background: talla === t ? '#18181B' : '#FAF8F5',
                  color: talla === t ? '#FFFFFF' : '#18181B',
                  fontWeight: 800,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Catálogo de Prendas */}
      <main style={{ maxWidth: '520px', margin: '0 auto', padding: '10px 16px 32px', display: 'flex', flexDirection: 'column', gap: '14px',}}>
        {PRODUCTOS_SAYGAB.map((prod) => (
          <div key={prod.id} style={{ background: '#FFFFFF', border: '1px solid #D6CCC2', borderRadius: '10px', overflow: 'hidden' }}>
            <div style={{ background: '#EFEAE4', height: '190px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <img
                src={prod.img}
                alt={prod.nombre}
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
                style={{ maxHeight: '180px', maxWidth: '90%', objectFit: 'contain' }}
              />
            </div>
            <div style={{ padding: '14px' }}>
              <div style={{ fontSize: '10px', letterSpacing: '0.12em', color: '#8A7E72', fontWeight: 700 }}>{prod.id}</div>
              <h2 style={{ margin: '2px 0 4px', fontSize: '16px', fontWeight: 800 }}>{prod.nombre}</h2>
              <p style={{ margin: '0 0 10px', fontSize: '12px', color: '#5C534A' }}>{prod.tela}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', fontSize: '12.5px' }}>
                <span><strong>Detal:</strong> {prod.precioDetal}</span>
                <span style={{ color: '#15803D', fontWeight: 700 }}>Mayor: {prod.precioMayor}</span>
              </div>
              <button
                type="button"
                onClick={() => pedirProducto(prod)}
                style={{
                  width: '100%',
                  background: '#16A34A',
                  color: '#FFFFFF',
                  border: 'none',
                  padding: '11px',
                  borderRadius: '8px',
                  fontWeight: 800,
                  fontSize: '13px',
                  cursor: 'pointer',
                }}
              >
                Pedir Talla {talla} por WhatsApp →
              </button>
            </div>
          </div>
        ))}
      </main>

      {/* Pie de marca */}
      <footer style={{ textAlign: 'center', padding: '14px', fontSize: '11px', color: '#8A7E72', borderTop: '1px solid #D6CCC2' }}>
        Infraestructura Digital por <strong>MORA | TECH SUITE</strong>
      </footer>
    </div>
  );
}
