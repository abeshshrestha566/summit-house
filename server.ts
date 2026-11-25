import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface EnquiryRecord {
  reference: string;
  submittedAt: string;
  fullName: string;
  email: string;
  country: string;
  phone: string;
  expedition: string;
  preferredDeparture: string;
  climbers: number;
  experience: string;
  message: string;
}

interface ContactRecord {
  reference: string;
  submittedAt: string;
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface NewsletterRecord {
  email: string;
  subscribedAt: string;
}

const enquiriesStore: EnquiryRecord[] = [];
const contactsStore: ContactRecord[] = [];
const newsletterStore: NewsletterRecord[] = [];

function createReference(prefix: string): string {
  const random = Math.floor(1000 + Math.random() * 9000);
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  return `${prefix}-${datePart}-${random}`;
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'Summit House Operations API' });
  });

  app.post('/api/enquiries', (req, res) => {
    const body = req.body ?? {};
    const fullName = String(body.fullName ?? '').trim();
    const email = String(body.email ?? '').trim();
    const country = String(body.country ?? '').trim();
    const phone = String(body.phone ?? '').trim();
    const expedition = String(body.expedition ?? '').trim();
    const preferredDeparture = String(body.preferredDeparture ?? '').trim();
    const climbers = Number(body.climbers ?? 1);
    const experience = String(body.experience ?? '').trim();
    const message = String(body.message ?? '').trim();

    if (!fullName || !email || !email.includes('@') || !expedition) {
      res.status(400).json({
        error: 'Please provide your full name, a valid email address, and select an expedition.',
      });
      return;
    }

    const record: EnquiryRecord = {
      reference: createReference('SH-EXP'),
      submittedAt: new Date().toISOString(),
      fullName,
      email,
      country,
      phone,
      expedition,
      preferredDeparture,
      climbers: Number.isFinite(climbers) && climbers > 0 ? climbers : 1,
      experience,
      message,
    };

    enquiriesStore.push(record);
    res.status(201).json({
      success: true,
      reference: record.reference,
      submittedAt: record.submittedAt,
      message: 'Your expedition dossier request has been logged with our Kathmandu operations desk.',
    });
  });

  app.post('/api/contact', (req, res) => {
    const body = req.body ?? {};
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const subject = String(body.subject ?? 'General Enquiry').trim();
    const message = String(body.message ?? '').trim();

    if (!name || !email || !email.includes('@') || !message) {
      res.status(400).json({
        error: 'Please enter your name, a valid email address, and your message.',
      });
      return;
    }

    const record: ContactRecord = {
      reference: createReference('SH-MSG'),
      submittedAt: new Date().toISOString(),
      name,
      email,
      subject,
      message,
    };

    contactsStore.push(record);
    res.status(201).json({
      success: true,
      reference: record.reference,
      message: 'Thank you. Our Kathmandu office will respond within one business day.',
    });
  });

  app.post('/api/newsletter', (req, res) => {
    const email = String(req.body?.email ?? '').trim().toLowerCase();
    if (!email || !email.includes('@') || !email.includes('.')) {
      res.status(400).json({
        error: 'Please enter a valid email address.',
      });
      return;
    }

    const exists = newsletterStore.some((item) => item.email === email);
    if (!exists) {
      newsletterStore.push({
        email,
        subscribedAt: new Date().toISOString(),
      });
    }

    res.status(201).json({
      success: true,
      message: 'Subscribed to Summit House seasonal dispatches and weather windows.',
    });
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else if (fs.existsSync(distDir)) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Summit House server running on http://localhost:${PORT}`);
  });
}

startServer();
