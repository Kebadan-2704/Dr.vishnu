import fs from 'node:fs';
import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const allRoutes = [
  '/',
  '/about',
  '/journey',
  '/expertise',
  '/expertise/root-canal-treatment',
  '/expertise/conservative-dentistry',
  '/expertise/dental-implants',
  '/expertise/digital-dentistry',
  '/expertise/restorative-dentistry',
  '/technology',
  '/legacy',
  '/bellie-dental',
  '/gallery',
  '/patient-resources',
  '/insights',
  '/insights/understanding-root-canal-treatment',
  '/insights/when-is-a-dental-implant-considered',
  '/insights/what-is-cbct-imaging',
  '/insights/what-is-an-intraoral-scanner',
  '/insights/why-tooth-preservation-matters',
  '/insights/understanding-sterilization-in-a-dental-practice',
  '/insights/preparing-for-a-dental-consultation',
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
  test('all 28 public routes respond with 200 and zero console or uncaught page errors', async ({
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
  test('bilingual language toggle switches UI, interactive panels, FAQ, and appointment form to Tamil cleanly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const toggleBtn = page.getByRole('button', { name: /Switch interface language/i });
    await toggleBtn.click();
    await expect(page.locator('h1')).toContainText('அக்கறையின் பாரம்பரியம்');
    await expect(page.locator('section[aria-labelledby="patient-journey-heading"] [role="tabpanel"]')).toContainText('உங்கள் பல் பிரச்சனை');
    await expect(page.locator('section[aria-labelledby="philosophy-heading"]')).toContainText('கவனமாகக் கேட்டல்');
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

    await toggleBtn.click();
    await page.goto('/');
    await expect(page.locator('h1')).toContainText('A legacy of care.');
  });

  test('hero precision instrument, discipline selector, CBCT sagittal presets, and 2D cross-section toggle work smoothly', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');

    await page.getByRole('tab', { name: /03.*Digital Plan/i }).click();
    await expect(page.getByText(/OPTICAL MESH · SELECTIVE CBCT/i)).toBeVisible();

    await page.getByRole('tab', { name: 'Sagittal View' }).click();
    await page.getByRole('button', { name: '+2 mm' }).click();
    await expect(page.getByText(/X-AXIS OFFSET: \+2\.0 MM/i)).toBeVisible();

    await page.getByRole('button', { name: /2D Diagram Mode/i }).click();
    const csBtn = page.getByRole('button', { name: /Cross-Section/i });
    await csBtn.click();
    await expect(csBtn).toHaveAttribute('aria-pressed', 'false');
    await expect(page.getByRole('img', { name: /Annotated molar tooth cross-section/i }).locator('text=Dentin')).toHaveCount(0);
  });

  test('contact page omits redundant self-link and mobile drawer avoids duplicate appointment link', async ({
    page,
  }) => {
    await page.goto('/contact');
    await expect(
      page.getByRole('link', { name: /Full contact information/i })
    ).toHaveCount(0);

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: /Open navigation menu/i }).click();
    const drawer = page.getByRole('dialog');
    await expect(
      drawer.getByRole('link', { name: 'Appointment' })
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
  });

  test('interactive tooth anatomy and implant explorers switch 3D/2D modes cleanly with zero console or THREE.Clock warnings', async ({
    page,
  }) => {
    const errors: string[] = [];
    const warnings: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
      if (msg.type() === 'warning' && msg.text().includes('THREE.Clock')) {
        warnings.push(msg.text());
      }
    });

    await page.goto('/expertise/root-canal-treatment');
    await page.getByRole('tab', { name: 'Dentin' }).click();
    await expect(
      page.getByRole('heading', { name: 'Dentin', exact: true })
    ).toBeVisible();
    const modeToggle = page.getByRole('button', { name: /2D Diagram Mode|3D Explorer Mode/i });
    await modeToggle.click();
    await modeToggle.click();

    await page.goto('/expertise/dental-implants');
    const implantToggle = page.getByRole('button', { name: /2D Schematic|3D Explorer/i });
    await implantToggle.click();
    await implantToggle.click();

    expect(errors).toEqual([]);
    expect(warnings).toEqual([]);
  });

  test('prefers-reduced-motion falls back gracefully to accessible 2D anatomy view', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/expertise/root-canal-treatment');
    await expect(
      page.getByRole('img', { name: /Annotated molar tooth cross-section/i })
    ).toBeVisible();
  });
});

test.describe('Accessibility (WCAG 2.2 AA via axe-core)', () => {
  const auditPaths = [
    '/',
    '/about',
    '/expertise/root-canal-treatment',
    '/technology',
    '/appointment',
    '/faq',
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

    // 320x568 small-mobile check: Hero CTAs sit above fold and inner buttons never clip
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

    await page.goto('/expertise/dental-implants', { waitUntil: 'networkidle' });
    const schematicBox = await page
      .getByRole('button', { name: /2D Schematic|3D Explorer/i })
      .boundingBox();
    expect(schematicBox).not.toBeNull();
    if (schematicBox) {
      expect(schematicBox.x + schematicBox.width).toBeLessThanOrEqual(320);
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
    await page.screenshot({ path: 'reports/screenshots/home-desktop-1440.png', fullPage: false });
    await page.screenshot({ path: 'reports/screenshots/home-desktop-full.png', fullPage: true });

    await page.goto('/appointment', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/appointment-desktop-1440.png', fullPage: true });

    await page.goto('/technology', { waitUntil: 'networkidle' });
    await page.screenshot({ path: 'reports/screenshots/technology-desktop-1440.png', fullPage: true });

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
    expect(metrics.initialJsTransferKb).toBeLessThanOrEqual(350);
  });
});
