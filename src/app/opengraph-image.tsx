import { ImageResponse } from 'next/og';

export const alt = 'Dr. Vishnu — Bellie Dental Clinic, Coimbatore';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: '#081423',
          color: '#F8F8F6',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          border: '1px solid rgba(184, 147, 82, 0.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            letterSpacing: '0.18em',
            color: '#E8CC96',
            textTransform: 'uppercase',
          }}
        >
          <span>BELLIE DENTAL CLINIC · EST. LATE 1960S</span>
          <span>R.S. PURAM, COIMBATORE</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div
            style={{
              fontSize: 72,
              lineHeight: 1.08,
              fontFamily: 'Georgia, serif',
              color: '#FFFFFF',
            }}
          >
            Dr. Vishnu
          </div>
          <div
            style={{
              fontSize: 34,
              lineHeight: 1.25,
              fontFamily: 'Georgia, serif',
              color: '#CBD5E1',
            }}
          >
            A legacy of care. A vision for tomorrow.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(203, 213, 225, 0.25)',
            paddingTop: '24px',
            fontSize: 22,
            color: '#CBD5E1',
          }}
        >
          <span>28 Cowley Brown Rd · Near Kumaran Hospital</span>
          <span>Endodontics · Tooth Preservation · Digital Care</span>
        </div>
      </div>
    ),
    size
  );
}
