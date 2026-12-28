import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { day, type Move, move, sceneOf, start, whoAnswers } from '@scam-simulator/story';

const phone = (page: Page) => page.getByRole('region', { name: 'Your phone' });
const press = (page: Page, name: string | RegExp) =>
  phone(page)
    .getByRole('button', { name, exact: typeof name === 'string' })
    .click();
const LATER = /^(Later that day|End of the day)$/;

/** The way through the day that always trusts, or always checks. */
function moves(pick: 'first' | 'careful'): Move[] {
  let state = start(day);
  while (!state.isOver) {
    const scene = sceneOf(day, state);
    const episode = day.episodes[state.episode];
    const call = Object.keys(episode?.calls ?? {}).find((who) => whoAnswers(day, state, who));
    const last = (scene.choices?.length ?? 1) - 1;
    let next: Move = pick === 'first' || episode?.kind === 'real' ? 0 : last;
    if (pick === 'careful' && call) next = { call };
    if (scene.end) next = 'next';
    state = move(day, state, next);
  }
  return state.moves;
}

const openAt = async (page: Page, made: Move[], language = 'en') => {
  await page.addInitScript((stored) => {
    if (!sessionStorage.length) sessionStorage.setItem('scam-simulator:moves', stored);
  }, JSON.stringify(made));
  await page.goto(`/#${language}`);
};

test.use({ contextOptions: { reducedMotion: 'reduce' } });

test('lives a whole morning, click by click', async ({ page }) => {
  await page.goto('/#en');
  await page.getByRole('button', { name: 'Start the day' }).click();
  await expect(phone(page).getByText('Your code is 7314')).toBeVisible();
  await press(page, 'Put the phone down');
  await expect(phone(page).getByText('Not in your contacts')).toBeVisible();
  await press(page, 'Answer');
  await press(page, '“I am coming out.”');
  await press(page, '“7314.”');
  await press(page, LATER);

  // A message about money that never came.
  await expect(phone(page).getByText('You have received Rs 8,500')).toBeVisible();
  await press(page, 'Wallet');
  await expect(phone(page).getByText('Rs 96,000')).toHaveCount(2);
  await press(page, 'People');
  await press(page, 'Call: Sana');
  await expect(phone(page).getByRole('status')).toHaveText('No answer. Try again later.');
  await press(page, 'Call: JebPay helpline');
  await expect(phone(page).getByText('nobody has sent you money today')).toBeVisible();
  await press(page, 'Thank them and hang up');
  await press(page, LATER);
  await expect(phone(page).getByText('I am Maham from Star Media')).toBeVisible();
});

test('shows old messages, so that a stranger can be compared', async ({ page }) => {
  await openAt(page, moves('careful').slice(0, 0));
  await page.getByRole('button', { name: 'Start the day' }).click();
  await press(page, 'Messages');
  await press(page, /^Nayab Foods/);
  await expect(phone(page).getByText('thank you for applying')).toBeVisible();
  await press(page, 'Back');
  await expect(phone(page).getByRole('heading', { name: 'Messages' })).toBeVisible();
});

test('explains nothing during the day, and everything after it', async ({ page }) => {
  const all = moves('first');
  await openAt(page, all.slice(0, -1));
  await page.getByRole('button', { name: 'Go on with my day' }).click();
  await expect(page.getByText(/scam/i)).toHaveCount(1); // The name of the site.
  await press(page, 'End of the day');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'You lost Rs 90,100 and your chat account is gone',
  );
  await expect(page.locator('details')).toHaveCount(10);
  await expect(page.locator('details[open]')).toHaveCount(6);
  await expect(page.locator('q', { hasText: 'tezrider-pk.example' })).toBeVisible();
});

test('praises a careful day that helped the real people', async ({ page }) => {
  await openAt(page, moves('careful'));
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'You lost nothing, and nobody waited in vain',
  );
  await expect(page.locator('details[open]')).toHaveCount(0);
  await page.getByText('Your brother is with us').click();
  await expect(page.getByText('Agree on a secret family word today')).toBeVisible();
  await page.getByRole('button', { name: 'Live the day again' }).click();
  await expect(phone(page).getByText('Your code is 7314')).toBeVisible();
});

test('goes on after a reload', async ({ page }) => {
  await openAt(page, []);
  await page.getByRole('button', { name: 'Start the day' }).click();
  await press(page, 'Put the phone down');
  await page.reload();
  await page.getByRole('button', { name: 'Go on with my day' }).click();
  await expect(phone(page).getByText('is calling you')).toBeVisible();
});

test('starts anew when the stored day is broken', async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem('scam-simulator:moves', '[99,"x"]'));
  await page.goto('/#en');
  await expect(page.getByRole('button', { name: 'Start the day' })).toBeVisible();
});

test('speaks Urdu from right to left', async ({ page }) => {
  await page.goto('/#en');
  await page.getByRole('button', { name: 'اردو' }).click();
  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await page.getByRole('button', { name: 'دن شروع کریں' }).click();
  await expect(page.getByText('آپ کا کوڈ 7314 ہے')).toBeVisible();
});

test('never offers a field to type into', async ({ page }) => {
  const parcel = moves('first');
  const until = parcel.findIndex((_, i) => {
    const state = parcel.slice(0, i).reduce((now, next) => move(day, now, next), start(day));
    return sceneOf(day, state).place === 'page';
  });
  await openAt(page, parcel.slice(0, until));
  await page.getByRole('button', { name: 'Go on with my day' }).click();
  await expect(phone(page).getByText('tezrider-pk.example/pay')).toBeVisible();
  await expect(page.locator('input, textarea, select, [contenteditable]')).toHaveCount(0);
});

test('counts a day only when asked', async ({ page }) => {
  const sent: string[] = [];
  page.on('request', (request) => {
    if (request.method() === 'POST') sent.push(request.postData() ?? '');
  });
  await openAt(page, moves('careful'));
  const button = page.getByRole('button', { name: 'Add my day to the count' });
  await expect(button).toBeVisible();
  expect(sent).toEqual([]);
  await button.click();
  await expect(page.getByText('Added. Thank you!')).toBeVisible();
  expect(Object.keys(JSON.parse(sent[0] ?? '{}'))).toHaveLength(10);
});

test('works without a server, and shows numbers only when there are enough', async ({ page }) => {
  await page.route('**/api/**', (route) => route.abort());
  await openAt(page, moves('first'));
  await expect(page.locator('details')).toHaveCount(10);
  await expect(page.getByRole('button', { name: /count/ })).toHaveCount(0);
  await page.unroute('**/api/**');
  const tallies = { job: { safe: 60, lost: 40 }, inspector: { lost: 5 } };
  await page.route('**/api/tallies', (route) => route.fulfill({ json: { tallies } }));
  await page.reload();
  await expect(page.getByText('4 of 10 visitors got this one wrong.')).toBeVisible();
  await expect(page.getByText(/visitors got this/)).toHaveCount(1);
});

for (const language of ['en', 'ur']) {
  test(`has no accessibility problems (${language})`, async ({ page }) => {
    const check = async () => {
      expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
      const wider = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(wider).toBeLessThanOrEqual(0);
    };
    await openAt(page, moves('first'), language);
    await check();
    await page.evaluate(() => sessionStorage.setItem('scam-simulator:moves', '[0,0]'));
    await page.reload();
    await check();
    await page.locator('main button').first().click();
    const region = page.locator('main section');
    await check();
    for (const app of [1, 2, 3]) {
      await region.locator('nav button').nth(app).click();
      await check();
    }
  });
}
