import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToothAnatomyExplorer } from '@/components/three/ToothAnatomyExplorer';
import { CbctEducationalDiagram } from '@/components/medical/CbctEducationalDiagram';
import { DigitalScanVisualizer } from '@/components/medical/DigitalScanVisualizer';
import { FaqExplorer } from '@/components/sections/FaqExplorer';
import { HeroPrecisionInstrument } from '@/components/sections/HeroPrecisionInstrument';
import { LocaleProvider } from '@/hooks/use-locale';

describe('Interactive Medical & Educational Components', () => {
  it('switches hero precision instrument calibration modes cleanly', () => {
    render(
      <LocaleProvider>
        <HeroPrecisionInstrument />
      </LocaleProvider>
    );

    expect(screen.getByText(/PULP CHAMBER · APICAL SEAL/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: /03.*Digital Plan/i }));
    expect(screen.getByText(/OPTICAL MESH · SELECTIVE CBCT/i)).toBeInTheDocument();
  });

  it('switches tooth anatomy layers and toggles cross-section accessibly', () => {
    render(<ToothAnatomyExplorer />);

    expect(screen.getByRole('heading', { name: 'Dental Pulp' })).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Enamel' }));
    expect(screen.getByRole('heading', { name: 'Enamel' })).toBeInTheDocument();

    const toggle = screen.getByRole('button', { name: /Cross-Section/i });
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  it('switches CBCT planes and updates depth slice millimeter readout', () => {
    render(<CbctEducationalDiagram />);

    fireEvent.click(screen.getByRole('tab', { name: 'Sagittal View' }));
    expect(
      screen.getByText(/Side-to-side longitudinal slice/i)
    ).toBeInTheDocument();

    const depthSlider = screen.getByLabelText(/Slice Depth/i);
    fireEvent.change(depthSlider, { target: { value: '2' } });
    expect(screen.getByText(/X-AXIS OFFSET: \+2\.0 MM/i)).toBeInTheDocument();
  });

  it('updates intraoral scan progression percentage', () => {
    render(<DigitalScanVisualizer />);
    const slider = screen.getByLabelText(/Adjust optical scan progression/i);
    fireEvent.change(slider, { target: { value: '88' } });
    expect(screen.getByText(/88% Captured/i)).toBeInTheDocument();
  });

  it('filters deterministic FAQ entries cleanly', () => {
    render(
      <LocaleProvider>
        <FaqExplorer />
      </LocaleProvider>
    );

    const search = screen.getByLabelText(/Search frequently asked patient questions/i);
    fireEvent.change(search, { target: { value: 'CBCT' } });
    expect(
      screen.getByText(/Does every patient need a 3D CBCT scan\?/i)
    ).toBeInTheDocument();
    expect(
      screen.queryByText(/Where is Bellie Dental Clinic located/i)
    ).not.toBeInTheDocument();
  });
});
