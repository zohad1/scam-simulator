import type { Language, Result, Text } from '@scam-simulator/story';

/** Every word of the interface. The words of the story are in the story package. */
export const words = {
  name: { en: 'Scam Simulator', ur: 'فراڈ کی مشق' },
  title: { en: 'This phone wants your money', ur: 'یہ فون آپ کے پیسے چاہتا ہے' },
  intro: {
    en: 'Live one day with it. Some messages are scams. Others are from people who need you, so you cannot simply refuse everybody.',
    ur: 'اس کے ساتھ ایک دن گزاریں۔ کچھ پیغام فراڈ ہیں۔ کچھ ان لوگوں کے ہیں جنہیں آپ کی ضرورت ہے، اس لیے سب کو انکار کرنا بھی ٹھیک نہیں۔',
  },
  begin: { en: 'Start the day', ur: 'دن شروع کریں' },
  resume: { en: 'Go on with my day', ur: 'اپنا دن جاری رکھیں' },
  duration: {
    en: 'About six minutes. Everything is made up, and you never type anything.',
    ur: 'تقریباً چھ منٹ۔ سب کچھ فرضی ہے، اور آپ کو کچھ ٹائپ نہیں کرنا۔',
  },
  otherLanguage: { en: 'اردو', ur: 'English' },
  phone: { en: 'Your phone', ur: 'آپ کا فون' },
  now: { en: 'Now', ur: 'ابھی' },
  messages: { en: 'Messages', ur: 'پیغامات' },
  wallet: { en: 'Wallet', ur: 'والٹ' },
  people: { en: 'People', ur: 'رابطے' },
  back: { en: 'Back', ur: 'واپس' },
  later: { en: 'Later that day', ur: 'کچھ دیر بعد' },
  toEvening: { en: 'End of the day', ur: 'دن کا اختتام' },
  unknown: { en: 'Not in your contacts', ur: 'آپ کے رابطوں میں نہیں' },
  calling: { en: 'is calling you', ur: 'کال آ رہی ہے' },
  inCall: { en: 'In a call', ur: 'کال جاری ہے' },
  balance: { en: 'Your balance', ur: 'آپ کا بیلنس' },
  salary: { en: 'Balance this morning', ur: 'صبح کا بیلنس' },
  call: { en: 'Call', ur: 'کال کریں' },
  noAnswer: { en: 'No answer. Try again later.', ur: 'کوئی جواب نہیں۔ بعد میں کوشش کریں۔' },
  busy: { en: 'You are in a call.', ur: 'آپ کال پر ہیں۔' },
  toolsHint: {
    en: 'You can open your wallet, old messages and contacts at any time.',
    ur: 'آپ کسی بھی وقت اپنا والٹ، پرانے پیغام اور رابطے کھول سکتے ہیں۔',
  },
  you: { en: 'You', ur: 'آپ' },
  skip: { en: 'Show everything at once', ur: 'سب ایک ساتھ دکھائیں' },
  evening: { en: 'The day again', ur: 'دن پر ایک نظر' },
  perfect: {
    en: 'You lost nothing, and nobody waited in vain',
    ur: 'نہ پیسے گئے، نہ کسی اپنے کو مایوسی ہوئی',
  },
  scam: { en: 'Scam', ur: 'فراڈ' },
  real: { en: 'Real', ur: 'اصلی' },
  gaveAway: { en: 'What gave it away', ur: 'کیا چیز پہچان تھی' },
  showedReal: { en: 'What showed that it was real', ur: 'کیسے پتا چلتا کہ یہ اصلی ہے' },
  readMore: { en: 'Read more', ur: 'مزید پڑھیں' },
  habits: { en: 'Three habits that work every time', ur: 'تین عادتیں جو ہر بار کام آتی ہیں' },
  proverb: { en: 'Hurry is the devil’s work', ur: 'جلدی کا کام شیطان کا' },
  report: {
    en: 'Did it happen to you? In Pakistan, call the cybercrime helpline 1799, and tell your bank or wallet at once.',
    ur: 'آپ کے ساتھ ایسا ہوا؟ پاکستان میں سائبر کرائم ہیلپ لائن 1799 پر کال کریں، اور اپنے بینک یا والٹ کو فوراً بتائیں۔',
  },
  print: { en: 'Print it for your family', ur: 'گھر والوں کے لیے پرنٹ کریں' },
  again: { en: 'Live the day again', ur: 'دن دوبارہ گزاریں' },
  count: { en: 'Add my day to the count', ur: 'میرا دن گنتی میں شامل کریں' },
  countHint: {
    en: 'Only how each event ended is added to a sum. Nothing about you is stored.',
    ur: 'صرف یہ گنا جاتا ہے کہ ہر واقعہ کیسے ختم ہوا۔ آپ کے بارے میں کچھ محفوظ نہیں ہوتا۔',
  },
  counted: { en: 'Added. Thank you!', ur: 'شامل ہو گیا۔ شکریہ!' },
  countFailed: {
    en: 'The count did not answer. Try again later.',
    ur: 'گنتی کا سرور جواب نہیں دے رہا۔ بعد میں کوشش کریں۔',
  },
  code: { en: 'Source code and research', ur: 'سورس کوڈ اور تحقیق' },
  fields: { en: 'Your details', ur: 'آپ کی تفصیلات' },
} satisfies Record<string, Text>;

