import dynamic from "next/dynamic";
import React from "react";

// lottie-web touches `document` on import when `navigator` exists, which it
// does on the server from Node 21 onwards. Load it in the browser only.
const Lottie = dynamic(() => import("lottie-react"), { ssr: false });
import CheckmarkJson from "@res/animations/checkmark.json";
import LoaderJson from "@res/animations/loader.json";

interface CheckmarkProps {
  loading?: boolean;
  className?: string;
}

const Checkmark: React.FC<CheckmarkProps> = ({ loading, className }) => {
  return (
    <div className="flex justify-center">
      {loading ? (
        <Lottie
          className={`w-14 h-14 scale-[1.8] ${className}`}
          animationData={LoaderJson}
          loop
        />
      ) : (
        <Lottie
          className={`w-14 h-14 ${className}`}
          loop={false}
          animationData={CheckmarkJson}
        />
      )}
    </div>
  );
};

export { Checkmark };
