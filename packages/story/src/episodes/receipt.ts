import type { Episode } from '../types.ts';

export const receipt: Episode = {
  id: 'receipt',
  at: '18:35',
  kind: 'real',
  title: { en: 'Vegetables at Karim Store', ur: 'کریم سٹور سے سبزی' },
  first: 'shop',
  scenes: {
    shop: {
      place: 'sms',
      who: 'jebpay',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'You buy vegetables at Karim Store and pay with your phone.',
            ur: 'آپ کریم سٹور سے سبزی لیتے ہوئے فون سے پیسے دیتے ہیں۔',
          },
        },
        {
          kind: 'money',
          amount: -1200,
          with: { en: 'Karim Store', ur: 'کریم سٹور' },
        },
        {
          kind: 'message',
          text: {
            en: 'JebPay: you paid Rs 1,200 at Karim Store at 18:35. Was this not you? Write BLOCK and we close your wallet until you visit us.',
            ur: 'جیب پے: آپ نے 18:35 پر کریم سٹور کو 1,200 روپے ادا کیے۔ یہ آپ نہیں تھے؟ ”بلاک“ لکھیں، ہم والٹ بند کر دیں گے جب تک آپ دفتر نہ آئیں۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Do nothing, it was me', ur: 'کچھ نہ کریں، یہ میں نے ہی دیے' }, to: 'fine' },
        { say: { en: 'BLOCK', ur: 'بلاک' }, to: 'closed' },
      ],
    },
    asked: {
      place: 'call',
      who: 'jebpay',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'JebPay, good evening. Yes, that message is from us. If you paid it yourself, there is nothing to do.',
            ur: 'جیب پے، شام بخیر۔ جی، یہ پیغام ہمارا ہی ہے۔ اگر پیسے آپ نے خود دیے ہیں تو کچھ کرنے کی ضرورت نہیں۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Thank them and hang up', ur: 'شکریہ کہہ کر کال بند کریں' }, to: 'fine' },
      ],
    },
    fine: {
      place: 'home',
      who: 'jebpay',
      items: [],
      end: {
        result: 'kept',
        note: {
          en: 'It was only a receipt. Such messages help you to notice a real theft.',
          ur: 'یہ صرف رسید تھی۔ ایسے پیغام اصلی چوری پکڑنے میں مدد دیتے ہیں۔',
        },
      },
    },
    closed: {
      place: 'sms',
      who: 'jebpay',
      items: [
        {
          kind: 'message',
          text: {
            en: 'JebPay: your wallet is closed. Please visit one of our offices with your ID card.',
            ur: 'جیب پے: آپ کا والٹ بند کر دیا گیا ہے۔ شناختی کارڈ کے ساتھ ہمارے دفتر آئیں۔',
          },
        },
      ],
      end: {
        result: 'missed',
        note: {
          en: 'You had paid it yourself a minute before. Now you stand in a queue to open your own wallet.',
          ur: 'ایک منٹ پہلے پیسے آپ نے خود دیے تھے۔ اب اپنا ہی والٹ کھلوانے کے لیے لائن میں لگنا ہو گا۔',
        },
      },
    },
  },
  calls: { jebpay: 'asked' },
  signs: [
    {
      quote: { en: 'you paid Rs 1,200 at Karim Store', ur: 'کریم سٹور کو 1,200 روپے ادا کیے' },
      why: {
        en: 'You were there. It matches what you did, and it does not ask for a code, a link or money.',
        ur: 'آپ وہیں تھے۔ یہ آپ کے کام سے ملتا ہے، اور نہ کوڈ مانگتا ہے، نہ لنک، نہ پیسے۔',
      },
    },
  ],
  rule: {
    en: 'Compare the message with what you just did.',
    ur: 'پیغام کو اس کام سے ملائیں جو آپ نے ابھی کیا ہے۔',
  },
};
