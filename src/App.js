import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import './style.css';

export default function App() {
  const [step, setStep] = useState(1);
  const [tramites, setTramites] = useState([]);
  const [tramiteSeleccionado, setTramiteSeleccionado] = useState(null);
  const [fecha, setFecha] = useState('');
  const [hora, setHora] = useState('');
  const [nombre, setNombre] = useState('');
  const [rut, setRut] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [numeroTurno, setNumeroTurno] = useState('');
  const [error, setError] = useState('');

  const horasDisponibles = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '14:00', '14:30', '15:00'];

  useEffect(() => {
    cargarTramites();
  }, []);

  async function cargarTramites() {
    const { data, error } = await supabase.from('tramites').select('*').eq('activo', true);
    if (error) {
      console.error('Error cargando trámites:', error);
    } else {
      setTramites(data);
    }
  }

  async function confirmarReserva() {
    setEnviando(true);
    setError('');
  
    const { data, error } = await supabase.from('reservas').insert([
      {
        tramite_id: tramiteSeleccionado.id,
        fecha: fecha,
        hora: hora,
        nombre_ciudadano: nombre,
        rut_ciudadano: rut,
        email_ciudadano: email,
        telefono_ciudadano: telefono,
        estado: 'confirmado',
      },
    ]);
  
    setEnviando(false);
  
    if (error) {
      console.error('Error al guardar la reserva:', error);
      setError('Hubo un problema al guardar tu reserva. Intenta nuevamente.');
      return;
    }
  
    setStep(5);
  }

  function reiniciar() {
    setStep(1);
    setTramiteSeleccionado(null);
    setFecha('');
    setHora('');
    setNombre('');
    setRut('');
    setEmail('');
    setTelefono('');
    setNumeroTurno('');
    setError('');
  }

  return (
    <div className="ag-wrap">
      <div className="ag-header">
        <h1>Agendamiento Exámenes teóricos DGAC</h1>
        <p>Dirección General de Aeronáutica Civil</p>
      </div>

      <div className="steps-bar">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className={`step-circle ${step > n ? 'done' : step === n ? 'active' : 'pending'}`}>
            {step > n ? '✓' : n}
          </div>
        ))}
      </div>

      <div className="card">
        {step === 1 && (
          <div>
            <h3>Selecciona el tipo de exámen</h3>
            <p className="subtitle">Elige el exámen que necesitas agendar</p>
            <div className="service-grid">
              {tramites.map((t) => (
                <button
                  key={t.id}
                  className={`service-btn ${tramiteSeleccionado?.id === t.id ? 'selected' : ''}`}
                  onClick={() => setTramiteSeleccionado(t)}
                >
                  {t.nombre}
                </button>
              ))}
            </div>
            <div className="nav-row">
              <span></span>
              <button className="btn-next" disabled={!tramiteSeleccionado} onClick={() => setStep(2)}>
                Siguiente
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h3>Elige fecha y hora</h3>
            <p className="subtitle">Seleccione cuando quiere rendir exámen</p>
            <div className="form-row">
              <label>Fecha</label>
              <input type="date" value={fecha} onChange={(e) => setFecha(e.target.value)} />
            </div>
            <p className="section-label">Horarios disponibles</p>
            <div className="time-grid">
              {horasDisponibles.map((t) => (
                <button
                  key={t}
                  className={`time-btn ${hora === t ? 'selected' : ''}`}
                  onClick={() => setHora(t)}
                >
                  {t}
                </button>
              ))}
            </div>
            <div className="nav-row">
              <button className="btn-back" onClick={() => setStep(1)}>Volver</button>
              <button className="btn-next" disabled={!fecha || !hora} onClick={() => setStep(3)}>
                Siguiente
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h3>Datos personales</h3>
            <p className="subtitle">Ingrese sus datos para confirmar el exámen</p>
            <div className="form-row">
              <label>Nombre completo</label>
              <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)} placeholder="Ej: María González" />
            </div>
            <div className="form-row">
              <label>RUT o pasaporte</label>
              <input type="text" value={rut} onChange={(e) => setRut(e.target.value)} placeholder="12.345.678-9" />
            </div>
            <div className="form-row">
              <label>Correo electrónico</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="correo@ejemplo.cl" />
            </div>
            <div className="form-row">
              <label>Número de folio (Número de 6 digitos entregados por plataforma SIPA al realizar solicitud de exámen)</label>
              <input type="text" value={telefono} onChange={(e) => setTelefono(e.target.value)} placeholder="123456" />
            </div>
            <div className="nav-row">
              <button className="btn-back" onClick={() => setStep(2)}>Volver</button>
              <button className="btn-next" disabled={!nombre || !rut || !email} onClick={() => setStep(4)}>
                Revisar turno
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div>
            <h3>Confirmar reserva</h3>
            <p className="subtitle">Revisa los datos antes de confirmar</p>
            <div className="confirm-box">
              <div className="confirm-row"><span>Exámen</span><span>{tramiteSeleccionado?.nombre}</span></div>
              <div className="confirm-row"><span>Fecha</span><span>{fecha}</span></div>
              <div className="confirm-row"><span>Hora</span><span>{hora}</span></div>
              <div className="confirm-row"><span>Nombre</span><span>{nombre}</span></div>
              <div className="confirm-row"><span>RUT o pasaporte</span><span>{rut}</span></div>
              <div className="confirm-row"><span>Email</span><span>{email}</span></div>
              <div className="confirm-row"><span>Número de folio</span><span>{telefono}</span></div>
            </div>
            {error && <p className="error-text">{error}</p>}
            <div className="nav-row">
              <button className="btn-back" onClick={() => setStep(3)}>Volver</button>
              <button className="btn-next" disabled={enviando} onClick={confirmarReserva}>
                {enviando ? 'Guardando...' : 'Confirmar reserva'}
              </button>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="success-box">
            <h3>¡Exámen confirmado!</h3>
            <p className="subtitle">{fecha} — {hora}</p>      
            <button className="btn-next" onClick={reiniciar}>Agendar otro exámen</button>
          </div>
        )}
      </div>
    </div>
  );
}