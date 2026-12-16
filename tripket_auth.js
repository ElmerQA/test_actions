import { expect, Page } from '@playwright/test';

export const HOME = 'https://tripket-ui-web.vercel.app';
const EMAIL = 'elmer18mercado@gmail.com';
const OTP = '123456';

export async function signIn(page) {
  await page.goto(`${HOME}/login/email`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('textbox', { name: /Email address/ }).fill(EMAIL);
  await page.getByRole('button', { name: 'Send verification code' }).click();

  await expect(page.getByRole('heading', { name: 'Enter verification code' })).toBeVisible({
    timeout: 60_000,
  });

  const otpInput = page.getByRole('textbox').last();
  await otpInput.pressSequentially(OTP);

  // Some builds verify automatically; support builds that require the button.
  const verifyButton = page.getByRole('button', { name: /Verify and continue/ });
  if (await verifyButton.isVisible().catch(() => false)) {
    await verifyButton.click();
  }

  await expect(page).toHaveURL(`${HOME}/`, { timeout: 60_000 });
  await expect(page.getByRole('heading', { name: 'Where to' })).toBeVisible();
}
