import React from 'react';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FaqExplorer } from '@/components/sections/FaqExplorer';
import { HeroPrecisionInstrument } from '@/components/sections/HeroPrecisionInstrument';
import { ClickToLoadMap } from '@/components/sections/ClickToLoadMap';
import { LocaleProvider } from '@/hooks/use-locale';

describe('Portfolio Interactive Components', () => {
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

  it('filters deterministic FAQ entries cleanly', async () => {
    await act(async () => {
      render(
        <LocaleProvider>
          <FaqExplorer />
        </LocaleProvider>
      );
    });

    const search = screen.getByLabelText(/Search frequently asked patient questions/i);
    await act(async () => {
      fireEvent.change(search, { target: { value: 'CBCT' } });
    });
    await waitFor(() => {
      expect(
        screen.getByText(/Does every patient need a 3D CBCT scan\?/i)
      ).toBeInTheDocument();
      expect(
        screen.queryByText(/Where is Bellie Dental Clinic located/i)
      ).not.toBeInTheDocument();
    });
  });

  it('renders Bellie Dental Clinic Visitor Arrival Guide without placeholder GPS or iframe unless configured', () => {
    render(
      <LocaleProvider>
        <ClickToLoadMap
          addressFormatted="28, Cowley Brown Road, R.S. Puram, Coimbatore"
          directionsUrl="https://maps.google.com/?q=Bellie+Dental+Clinic+Coimbatore"
          coordinates={null}
        />
      </LocaleProvider>
    );

    expect(screen.getByText('VISITOR ARRIVAL GUIDE')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Open Google Maps Directions/i })).toBeInTheDocument();
    expect(screen.queryByRole('button', { name: /Load Street Map/i })).not.toBeInTheDocument();
  });
});
