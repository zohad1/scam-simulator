import type { Contact } from './types.ts';

/**
 * Everybody in this day is made up. As far as we know, no real phone number in Pakistan
 * begins with 0399, and addresses that end in `.example` can never exist.
 */
export const contacts = {
  hamza: {
    name: { en: 'Hamza (brother)', ur: 'حمزہ (بھائی)' },
    number: '0399 212 6640',
    isSaved: true,
  },
  sana: { name: { en: 'Sana', ur: 'ثنا' }, number: '0399 480 1173', isSaved: true },
  jebpay: {
    name: { en: 'JebPay helpline', ur: 'جیب پے ہیلپ لائن' },
    number: '0399 111 000',
    isSaved: true,
  },
  tezrider: { name: { en: 'TezRider', ur: 'تیز رائڈر' }, number: '0399 111 777', isSaved: true },
  nayab: { name: { en: 'Nayab Foods', ur: 'نایاب فوڈز' }, number: '0399 111 340', isSaved: true },
  chatapp: { name: { en: 'Chat', ur: 'چیٹ' }, number: '0399 111 505', isSaved: true },
  rider: { name: null, number: '0399 620 1145', isSaved: false },
  imran: { name: null, number: '0399 774 0218', isSaved: false },
  maham: { name: null, number: '0399 903 5561', isSaved: false },
  parcel: { name: null, number: '0399 805 3316', isSaved: false },
  fraudster: { name: null, number: '0399 641 7782', isSaved: false },
  inspector: { name: null, number: '0399 118 4406', isSaved: false },
} satisfies Record<string, Contact>;

export type ContactId = keyof typeof contacts;
