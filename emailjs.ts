'use client';

import emailjs from '@emailjs/browser';

const PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '';
const SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || '';
const TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || '';

export const initEmailJS = () => {
  if (PUBLIC_KEY) {
    emailjs.init(PUBLIC_KEY);
  }
};

export const sendContactEmail = async (formData: {
  from_name: string;
  from_email: string;
  subject: string;
  message: string;
}) => {
  return emailjs.send(SERVICE_ID, TEMPLATE_ID, formData);
};
