import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 联想、键盘、可访问性与清空', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  const field = page.locator('.u-auto-complete').first();
  await field.waitFor();
  const input = field.locator('input');

  await input.click();
  await input.fill('北');
  await expect(page.locator('.u-auto-complete__panel')).toBeVisible();
  await expect(input).toHaveAttribute('role', 'combobox');
  await expect(input).toHaveAttribute('aria-expanded', 'true');
  await expect(input).toHaveAttribute('aria-autocomplete', 'list');
  await expect(input).toHaveAttribute('aria-haspopup', 'listbox');
  await expect(page.locator('[role="listbox"]')).toBeVisible();
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(1);

  await input.press('ArrowDown');
  const activeId = await input.getAttribute('aria-activedescendant');
  expect(activeId).toBeTruthy();
  await expect(page.locator(`#${activeId}`)).toHaveAttribute('role', 'option');
  await captureStep(page, testInfo, '01-keyboard', {
    selector: '.u-auto-complete__panel',
    kind: 'focus',
  });

  await input.press('Enter');
  await expect(input).toHaveValue('北京');
  await expect(page.locator('.demo-value').first()).toContainText('北京');
  await expect(page.locator('.u-auto-complete__panel')).toHaveCount(0);

  await input.fill('上');
  await expect(page.locator('.u-auto-complete__panel')).toBeVisible();
  await input.press('Escape');
  await expect(page.locator('.u-auto-complete__panel')).toHaveCount(0);

  await expect(field.locator('.u-input__clear')).toBeVisible();
  await field.locator('.u-input__clear').click();
  await expect(input).toHaveValue('');
  await captureStep(page, testInfo, '02-cleared', {
    selector: '.u-auto-complete',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('桌面 · 聚焦展开、默认高亮、匹配回车与循环导航', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=keyboard');

  const focusInput = page.locator('#auto-focus');
  await focusInput.focus();
  await expect(page.locator('.u-auto-complete__panel')).toBeVisible();
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(5);

  const highlightInput = page.locator('#auto-highlight');
  await highlightInput.fill('州');
  const activeId = await highlightInput.getAttribute('aria-activedescendant');
  expect(activeId).toBeTruthy();
  await expect(page.locator(`#${activeId}`)).toContainText('广州');

  const unmatchedInput = page.locator('#auto-unmatched');
  await unmatchedInput.fill('北');
  await unmatchedInput.press('Enter');
  await expect(unmatchedInput).toHaveValue('北京');

  const loopInput = page.locator('#auto-loop');
  await loopInput.fill('州');
  await loopInput.press('ArrowDown');
  await loopInput.press('ArrowDown');
  const loopId = await loopInput.getAttribute('aria-activedescendant');
  await expect(page.locator(`#${loopId}`)).toContainText('杭州');
  await captureStep(page, testInfo, '04-navigation', {
    selector: '.u-auto-complete__panel',
    kind: 'focus',
  });

  expect(errors).toEqual([]);
});

test('桌面 · 远程联想与加载态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=remote');
  const input = page.locator('#remote-city');
  await input.waitFor();
  await input.click();
  await input.fill('北');

  await expect(page.locator('.u-auto-complete__status').first()).toContainText('正在请求');
  await expect(page.locator('.u-auto-complete__option').first()).toContainText('北京', {
    timeout: 10_000,
  });
  await captureStep(page, testInfo, '03-remote', {
    selector: '.u-auto-complete__panel',
    kind: 'after',
  });
  expect(errors).toEqual([]);
});

test('桌面 · 加载时隐藏状态但保留建议', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=states');
  const hiddenLoading = page.locator('#auto-hide-loading');
  await hiddenLoading.focus();
  const hiddenPanel = page.locator('.u-popover[aria-label="隐藏加载文案"]');
  await expect(hiddenPanel.locator('.u-auto-complete__status')).toHaveCount(0);
  await expect(hiddenPanel.locator('.u-auto-complete__option')).toHaveCount(5);
  await captureStep(page, testInfo, '05-hidden-loading', {
    selector: '.u-auto-complete__panel',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});
