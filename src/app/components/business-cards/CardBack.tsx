import { QRCodeSVG } from 'qrcode.react';

interface CardBackProps {
  data: {
    name: string;
    company: string;
  };
  qrValue: string;
  variant?: 'executive' | 'dark' | 'minimal' | 'gradient' | 'split' | 'bold';
}

export function CardBack({ data, qrValue, variant = 'executive' }: CardBackProps) {
  const getBackgroundStyle = () => {
    switch (variant) {
      case 'dark':
        return 'bg-gradient-to-br from-gray-950 to-gray-900';
      case 'minimal':
        return 'bg-[#fafaf9]';
      case 'gradient':
        return 'bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500';
      case 'split':
        return 'bg-white';
      case 'bold':
        return 'bg-white';
      default:
        return 'bg-white';
    }
  };

  const getTextColor = () => {
    return variant === 'dark' || variant === 'gradient' ? 'text-white' : 'text-gray-900';
  };

  const getSubtextColor = () => {
    return variant === 'dark' || variant === 'gradient' ? 'text-gray-300' : 'text-gray-600';
  };

  const getQRBackground = () => {
    return variant === 'dark' || variant === 'gradient' ? '#ffffff' : '#ffffff';
  };

  const dimensions = 'w-[340px] h-[200px]';

  return (
    <div className={`${dimensions} rounded-2xl overflow-hidden shadow-lg ${getBackgroundStyle()} flex flex-col items-center justify-center p-6`}>
      {/* Name at top */}
      <h3 className={`text-lg font-bold mb-4 ${getTextColor()}`}>
        {data.name}
      </h3>

      {/* QR Code */}
      <div className="bg-white p-3 rounded-xl shadow-md mb-4">
        <QRCodeSVG
          value={qrValue}
          size={120}
          level="H"
          includeMargin={false}
          bgColor={getQRBackground()}
        />
      </div>

      {/* Instruction */}
      <p className={`text-xs ${getSubtextColor()} text-center`}>
        Scan to connect instantly
      </p>

      {/* Small brand mark */}
      <div className={`mt-3 text-xs font-medium ${getSubtextColor()}`}>
        {data.company}
      </div>
    </div>
  );
}
