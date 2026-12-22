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
          backgroundColor: '#102523',
          color: '#F5F3ED',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 84px',
          border: '1px solid rgba(180, 154, 112, 0.35)',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: 18,
            letterSpacing: '0.18em',
            color: '#B49A70',
            textTransform: 'uppercase',
          }}
        >
          <span>THE ART OF PRECISION</span>
          <span>COIMBATORE, TAMIL NADU</span>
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
              color: '#C9D8D3',
            }}
          >
            A legacy of care. A vision for tomorrow.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(201, 216, 211, 0.25)',
            paddingTop: '24px',
            fontSize: 22,
            color: '#C9D8D3',
          }}
        >
          <span>Bellie Dental Clinic · R.S. Puram</span>
          <span>Endodontics · Restorative · Digital Dentistry</span>
        </div>
      </div>
    ),
    size
  );
}
