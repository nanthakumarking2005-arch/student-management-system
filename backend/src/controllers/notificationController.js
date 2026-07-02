import { body } from 'express-validator';
import { asyncHandler } from '../utils/errors.js';
import { validate } from '../middleware/validate.js';
import { sendEmail } from '../services/emailService.js';

export const emailRules = [
  body('to').isEmail().withMessage('Recipient email is required'),
  body('subject').trim().notEmpty().withMessage('Subject is required'),
  body('message').trim().notEmpty().withMessage('Message is required'),
  validate
];

export const sendNotification = asyncHandler(async (req, res) => {
  const result = await sendEmail({
    to: req.body.to,
    subject: req.body.subject,
    text: req.body.message,
    html: `<p>${req.body.message}</p>`
  });
  res.json(result);
});
