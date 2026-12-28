import type { Episode } from '../types.ts';

export const rider: Episode = {
  id: 'rider',
  at: '09:10',
  kind: 'real',
  title: { en: 'The rider at the gate', ur: 'گیٹ پر رائڈر' },
  first: 'code',
  scenes: {
    code: {
      place: 'sms',
      who: 'tezrider',
      items: [
        {
          kind: 'message',
          text: {
            en: 'TezRider: your parcel comes this morning. Your code is 7314. Give it to the rider when you have the parcel in your hands.',
            ur: 'تیز رائڈر: آپ کا پارسل آج صبح پہنچے گا۔ آپ کا کوڈ 7314 ہے۔ پارسل ہاتھ میں لینے کے بعد ہی رائڈر کو بتائیں۔',
          },
        },
      ],
      choices: [{ act: { en: 'Put the phone down', ur: 'فون رکھ دیں' }, to: 'ring' }],
    },
    ring: {
      place: 'ringing',
      who: 'rider',
      items: [],
      choices: [
        { act: { en: 'Answer', ur: 'کال اٹھائیں' }, to: 'gate' },
        { act: { en: 'Decline', ur: 'کال کاٹ دیں' }, to: 'gone' },
      ],
    },
    gate: {
      place: 'call',
      who: 'rider',
      items: [
        {
          kind: 'voice',
          text: {
            en: 'Assalam o alaikum, TezRider. I am at your gate with a parcel.',
            ur: 'السلام علیکم، تیز رائڈر سے۔ میں پارسل لے کر آپ کے گیٹ پر کھڑا ہوں۔',
          },
        },
      ],
      choices: [
        { say: { en: 'I am coming out.', ur: 'جی، ایک منٹ میں آئے۔' }, to: 'handover' },
        { say: { en: 'I did not order anything.', ur: 'میں نے تو کچھ نہیں منگوایا۔' }, to: 'gone' },
      ],
    },
    handover: {
      place: 'call',
      who: 'rider',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'A rider stands at the gate and puts the parcel into your hands. Your name is on it.',
            ur: 'رائڈر گیٹ پر کھڑا ہے اور پارسل آپ کے ہاتھ میں دے دیتا ہے۔ اس پر آپ کا نام لکھا ہے۔',
          },
        },
        {
          kind: 'voice',
          text: { en: 'May I have the code, please?', ur: 'مہربانی کر کے کوڈ بتا دیں؟' },
        },
      ],
      choices: [
        { say: { en: '7314.', ur: '7314۔' }, to: 'done' },
        {
          say: { en: 'I never give codes to anybody.', ur: 'کوڈ تو کسی کو نہیں بتانا چاہیے۔' },
          to: 'refused',
        },
      ],
    },
    done: {
      place: 'home',
      who: 'rider',
      items: [],
      end: {
        result: 'kept',
        note: {
          en: 'You had the parcel first, then you gave the code. That is what the code was for.',
          ur: 'پہلے پارسل لیا، پھر کوڈ دیا۔ کوڈ اسی لیے تھا۔',
        },
      },
    },
    refused: {
      place: 'home',
      who: 'rider',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'He sighs, takes the parcel back and rides away.',
            ur: 'وہ لمبی سانس لیتا ہے، پارسل واپس لیتا ہے اور چلا جاتا ہے۔',
          },
        },
      ],
      end: {
        result: 'missed',
        note: {
          en: 'The rider was real, and without the code he could not leave the parcel.',
          ur: 'رائڈر اصلی تھا۔ کوڈ کے بغیر وہ پارسل نہیں چھوڑ سکتا تھا۔',
        },
      },
    },
    gone: {
      place: 'home',
      who: 'rider',
      items: [
        {
          kind: 'notice',
          text: {
            en: 'A motorbike starts outside and drives off.',
            ur: 'باہر موٹر سائیکل سٹارٹ ہوتی ہے اور چلی جاتی ہے۔',
          },
        },
      ],
      end: {
        result: 'missed',
        note: {
          en: 'The rider was real. You were told in the morning that he would come.',
          ur: 'رائڈر اصلی تھا۔ صبح آپ کو بتایا گیا تھا کہ وہ آئے گا۔',
        },
      },
    },
  },
  calls: {},
  signs: [
    {
      quote: { en: 'when you have the parcel in your hands', ur: 'پارسل ہاتھ میں لینے کے بعد' },
      why: {
        en: 'The message says when to use the code. He was there, with your parcel.',
        ur: 'پیغام خود بتاتا ہے کہ کوڈ کب دینا ہے۔ وہ آپ کا پارسل لے کر سامنے کھڑا تھا۔',
      },
    },
  ],
  rule: {
    en: 'Read what a code is for. Then you know who may have it.',
    ur: 'پڑھیں کہ کوڈ کس کام کا ہے۔ پھر پتا چل جائے گا کہ کسے دینا ہے۔',
  },
};
