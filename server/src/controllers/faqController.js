import mongoose from 'mongoose';
import { FAQ } from '../models/FAQ.js';
import { booleanField, orderField, textField } from '../utils/validation.js';

export function buildFallbackFAQs() {
  const now = new Date().toISOString();
  return [
    {
      _id: 'faq-fallback-1',
      question: 'Should I choose SPC flooring or LVT flooring for my space in Dubai?',
      answer:
        'It depends on how the room is used. SPC (Stone Polymer Composite) has a rigid limestone core that stands up exceptionally well to humidity, heavy furniture, and busy hallways—making it a favorite for villas, kitchens, and offices. LVT (Luxury Vinyl Tile) feels slightly softer and quieter underfoot, so designers often pick it for bedrooms, hotel suites, boutiques, and lounge areas. If you tell us about your space, our team will happily recommend the right build for your project.',
      order: 1,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-2',
      question: 'Can I see and feel the actual samples before deciding?',
      answer:
        'Of course—choosing flooring or wall finishes from a screen alone is never easy. We put together complimentary architectural sample boxes with real cut pieces of SPC flooring, LVT tiles, flexible stone, PU stone, and WPC fluted panels, along with technical sheets. Just message us on WhatsApp or email contact@classicaldecorid.com, and we can send samples straight to your office, site, or home anywhere in Dubai and the UAE.',
      order: 2,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-3',
      question: 'How do I get a quotation, and why are prices not listed online?',
      answer:
        'Every project is a little different—the right finish, thickness, wear layer, total area, trims, and delivery location all affect what makes the most sense. Instead of showing generic numbers that might not fit your job, we prepare a clear, tailored quote directly for you. Send us your approximate square meters or floor plan on WhatsApp (+971 543 532 585) or at contact@classicaldecorid.com, and our trade desk will reply quickly with options suited to your budget.',
      order: 3,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-4',
      question: 'How fast do you deliver across Dubai and the rest of the UAE?',
      answer:
        'For in-stock flooring and wall finishes, we typically dispatch within 24 to 48 hours across Dubai, Sharjah, and Ajman. Deliveries to Abu Dhabi, Ras Al Khaimah, Fujairah, and Umm Al Quwain generally take 2 to 3 business days. If you are working against a tight handover date, let us know early so we can coordinate the schedule with your site team.',
      order: 4,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-5',
      question: 'Do you supply homeowners too, or only contractors and designers?',
      answer:
        'We work with both. Interior designers, fit-out contractors, and developers rely on us for project-scale supply and specification support, while homeowners renovating a single apartment or villa are just as welcome. There is no rigid minimum order on local in-stock items—reach out with whatever you are planning and we will guide you through it.',
      order: 5,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-6',
      question: 'Are your flooring and wall materials suited to UAE humidity and heat?',
      answer:
        'Yes. Our SPC rigid core flooring is 100% waterproof and built to stay stable through humid weather and constant air-conditioning cycles without warping. Our LVT flooring carries commercial-grade wear protection and R10 slip resistance, and our WPC wall panels and PU stone cladding are engineered for low maintenance and indoor safety compliance. Ask us for the technical datasheet of any product you are specifying.',
      order: 6,
      isActive: true,
      createdAt: now
    },
    {
      _id: 'faq-fallback-7',
      question: 'Do you also provide matching trims, skirting, underlay, and installation guidance?',
      answer:
        'Yes. To make installation straightforward for your contractor, we stock matching aluminum edge trims, stair nosing, skirting profiles, and structural adhesives designed to pair cleanly with our floors and wall panels. Share your layout or installer questions with our team and we will make sure nothing gets missed on site.',
      order: 7,
      isActive: true,
      createdAt: now
    }
  ];
}

