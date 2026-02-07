interface PhoneMockupProps {
  children: React.ReactNode;
  showFrame?: boolean;
}

export default function PhoneMockup({ children, showFrame = true }: PhoneMockupProps) {
  if (!showFrame) {
    return <>{children}</>;
  }

  return (
    <div 
      className="min-h-screen flex items-center justify-center py-4 px-8"
      style={{ background: 'var(--navy-800)' }}
    >
      {/* Phone Frame */}
      <div
        className="relative origin-center"
        style={{
          width: '390px',
          height: '800px',
          transform: 'scale(min(1, (100vh - 32px) / 800px, (100vw - 64px) / 390px))',
        }}
      >
        {/* Phone outer frame */}
        <div 
          className="rounded-[2.75rem] p-2 w-full h-full"
          style={{ background: 'oklch(10% 0.02 250)' }}
        >
          {/* Screen */}
          <div 
            className="relative rounded-[2.25rem] overflow-hidden h-full w-full"
            style={{ background: 'var(--surface-base)' }}
          >
            {/* Top notch */}
            <div 
              className="absolute top-0 left-1/2 -translate-x-1/2 rounded-b-2xl z-50" 
              style={{ 
                width: '140px', 
                height: '28px',
                background: 'oklch(10% 0.02 250)'
              }}
            />

            {/* Screen content */}
            <div className="relative h-full w-full overflow-hidden">
              {children}
            </div>
          </div>
        </div>

        {/* Physical buttons */}
        <div 
          className="absolute -right-0.5 top-28 w-1 h-14 rounded-l"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
        <div 
          className="absolute -left-0.5 top-24 w-1 h-8 rounded-r"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
        <div 
          className="absolute -left-0.5 top-36 w-1 h-12 rounded-r"
          style={{ background: 'oklch(20% 0.02 250)' }}
        />
      </div>
    </div>
  );
}
