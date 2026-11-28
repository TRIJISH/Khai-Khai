import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { createServer as createViteServer } from 'vite';
import { validateEnquiryForm, type EnquiryFormValues } from './src/utils/validation.ts';
import { findEnquiryByRef, readEnquiries, saveEnquiry } from './server/store.ts';

const PORT = Number(process.env.PORT) || 3000;
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', brand: 'KHAI KHAI' });
  });

  app.get('/api/config', (_req, res) => {
    res.json({
      brand: 'KHAI KHAI',
      tagline: 'The Royal Taste of Bengal.',
      whatsapp: process.env.KHAI_WHATSAPP_NUMBER || '919830098300',
      phone: process.env.KHAI_VENUE_PHONE || '+91 33 4000 1890',
      email: process.env.KHAI_VENUE_EMAIL || 'concierge@khaikhaipalace.com',
      address:
        process.env.KHAI_VENUE_ADDRESS ||
        '14 Raja Nabakrishna Street, Sovabazar Heritage Quarter, Kolkata 700005',
      hours:
        process.env.KHAI_VENUE_HOURS ||
        'Daily: 08:00 AM – 11:30 PM (Royal Bar until 01:00 AM)',
      instagramHandle: '@khaikhaipalace',
      instagramUrl: 'https://www.instagram.com/',
      facebookUrl: 'https://www.facebook.com/',
      youtubeUrl: 'https://www.youtube.com/',
      mapsQueryUrl:
        'https://www.google.com/maps/search/?api=1&query=Sovabazar+Rajbari+Kolkata',
    });
  });

  app.get('/api/enquiries', (_req, res) => {
    const records = readEnquiries();
    res.json({
      total: records.length,
      recent: records.slice(0, 10).map((r) => ({
        referenceCode: r.referenceCode,
        kind: r.kind,
        floor: r.floor,
        date: r.date,
        guests: r.guests,
        status: r.status,
        createdAt: r.createdAt,
      })),
    });
  });

  app.get('/api/enquiries/:refCode', (req, res) => {
    const found = findEnquiryByRef(req.params.refCode);
    if (!found) {
      res.status(404).json({ error: 'Enquiry reference not found.' });
      return;
    }
    res.json({
      referenceCode: found.referenceCode,
      kind: found.kind,
      name: found.name,
      floor: found.floor,
      date: found.date,
      time: found.time,
      guests: found.guests,
      eventType: found.eventType,
      mealSession: found.mealSession,
      status: found.status,
      createdAt: found.createdAt,
    });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = (req.body ?? {}) as Partial<EnquiryFormValues>;
    const normalized: EnquiryFormValues = {
      kind: body.kind || 'contact',
      name: String(body.name ?? ''),
      phone: String(body.phone ?? ''),
      email: String(body.email ?? ''),
      date: String(body.date ?? ''),
      time: String(body.time ?? ''),
      guests: String(body.guests ?? ''),
      eventType: String(body.eventType ?? ''),
      mealSession: String(body.mealSession ?? ''),
      floor: String(body.floor ?? ''),
      legalAgeConfirmed: Boolean(body.legalAgeConfirmed),
      notes: String(body.notes ?? ''),
    };

    const errors = validateEnquiryForm(normalized);
    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        error: 'Please review the highlighted fields before submitting.',
        fieldErrors: errors,
      });
      return;
    }

    const saved = saveEnquiry(normalized);
    res.status(201).json({
      enquiry: saved,
      message:
        'Your request has been logged with the Khai Khai Concierge Desk. Our hospitality team will contact you to confirm availability.',
    });
  });

  if (!IS_PRODUCTION) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KHAI KHAI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start KHAI KHAI server:', err);
  process.exit(1);
});
