import React, { useState } from 'react';
import './TodoResorteCatalog.css';

const PRODUCTOS = [
  {
    id: 'TR-001',
    nombre: 'Resorte Soporte Lateral 9CM Ref. AKT110',
    categoria: 'Motocicletas',
    material: 'Acero al Carbono Zincado Amarillo',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-1.png',
  },
  {
    id: 'TR-002',
    nombre: 'Resorte Soporte Lateral 09CM Ref. V80',
    categoria: 'Motocicletas',
    material: 'Acero Templado Alta Resistencia',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-2.png',
  },
  {
    id: 'TR-003',
    nombre: 'Resorte Soporte Lateral 11CM Ref. AX 100',
    categoria: 'Motocicletas',
    material: 'Acero al Carbono Tropicalizado',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-3.png',
  },
  {
    id: 'TR-004',
    nombre: 'Resorte Soporte Lateral 11CM Ref. AKT125-NKD',
    categoria: 'Motocicletas',
    material: 'Acero Templado Zincado',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-4.png',
  },
  {
    id: 'TR-005',
    nombre: 'Resorte Soporte Lateral 10CM Ref. FZ 16',
    categoria: 'Motocicletas',
    material: 'Acero Inoxidable / Alto Carbono',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-5.png',
  },
  {
    id: 'TR-006',
    nombre: 'Resorte Soporte Lateral 10CM Ref. GN - GS',
    categoria: 'Motocicletas',
    material: 'Acero Cromo-Silicio SAE 9254',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-6.png',
  },
  {
    id: 'TR-007',
    nombre: 'Resorte Soporte Lateral 12CM Ref. VIVA',
    categoria: 'Motocicletas',
    material: 'Acero Templado en Aceite',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-7.png',
  },
  {
    id: 'TR-008',
    nombre: 'Resorte Soporte Lateral 16CM Ref. TT',
    categoria: 'Motocicletas',
    material: 'Acero Aleado Alta Resistencia',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-8.png',
  },
  {
    id: 'TR-009',
    nombre: 'Resorte Soporte Lateral 13CM Ref. PULSAR - DISCOVER - BOXER',
    categoria: 'Motocicletas',
    material: 'Acero Galvanizado / Inoxidable',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-9.png',
  },
  {
    id: 'TR-010',
    nombre: 'Resorte Soporte Lateral 17CM Ref. XTZ',
    categoria: 'Motocicletas',
    material: 'Según requerimiento técnico',
    aplicacion: 'Retorno de pedal de freno y soporte lateral de motocicleta',
    imagen: '/resortes/resorte-10.png',
  },
];

const CATEGORIAS = [
  'Todos',
  'Motocicletas',
  'Automotriz',
  'Industrial',
  'Agrícola',
  'Pines y Sobre Medida',
];

