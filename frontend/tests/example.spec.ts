import { test, expect } from '@playwright/test';

// Deberia mostrar el estado vacio cuando no hay notas
test('should show empty state when there are no notes', async ({ page }) => {
  await page.goto('http://localhost:5173/notes');

  await expect(page.locator('[data-testid="empty-state-no-notes"]')).toBeVisible();
});

// Deberia crear una nota
test('should create a note', async ({ page }) => {
  await page.goto('http://localhost:5173/notes');

  await page.locator('[data-testid="create-note-button"]').click();

  await page.locator('[data-testid="note-title-input"]').fill('Mi primera nota');
  await page.locator('[data-testid="note-description-input"]').fill('Esta es la descripción de mi primera nota.');
  await page.locator('[data-testid="note-author-input"]').fill('John Doe');

  await page.locator('[data-testid="create-note-confirm-button"]').click();

  await expect(page.getByText('Mi primera nota')).toBeVisible();
});

// Deberia mostrar el grid de notas cuando hay notas
test('should show notes grid when there are notes', async ({ page }) => {
  await page.goto('http://localhost:5173/notes');

  await expect(page.locator('[data-testid="notes-grid"]')).toBeVisible();
  await expect(page.locator('[data-testid="note-card"]').first()).toBeVisible();
});
