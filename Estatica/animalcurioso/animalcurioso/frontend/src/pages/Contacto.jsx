import { useState } from 'react';
import { Mail, MessageCircle, Send, CheckCircle, AlertCircle, MapPin, Phone, Clock } from 'lucide-react';
import './Contacto.css';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const initialForm = { nombre: '', email: '', asunto: '', mensaje: '' };

export default function Contacto() {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(null); // 'email' | 'whatsapp' | null
  const [feedback, setFeedback] = useState(null); // { type, msg }

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!form.nombre.trim()) return 'El nombre es obligatorio.';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) return 'Ingresa un correo válido.';
    if (!form.mensaje.trim()) return 'El mensaje no puede estar vacío.';
    return null;
  };

  const enviarEmail = async () => {
    const err = validate();
    if (err) { setFeedback({ type: 'error', msg: err }); return; }
    setLoading('email'); setFeedback(null);
    try {
      const res = await fetch(`${API}/api/contact/email`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (data.ok) {
        setFeedback({ type: 'success', msg: 'Correo enviado correctamente. Te respondemos pronto.' });
        setForm(initialForm);
      } else {
        setFeedback({ type: 'error', msg: data.error || 'Error al enviar el correo.' });
      }
    } catch {
      setFeedback({ type: 'error', msg: 'No se pudo conectar con el servidor.' });
    } finally { setLoading(null); }
  };

  const enviarWhatsApp = async () => {
    const err = validate();
    if (err) { setFeedback({ type: 'error', msg: err }); return; }
    setLoading('whatsapp'); setFeedback(null);
    try {
      const res = await fetch(`${API}/api/contact/whatsapp`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre: form.nombre, mensaje: form.mensaje }),
      });
      const data = await res.json();
      if (data.ok) { window.open(data.url, '_blank'); }
      else { setFeedback({ type: 'error', msg: data.error || 'Error generando el enlace.' }); }
    } catch {
      setFeedback({ type: 'error', msg: 'No se pudo conectar con el servidor.' });
    } finally { setLoading(null); }
  };

  return (
    <main className="section">
      <div className="container">
        <div className="section-header">
          <h1 className="section-title">Contacto</h1>
          <p className="section-subtitle">¿Tienes preguntas, sugerencias o quieres colaborar? Nos encantaría escucharte.</p>
        </div>

        <div className="contact-layout">
          {/* FORM */}
          <div className="contact-form-card">
            <h2>Envíanos un mensaje</h2>
            <p className="form-intro">Completa el formulario y elige cómo prefieres contactarnos.</p>

            {feedback && (
              <div className={`feedback-banner ${feedback.type}`}>
                {feedback.type === 'success' ? <CheckCircle size={18} /> : <AlertCircle size={18} />}
                <span>{feedback.msg}</span>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="nombre">Nombre completo</label>
              <input id="nombre" name="nombre" type="text" placeholder="Tu nombre"
                value={form.nombre} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="email">Correo electrónico</label>
              <input id="email" name="email" type="email" placeholder="tu@correo.com"
                value={form.email} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="asunto">Asunto (opcional)</label>
              <input id="asunto" name="asunto" type="text" placeholder="¿De qué trata tu mensaje?"
                value={form.asunto} onChange={handleChange} />
            </div>

            <div className="form-group">
              <label htmlFor="mensaje">Mensaje</label>
              <textarea id="mensaje" name="mensaje" rows={5} placeholder="Escribe tu mensaje aquí..."
                value={form.mensaje} onChange={handleChange} />
            </div>

            <div className="form-actions">
              <button
                className="btn btn-primary form-btn"
                onClick={enviarEmail}
                disabled={loading !== null}
              >
                {loading === 'email' ? (
                  <span className="spinner" />
                ) : <Mail size={16} />}
                {loading === 'email' ? 'Enviando...' : 'Enviar por correo'}
              </button>

              <button
                className="btn btn-whatsapp form-btn"
                onClick={enviarWhatsApp}
                disabled={loading !== null}
              >
                {loading === 'whatsapp' ? (
                  <span className="spinner" />
                ) : <MessageCircle size={16} />}
                {loading === 'whatsapp' ? 'Abriendo...' : 'Enviar por WhatsApp'}
              </button>
            </div>
          </div>

          {/* SIDEBAR INFO */}
          <div className="contact-info">
            <div className="info-card">
              <div className="info-icon"><Mail size={20} /></div>
              <div>
                <h4>Correo electrónico</h4>
                <p>hola@animalcurioso.com</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><MessageCircle size={20} /></div>
              <div>
                <h4>WhatsApp</h4>
                <p>+52 (123) 456-7890</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><Clock size={20} /></div>
              <div>
                <h4>Horario de respuesta</h4>
                <p>Lunes a viernes, 9:00 – 18:00 (CDMX)</p>
              </div>
            </div>
            <div className="info-card">
              <div className="info-icon"><MapPin size={20} /></div>
              <div>
                <h4>Ubicación</h4>
                <p>Ciudad de México, México</p>
              </div>
            </div>

            <div className="info-note">
              <Send size={15} />
              <p>Respondemos en un plazo de 24–48 horas hábiles. Para asuntos urgentes, usa WhatsApp.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