export default function TodoResorteCatalog() {
  const params = new URLSearchParams(window.location.search);
  const whatsappDestino = params.get('wa') || '573102025439';
  React.useEffect(() => {
    document.title = 'TODO RESORTE | Catálogo Industrial y Automotriz - Bogotá';
  }, []);

  const [categoriaActiva, setCategoriaActiva] = useState('Todos');
  const [busqueda, setBusqueda] = useState('');

  const [tipoResorte, setTipoResorte] = useState('Extensión / Tracción');
  const [sector, setSector] = useState('Motocicletas / Automotriz');
  const [cantidad, setCantidad] = useState('1 a 10 unidades');
  const [tieneMuestra, setTieneMuestra] = useState('Sí, tengo muestra física o medidas');

  const productosFiltrados = PRODUCTOS.filter((item) => {
    const coincideCategoria =
      categoriaActiva === 'Todos' || item.categoria === categoriaActiva;
    const coincideTexto =
      item.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.id.toLowerCase().includes(busqueda.toLowerCase()) ||
      item.aplicacion.toLowerCase().includes(busqueda.toLowerCase());
    return coincideCategoria && coincideTexto;
  });

  const cotizarProducto = (item) => {
    const texto = `Hola *TODO RESORTE*, vengo desde su Catálogo Digital y quiero cotizar:\n• *Referencia:* ${item.id} - ${item.nombre}\n• *Línea:* ${item.categoria}\n• *Material:* ${item.material}\n¿Me confirman disponibilidad y precio por favor?`;
    window.open(
      `https://wa.me/${whatsappDestino}?text=${encodeURIComponent(texto)}`,
      '_blank'
    );
  };

  const cotizarSobreMedida = (e) => {
    e.preventDefault();
    const texto = `Hola *TODO RESORTE*, solicito cotización de fabricación:\n• *Tipo de resorte:* ${tipoResorte}\n• *Sector:* ${sector}\n• *Cantidad estimada:* ${cantidad}\n• *Muestra/Plano:* ${tieneMuestra}`;
    window.open(
      `https://wa.me/${whatsappDestino}?text=${encodeURIComponent(texto)}`,
      '_blank'
    );
  };

  return (
    <div className="tr-page">
      <div className="tr-topbar">
        Fábrica Nacional en Bogotá • Calle 16 A Sur No. 24 F - 02 • Tel: (601) 278 2676 / 310 202 5439
      </div>

      <header className="tr-header">
        <div className="tr-container tr-header-inner">
          <div className="tr-brand">
            <div className="tr-brand-row">
              <span className="tr-logo-badge">TODO RESORTE</span>
              <span className="tr-years-badge">40 Años de Trayectoria</span>
            </div>
            <p className="tr-subtitle">
              Calidad Tipo Original • Fabricación de Resortes y Pines en General
            </p>
          </div>

          <div className="tr-header-actions">
            <a href="#cotizador-medida" className="tr-btn tr-btn-dark">
              Cotizar Sobre Medida
            </a>
            <a
              href="/catalogo-todoresorte.pdf"
              target="_blank"
              rel="noreferrer"
              className="tr-btn tr-btn-outline"
            >
              Descargar PDF
            </a>
          </div>
        </div>
      </header>

      <section className="tr-hero">
        <div className="tr-container tr-hero-grid">
          <div>
            <span className="tr-hero-tag">
              DESPACHOS EN BOGOTÁ Y A NIVEL NACIONAL
            </span>
            <h1 className="tr-hero-title">
              Resortes y Pines Industriales con{' '}
              <span className="tr-text-red">Calidad Tipo Original</span>
            </h1>
            <p className="tr-hero-desc">
              40 años fabricando resortes de compresión, extensión, torsión,
              espirales y pines bajo muestra o plano para el sector automotriz,
              motocicletas, agro e industria.
            </p>
            <div className="tr-hero-buttons">
              <a href="#catalogo" className="tr-btn tr-btn-primary">
                Ver Catálogo de Referencias
              </a>
              <a href="#cotizador-medida" className="tr-btn tr-btn-glass">
                Cotizar por Muestra o Plano →
              </a>
            </div>
          </div>

          <div className="tr-hero-card">
            <h3 className="tr-hero-card-title">
              ¿Por qué talleres e industrias eligen TODO RESORTE?
            </h3>
            <ul className="tr-hero-list">
              <li>
                <strong>40 años de experiencia metalmecánica</strong> en Colombia.
              </li>
              <li>
                <strong>Acabados de alta durabilidad:</strong> tropicalizado,
                zincado, templado e inoxidable.
              </li>
              <li>
                <strong>Fabricación unitaria o por lote:</strong> desde 1
                muestra hasta producción industrial.
              </li>
              <li>
                <strong>Atención directa de fábrica:</strong> sin intermediarios
                en el barrio Restrepo, Bogotá.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <main id="catalogo" className="tr-container tr-main">
        <div className="tr-catalog-top">
          <div>
            <h2 className="tr-section-title">Catálogo de Referencias</h2>
            <p className="tr-section-sub">
              Filtra por línea o busca por moto, vehículo o referencia
            </p>
          </div>

          <input
            type="text"
            placeholder="Buscar Ej: XTZ, TR-002, suspensión, pin..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="tr-search-input"
          />
        </div>

        <div className="tr-tabs">
          {CATEGORIAS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoriaActiva(cat)}
              className={`tr-tab ${categoriaActiva === cat ? 'active' : ''}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="tr-grid">
          {productosFiltrados.map((item) => (
            <article key={item.id} className="tr-card">
              <div className="tr-card-img-box">
                <span className="tr-badge-id">{item.id}</span>
                <span className="tr-badge-cat">{item.categoria}</span>
                <img
                  src={item.imagen}
                  alt={item.nombre}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://placehold.co+' +
                      item.id;
                  }}
                  className="tr-card-img"
                />
              </div>

              <div className="tr-card-body">
                <div>
                  <h3 className="tr-card-title">{item.nombre}</h3>
                  <p className="tr-card-meta"><strong>Material:</strong> {item.material}</p>
                  <p className="tr-card-meta"><strong>Aplicación:</strong> {item.aplicacion}</p>
                </div>
                <button type="button" onClick={() => cotizarProducto(item)} className="tr-btn tr-btn-wa">
                  Cotizar esta referencia por WhatsApp →
                </button>
              </div>
            </article>
          ))}
        </div>
        <section id="cotizador-medida" className="tr-quote-box">
          <div className="tr-quote-inner">
            <span className="tr-quote-kicker">Cotización Express de Fábrica</span>
            <h2 className="tr-section-title">¿Necesitas fabricar un resorte o pin sobre medida?</h2>
            <p className="tr-section-sub">
              Selecciona las especificaciones básicas y envía tu solicitud pre-calificada a WhatsApp.
            </p>
            <form onSubmit={cotizarSobreMedida} className="tr-form-grid">
            <div className="tr-field">
                <label>1. Tipo de Resorte / Pieza</label>
                <select value={tipoResorte} onChange={(e) => setTipoResorte(e.target.value)}>
                  <option>Extensión / Tracción</option>
                  <option>Compresión Helicoidal</option>
                  <option>Torsión</option>
                  <option>Espiral de Suspensión</option>
                  <option>Pines / Pasadores / Flejes</option>
                </select>
              </div>
              <div className="tr-field">
                <label>2. Sector de Aplicación</label>
                <select value={sector} onChange={(e) => setSector(e.target.value)}>
                  <option>Motocicletas / Automotriz</option>
                  <option>Industrial / Maquinaria</option>
                  <option>Agrícola</option>
                  <option>Ferretería / Repuestos</option>
                </select>
              </div>
              <div className="tr-field">
                <label>3. Cantidad Estimada</label>
                <select value={cantidad} onChange={(e) => setCantidad(e.target.value)}>
                  <option>1 a 10 unidades</option>
                  <option>11 a 50 unidades</option>
                  <option>51 a 200 unidades</option>
                  <option>Más de 200 unidades (Lote)</option>
                </select>
              </div>
              <div className="tr-field">
                <label>4. ¿Cuentas con muestra o plano?</label>
                <select value={tieneMuestra} onChange={(e) => setTieneMuestra(e.target.value)}>
                  <option>Sí, tengo muestra física o medidas</option>
                  <option>Sí, tengo plano técnico</option>
                  <option>No, necesito asesoría en planta</option>
                </select>
              </div>
              <div className="tr-field-full">
                <button type="submit" className="tr-btn tr-btn-submit">
                  Enviar Solicitud Técnica a WhatsApp →
                </button>
              </div>
            </form>
          </div>
        </section>
      </main>
      <footer className="tr-footer">
        <div className="tr-container tr-footer-inner">
          <div>
            <p className="tr-footer-title">TODO RESORTE — 40 Años Trabajando por el Progreso de Colombia</p>
            <p>Calle 16 A Sur No. 24 F - 02, Barrio Restrepo, Bogotá D.C.</p>
            <p>Teléfonos: (601) 278 2676 • 310 202 5439 • 315 310 9309 • 311 230 0738</p>
          </div>
          <div className="tr-footer-right">
            <p>Correo: todoresortebogota@yahoo.com.co</p>
            <p className="tr-footer-copy">Desarrollado por Mora Tech Suite</p>
          </div>
        </div>
      </footer>
    </div>
  );
}





