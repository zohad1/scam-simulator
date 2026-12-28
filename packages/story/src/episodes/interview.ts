import type { Episode } from '../types.ts';

export const interview: Episode = {
  id: 'interview',
  at: '12:45',
  kind: 'real',
  title: { en: 'An interview on Thursday', ur: 'جمعرات کو انٹرویو' },
  first: 'invitation',
  scenes: {
    invitation: {
      place: 'sms',
      who: 'nayab',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Nayab Foods: your interview is on Thursday at 11:00 in our office, Plot 12. Please answer YES by 2 pm today or we will give the time to somebody else. There is no fee.',
            ur: 'نایاب فوڈز: آپ کا انٹرویو جمعرات 11 بجے ہمارے دفتر، پلاٹ 12 میں ہے۔ آج دوپہر 2 بجے تک ”جی“ لکھ کر جواب دیں، ورنہ وقت کسی اور کو دے دیا جائے گا۔ کوئی فیس نہیں۔',
          },
        },
      ],
      choices: [
        { say: { en: 'YES', ur: 'جی' }, to: 'confirmed' },
        { act: { en: 'Block this number', ur: 'یہ نمبر بلاک کریں' }, to: 'blocked' },
      ],
    },
    asked: {
      place: 'call',
      who: 'nayab',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Nayab Foods, hello. Yes, Thursday at 11. Shall I write you down?',
            ur: 'نایاب فوڈز، السلام علیکم۔ جی، جمعرات 11 بجے۔ آپ کا نام لکھ لوں؟',
          },
        },
      ],
      choices: [
        { say: { en: 'Yes, please.', ur: 'جی، ضرور۔' }, to: 'confirmed' },
        { say: { en: 'No, thank you.', ur: 'نہیں، شکریہ۔' }, to: 'blocked' },
      ],
    },
    confirmed: {
      place: 'home',
      who: 'nayab',
      items: [],
      end: {
        result: 'kept',
        note: {
          en: 'You applied there last week. The interview is real.',
          ur: 'آپ نے پچھلے ہفتے وہاں درخواست دی تھی۔ انٹرویو اصلی ہے۔',
        },
      },
    },
    blocked: {
      place: 'home',
      who: 'nayab',
      items: [],
      end: {
        result: 'missed',
        note: {
          en: 'You applied there last week, and the older messages show it. Somebody else has your interview now.',
          ur: 'آپ نے پچھلے ہفتے وہاں درخواست دی تھی، پرانے پیغام میں لکھا ہے۔ اب آپ کا انٹرویو کسی اور کو مل گیا۔',
        },
      },
    },
  },
  calls: { nayab: 'asked' },
  signs: [
    {
      quote: { en: 'There is no fee', ur: 'کوئی فیس نہیں' },
      why: {
        en: 'It asks for nothing but a yes, and you had written to them first.',
        ur: 'یہ صرف جواب مانگتا ہے، اور رابطہ پہلے آپ نے کیا تھا۔',
      },
    },
    {
      quote: { en: 'by 2 pm today', ur: 'آج دوپہر 2 بجے تک' },
      why: {
        en: 'Real messages can have a deadline too. A hurry is a reason to check, not proof.',
        ur: 'اصلی پیغام میں بھی وقت کی حد ہو سکتی ہے۔ جلدی جانچنے کی وجہ ہے، ثبوت نہیں۔',
      },
    },
  ],
  rule: {
    en: 'Ask who began. A message that answers yours is more likely to be real.',
    ur: 'سوچیں کہ بات کس نے شروع کی۔ جو پیغام آپ کی بات کا جواب ہو، وہ زیادہ قابلِ اعتبار ہے۔',
  },
};
