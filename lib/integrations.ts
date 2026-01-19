export interface Integration {
  id: string;
  name: string;
  description: string;
  icon: string;
  category: 'database' | 'auth' | 'storage' | 'api' | 'analytics' | 'payment';
  code: (config?: Record<string, string>) => string;
}

export const integrations: Integration[] = [
  {
    id: 'firebase',
    name: 'Firebase',
    description: 'Google\'s mobile and web application development platform',
    icon: '🔥',
    category: 'database',
    code: (config) => `// Firebase Integration
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: "${config?.apiKey || 'YOUR_API_KEY'}",
  authDomain: "${config?.authDomain || 'YOUR_AUTH_DOMAIN'}",
  projectId: "${config?.projectId || 'YOUR_PROJECT_ID'}",
  storageBucket: "${config?.storageBucket || 'YOUR_STORAGE_BUCKET'}",
  messagingSenderId: "${config?.messagingSenderId || 'YOUR_MESSAGING_SENDER_ID'}",
  appId: "${config?.appId || 'YOUR_APP_ID'}"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
`
  },
  {
    id: 'supabase',
    name: 'Supabase',
    description: 'The Open Source Firebase Alternative',
    icon: '⚡',
    category: 'database',
    code: (config) => `// Supabase Integration
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "${config?.url || 'YOUR_SUPABASE_URL'}";
const supabaseKey = "${config?.key || 'YOUR_SUPABASE_KEY'}";

export const supabase = createClient(supabaseUrl, supabaseKey);
`
  },
  {
    id: 'mongodb',
    name: 'MongoDB',
    description: 'The most popular NoSQL database',
    icon: '🍃',
    category: 'database',
    code: (config) => `// MongoDB Integration
import { MongoClient } from 'mongodb';

const uri = "${config?.uri || 'mongodb://localhost:27017'}";
const client = new MongoClient(uri);

export async function connectDB() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");
    return client.db("${config?.database || 'myapp'}");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}
`
  },
  {
    id: 'auth0',
    name: 'Auth0',
    description: 'Universal authentication & authorization platform',
    icon: '🔐',
    category: 'auth',
    code: (config) => `// Auth0 Integration
import { Auth0Provider } from '@auth0/auth0-react';

export function AuthProvider({ children }) {
  return (
    <Auth0Provider
      domain="${config?.domain || 'YOUR_DOMAIN'}"
      clientId="${config?.clientId || 'YOUR_CLIENT_ID'}"
      redirectUri={window.location.origin}
    >
      {children}
    </Auth0Provider>
  );
}
`
  },
  {
    id: 'clerk',
    name: 'Clerk',
    description: 'Complete user management for modern applications',
    icon: '👤',
    category: 'auth',
    code: (config) => `// Clerk Integration
import { ClerkProvider } from '@clerk/clerk-react';

const clerkPubKey = "${config?.publishableKey || 'YOUR_PUBLISHABLE_KEY'}";

export function AuthProvider({ children }) {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      {children}
    </ClerkProvider>
  );
}
`
  },
  {
    id: 'aws-s3',
    name: 'AWS S3',
    description: 'Object storage built to store and retrieve any amount of data',
    icon: '☁️',
    category: 'storage',
    code: (config) => `// AWS S3 Integration
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const s3Client = new S3Client({
  region: "${config?.region || 'us-east-1'}",
  credentials: {
    accessKeyId: "${config?.accessKeyId || 'YOUR_ACCESS_KEY'}",
    secretAccessKey: "${config?.secretAccessKey || 'YOUR_SECRET_KEY'}"
  }
});

export async function uploadFile(file, key) {
  const command = new PutObjectCommand({
    Bucket: "${config?.bucket || 'YOUR_BUCKET'}",
    Key: key,
    Body: file
  });
  
  return await s3Client.send(command);
}
`
  },
  {
    id: 'stripe',
    name: 'Stripe',
    description: 'Payment processing platform for the internet',
    icon: '💳',
    category: 'payment',
    code: (config) => `// Stripe Integration
import Stripe from 'stripe';

const stripe = new Stripe("${config?.secretKey || 'YOUR_SECRET_KEY'}", {
  apiVersion: '2023-10-16'
});

export async function createPaymentIntent(amount, currency = 'usd') {
  const paymentIntent = await stripe.paymentIntents.create({
    amount,
    currency,
  });
  
  return paymentIntent;
}
`
  },
  {
    id: 'google-analytics',
    name: 'Google Analytics',
    description: 'Web analytics service',
    icon: '📊',
    category: 'analytics',
    code: (config) => `// Google Analytics Integration
import ReactGA from 'react-ga4';

ReactGA.initialize("${config?.measurementId || 'YOUR_MEASUREMENT_ID'}");

export function trackPageView(path) {
  ReactGA.send({ hitType: "pageview", page: path });
}

export function trackEvent(category, action, label) {
  ReactGA.event({
    category,
    action,
    label
  });
}
`
  },
  {
    id: 'openai',
    name: 'OpenAI',
    description: 'AI models for natural language processing',
    icon: '🤖',
    category: 'api',
    code: (config) => `// OpenAI Integration
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: "${config?.apiKey || 'YOUR_API_KEY'}"
});

export async function generateText(prompt) {
  const completion = await openai.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: prompt }]
  });
  
  return completion.choices[0].message.content;
}
`
  },
  {
    id: 'sendgrid',
    name: 'SendGrid',
    description: 'Email delivery service',
    icon: '📧',
    category: 'api',
    code: (config) => `// SendGrid Integration
import sgMail from '@sendgrid/mail';

sgMail.setApiKey("${config?.apiKey || 'YOUR_API_KEY'}");

export async function sendEmail(to, subject, text, html) {
  const msg = {
    to,
    from: "${config?.fromEmail || 'your@email.com'}",
    subject,
    text,
    html,
  };
  
  return await sgMail.send(msg);
}
`
  },
  {
    id: 'twilio',
    name: 'Twilio',
    description: 'SMS and voice communication platform',
    icon: '📱',
    category: 'api',
    code: (config) => `// Twilio Integration
import twilio from 'twilio';

const client = twilio(
  "${config?.accountSid || 'YOUR_ACCOUNT_SID'}",
  "${config?.authToken || 'YOUR_AUTH_TOKEN'}"
);

export async function sendSMS(to, body) {
  const message = await client.messages.create({
    body,
    to,
    from: "${config?.phoneNumber || 'YOUR_TWILIO_NUMBER'}"
  });
  
  return message;
}
`
  },
  {
    id: 'redis',
    name: 'Redis',
    description: 'In-memory data structure store',
    icon: '🔴',
    category: 'database',
    code: (config) => `// Redis Integration
import { createClient } from 'redis';

const client = createClient({
  url: "${config?.url || 'redis://localhost:6379'}"
});

client.on('error', (err) => console.log('Redis Client Error', err));

export async function connectRedis() {
  await client.connect();
}

export { client as redis };
`
  }
];

export function getIntegrationById(id: string): Integration | undefined {
  return integrations.find(i => i.id === id);
}

export function getIntegrationsByCategory(category: Integration['category']): Integration[] {
  return integrations.filter(i => i.category === category);
}