export const habits: { title: Text; text: Text }[] = [
  {
    title: { en: 'Hang up, then call back yourself', ur: 'کال بند کریں، پھر خود کال کریں' },
    text: {
      en: 'Use the number that you already have, not the one that called.',
      ur: 'اس نمبر پر جو پہلے سے آپ کے پاس ہے، اس پر نہیں جس سے کال آئی۔',
    },
  },
  {
    title: { en: 'A code is a key', ur: 'کوڈ ایک چابی ہے' },
    text: {
      en: 'Read what it opens before anybody gets it.',
      ur: 'کسی کو دینے سے پہلے پڑھیں کہ یہ کیا کھولتا ہے۔',
    },
  },
  {
    title: { en: 'Look in the app, not at the message', ur: 'پیغام نہیں، ایپ دیکھیں' },
    text: {
      en: 'Anybody can write “you have received money”.',
      ur: '”آپ کو پیسے موصول ہوئے“ کوئی بھی لکھ سکتا ہے۔',
    },
  },
];

export const results: Record<Result, Text> = {
  safe: { en: 'You did not fall for it', ur: 'آپ جال میں نہیں آئے' },
  lost: { en: 'You paid', ur: 'آپ نے پیسے دے دیے' },
  taken: { en: 'You gave your account away', ur: 'آپ کا اکاؤنٹ چلا گیا' },
  kept: { en: 'You trusted the right person', ur: 'آپ نے صحیح انسان پر بھروسا کیا' },
  missed: { en: 'You turned a real person away', ur: 'آپ نے ایک اصلی انسان کو لوٹا دیا' },
};

const digits = new Intl.NumberFormat('en-PK');
export const rupees = (amount: number, language: Language) =>
  language === 'en' ? `Rs ${digits.format(amount)}` : `${digits.format(amount)} روپے`;

/** What the day cost, in one line. */
export function verdict(
  { lost, taken, missed }: { lost: number; taken: number; missed: number },
  language: Language,
): string {
  const parts: Text[] = [];
  if (lost > 0) {
    parts.push({
      en: `You lost ${rupees(lost, 'en')}`,
      ur: `آپ کے ${rupees(lost, 'ur')} گئے`,
    });
  }
  if (taken > 0) parts.push({ en: 'your chat account is gone', ur: 'چیٹ اکاؤنٹ بھی گیا' });
  if (missed > 0) {
    parts.push({
      en: missed === 1 ? 'one real person waited in vain' : `${missed} real people waited in vain`,
      ur: missed === 1 ? 'ایک اصلی انسان مایوس لوٹا' : `${missed} اصلی لوگ مایوس لوٹے`,
    });
  }
  if (parts.length === 0) return words.perfect[language];
  const said = parts.map((part) => part[language]);
  const last = said.pop() as string;
  const joined =
    said.length > 0
      ? `${said.join(language === 'en' ? ', ' : '، ')}${language === 'en' ? ' and ' : ' اور '}${last}`
      : last;
  return joined.charAt(0).toUpperCase() + joined.slice(1);
}
