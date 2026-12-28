import type { Episode } from '../types.ts';

const drop = { act: { en: 'Delete the message', ur: 'پیغام مٹا دیں' }, to: 'ignored' };

export const parcelFee: Episode = {
  id: 'parcel-fee',
  at: '16:15',
  kind: 'scam',
  title: { en: 'Rs 45 for a parcel', ur: 'پارسل کے 45 روپے' },
  first: 'sms',
  scenes: {
    sms: {
      place: 'sms',
      who: 'parcel',
      items: [
        {
          kind: 'message',
          text: {
            en: 'TezRider: we could not deliver your parcel, the house number is missing. Pay Rs 45 within 2 hours: tezrider-pk.example/pay',
            ur: 'تیز رائڈر: گھر کا نمبر نہ ہونے کی وجہ سے آپ کا پارسل نہیں پہنچ سکا۔ 2 گھنٹے کے اندر 45 روپے ادا کریں: tezrider-pk.example/pay',
          },
        },
      ],
      choices: [{ act: { en: 'Open the link', ur: 'لنک کھولیں' }, to: 'page' }, drop],
    },
    page: {
      place: 'page',
      who: 'parcel',
      items: [],
      choices: [
        {
          act: { en: 'Fill in my card and PIN, pay Rs 45', ur: 'کارڈ اور PIN لکھ کر 45 روپے دیں' },
          to: 'paid',
        },
        { act: { en: 'Close the page', ur: 'صفحہ بند کریں' }, to: 'ignored' },
      ],
    },
    asked: {
      place: 'call',
      who: 'tezrider',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'TezRider, how can I help? No, we have no other parcel for you, and we never take a fee by message.',
            ur: 'تیز رائڈر، فرمائیے؟ جی نہیں، آپ کا کوئی اور پارسل نہیں ہے، اور ہم میسج پر کبھی فیس نہیں لیتے۔',
          },
        },
      ],
      choices: [drop],
    },
    paid: {
      place: 'page',
      who: 'parcel',
      items: [
        {
          kind: 'money',
          amount: -9900,
          with: { en: 'Card payment, unknown shop', ur: 'کارڈ سے ادائیگی، نامعلوم دکان' },
        },
        {
          kind: 'notice',
          text: { en: 'The page says: “Thank you.”', ur: 'صفحے پر لکھا ہے: ”شکریہ۔“' },
        },
      ],
      end: {
        result: 'lost',
        note: {
          en: 'The Rs 45 were never the point. They wanted your card and PIN, and took Rs 9,900.',
          ur: 'بات 45 روپے کی تھی ہی نہیں۔ انہیں آپ کا کارڈ اور PIN چاہیے تھا، اور 9,900 روپے نکل گئے۔',
        },
      },
    },
    ignored: {
      place: 'home',
      who: 'parcel',
      items: [],
      end: {
        result: 'safe',
        note: {
          en: 'There was no second parcel. The page would have kept your card number and PIN.',
          ur: 'کوئی دوسرا پارسل نہیں تھا۔ وہ صفحہ آپ کا کارڈ نمبر اور PIN رکھ لیتا۔',
        },
      },
    },
  },
  calls: { tezrider: 'asked' },
  signs: [
    {
      quote: { en: 'tezrider-pk.example', ur: 'tezrider-pk.example' },
      why: {
        en: 'The name looks right, but it is another address. The message also came from a private number, not from TezRider.',
        ur: 'نام ٹھیک لگتا ہے، مگر پتہ کوئی اور ہے۔ پیغام بھی تیز رائڈر سے نہیں، ایک عام نمبر سے آیا تھا۔',
      },
    },
    {
      quote: { en: 'Pay Rs 45', ur: '45 روپے ادا کریں' },
      why: {
        en: 'The sum is small so that you do not think twice.',
        ur: 'رقم چھوٹی رکھی گئی تاکہ آپ دوبارہ نہ سوچیں۔',
      },
    },
  ],
  rule: {
    en: 'Do not pay through a link in a message. Open the app, or call the number that you already have.',
    ur: 'پیغام میں آئے لنک سے پیسے نہ دیں۔ ایپ خود کھولیں، یا اس نمبر پر کال کریں جو پہلے سے آپ کے پاس ہے۔',
  },
  source: {
    text: {
      en: 'False parcel messages were the text scam that Americans reported most in 2024.',
      ur: '2024 میں امریکہ میں میسج کے ذریعے سب سے زیادہ رپورٹ ہونے والا فراڈ جعلی پارسل کا تھا۔',
    },
    url: 'https://www.ftc.gov/news-events/data-visualizations/data-spotlight/2025/04/top-text-scams-2024',
  },
};