export async function getFAQs(req, res) {
  try {
    if (mongoose.connection.readyState === 1) {
      const showAll = req.query.all === 'true' && req.user?.role === 'admin';
      const query = showAll ? {} : { isActive: true };
      const faqs = await FAQ.find(query).sort({ order: 1, createdAt: 1 });
      // Empty is authoritative: do not republish defaults after all FAQs are
      // disabled or deleted by the administrator.
      return res.json(faqs);
    }

    res.set('X-Data-Source', 'bundled');
    return res.json(req.query.all === 'true' ? [] : buildFallbackFAQs());
  } catch (error) {
    console.error('getFAQs error:', error.message);
    if (req.query.all === 'true') return res.status(503).json({ message: 'Could not load saved FAQs.' });
    res.set('X-Data-Source', 'bundled');
    return res.json(buildFallbackFAQs());
  }
}

export async function createFAQ(req, res) {
  try {
    const { question, answer, order, isActive } = req.body || {};
    const cleanQuestion = textField(question ?? '', 'Question', { required: true });
    const cleanAnswer = textField(answer ?? '', 'Answer', { required: true });

    let resolvedOrder;
    if (order === undefined || order === '') {
      const highest = await FAQ.findOne().sort({ order: -1 }).select('order');
      resolvedOrder = (highest?.order || 0) + 1;
    } else resolvedOrder = orderField(order);

    const faq = await FAQ.create({
      question: cleanQuestion,
      answer: cleanAnswer,
      order: resolvedOrder,
      isActive: booleanField(isActive)
    });

    return res.status(201).json(faq);
  } catch (error) {
    console.error('createFAQ error:', error.message);
    const status = error.status || (error.name === 'ValidationError' ? 400 : 500);
    const message = status === 400 ? error.message : 'Failed to create FAQ.';
    return res.status(status).json({ message });
  }
}

export async function updateFAQ(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid FAQ ID.' });
    }

    const payload = {};
    const body = req.body || {};
    if (body.question !== undefined) payload.question = textField(body.question, 'Question', { required: true });
    if (body.answer !== undefined) payload.answer = textField(body.answer, 'Answer', { required: true });
    if (body.order !== undefined) payload.order = orderField(body.order);
    if (body.isActive !== undefined) payload.isActive = booleanField(body.isActive);

    const faq = await FAQ.findByIdAndUpdate(id, payload, { new: true, runValidators: true });
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found.' });
    }

    return res.json(faq);
  } catch (error) {
    console.error('updateFAQ error:', error.message);
    const status = error.status || (error.name === 'ValidationError' ? 400 : 500);
    return res.status(status).json({ message: status === 400 ? error.message : 'Failed to update FAQ.' });
  }
}

export async function deleteFAQ(req, res) {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid FAQ ID.' });
    }

    const faq = await FAQ.findByIdAndDelete(id);
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found.' });
    }

    return res.json({ message: 'FAQ deleted successfully.' });
  } catch (error) {
    console.error('deleteFAQ error:', error.message);
    const message = process.env.NODE_ENV === 'production' ? 'Failed to delete FAQ.' : error.message;
    return res.status(500).json({ message });
  }
}

export async function reorderFAQs(req, res) {
  try {
    const { items } = req.body || {};
    if (!Array.isArray(items) || !items.length || items.length > 1000) {
      return res.status(400).json({ message: 'Invalid reorder payload. Array of { id, order } required.' });
    }

    const ids = new Set();
    const bulkOps = items.map(item => {
      if (!item || typeof item.id !== 'string' || !mongoose.isValidObjectId(item.id) || ids.has(item.id)) {
        throw Object.assign(new Error('Every FAQ must have a unique, valid ID.'), { status: 400 });
      }
      ids.add(item.id);
      return {
        updateOne: {
          filter: { _id: item.id },
          update: { $set: { order: orderField(item.order) } }
        }
      };
    });

    if (await FAQ.countDocuments({ _id: { $in: [...ids] } }) !== ids.size) {
      return res.status(404).json({ message: 'One or more FAQs no longer exist. Refresh before reordering.' });
    }
    await FAQ.bulkWrite(bulkOps);

    const updated = await FAQ.find().sort({ order: 1, createdAt: 1 });
    return res.json(updated);
  } catch (error) {
    console.error('reorderFAQs error:', error.message);
    return res.status(error.status || 500).json({ message: error.status ? error.message : 'Failed to reorder FAQs.' });
  }
}
