import { contacts } from './contacts.ts';
import { blockedAccount } from './episodes/blocked-account.ts';
import { inspector } from './episodes/inspector.ts';
import { interview } from './episodes/interview.ts';
import { job } from './episodes/job.ts';
import { lentCode } from './episodes/lent-code.ts';
import { parcelFee } from './episodes/parcel-fee.ts';
import { puncture } from './episodes/puncture.ts';
import { receipt } from './episodes/receipt.ts';
import { rider } from './episodes/rider.ts';
import { wrongMoney } from './episodes/wrong-money.ts';
import type { Day } from './types.ts';

export const day: Day = {
  money: 96_000,
  contacts,
  past: [
    {
      place: 'sms',
      who: 'jebpay',
      text: {
        en: 'JebPay: your salary of Rs 88,000 has arrived. Your balance is Rs 96,000.',
        ur: 'جیب پے: آپ کی تنخواہ 88,000 روپے آ گئی ہے۔ آپ کا بیلنس 96,000 روپے ہے۔',
      },
    },
    {
      place: 'sms',
      who: 'nayab',
      text: {
        en: 'Nayab Foods: thank you for applying at our office last week. We will write to you from this number.',
        ur: 'نایاب فوڈز: پچھلے ہفتے ہمارے دفتر میں درخواست دینے کا شکریہ۔ ہم اسی نمبر سے آپ سے رابطہ کریں گے۔',
      },
    },
    {
      place: 'chat',
      who: 'hamza',
      text: {
        en: 'Leaving for class. Ammi says you should eat something!',
        ur: 'کلاس کے لیے نکل رہا ہوں۔ امی کہہ رہی ہیں کچھ کھا لینا!',
      },
    },
    {
      place: 'chat',
      who: 'sana',
      text: {
        en: 'See you on Sunday! Bring the photos 😄',
        ur: 'اتوار کو ملتے ہیں! تصویریں لیتے آنا 😄',
      },
    },
  ],
  page: {
    address: 'tezrider-pk.example/pay',
    title: { en: 'TezRider: pay Rs 45', ur: 'تیز رائڈر: 45 روپے ادا کریں' },
    text: {
      en: 'Your parcel goes back to the sender in 1:58:12.',
      ur: 'آپ کا پارسل 1:58:12 میں واپس بھیج دیا جائے گا۔',
    },
    fields: [
      { en: 'Card number', ur: 'کارڈ نمبر' },
      { en: 'Card PIN', ur: 'کارڈ کا PIN' },
      { en: 'Date of birth', ur: 'تاریخِ پیدائش' },
    ],
  },
  episodes: [
    rider,
    wrongMoney,
    job,
    interview,
    puncture,
    lentCode,
    parcelFee,
    blockedAccount,
    receipt,
    inspector,
  ],
};
