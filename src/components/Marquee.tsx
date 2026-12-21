import React from 'react';

interface MarqueeProps {
  items: string[];
}

export const Marquee: React.FC<MarqueeProps> = ({ items }) => {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((dup) => (
          <div className="marquee-group" key={dup}>
            {items.map((item) => (
              <React.Fragment key={`${dup}-${item}`}>
                <span>{item}</span>
                <i>✦</i>
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};
