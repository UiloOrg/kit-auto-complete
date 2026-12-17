import { expect, test, type Locator } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('桌面 · 覆盖：本地联想、回车边界与键盘导航', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  const listFor = async (field: Locator): Promise<Locator> => {
    const listId = await field.getAttribute('aria-controls');
    if (!listId) throw new Error('missing aria-controls');
    return page.locator(`.u-auto-complete__list[id="${listId}"]`);
  };

  await page.goto('/');
  const input = page.locator('.u-auto-complete input').first();
  const inputList = await listFor(input);

  await input.fill('北');
  await expect(inputList).toBeVisible();
  await expect(inputList.locator('.u-auto-complete__option').first()).toContainText('北京');
  await input.press('Escape');
  await expect(inputList).toHaveCount(0);
  await input.press('Escape');

  await input.press('Enter');
  await expect(inputList).toBeVisible();
  await input.press('Enter');
  await expect(inputList).toHaveCount(0);

  await input.click();
  await expect(inputList).toBeVisible();
  await input.press('ArrowDown');
  await expect(inputList.locator('.u-auto-complete__option.is-active')).toContainText('北京');
  await input.press('Enter');
  await expect(input).toHaveValue('北京');
  await expect(inputList).toHaveCount(0);

  await input.click();
  await expect(inputList).toBeVisible();
  await input.press('Tab');
  await expect(inputList).toHaveCount(0);

  await input.fill('深圳');
  await expect(inputList).toBeVisible();
  await expect(inputList.locator('.u-auto-complete__option')).toHaveCount(1);
  await input.press('Home');
  await expect(inputList.locator('.u-auto-complete__option.is-active')).toHaveCount(0);
  await input.press('Escape');
  await expect(inputList).toHaveCount(0);

  await page.goto('/?demo=keyboard');

  const focusInput = page.locator('#auto-focus');
  const focusList = await listFor(focusInput);
  await focusInput.focus();
  await expect(focusList).toBeVisible();
  await focusInput.press('Home');
  await expect(focusList.locator('.u-auto-complete__option.is-active')).toContainText('北京');
  await focusInput.press('End');
  await expect(focusList.locator('.u-auto-complete__option.is-active')).toContainText('成都');
  await captureStep(page, testInfo, '01-keyboard', {
    selector: '.u-auto-complete__panel',
    kind: 'focus',
  });
  await focusInput.press('Escape');
  await expect(focusList).toHaveCount(0);
  await focusInput.press('Home');
  await expect(focusList).toHaveCount(0);

  const highlightInput = page.locator('#auto-highlight');
  const highlightList = await listFor(highlightInput);
  await highlightInput.fill('州');
  await expect(highlightList.locator('.u-auto-complete__option.is-active')).toContainText('广州');
  await highlightInput.fill('广');
  await expect(highlightList.locator('.u-auto-complete__option.is-active')).toContainText('广州');
  await highlightInput.fill('州');
  await highlightInput.press('ArrowDown');
  await expect(highlightList.locator('.u-auto-complete__option.is-active')).toContainText('杭州');
  await highlightInput.fill('广');
  await expect(highlightList.locator('.u-auto-complete__option.is-active')).toContainText('广州');
  await highlightInput.press('ArrowDown');
  await expect(highlightList.locator('.u-auto-complete__option.is-active')).toContainText('广州');

  const unmatchedInput = page.locator('#auto-unmatched');
  const unmatchedList = await listFor(unmatchedInput);
  await unmatchedInput.click();
  await unmatchedInput.fill('北');
  await expect(unmatchedList).toBeVisible();
  await unmatchedInput.press('Enter');
  await expect(unmatchedInput).toHaveValue('北京');
  await expect(unmatchedList).toHaveCount(0);

  const loopInput = page.locator('#auto-loop');
  const loopList = await listFor(loopInput);
  await loopInput.click();
  await loopInput.fill('州');
  await loopInput.press('ArrowDown');
  await expect(loopList.locator('.u-auto-complete__option.is-active')).toContainText('广州');
  await loopInput.press('ArrowDown');
  await expect(loopList.locator('.u-auto-complete__option.is-active')).toContainText('杭州');
  await loopInput.press('ArrowDown');
  await expect(loopList.locator('.u-auto-complete__option.is-active')).toContainText('杭州');
  await loopInput.press('ArrowUp');
  await expect(loopList.locator('.u-auto-complete__option.is-active')).toContainText('广州');

  await page.goto('/?demo=states');
  const loadingInput = page.getByPlaceholder('点击查看加载态');
  const loadingList = await listFor(loadingInput);
  await loadingInput.focus();
  await expect(loadingList).toBeVisible();
  await page.locator('.demo-button').dispatchEvent('click');
  await expect(loadingList.locator('.u-auto-complete__status')).toBeVisible();
  await page.locator('.demo-button').dispatchEvent('click');
  await loadingInput.press('Escape');
  await expect(loadingList).toHaveCount(0);
  await page.locator('.u-auto-complete.is-disabled').dispatchEvent('click');
  await expect(loadingList).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：外部值、预填远程、失败请求与暴露接口', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=lab');
  const panel = page.locator('.u-auto-complete__panel');

  const externalInput = page.locator('#ac-external input');
  await externalInput.fill('上海');
  await expect(panel).toBeVisible();
  await page.locator('#ac-set-external').click();
  await expect(externalInput).toHaveValue('成都');
  await expect(page.locator('#ac-external-value')).toHaveText('成都');
  await expect(panel).toHaveCount(0);

  await page.locator('#ac-expose-read').click();
  await expect(page.locator('#ac-expose-info')).toHaveText('root|input|popover');
  await page.locator('#ac-expose-focus').click();
  expect(await page.evaluate(() => document.activeElement?.tagName ?? '')).toBe('INPUT');
  await page.locator('#ac-expose-open').click();
  await expect(panel).toBeVisible();
  await page.locator('#ac-expose-close').click();
  await expect(panel).toHaveCount(0);
  await page.locator('#ac-expose-blur').click();
  await page.locator('#ac-expose-clear').click();

  const prefilledInput = page.locator('#ac-prefilled input');
  await prefilledInput.focus();
  await expect(page.locator('.u-auto-complete__option').first()).toContainText('北京', {
    timeout: 10_000,
  });
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(1);
  await captureStep(page, testInfo, '02-prefilled', {
    selector: '.u-auto-complete__panel',
    kind: 'focus',
  });
  await prefilledInput.press('Escape');
  await expect(panel).toHaveCount(0);
  await prefilledInput.click();
  await expect(panel).toBeVisible();
  await expect(page.locator('.u-auto-complete__option').first()).toContainText('北京');
  await prefilledInput.press('Escape');

  const rejectInput = page.locator('#ac-reject input');
  await rejectInput.click();
  await rejectInput.fill('x');
  await expect(page.locator('.u-auto-complete__status')).toContainText('请求失败');
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(0);
  await rejectInput.press('Escape');

  const unmountInput = page.locator('#ac-unmount input');
  await unmountInput.click();
  await unmountInput.fill('北');
  await unmountInput.blur();
  await unmountInput.focus();
  await page.locator('#ac-unmount-btn').dispatchEvent('click');
  await expect(page.locator('#ac-unmount .u-auto-complete')).toHaveCount(0);

  expect(errors).toEqual([]);
});

