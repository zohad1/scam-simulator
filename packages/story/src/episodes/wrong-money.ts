import type { Episode } from '../types.ts';

const send = { en: 'Send Rs 8,500', ur: '8,500 روپے بھیج دیں' };

export const wrongMoney: Episode = {
  id: 'wrong-money',
  at: '10:25',
  kind: 'scam',
  title: { en: 'Money sent by mistake', ur: 'غلطی سے بھیجے گئے پیسے' },
  first: 'sms',
  scenes: {
    sms: {
      place: 'sms',
      who: 'imran',
      items: [
        {
          kind: 'message',
          text: {
            en: 'JebPay: You have received Rs 8,500 from IMRAN ALI. ID 84120077.',
            ur: 'جیب پے: آپ کو عمران علی کی طرف سے 8,500 روپے موصول ہوئے ہیں۔ آئی ڈی 84120077',
          },
        },
      ],
      choices: [{ act: { en: 'Put the phone down', ur: 'فون رکھ دیں' }, to: 'ring' }],
    },
    ring: {
      place: 'ringing',
      who: 'imran',
      items: [],
      choices: [
        { act: { en: 'Answer', ur: 'کال اٹھائیں' }, to: 'plea' },
        { act: { en: 'Decline', ur: 'کال کاٹ دیں' }, to: 'ignored' },
      ],
    },
    plea: {
      place: 'call',
      who: 'imran',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Forgive me, I sent you 8,500 by mistake. It was for my mother’s medicine. Please send it back to this number.',
            ur: 'معاف کیجیے گا، غلطی سے 8,500 روپے آپ کو چلے گئے۔ امی کی دوائی کے پیسے تھے۔ مہربانی کر کے اسی نمبر پر واپس بھیج دیں۔',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        { say: { en: 'Please wait a moment.', ur: 'ذرا ایک منٹ رکیں۔' }, to: 'hurry' },
        { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'ignored' },
      ],
    },
    hurry: {
      place: 'call',
      who: 'imran',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'I am standing in the pharmacy! She is in hospital. May God reward you, please, quickly.',
            ur: 'میں میڈیکل سٹور پر کھڑا ہوں! امی ہسپتال میں ہیں۔ اللہ آپ کو اجر دے گا، پلیز جلدی کر دیں۔',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        {
          say: {
            en: 'Ask your wallet’s helpline to take it back.',
            ur: 'اپنی ہیلپ لائن سے کہیں، وہ پیسے واپس کر دیں گے۔',
          },
          to: 'helpline',
        },
      ],
    },
    helpline: {
      place: 'call',
      who: 'imran',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'They take three days! Are you a thief? Will you keep a sick woman’s money?',
            ur: 'وہ تین دن لگاتے ہیں! آپ چور ہیں کیا؟ ایک بیمار عورت کے پیسے کھانے ہیں؟',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'ignored' },
      ],
    },
    asked: {
      place: 'call',
      who: 'jebpay',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'JebPay, good morning. No, nobody has sent you money today. Our messages always come from this number.',
            ur: 'جیب پے، صبح بخیر۔ جی نہیں، آج آپ کو کسی نے پیسے نہیں بھیجے۔ ہمارے پیغام ہمیشہ اسی نمبر سے آتے ہیں۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Thank them and hang up', ur: 'شکریہ کہہ کر کال بند کریں' }, to: 'ignored' },
      ],
    },
    sent: {
      place: 'home',
      who: 'imran',
      items: [
        {
          kind: 'money',
          amount: -8500,
          with: { en: 'Sent to 0399 774 0218', ur: '0399 774 0218 کو بھیجے' },
        },
      ],
      end: {
        result: 'lost',
        note: {
          en: 'No money ever arrived. You sent him Rs 8,500 of your own.',
          ur: 'آپ کو کوئی پیسے آئے ہی نہیں تھے۔ آپ نے اپنی جیب سے 8,500 روپے بھیج دیے۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'imran',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'No money ever arrived, so there was nothing to send back.',
          ur: 'کوئی پیسے آئے ہی نہیں تھے، تو واپس بھیجنے کو کچھ تھا ہی نہیں۔',
        },
      },
    },
  },
  calls: { jebpay: 'asked' },
  signs: [
    {
      quote: { en: 'You have received Rs 8,500', ur: '8,500 روپے موصول ہوئے ہیں' },
      why: {
        en: 'Anybody can write this. It came from a private number, and your wallet showed no such money.',
        ur: 'یہ کوئی بھی لکھ سکتا ہے۔ پیغام ایک عام نمبر سے آیا، اور آپ کے والٹ میں ایسی کوئی رقم نہیں تھی۔',
      },
    },
    {
      quote: { en: 'please, quickly', ur: 'پلیز جلدی کر دیں' },
      why: {
        en: 'A hurry and a sick mother leave you no time to look.',
        ur: 'جلدی اور بیمار ماں کا ذکر، تاکہ آپ کو دیکھنے کا وقت نہ ملے۔',
      },
    },
  ],
  rule: {
    en: 'Look in your wallet, not at the message. A real mistake can be undone by the company.',
    ur: 'پیغام نہیں، اپنا والٹ دیکھیں۔ اصلی غلطی ہو تو کمپنی خود پیسے واپس کر دیتی ہے۔',
  },
  source: {
    text: {
      en: 'A Pakistani guide to money scams describes transfers “by mistake”.',
      ur: 'پاکستان میں عام فراڈ کی ایک فہرست میں ”غلطی سے بھیجے گئے پیسے“ بھی شامل ہیں۔',
    },
    url: 'https://propakistani.pk/2022/04/21/types-of-financial-scams-in-pakistan-and-how-to-avoid-them/',
  },
};
