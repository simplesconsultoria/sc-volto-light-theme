import { createContent } from './content';
import { login } from './login';
import { expect, test } from './test';

test.describe('Visit a page', () => {
  test.beforeEach(async ({ page, request }) => {
    // Given a logged in editor
    await createContent(request, {
      contentType: 'Document',
      contentId: 'document',
      contentTitle: 'Test document',
    });
    await login(page);
  });

  test('As editor I can edit a Page', async ({ page }) => {
    await page.goto('/document/edit');
    // The editor shows the content it loaded.
    await expect(page.locator('.documentFirstHeading')).toHaveText(
      'Test document',
    );
    const save = page.locator('#toolbar-save');
    await expect(save).toBeVisible();
    await save.click();
    await expect(page).toHaveURL((url) => url.pathname === '/document');
  });
});