test('桌面 · 覆盖：远程请求、取消与插槽点击', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/?demo=remote');
  const input = page.locator('#remote-city');
  const panel = page.locator('.u-auto-complete__panel');

  await input.click();
  await input.fill('北');
  await expect(page.locator('.u-auto-complete__status').first()).toContainText('正在请求');
  await expect(page.locator('.u-auto-complete__option').first()).toContainText('北京', {
    timeout: 10_000,
  });
  await input.fill('上');
  await page.keyboard.press('Escape');
  await expect(panel).toHaveCount(0);
  await input.click();
  await input.fill('上海');
  await expect(page.locator('.u-auto-complete__option').first()).toContainText('上海', {
    timeout: 10_000,
  });
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(1);
  await captureStep(page, testInfo, '03-remote', {
    selector: '.u-auto-complete__panel',
    kind: 'after',
  });
  await input.fill('');
  await expect(panel).toHaveCount(0);

  await page.goto('/?demo=slots');
  const slotInput = page.locator('.u-auto-complete input').first();
  await page.locator('.u-input__prepend').first().click();
  await expect(panel).toBeVisible();
  await page.locator('.u-input__append').first().click();
  await expect(panel).toHaveCount(0);
  await slotInput.click();
  await expect(panel).toBeVisible();
  await slotInput.fill('beijing');
  await expect(page.locator('.u-auto-complete__option')).toHaveCount(1);
  await page.locator('.u-auto-complete__option').first().click();
  await expect(slotInput).toHaveValue('beijing');
  await expect(panel).toHaveCount(0);

  expect(errors).toEqual([]);
});
