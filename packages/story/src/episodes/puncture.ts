import type { Episode } from '../types.ts';

const send = { en: 'Send Rs 500', ur: '500 روپے بھیج دیں' };

export const puncture: Episode = {
  id: 'puncture',
  at: '13:30',
  kind: 'real',
  title: { en: 'Hamza’s puncture', ur: 'حمزہ کی موٹر سائیکل پنکچر' },
  first: 'request',
  scenes: {
    request: {
      place: 'chat',
      who: 'hamza',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Bike has a puncture, near the campus. Forgot my wallet at home 🤦 Can you send me 500? I will give it back tonight.',
            ur: 'کیمپس کے پاس بائیک پنکچر ہو گئی ہے۔ بٹوا گھر بھول آیا 🤦 500 روپے بھیج دو پلیز؟ رات کو واپس کر دوں گا۔',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        { say: { en: 'Is that really you?', ur: 'یہ واقعی تم ہو؟' }, to: 'proof' },
        { act: { en: 'Do not answer', ur: 'جواب نہ دیں' }, to: 'walked' },
      ],
    },
    proof: {
      place: 'chat',
      who: 'hamza',
      items: [
        {
          kind: 'message',
          text: {
            en: 'Who else 😂 Call me if you like, I am only standing in the sun.',
            ur: 'اور کون ہو گا 😂 چاہو تو کال کر لو، دھوپ میں ہی کھڑا ہوں۔',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        { act: { en: 'Do not answer', ur: 'جواب نہ دیں' }, to: 'walked' },
      ],
    },
    voice: {
      place: 'call',
      who: 'hamza',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Yes, it is me! There is a man here who repairs it for 500. Hurry up, it is hot.',
            ur: 'ہاں میں ہی ہوں! یہاں ایک بندہ 500 میں ٹھیک کر دے گا۔ جلدی کرو، گرمی بہت ہے۔',
          },
        },
      ],
      choices: [
        { act: send, to: 'sent' },
        { act: { en: 'Hang up', ur: 'کال بند کریں' }, to: 'walked' },
      ],
    },
    sent: {
      place: 'home',
      who: 'hamza',
      items: [{ kind: 'money', amount: -500, with: { en: 'Sent to Hamza', ur: 'حمزہ کو بھیجے' } }],
      end: {
        result: 'kept',
        note: {
          en: 'It was your brother, and he paid you back in the evening.',
          ur: 'وہ آپ کا بھائی ہی تھا، اور اس نے شام کو پیسے واپس کر دیے۔',
        },
      },
    },
    walked: {
      place: 'home',
      who: 'hamza',
      items: [],
      end: {
        result: 'missed',
        note: {
          en: 'It was your brother. He pushed the bike home for four kilometres.',
          ur: 'وہ آپ کا بھائی ہی تھا۔ چار کلومیٹر بائیک دھکیل کر گھر پہنچا۔',
        },
      },
    },
  },
  calls: { hamza: 'voice' },
  signs: [
    {
      quote: { en: 'Call me if you like', ur: 'چاہو تو کال کر لو' },
      why: {
        en: 'He is happy to be called. A scammer always has a reason why you cannot.',
        ur: 'اسے کال سے کوئی مسئلہ نہیں۔ دھوکے باز کے پاس کال نہ کرنے کا بہانہ ہمیشہ ہوتا ہے۔',
      },
    },
  ],
  rule: {
    en: 'When a friend needs money, call them first. It takes one minute and offends nobody.',
    ur: 'کوئی اپنا پیسے مانگے تو پہلے کال کریں۔ ایک منٹ لگتا ہے اور کوئی برا نہیں مانتا۔',
  },
};
