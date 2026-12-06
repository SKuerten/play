// @ts-check
import { test, expect } from '@playwright/test';

test('page contains the Lars Klingbeil link', async ({ page }) => {
  await page.goto('https://istmerzschonzurückgetreten.de');

  const larsLink = page.getByRole('link', {
    name: 'Lars Klingbeil',
    exact: true,
  });

  await expect(larsLink).toBeVisible();
});
