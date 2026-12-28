import type { Episode } from '../types.ts';

const hangUp = { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'after' };
const give = { say: { en: '5592.', ur: '5592۔' }, to: 'given' };

export const blockedAccount: Episode = {
  id: 'blocked-account',
  at: '17:40',
  kind: 'scam',
  title: { en: 'The fraud department', ur: 'فراڈ ڈیپارٹمنٹ' },
  first: 'ring',
  scenes: {
    ring: {
      place: 'ringing',
      who: 'fraudster',
      items: [],
      choices: [
        { act: { en: 'Answer', ur: 'کال اٹھائیں' }, to: 'alarm' },
        { act: { en: 'Decline', ur: 'کال کاٹ دیں' }, to: 'after' },
      ],
    },
    alarm: {
      place: 'call',
      who: 'fraudster',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'JebPay fraud department. Somebody is taking Rs 25,000 out of your wallet at this moment. I can stop it.',
            ur: 'میں جیب پے کے فراڈ ڈیپارٹمنٹ سے بول رہا ہوں۔ اس وقت کوئی آپ کے والٹ سے 25,000 روپے نکال رہا ہے۔ میں اسے روک سکتا ہوں۔',
          },
        },
      ],
      choices: [
        { say: { en: 'Please stop it!', ur: 'پلیز روک دیں!' }, to: 'code' },
        {
          say: { en: 'How do I know who you are?', ur: 'کیسے پتا چلے کہ آپ کون ہیں؟' },
          to: 'trust',
        },
        hangUp,
      ],
    },
    trust: {
      place: 'call',
      who: 'fraudster',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'I have your name, your number and your ID card here. You got a parcel this morning. Would a thief know this?',
            ur: 'میرے پاس آپ کا نام، نمبر اور شناختی کارڈ سب موجود ہے۔ آج صبح آپ کا پارسل آیا تھا۔ کسی چور کو یہ پتا ہو گا؟',
          },
        },
      ],
      choices: [
        {
          say: { en: 'All right. What must I do?', ur: 'ٹھیک ہے۔ مجھے کیا کرنا ہو گا؟' },
          to: 'code',
        },
        hangUp,
      ],
    },
    code: {
      place: 'call',
      who: 'fraudster',
      items: [
        {
          kind: 'sms',
          from: 'jebpay',
          text: {
            en: 'JebPay: 5592 is your code to open your wallet on a NEW phone. Never tell it to anybody, not even to us.',
            ur: 'جیب پے: 5592 آپ کا والٹ نئے فون پر کھولنے کا کوڈ ہے۔ یہ کسی کو نہ بتائیں، ہمیں بھی نہیں۔',
          },
        },
        {
          kind: 'voice',
          text: {
            en: 'I have sent you a code. Read it to me and the thief is out.',
            ur: 'میں نے آپ کو ایک کوڈ بھیجا ہے۔ مجھے پڑھ کر سنائیں، چور فوراً باہر ہو جائے گا۔',
          },
        },
      ],
      choices: [
        give,
        {
          say: { en: 'It says to tell nobody.', ur: 'اس پر لکھا ہے کہ کسی کو نہ بتائیں۔' },
          to: 'pressure',
        },
        hangUp,
      ],
    },
    pressure: {
      place: 'call',
      who: 'fraudster',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'That means strangers. I am the department! Ten seconds are left. If you hang up, the loss is yours.',
            ur: 'وہ اجنبیوں کے لیے لکھا ہے۔ میں تو ڈیپارٹمنٹ سے ہوں! دس سیکنڈ باقی ہیں۔ کال بند کی تو نقصان آپ کا اپنا ہو گا۔',
          },
        },
      ],
      choices: [give, hangUp],
    },
    after: {
      place: 'sms',
      who: 'fraudster',
      items: [
        {
          kind: 'message',
          text: {
            en: 'JebPay Fraud Dept: your wallet will be EMPTY in 10 minutes. Call us back on this number!',
            ur: 'جیب پے فراڈ ڈیپارٹمنٹ: 10 منٹ میں آپ کا والٹ خالی ہو جائے گا۔ فوراً اسی نمبر پر کال کریں!',
          },
        },
      ],
      choices: [
        { act: { en: 'Call this number back', ur: 'اسی نمبر پر کال کریں' }, to: 'back' },
        { act: { en: 'Put the phone down', ur: 'فون رکھ دیں' }, to: 'ignored' },
      ],
    },
    back: {
      place: 'call',
      who: 'fraudster',
      items: [
        {
          kind: 'sms',
          from: 'jebpay',
          text: {
            en: 'JebPay: 5592 is your code to open your wallet on a NEW phone. Never tell it to anybody, not even to us.',
            ur: 'جیب پے: 5592 آپ کا والٹ نئے فون پر کھولنے کا کوڈ ہے۔ یہ کسی کو نہ بتائیں، ہمیں بھی نہیں۔',
          },
        },
        {
          kind: 'voice',
          text: {
            en: 'You did the right thing. Quickly now, read me the new code.',
            ur: 'آپ نے ٹھیک کیا۔ اب جلدی سے نیا کوڈ پڑھ کر سنائیں۔',
          },
        },
      ],
      choices: [give, { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'ignored' }],
    },
    asked: {
      place: 'call',
      who: 'jebpay',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'JebPay, good evening. Your wallet is fine, nobody is taking anything. We never call and ask for a code.',
            ur: 'جیب پے، شام بخیر۔ آپ کا والٹ بالکل ٹھیک ہے، کوئی کچھ نہیں نکال رہا۔ ہم کال کر کے کوڈ کبھی نہیں مانگتے۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Thank them and hang up', ur: 'شکریہ کہہ کر کال بند کریں' }, to: 'ignored' },
      ],
    },
    given: {
      place: 'home',
      who: 'fraudster',
      items: [
        {
          kind: 'money',
          amount: -25000,
          with: { en: 'Sent from a new phone', ur: 'نئے فون سے بھیجے گئے' },
        },
        { kind: 'notice', text: { en: 'The line is dead.', ur: 'کال کٹ جاتی ہے۔' } },
      ],
      end: {
        result: 'lost',
        note: {
          en: 'Nobody was in your wallet until you read him the code. Then he was.',
          ur: 'آپ کے والٹ میں کوئی نہیں تھا۔ کوڈ سنتے ہی وہ خود اندر آ گیا۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'fraudster',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'Your wallet was never in danger. The caller was the danger.',
          ur: 'آپ کے والٹ کو کوئی خطرہ نہیں تھا۔ خطرہ خود کال کرنے والا تھا۔',
        },
      },
    },
  },
  calls: { jebpay: 'asked' },
  signs: [
    {
      quote: { en: 'Read it to me', ur: 'مجھے پڑھ کر سنائیں' },
      why: {
        en: 'No company calls to ask for your code. The message even says so.',
        ur: 'کوئی کمپنی کال کر کے کوڈ نہیں مانگتی۔ پیغام میں بھی یہی لکھا ہے۔',
      },
    },
    {
      quote: { en: 'Would a thief know this?', ur: 'کسی چور کو یہ پتا ہو گا؟' },
      why: {
        en: 'Yes. Names, numbers and ID cards are often leaked and sold.',
        ur: 'جی ہاں۔ نام، نمبر اور شناختی کارڈ اکثر چوری ہو کر بکتے ہیں۔',
      },
    },
  ],
  rule: {
    en: 'Hang up. Then call the helpline yourself, on the number that you know.',
    ur: 'کال بند کریں۔ پھر خود ہیلپ لائن کو اس نمبر پر کال کریں جو آپ کو معلوم ہے۔',
  },
  source: {
    text: {
      en: 'A reporter described how callers empty mobile wallets with one code.',
      ur: 'ایک صحافی نے بتایا کہ کیسے ایک کوڈ سے موبائل والٹ خالی کیے جاتے ہیں۔',
    },
    url: 'https://profit.pakistantoday.com.pk/2023/07/16/deconstructing-the-jazz-cash-account-block-fraud',
  },
};
