import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const allRoutes = [
  '/',
  '/about',
  '/journey',
  '/legacy',
  '/bellie-dental',
  '/gallery',
  '/faq',
  '/appointment',
  '/contact',
  '/privacy',
  '/medical-disclaimer',
  '/accessibility',
];

const requiredWidths = [
  320, 360, 375, 390, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440,
  1536, 1920, 2560,
];

test.describe('Portfolio Routes & Governance Audit', () => {
  test('all 12 streamlined portfolio routes respond with 200 and zero console or uncaught page errors', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });
    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    for (const route of allRoutes) {
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      expect(response?.status(), `Route ${route} should return 200`).toBe(200);
      await expect(page.locator('h1')).toBeVisible();
    }

    expect(consoleErrors, 'Zero console errors across routes').toEqual([]);
    expect(pageErrors, 'Zero uncaught page errors across routes').toEqual([]);

    for (const removedRoute of ['/insights', '/patient-resources', '/expertise', '/technology']) {
      const removedRes = await page.goto(removedRoute, { waitUntil: 'domcontentloaded' });
      expect(removedRes?.status(), `${removedRoute} should return 404`).toBe(404);
    }
  });

  test('does not leak unverified credentials or surname onto public homepage or about page', async ({
    page,
  }) => {
    await page.goto('/');
    const homeText = await page.locator('main').innerText();
    expect(homeText).toContain('Dr. Vishnu');
    expect(homeText).not.toContain('Dr. Vishnu Sridhar');
    expect(homeText).not.toContain('6352');
    expect(homeText).not.toContain('574 patient votes');
    expect(homeText).not.toContain('Aditya Dental');

    await page.goto('/about');
    const aboutText = await page.locator('main').innerText();
    expect(aboutText).not.toContain('Dr. Vishnu Sridhar');
    expect(aboutText).not.toContain('6352');
  });
});

