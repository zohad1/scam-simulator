import type { Episode } from '../types.ts';

const give = { say: { en: '481-207', ur: '481-207' }, to: 'given' };

export const lentCode: Episode = {
  id: 'lent-code',
  at: '14:50',
  kind: 'scam',
  title: { en: 'Sana needs a code', ur: 'ثنا کو کوڈ چاہیے' },
  first: 'request',
  scenes: {
    request: {
      place: 'chat',
      who: 'sana',
      items: [
        {
          kind: 'sms',
          from: 'chatapp',
          text: {
            en: 'Chat: 481-207 is your code to open your account on another phone. Do not share it.',
            ur: 'چیٹ: 481-207 آپ کا اکاؤنٹ دوسرے فون پر کھولنے کا کوڈ ہے۔ کسی کو نہ بتائیں۔',
          },
        },
        {
          kind: 'message',
          text: {
            en: 'Hiii, small favour! I sent a code to your number by mistake. Can you write it to me?',
            ur: 'ہیلو! ایک چھوٹا سا کام ہے۔ غلطی سے تمہارے نمبر پر ایک کوڈ چلا گیا۔ مجھے لکھ دو؟',
          },
        },
      ],
      choices: [
        give,
        {
          say: { en: 'Why would your code come to me?', ur: 'تمہارا کوڈ میرے پاس کیوں آئے گا؟' },
          to: 'hurry',
        },
        { act: { en: 'Do not answer', ur: 'جواب نہ دیں' }, to: 'ignored' },
      ],
    },
    hurry: {
      place: 'chat',
      who: 'sana',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Long story, I will tell you later! It runs out in 2 minutes and I lose everything. Please 🙏',
            ur: 'لمبی کہانی ہے، بعد میں بتاؤں گی! 2 منٹ میں ختم ہو جائے گا اور میرا سب کچھ چلا جائے گا۔ پلیز 🙏',
          },
        },
      ],
      choices: [
        give,
        { say: { en: 'I will call you.', ur: 'میں کال کرنے لگا ہوں۔' }, to: 'nocall' },
        { act: { en: 'Do not answer', ur: 'جواب نہ دیں' }, to: 'ignored' },
      ],
    },
    nocall: {
      place: 'chat',
      who: 'sana',
      items: [
        {
          kind: 'message',
          text: {
            en: 'No no, I am in a meeting. Just write it here!',
            ur: 'نہیں نہیں، میں میٹنگ میں ہوں۔ بس یہیں لکھ دو!',
          },
        },
      ],
      choices: [give, { act: { en: 'Do not answer', ur: 'جواب نہ دیں' }, to: 'ignored' }],
    },
    voice: {
      place: 'call',
      who: 'sana',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Thank God you called. I lost my chat account this morning. Somebody is writing to all my friends with my name!',
            ur: 'شکر ہے تم نے کال کی۔ صبح سے میرا چیٹ اکاؤنٹ کسی کے پاس چلا گیا ہے۔ کوئی میرے نام سے سب کو میسج کر رہا ہے!',
          },
        },
      ],
      choices: [
        {
          say: { en: 'Then I will tell him nothing.', ur: 'پھر تو میں اسے کچھ نہیں بتاتا۔' },
          to: 'ignored',
        },
      ],
    },
    given: {
      place: 'chat',
      who: 'sana',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'Chat closes. “Your account was opened on another phone.”',
            ur: 'چیٹ بند ہو جاتی ہے۔ ”آپ کا اکاؤنٹ دوسرے فون پر کھل گیا ہے۔“',
          },
        },
      ],
      end: {
        result: 'taken',
        note: {
          en: 'It was your code, not hers. Now somebody writes to your friends with your name, and asks them for codes and money.',
          ur: 'وہ کوڈ آپ کا تھا، ثنا کا نہیں۔ اب کوئی آپ کے نام سے آپ کے دوستوں سے کوڈ اور پیسے مانگ رہا ہے۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'sana',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'Sana’s account had been stolen. The code would have opened yours next.',
          ur: 'ثنا کا اکاؤنٹ چوری ہو چکا تھا۔ اس کوڈ سے اگلی باری آپ کی ہوتی۔',
        },
      },
    },
  },
  calls: { sana: 'voice' },
  signs: [
    {
      quote: {
        en: 'your code to open your account',
        ur: 'آپ کا اکاؤنٹ دوسرے فون پر کھولنے کا کوڈ',
      },
      why: {
        en: 'The message with the code says what it does. It is a key to your account.',
        ur: 'کوڈ والا پیغام خود بتاتا ہے کہ یہ کیا ہے۔ یہ آپ کے اکاؤنٹ کی چابی ہے۔',
      },
    },
    {
      quote: { en: 'I am in a meeting', ur: 'میں میٹنگ میں ہوں' },
      why: {
        en: 'The name was right, but the person did not want you to hear the voice.',
        ur: 'نام تو ٹھیک تھا، مگر سامنے والا نہیں چاہتا تھا کہ آپ آواز سنیں۔',
      },
    },
  ],
  rule: {
    en: 'A code that comes to you is yours. No friend ever needs it.',
    ur: 'جو کوڈ آپ کے پاس آئے، وہ آپ کا ہے۔ کسی دوست کو اس کی ضرورت نہیں ہوتی۔',
  },
  source: {
    text: {
      en: 'The Digital Rights Foundation warned about stolen chat accounts and codes.',
      ur: 'ڈیجیٹل رائٹس فاؤنڈیشن نے چیٹ اکاؤنٹ اور کوڈ چوری ہونے سے خبردار کیا ہے۔',
    },
    url: 'https://www.dawn.com/news/1927824',
  },
};
