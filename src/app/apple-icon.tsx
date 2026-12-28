import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: 'linear-gradient(135deg, #0D1E33 0%, #071220 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: 36,
          border: '6px solid #B89352',
        }}
      >
        <svg width="118" height="118" viewBox="0 0 64 64" fill="none">
          <path
            d="M21 17.5C15.2 17.5 12.2 22.8 14 29.8C15.6 35.8 18.4 40.8 19.6 47.4C20.3 50.8 24.4 51.2 25.8 46.8L29.1 37.8C30.2 34.8 33.8 34.8 34.9 37.8L38.2 46.8C39.6 51.2 43.7 50.8 44.4 47.4C45.6 40.8 48.4 35.8 50 29.8C51.8 22.8 48.8 17.5 43 17.5C39.2 17.5 35.8 19.8 32 19.8C28.2 19.8 24.8 17.5 21 17.5Z"
            fill="#F8F8F6"
            stroke="#B89352"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M19.5 23.8C22 21.6 25 21.6 27.6 22.8"
            stroke="#B89352"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    ),
    size
  );
}
