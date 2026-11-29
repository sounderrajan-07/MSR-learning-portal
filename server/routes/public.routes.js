import { Router } from 'express';
import { z } from 'zod';
import { getLandingData, submitContactForm, getPublicPortfolio } from '../controllers/public.controller.js';
import { validate } from '../middleware/validate.middleware.js';

const router = Router();

const contactSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email(),
  message: z.string().min(10).max(2000),
});

router.get('/landing', getLandingData);
router.post('/contact', validate(contactSchema), submitContactForm);
router.get('/portfolio/:studentId', getPublicPortfolio);

export default router;