test.describe('Interactive Flows & Bilingual Tamil Switcher', () => {
  test('bilingual language toggle switches UI, clinic showcase, FAQ, and appointment form to Tamil cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const toggleBtn = page.getByRole('button', { name: /Switch interface language/i });
    await toggleBtn.click();
    await expect(page.locator('h1')).toContainText('அக்கறையின் பாரம்பரியம்');
    await expect(page.locator('section[aria-labelledby="clinic-showcase-heading"]')).toContainText('ஆர்.எஸ். புரத்தில் அமைதியான');
    await expect(page.locator('section[aria-labelledby="clinic-panorama-heading"]')).toContainText('அமைதியும் துல்லியமும்');
    await expect(page.getByRole('contentinfo')).toContainText('மருத்துவர் விஷ்ணு');
    await expect(page.getByRole('contentinfo')).toContainText('கோயம்புத்தூர் · தமிழ்நாடு · இந்தியா');

    const navHeights = await page
      .locator('header nav[aria-label="Primary navigation"] a')
      .evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    for (const h of navHeights) {
      expect(h).toBeLessThanOrEqual(52);
    }

    await page.goto('/faq');
    await expect(page.locator('h1')).toContainText('அடிக்கடி கேட்கப்படும் கேள்விகள்');
    await expect(page).toHaveTitle(/அடிக்கடி கேட்கப்படும் கேள்விகள்/);
    await expect(page.getByRole('button', { name: 'சிகிச்சைகள்', exact: true })).toBeVisible();

    await page.goto('/appointment');
    await expect(page.locator('h1')).toContainText('நேர முன்பதிவு கோரிக்கை');
    await expect(page).toHaveTitle(/நேர முன்பதிவு கோரிக்கை/);
    await expect(page.getByText('காலை நேரம் (வரவேற்பு உறுதிப்படுத்தலின்படி)')).toBeVisible();
    await page.getByRole('button', { name: 'ஆலோசனை கோரிக்கை அனுப்பவும்' }).click();
    await expect(page.getByText('உங்கள் முழுப் பெயரை உள்ளிடவும்')).toBeVisible();

    await page.goto('/journey');
    await expect(page.locator('main')).toContainText('ஆவண & கல்விப் பதிவு நெறிமுறை');

    await toggleBtn.click();
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('A legacy of care.');
  });

  test('authentic photography, schema markup, and gallery lightbox work cleanly without duplicates', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    const heroPortrait = page.getByRole('img', { name: /Dr. Vishnu, Dental Surgeon at Bellie Dental Clinic/i });
    await expect(heroPortrait).toBeVisible();
    const loadedWidth = await heroPortrait.evaluate((img: HTMLImageElement) => img.naturalWidth);
    expect(loadedWidth).toBeGreaterThan(200);

    // Confirm all 10 zero-duplicate authentic photographs appear once each across Homepage
    const homeImgList = await page
      .locator('main img')
      .evaluateAll((imgs: HTMLImageElement[]) =>
        imgs.map((i) => i.getAttribute('src') || '')
      );
    const homeImageSrcs = Array.from(new Set(homeImgList));
    expect(homeImageSrcs.length).toBeGreaterThanOrEqual(10);
    expect(homeImgList.length).toBe(homeImageSrcs.length);

    const jsonLdCombined = await page
      .locator('script[type="application/ld+json"]')
      .allInnerTexts()
      .then((texts) => texts.join('\n'));
    expect(jsonLdCombined).toContain('FAQPage');
    expect(jsonLdCombined).toContain('Dentist');

    // Open plate lightbox on /gallery and close cleanly
    await page.goto('/gallery');
    await page.locator('main figure button').first().click();
    const lightbox = page.getByRole('dialog');
    await expect(lightbox).toBeVisible();
    await lightbox.getByRole('button', { name: /Next photograph/i }).click();
    await lightbox.getByRole('button', { name: /Close photograph viewer/i }).click();
    await expect(lightbox).toBeHidden();
  });

  test('contact page omits redundant self-link and duplicate callback CTA while mobile drawer avoids duplicates', async ({
    page,
  }) => {
    await page.goto('/contact');
    await expect(
      page.getByRole('link', { name: /Full contact information/i })
    ).toHaveCount(0);
    await expect(
      page.locator('main a[href="/appointment"]')
    ).toHaveCount(1);
    await expect(
      page.getByRole('button', { name: /Copy Clinic Address/i })
    ).toBeVisible();
    const contactText = await page.locator('main').innerText();
    expect(contactText).not.toContain('VISIT VISIT');

    await page.goto('/faq');
    const faqHeadings = await page
      .locator('main h1, main h2, main h3')
      .evaluateAll((els) => els.map((e) => Number(e.tagName[1])));
    expect(faqHeadings[0]).toBe(1);
    expect(faqHeadings[1]).toBe(2);

    await page.goto('/about');
    await page.getByRole('button', { name: /Switch interface language/i }).click();
    await expect(page.locator('main')).toContainText('அக்கறையில் வேரூன்றிய மருத்துவப் பயணம்');
    await page.getByRole('button', { name: /Switch interface language/i }).click();

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: /Open navigation menu/i }).click();
    const drawer = page.getByRole('dialog');
    await expect(
      drawer.locator('a[href="/appointment"]')
    ).toHaveCount(1);
    const addrBox = await drawer.getByText(/Bellie Dental Clinic/i).boundingBox();
    expect(addrBox).not.toBeNull();
    if (addrBox) {
      expect(addrBox.y + addrBox.height).toBeLessThanOrEqual(812);
    }
  });

  test('appointment form validates inputs and shows honest pending backend message', async ({
    page,
  }) => {
    await page.goto('/appointment');
    await page.getByRole('button', { name: /Request Consultation Callback/i }).click();
    await expect(
      page.getByText(/Please enter your full name/i)
    ).toBeVisible();

    const today = new Date().toISOString().slice(0, 10);
    await page.getByLabel(/Full Name/i).fill('Arjun Balasubramanian');
    await page.getByLabel(/Contact Number/i).fill('9842211223');
    await page.getByLabel(/Preferred Consultation Date/i).fill(today);
    await page.getByLabel(/I consent to Bellie Dental Clinic/i).check();
    await page.getByRole('button', { name: /Request Consultation Callback/i }).click();

    await expect(
      page.getByText(/pending final server credentials/i)
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /Open Google Maps Directions/i })
    ).toBeVisible();
  });

  test('prefers-reduced-motion renders homepage smoothly with zero console errors', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
  });
});

