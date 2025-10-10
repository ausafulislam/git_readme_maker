"use client";

import Script from "next/script";
import React from "react";

const AdBanner: React.FC = () => {
    return (
        <div
            className="
        fixed              /* stays visible while scrolling */
        right-4            /* 1rem from the right edge */
        bottom-10          /* 2.5rem from bottom */
        md:bottom-20       /* slightly higher on larger screens */
        z-50               /* keeps it above other elements */
      "
        >
            <div
                className="
          w-[160px]
          h-[300px]
          overflow-hidden
          rounded-xl
          shadow-lg
          bg-gray-50
          border border-gray-200
        "
            >
                <Script id="ad-script-config" strategy="afterInteractive">
                    {`
            window.atOptions = {
              key: '0445ec667d4d0fdc9889cc8e5beafeb7',
              format: 'iframe',
              height: 300,
              width: 160,
              params: {}
            };
          `}
                </Script>

                <Script
                    id="ad-script-loader"
                    src="//www.highperformanceformat.com/0445ec667d4d0fdc9889cc8e5beafeb7/invoke.js"
                    strategy="afterInteractive"
                />
            </div>
        </div>
    );
};

export default AdBanner;
