import fs from 'node:fs';
import path from 'node:path';
import { test as setup } from '@playwright/test';
import { signIn } from './tripket_auth';

const authFile = path.resolve(__dirname, 'playwright/.auth/tripket-user.json');

setup('authenticate Tripket user', async ({ page }) => {
  setup.setTimeout(90_000);
  fs.mkdirSync(path.dirname(authFile), { recursive: true });
  await signIn(page);
  await page.context().storageState({ path: authFile });
});