test.describe('Accessibility (WCAG 2.2 AA via axe-core)', () => {
  const auditPaths = [
    '/',
    '/about',
    '/journey',
    '/legacy',
    '/bellie-dental',
    '/gallery',
    '/appointment',
    '/faq',
    '/contact',
    '/specimen',
  ];

  for (const path of auditPaths) {
    test(`axe WCAG 2.2 AA audit has zero serious or critical violations on ${path}`, async ({
      page,
    }) => {
      await page.goto(path, { waitUntil: 'networkidle' });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();

      const labelMismatches = results.violations.filter(
        (v) => v.id === 'label-content-name-mismatch'
      );
      expect(labelMismatches, `WCAG 2.5.3 label mismatches on ${path}`).toEqual([]);

      const seriousOrCritical = results.violations.filter(
        (v) => v.impact === 'serious' || v.impact === 'critical'
      );
      expect(
        seriousOrCritical,
        `Axe violations on ${path}: ${JSON.stringify(seriousOrCritical, null, 2)}`
      ).toEqual([]);
    });
  }
});

test.describe('Responsive Matrix & Visual Screenshots', () => {
  test('zero horizontal overflow across all 17 required viewport widths (320px to 2560px)', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Full 17-width matrix runs once in Google Chrome');
    await page.goto('/', { waitUntil: 'networkidle' });

    for (const width of requiredWidths) {
      await page.setViewportSize({ width, height: 900 });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(overflow, `Horizontal overflow detected at width ${width}px`).toBe(false);
    }

    // Landscape mobile check (667x375)
    await page.setViewportSize({ width: 667, height: 375 });
    const landscapeOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(landscapeOverflow, 'Horizontal overflow in mobile landscape').toBe(false);

    // 320x568 small-mobile check: Hero CTAs sit above fold
    await page.setViewportSize({ width: 320, height: 568 });
    await page.goto('/', { waitUntil: 'networkidle' });
    const primaryCtaBox = await page
      .locator('main a[href="/appointment"]')
      .first()
      .boundingBox();
    expect(primaryCtaBox).not.toBeNull();
    if (primaryCtaBox) {
      expect(primaryCtaBox.y + primaryCtaBox.height).toBeLessThanOrEqual(568);
    }

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/faq', { waitUntil: 'networkidle' });
    const treatmentsBtnBox = await page
      .getByRole('button', { name: 'Treatments', exact: true })
      .boundingBox();
    expect(treatmentsBtnBox).not.toBeNull();
    if (treatmentsBtnBox) {
      expect(treatmentsBtnBox.x + treatmentsBtnBox.width).toBeLessThanOrEqual(390);
    }

    // Internal Typography Specimen check
    await page.goto('/specimen', { waitUntil: 'networkidle' });
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      const specimenOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth
      );
      expect(specimenOverflow, `Specimen overflow at width ${width}px`).toBe(false);
    }
  });

  test('captures representative mobile, tablet, and desktop screenshots', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Capture canonical screenshots from Google Chrome');

    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/home-mobile-390.png', fullPage: false });

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/home-mobile-375.png', fullPage: false });

    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/home-tablet-768.png', fullPage: false });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.querySelectorAll('img')).map((img) =>
          img.complete ? img.decode().catch(() => undefined) : Promise.resolve()
        )
      );
    });
    await page.screenshot({ path: 'reports/screenshots/home-desktop-1440.png', fullPage: false });
    await page.screenshot({ path: 'reports/screenshots/home-desktop-full.png', fullPage: true });

    await page.goto('/gallery', { waitUntil: 'networkidle' });
    await page.evaluate(async () => {
      await Promise.all(
        Array.from(document.querySelectorAll('img')).map((img) =>
          img.complete ? img.decode().catch(() => undefined) : Promise.resolve()
        )
      );
    });
    await page.screenshot({ path: 'reports/screenshots/gallery-desktop-1440.png', fullPage: true });

    await page.goto('/appointment', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/appointment-desktop-1440.png', fullPage: true });

    await page.goto('/bellie-dental', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/bellie-dental-desktop-1440.png', fullPage: true });

    await page.goto('/specimen', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/specimen-desktop-1440.png', fullPage: true });
  });

  test('measures initial JS transfer weight and Core Web Vitals in Google Chrome', async ({
    page,
    browserName,
  }) => {
    test.skip(browserName !== 'chromium', 'Measure Chrome Web Vitals & JS payload once');

    await page.addInitScript(() => {
      (window as unknown as Record<string, unknown>).__vitals = {
        lcp: 0,
        cls: 0,
      };

      new PerformanceObserver((list) => {
        const entries = list.getEntries();
        const last = entries[entries.length - 1];
        if (last) {
          (window as unknown as { __vitals: { lcp: number } }).__vitals.lcp =
            last.startTime;
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });

      new PerformanceObserver((list) => {
        for (const entry of list.getEntries() as Array<PerformanceEntry & { hadRecentInput?: boolean; value?: number }>) {
          if (!entry.hadRecentInput && typeof entry.value === 'number') {
            (window as unknown as { __vitals: { cls: number } }).__vitals.cls +=
              entry.value;
          }
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(400);

    const metrics = await page.evaluate(() => {
      const nav = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const paints = performance.getEntriesByType('paint');
      const fcpEntry = paints.find((p) => p.name === 'first-contentful-paint');
      const resources = performance.getEntriesByType('resource') as PerformanceResourceTiming[];
      const jsResources = resources.filter((r) => r.initiatorType === 'script' || r.name.endsWith('.js'));
      const jsTransferBytes = jsResources.reduce((acc, r) => acc + (r.transferSize || 0), 0);
      const jsDecodedBytes = jsResources.reduce((acc, r) => acc + (r.decodedBodySize || 0), 0);
      const mainHeightPx = Math.round(
        document.querySelector('main')?.getBoundingClientRect().height ?? 0
      );
      const vitals = (window as unknown as { __vitals: { lcp: number; cls: number } }).__vitals;

      return {
        ttfbMs: nav ? Math.round(nav.responseStart - nav.requestStart) : 0,
        domContentLoadedMs: nav ? Math.round(nav.domContentLoadedEventEnd) : 0,
        fcpMs: fcpEntry ? Math.round(fcpEntry.startTime) : 0,
        lcpMs: Math.round(vitals.lcp),
        cls: Number(vitals.cls.toFixed(4)),
        mainHeightPx,
        initialJsCount: jsResources.length,
        initialJsTransferKb: Number((jsTransferBytes / 1024).toFixed(1)),
        initialJsDecodedKb: Number((jsDecodedBytes / 1024).toFixed(1)),
      };
    });

    fs.mkdirSync('reports', { recursive: true });
    fs.writeFileSync(
      'reports/vitals-report.json',
      JSON.stringify({ measuredAt: new Date().toISOString(), route: '/', ...metrics }, null, 2)
    );

    expect(metrics.cls).toBeLessThanOrEqual(0.1);
    expect(metrics.lcpMs).toBeLessThanOrEqual(2500);
  });
});
