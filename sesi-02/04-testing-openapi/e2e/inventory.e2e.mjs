import { randomUUID } from 'node:crypto';
import { expect, test } from '@playwright/test';

function itemResponse(page, method, status) {
  return page.waitForResponse((response) => new URL(response.url()).pathname === '/api/items'
    && response.request().method() === method && response.status() === status);
}

for (const client of ['before', 'after']) {
  test(`client ${client}: tambah item, validasi server, reload tetap menampilkan item`, async ({ page }) => {
    await page.goto(`/?client=${client}`);
    const nameInput = page.getByRole('textbox', { name: 'Nama item' });
    const submit = page.getByRole('button', { name: 'Simpan', exact: true });
    const name = `Adaptor ${randomUUID().slice(0, 8)}`;
    const itemRow = page.getByRole('listitem').filter({ hasText: name });

    await expect(submit).toBeEnabled();
    await nameInput.fill(name);
    const created = itemResponse(page, 'POST', 201);
    await submit.click();
    expect(await (await created).json()).toMatchObject({ id: expect.any(Number), name });
    await expect(itemRow).toBeVisible();
    await expect(nameInput).toHaveValue('');

    await page.reload();
    await expect(itemRow).toBeVisible();

    await nameInput.fill('   ');
    const invalid = itemResponse(page, 'POST', 400);
    await submit.click();
    expect(await (await invalid).json()).toEqual({ code: 'VALIDATION_ERROR', message: 'Name is required' });
    await expect(page.getByRole('alert')).toHaveText('Name is required');
    await expect(itemRow).toHaveCount(1);

    await nameInput.fill(name.toUpperCase());
    const duplicate = itemResponse(page, 'POST', 409);
    await submit.click();
    expect(await (await duplicate).json()).toMatchObject({ code: 'DUPLICATE_ITEM' });
    await expect(page.getByRole('alert')).toHaveText('An item with that name already exists');
    await expect(itemRow).toHaveCount(1);
  });
}

test('client after: daftar bisa dimuat ulang jika POST berhasil tetapi GET lanjutan gagal', async ({ page }) => {
  await page.goto('/');
  const name = `Konektor ${randomUUID().slice(0, 8)}`;
  const submit = page.getByRole('button', { name: 'Simpan', exact: true });
  await expect(submit).toBeEnabled();
  await page.route('**/api/items', (route) => {
    if (route.request().method() === 'GET') return route.fulfill({ status: 503, body: 'Backend unavailable' });
    return route.continue();
  });

  await page.getByRole('textbox', { name: 'Nama item' }).fill(name);
  await submit.click();
  await expect(page.getByText(`Item “${name}” disimpan.`)).toBeVisible();
  await expect(page.getByRole('alert')).toContainText('HTTP 503');
  await page.unroute('**/api/items');
  await page.getByRole('button', { name: 'Muat ulang daftar' }).click();
  await expect(page.getByRole('listitem').filter({ hasText: name })).toBeVisible();
});
