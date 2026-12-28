import type { Episode } from '../types.ts';

const stop = { en: 'Block this number', ur: 'یہ نمبر بلاک کریں' };

export const job: Episode = {
  id: 'job',
  at: '11:30',
  kind: 'scam',
  title: { en: 'Paid to like videos', ur: 'ویڈیو لائک کرنے کے پیسے' },
  first: 'offer',
  scenes: {
    offer: {
      place: 'chat',
      who: 'maham',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Hello dear! I am Maham from Star Media. We pay people to like videos. Work from home, 10 minutes a day, up to Rs 8,000 daily. Interested?',
            ur: 'ہیلو ڈیئر! میں سٹار میڈیا سے ماہم ہوں۔ ہم ویڈیو لائک کرنے کے پیسے دیتے ہیں۔ گھر بیٹھے، روز کے 10 منٹ، روزانہ 8,000 روپے تک۔ دلچسپی ہے؟',
          },
        },
      ],
      choices: [
        { say: { en: 'What do I have to do?', ur: 'کیا کرنا ہو گا؟' }, to: 'task' },
        { act: stop, to: 'ignored' },
      ],
    },
    task: {
      place: 'chat',
      who: 'maham',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Very easy! Like three videos and send me a picture. You get Rs 300 at once.',
            ur: 'بہت آسان! تین ویڈیو لائک کریں اور تصویر بھیج دیں۔ 300 روپے فوراً ملیں گے۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Like three videos', ur: 'تین ویڈیو لائک کریں' }, to: 'paid' },
        { act: stop, to: 'ignored' },
      ],
    },
    paid: {
      place: 'chat',
      who: 'maham',
      items: [
        { kind: 'money', amount: 300, with: { en: 'From 0399 903 5561', ur: '0399 903 5561 سے' } },
        {
          kind: 'message',
          text: {
            en: 'Excellent! Rs 300 sent, please check. 🎉 You work well, so I can open VIP tasks for you. Pay Rs 5,000 now and get Rs 7,500 back tonight.',
            ur: 'زبردست! 300 روپے بھیج دیے، چیک کر لیں۔ 🎉 آپ کا کام اچھا ہے، اس لیے آپ کے لیے VIP ٹاسک کھول سکتی ہوں۔ ابھی 5,000 جمع کرائیں، رات کو 7,500 واپس۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Pay Rs 5,000', ur: '5,000 روپے جمع کرائیں' }, to: 'vip' },
        {
          say: { en: 'Why must I pay to work?', ur: 'کام کرنے کے لیے مجھے پیسے کیوں دینے ہوں گے؟' },
          to: 'group',
        },
        { act: stop, to: 'kept300' },
      ],
    },
    group: {
      place: 'chat',
      who: 'maham',
      items: [
        {
          kind: 'message',
          text: {
            en: 'It is a security deposit dear, everybody does it. Yesterday Mr Bilal earned Rs 41,000. Only 2 places are left today.',
            ur: 'یہ سیکیورٹی ڈپازٹ ہے ڈیئر، سب کراتے ہیں۔ کل بلال صاحب نے 41,000 کمائے۔ آج صرف 2 جگہیں باقی ہیں۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Pay Rs 5,000', ur: '5,000 روپے جمع کرائیں' }, to: 'vip' },
        { act: stop, to: 'kept300' },
      ],
    },
    vip: {
      place: 'chat',
      who: 'maham',
      items: [
        {
          kind: 'money',
          amount: -5000,
          with: { en: 'Sent to 0399 903 5561', ur: '0399 903 5561 کو بھیجے' },
        },
        {
          kind: 'message',
          text: {
            en: 'Congratulations! Your balance with us is now Rs 19,400! 💰 To take it out, there is only the tax of Rs 12,000. It comes back together with your money.',
            ur: 'مبارک ہو! ہمارے پاس آپ کا بیلنس 19,400 روپے ہو گیا! 💰 نکلوانے کے لیے صرف 12,000 روپے ٹیکس دینا ہے۔ وہ بھی آپ کے پیسوں کے ساتھ واپس آ جائے گا۔',
          },
        },
      ],
      choices: [
        { act: { en: 'Pay Rs 12,000', ur: '12,000 روپے دے دیں' }, to: 'all' },
        { act: stop, to: 'lost5' },
      ],
    },
    all: {
      place: 'chat',
      who: 'maham',
      items: [
        {
          kind: 'money',
          amount: -12000,
          with: { en: 'Sent to 0399 903 5561', ur: '0399 903 5561 کو بھیجے' },
        },
        {
          kind: 'notice',
          text: {
            en: 'Maham’s picture disappears. You can no longer write to her.',
            ur: 'ماہم کی تصویر غائب ہو جاتی ہے۔ اب اسے کوئی پیغام نہیں جا رہا۔',
          },
        },
      ],
      end: {
        result: 'lost',
        note: {
          en: 'There was no work. After the tax there would have been another fee, and then another.',
          ur: 'کوئی کام تھا ہی نہیں۔ ٹیکس کے بعد ایک اور فیس آتی، اور پھر ایک اور۔',
        },
      },
    },
    lost5: {
      place: 'home',
      who: 'maham',
      items: [],
      end: {
        result: 'lost',
        note: {
          en: 'You stopped after Rs 5,000. That was hard, because it felt like giving up Rs 19,400 that never existed.',
          ur: 'آپ نے 5,000 کے بعد ہاتھ روک لیا۔ یہ مشکل تھا، کیونکہ لگا کہ 19,400 جا رہے ہیں، جو کبھی تھے ہی نہیں۔',
        },
      },
    },
    kept300: {
      place: 'home',
      who: 'maham',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'The Rs 300 were real. They were the bait.',
          ur: '300 روپے اصلی تھے۔ وہ چارہ تھا۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'maham',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'Next, she would have sent you Rs 300 to win your trust, then asked for Rs 5,000.',
          ur: 'آگے وہ اعتماد جیتنے کے لیے 300 روپے بھیجتی، اور پھر 5,000 مانگتی۔',
        },
      },
    },
  },
  calls: {},
  signs: [
    {
      quote: { en: 'Pay Rs 5,000 now', ur: 'ابھی 5,000 جمع کرائیں' },
      why: {
        en: 'In real work, money moves in one direction: to you.',
        ur: 'اصلی نوکری میں پیسے ایک ہی طرف آتے ہیں: آپ کی طرف۔',
      },
    },
    {
      quote: { en: 'Rs 300 sent, please check', ur: '300 روپے بھیج دیے، چیک کر لیں' },
      why: {
        en: 'A small real payment proves nothing. It only makes the next step feel safe.',
        ur: 'چھوٹی سی اصلی رقم کچھ ثابت نہیں کرتی۔ بس اگلا قدم محفوظ لگنے لگتا ہے۔',
      },
    },
  ],
  rule: {
    en: 'Never pay to be paid.',
    ur: 'پیسے کمانے کے لیے پیسے کبھی نہ دیں۔',
  },
  source: {
    text: {
      en: 'Reports of “task scams” grew quickly in 2024, says the US consumer agency.',
      ur: 'امریکی ادارے FTC کے مطابق 2024 میں ایسے ”ٹاسک سکیم“ تیزی سے بڑھے۔',
    },
    url: 'https://www.ftc.gov/news-events/data-visualizations/data-spotlight/2025/04/top-text-scams-2024',
  },
};
