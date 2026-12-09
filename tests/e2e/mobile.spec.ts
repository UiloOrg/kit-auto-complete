import { expect, test, type Page } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test.use({
  viewport: { width: 390, height: 844 },
  deviceScaleFactor: 2,
  hasTouch: true,
});

const prepare = async (page: Page): Promise<void> => {
  await page.addInitScript(() => {
    const apply = (): void => {
      document.documentElement?.setAttribute('data-uilo-touch', '');
    };
    apply();
    document.addEventListener('DOMContentLoaded', apply);
  });
  await page.goto('/?demo=basic');
  await page.locator('.u-auto-complete').first().waitFor();
};

test('移动端 · 输入框下方内联列表、触屏尺寸与回填', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await prepare(page);
  const field = page.locator('.u-auto-complete').first();
  const input = field.locator('input');
  await input.click();
  await input.fill('北');

  const inline = field.locator('.u-auto-complete__inline');
  await expect(inline).toBeVisible();
  await expect(page.locator('.u-drawer')).toHaveCount(0);
  await expect(input).not.toHaveAttribute('readonly', '');
  await expect(inline.locator('.u-auto-complete__option')).toHaveCount(1);
  await expect(inline.locator('.u-auto-complete__option').first()).toContainText('北京');

  const metrics = await page.evaluate(() => {
    const inputEl = document.querySelector<HTMLInputElement>('.u-auto-complete input');
    const inlineEl = document.querySelector<HTMLElement>('.u-auto-complete__inline');
    const option = document.querySelector<HTMLElement>(
      '.u-auto-complete__inline .u-auto-complete__option',
    );
    const inputRect = inputEl?.getBoundingClientRect();
    const inlineRect = inlineEl?.getBoundingClientRect();
    return {
      inlineTop: inlineRect?.top ?? 0,
      inputBottom: inputRect?.bottom ?? 0,
      optionHeight: option?.getBoundingClientRect().height ?? 0,
      inputFontSize: inputEl ? Number.parseFloat(getComputedStyle(inputEl).fontSize) : 0,
      scrollWidth: document.scrollingElement?.scrollWidth ?? 0,
      viewportWidth: window.innerWidth,
    };
  });
  expect(metrics.inlineTop).toBeGreaterThanOrEqual(metrics.inputBottom - 1);
  expect(metrics.optionHeight).toBeGreaterThanOrEqual(44);
  expect(metrics.inputFontSize).toBeGreaterThanOrEqual(16);
  expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.viewportWidth + 1);
  await captureStep(page, testInfo, '01-inline', {
    selector: '.u-auto-complete',
    kind: 'after',
  });

  await inline.locator('.u-auto-complete__option').first().click();
  await expect(inline).toHaveCount(0);
  await expect(input).toHaveValue('北京');
  await expect(input).toBeFocused();
  await captureStep(page, testInfo, '02-selected', {
    selector: '.u-auto-complete',
    kind: 'after',
  });

  expect(errors).toEqual([]);
});

test('移动端 · 窄屏输入过滤且无横向溢出', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.setViewportSize({ width: 320, height: 844 });
  await prepare(page);
  const field = page.locator('.u-auto-complete').first();
  const input = field.locator('input');
  await input.click();
  await input.fill('广');

  const inline = field.locator('.u-auto-complete__inline');
  await expect(inline).toBeVisible();
  await expect(inline.locator('.u-auto-complete__option')).toHaveCount(1);
  await expect(inline.locator('.u-auto-complete__option').first()).toContainText('广州');

  const overflow = await page.evaluate(() => ({
    page: (document.scrollingElement?.scrollWidth ?? 0) - window.innerWidth,
    field: (() => {
      const element = document.querySelector<HTMLElement>('.u-auto-complete');
      return element ? element.scrollWidth - element.clientWidth : 0;
    })(),
  }));
  expect(overflow.page).toBeLessThanOrEqual(1);
  expect(overflow.field).toBeLessThanOrEqual(1);
  await captureStep(page, testInfo, '03-narrow', { selector: '.u-auto-complete', kind: 'after' });

  expect(errors).toEqual([]);
});
