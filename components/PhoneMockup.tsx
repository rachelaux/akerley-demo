interface PhoneMockupProps {
  children: React.ReactNode;
  showFrame?: boolean;
}

export default function PhoneMockup({ children, showFrame = true }: PhoneMockupProps) {
  // When showFrame is false, just render the content without the mockup
  if (!showFrame) {
    return <>{children}</>;
  }

  // Full phone mockup for landing page and demos
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center p-8">
      {/* Phone Frame - scales down on smaller screens */}
      <div
        className="relative origin-center"
        style={{
          width: '400px',
          height: '820px',
          transform: 'scale(min(1, (100vh - 80px) / 820px, (100vw - 80px) / 400px))',
        }}
      >
        {/* Phone outer frame - responsive with proper iPhone proportions */}
        <div className="bg-black rounded-[3rem] p-3 shadow-2xl w-full h-full">
          {/* Phone screen bezel */}
          <div className="bg-gray-900 rounded-[2.5rem] p-2 h-full">
            {/* Screen */}
            <div className="relative bg-white rounded-[2rem] overflow-hidden h-full w-full">
              {/* Top notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-black rounded-b-3xl z-50" style={{ width: '180px', height: '30px' }}>
                <div className="flex items-center justify-center h-full gap-2">
                  <div className="w-14 h-1 bg-gray-800 rounded-full"></div>
                </div>
              </div>

              {/* Screen content */}
              <div className="relative h-full w-full overflow-hidden">
                {children}
              </div>
            </div>
          </div>
        </div>

        {/* Power button */}
        <div className="absolute -right-1 top-32 w-1 h-16 bg-gray-700 rounded-l"></div>

        {/* Volume buttons */}
        <div className="absolute -left-1 top-28 w-1 h-8 bg-gray-700 rounded-r"></div>
        <div className="absolute -left-1 top-40 w-1 h-12 bg-gray-700 rounded-r"></div>
      </div>

    </div>
  );
}
