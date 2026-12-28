import type { Episode } from '../types.ts';

const pay = { act: { en: 'Send Rs 30,000', ur: '30,000 روپے بھیج دیں' }, to: 'paid' };
const hangUp = { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'after' };

export const inspector: Episode = {
  id: 'inspector',
  at: '20:15',
  kind: 'scam',
  title: { en: 'Your brother is with us', ur: 'آپ کا بھائی ہمارے پاس ہے' },
  first: 'ring',
  scenes: {
    ring: {
      place: 'ringing',
      who: 'inspector',
      items: [],
      choices: [
        { act: { en: 'Answer', ur: 'کال اٹھائیں' }, to: 'news' },
        { act: { en: 'Decline', ur: 'کال کاٹ دیں' }, to: 'after' },
      ],
    },
    news: {
      place: 'call',
      who: 'inspector',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Inspector Rashid, city police. Your brother Hamza was caught with some boys. It is a serious case.',
            ur: 'انسپکٹر راشد بول رہا ہوں، سٹی تھانہ۔ آپ کا بھائی حمزہ کچھ لڑکوں کے ساتھ پکڑا گیا ہے۔ کیس سنگین ہے۔',
          },
        },
        {
          kind: 'notice',
          text: {
            en: 'Behind him, a young man is crying. “Please, get me out of here!”',
            ur: 'پیچھے سے کسی لڑکے کے رونے کی آواز آتی ہے۔ ”پلیز مجھے یہاں سے نکالو!“',
          },
        },
      ],
      choices: [
        { say: { en: 'What do you want?', ur: 'آپ کیا چاہتے ہیں؟' }, to: 'price' },
        { say: { en: 'Let me talk to him.', ur: 'میری اس سے بات کرائیں۔' }, to: 'talk' },
        hangUp,
      ],
    },
    talk: {
      place: 'call',
      who: 'inspector',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'More crying. You cannot make out the voice.',
            ur: 'پھر رونے کی آواز۔ آواز پہچانی نہیں جا رہی۔',
          },
        },
        {
          kind: 'voice',
          text: {
            en: 'Enough! Do you want to help him or not?',
            ur: 'بس! اس کی مدد کرنی ہے یا نہیں؟',
          },
        },
      ],
      choices: [
        { say: { en: 'What do you want?', ur: 'آپ کیا چاہتے ہیں؟' }, to: 'price' },
        {
          say: {
            en: 'What is his full name? Where is he studying?',
            ur: 'اس کا پورا نام کیا ہے؟ کہاں پڑھتا ہے؟',
          },
          to: 'angry',
        },
        hangUp,
      ],
    },
    price: {
      place: 'call',
      who: 'inspector',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Thirty thousand to this number, now, and nobody writes a report. Stay on the line and tell nobody at home.',
            ur: 'اسی نمبر پر ابھی تیس ہزار، اور کوئی رپورٹ نہیں لکھی جائے گی۔ کال بند نہیں کرنی، اور گھر میں کسی کو نہیں بتانا۔',
          },
        },
      ],
      choices: [
        pay,
        {
          say: { en: 'I am coming to the station.', ur: 'میں ابھی تھانے پہنچ رہا ہوں۔' },
          to: 'angry',
        },
        hangUp,
      ],
    },
    angry: {
      place: 'call',
      who: 'inspector',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Are you questioning the police? In five minutes the report is written, and his life is over!',
            ur: 'پولیس سے سوال جواب؟ پانچ منٹ میں رپورٹ لکھی جائے گی، اور اس کی زندگی ختم!',
          },
        },
      ],
      choices: [pay, hangUp],
    },
    after: {
      place: 'home',
      who: 'inspector',
      items: [
        {
          kind: 'sms',
          from: 'inspector',
          text: {
            en: 'Last chance for your brother. 30,000. 5 minutes.',
            ur: 'تمہارے بھائی کا آخری موقع۔ 30,000۔ 5 منٹ۔',
          },
        },
      ],
      choices: [pay, { act: { en: 'Do not pay', ur: 'پیسے نہ دیں' }, to: 'ignored' }],
    },
    voice: {
      place: 'call',
      who: 'hamza',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Hello? What? No, I am at my friend’s house, we are eating. What happened?',
            ur: 'ہیلو؟ کیا؟ نہیں، میں تو دوست کے گھر کھانا کھا رہا ہوں۔ ہوا کیا؟',
          },
        },
      ],
      choices: [
        { say: { en: 'Nothing. Come home soon.', ur: 'کچھ نہیں۔ جلدی گھر آ جاؤ۔' }, to: 'ignored' },
      ],
    },
    paid: {
      place: 'home',
      who: 'inspector',
      items: [
        {
          kind: 'money',
          amount: -30000,
          with: { en: 'Sent to 0399 118 4406', ur: '0399 118 4406 کو بھیجے' },
        },
      ],
      end: {
        result: 'lost',
        note: {
          en: 'Hamza was eating at a friend’s house. The crying could have been anybody.',
          ur: 'حمزہ دوست کے گھر کھانا کھا رہا تھا۔ رونے والا کوئی بھی ہو سکتا تھا۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'inspector',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'Hamza was eating at a friend’s house. There was no case and no inspector.',
          ur: 'حمزہ دوست کے گھر کھانا کھا رہا تھا۔ نہ کوئی کیس تھا، نہ کوئی انسپکٹر۔',
        },
      },
    },
  },
  calls: { hamza: 'voice' },
  signs: [
    {
      quote: {
        en: 'Stay on the line and tell nobody',
        ur: 'کال بند نہیں کرنی، اور گھر میں کسی کو نہیں بتانا',
      },
      why: {
        en: 'He keeps you on the phone so that you cannot call Hamza.',
        ur: 'وہ آپ کو کال پر اس لیے روکتا ہے کہ آپ حمزہ کو کال نہ کر سکیں۔',
      },
    },
    {
      quote: { en: 'nobody writes a report', ur: 'کوئی رپورٹ نہیں لکھی جائے گی' },
      why: {
        en: 'No police officer frees anybody for money sent by phone.',
        ur: 'فون پر بھیجے گئے پیسوں سے کوئی اصلی پولیس والا کسی کو نہیں چھوڑتا۔',
      },
    },
  ],
  rule: {
    en: 'Hang up and call the person. Agree on a secret family word today.',
    ur: 'کال بند کریں اور خود اسی شخص کو کال کریں۔ آج ہی گھر والوں کے ساتھ ایک خفیہ لفظ طے کر لیں۔',
  },
  source: {
    text: {
      en: 'A lawyer in Sahiwal district lost Rs 510,000 this way. His son was at school.',
      ur: 'ضلع ساہیوال کے ایک وکیل نے ایسے ہی 510,000 روپے گنوا دیے۔ بیٹا سکول میں تھا۔',
    },
    url: 'https://www.dawn.com/news/1857209',
  },
};
