import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { mockBackend } from './fixtures/mock-backend.js';

const TABS = [
  { name: /^Güncellemeler$/i, label: 'upgrades' },
  { name: /Uygulama Mağazası/i, label: 'store' },
  { name: /Yüklü Uygulamalar/i, label: 'installed' },
  { name: /Yedekle & Geri Yükle/i, label: 'backup' },
];

test.describe('Accessibility (axe)', () => {
  test.beforeEach(async ({ page }) => {
    await mockBackend(page);
    await page.goto('/');
  });

  for (const tab of TABS) {
    test(`${tab.label} tab has no serious/critical axe violations`, async ({ page }) => {
      await page.getByRole('button', { name: tab.name }).click();

      // Sekme icerigi .animate-fade-in ile 0.4 sn'de opaklasiyor. axe bu
      // sirada calisirsa yari saydam metni zeminle karistirip sahte bir
      // kontrast hatasi buluyor (CI'da 3.83:1 gordu; animasyon bitince
      // gercek oran 4.5:1'in ustunde). Sonsuz donen animasyonlar haric,
      // sayfadaki tum animasyon/gecislerin bitmesini bekle.
      await page.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((a) => a.effect?.getComputedTiming().iterations !== Infinity)
            .map((a) => a.finished.catch(() => {}))
        )
      );

      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa'])
        .analyze();

      const seriousOrWorse = results.violations.filter((v) =>
        ['serious', 'critical'].includes(v.impact)
      );

      expect(
        seriousOrWorse,
        JSON.stringify(seriousOrWorse.map((v) => ({ id: v.id, help: v.help, nodes: v.nodes.length })), null, 2)
      ).toEqual([]);
    });
  }
});
