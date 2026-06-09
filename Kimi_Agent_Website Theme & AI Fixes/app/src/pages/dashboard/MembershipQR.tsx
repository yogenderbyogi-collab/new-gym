import { QrCode, User, Calendar, CreditCard } from 'lucide-react';

export default function MembershipQR() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-black mb-2">MEMBERSHIP QR</h1>
        <p className="text-gray-400">Show this QR code at the gym entrance for quick check-in.</p>
      </div>

      {/* QR Card */}
      <div className="max-w-sm mx-auto">
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0d0d0d] border border-[#222] rounded-3xl p-8 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-lg flex items-center justify-center">
              <QrCode size={16} className="text-white" />
            </div>
            <span className="font-bold tracking-wider">MY<span className="text-red-500">GYM</span></span>
          </div>

          {/* QR Code */}
          <div className="bg-white rounded-2xl p-4 mb-6 inline-block">
            <svg viewBox="0 0 200 200" className="w-48 h-48">
              <rect fill="white" width="200" height="200" />
              {/* QR Pattern */}
              {[
                [0,0,1,1,1,1,0,1,0,0,1,0,1,1,1,1,0,1,1,1,1,0,1,0,0],
                [0,0,1,1,1,1,0,1,1,0,0,1,0,1,0,0,1,0,1,1,1,0,0,1,1],
                [0,0,0,0,0,0,0,1,0,1,0,1,0,0,0,1,1,0,1,0,0,1,0,0,0],
                [0,1,1,1,1,1,0,0,0,1,1,0,1,0,1,1,0,1,1,0,1,1,1,1,0],
                [0,1,0,0,0,1,0,1,1,1,0,0,0,0,0,1,1,0,1,1,0,0,0,1,0],
                [0,1,0,0,0,1,0,0,1,1,0,1,0,1,0,1,0,1,0,1,0,0,1,0,0],
                [0,1,1,1,1,1,0,1,0,0,1,0,1,0,1,1,0,1,0,0,1,1,0,1,0],
                [0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,0,1,0,1,0,0,0,1,1,0,1,0,1,0,0,1,1,1,0,0,1,1,0],
                [0,1,1,1,0,0,1,1,1,0,0,1,0,1,0,1,0,1,0,0,1,1,0,1,0],
                [0,0,1,1,0,1,0,0,0,1,1,0,0,1,0,0,1,0,1,1,0,1,0,0,0],
                [0,0,0,0,0,0,0,1,1,0,1,1,0,1,1,0,1,0,1,0,0,1,1,0,0],
                [0,1,1,1,1,1,0,0,0,1,0,0,1,0,0,1,1,0,0,1,0,1,0,1,0],
                [0,1,0,0,0,1,0,1,1,0,1,0,1,0,1,0,0,1,1,0,1,0,1,0,0],
                [0,1,0,0,0,1,0,0,1,1,0,1,0,1,1,0,1,1,0,1,0,1,0,0,0],
                [0,1,1,1,1,1,0,1,0,0,1,0,0,1,0,0,1,0,1,0,0,1,1,1,0],
                [0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],
                [0,0,1,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],
                [0,0,1,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,0,1,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],
                [0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,1,1,1,1,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],
                [0,1,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0],
                [0,1,0,0,0,1,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],
              ].map((row, y) =>
                row.map((cell, x) =>
                  cell === 1 ? (
                    <rect key={`${x}-${y}`} x={x * 8} y={y * 8} width="8" height="8" fill="black" />
                  ) : null
                )
              )}
              {/* Corner markers */}
              <rect x="8" y="8" width="40" height="40" fill="black" />
              <rect x="16" y="16" width="24" height="24" fill="white" />
              <rect x="20" y="20" width="16" height="16" fill="black" />
              <rect x="152" y="8" width="40" height="40" fill="black" />
              <rect x="160" y="16" width="24" height="24" fill="white" />
              <rect x="164" y="20" width="16" height="16" fill="black" />
              <rect x="8" y="152" width="40" height="40" fill="black" />
              <rect x="16" y="160" width="24" height="24" fill="white" />
              <rect x="20" y="164" width="16" height="16" fill="black" />
            </svg>
          </div>

          {/* Member Info */}
          <div className="space-y-3">
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <User size={14} />
              <span className="text-sm">Yogender Kumar</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <CreditCard size={14} />
              <span className="text-sm">Basic Member</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-400">
              <Calendar size={14} />
              <span className="text-sm">Valid until Dec 31, 2025</span>
            </div>
          </div>

          {/* Membership ID */}
          <div className="mt-6 pt-4 border-t border-[#222]">
            <p className="text-xs text-gray-500">MEMBERSHIP ID</p>
            <p className="font-mono text-sm tracking-wider">MYG-2025-78432</p>
          </div>
        </div>
      </div>
    </div>
  );
}
