import express from 'express';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();
const router = express.Router();

// POST /api/contact/email
router.post('/email', async (req, res) => {
  const { nombre, email, asunto, mensaje } = req.body;
  if (!nombre || !email || !mensaje) {
    return res.status(400).json({ error: 'Faltan campos requeridos.' });
  }

  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: `"AnimalCurioso" <${process.env.EMAIL_USER}>`,
    to: process.env.EMAIL_DEST || process.env.EMAIL_USER,
    subject: `[AnimalCurioso] ${asunto || 'Nuevo mensaje de contacto'}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; border-radius: 8px; overflow: hidden;">
        <div style="background: #3d7a5e; padding: 24px;">
          <h2 style="color: white; margin: 0;">Nuevo mensaje de contacto</h2>
        </div>
        <div style="padding: 24px;">
          <p><strong>Nombre:</strong> ${nombre}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Asunto:</strong> ${asunto || 'Sin asunto'}</p>
          <hr />
          <p><strong>Mensaje:</strong></p>
          <p style="background: #f5f5f5; padding: 16px; border-radius: 6px;">${mensaje}</p>
        </div>
        <div style="background: #f9f9f9; padding: 16px; text-align: center; color: #888; font-size: 12px;">
          AnimalCurioso &mdash; Descubre el reino animal
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.json({ ok: true, message: 'Correo enviado correctamente.' });
  } catch (err) {
    console.error('Error enviando correo:', err);
    return res.status(500).json({ error: 'No se pudo enviar el correo. Intenta más tarde.' });
  }
});

// POST /api/contact/whatsapp — genera URL de WhatsApp
router.post('/whatsapp', (req, res) => {
  const { nombre, mensaje } = req.body;
  if (!nombre || !mensaje) {
    return res.status(400).json({ error: 'Faltan campos requeridos.' });
  }

  const phone = process.env.WHATSAPP_NUMBER || '521234567890';
  const text = encodeURIComponent(`Hola, soy ${nombre}.\n\n${mensaje}`);
  const url = `https://wa.me/${phone}?text=${text}`;

  return res.json({ ok: true, url });
});

export default router;
