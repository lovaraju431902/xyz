'use client';

import React, { useState } from 'react';
import { Shield, ShieldCheck, Globe, AlertCircle } from 'lucide-react';

export default function Vpn() {
  const [vpnEnabled, setVpnEnabled] = useState(false);
  const [torEnabled, setTorEnabled] = useState(false);

  return (
    <>
      <div className="min-h-[100px] bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-8">
        <div className="space-y-12">
          {/* Regular VPN Toggle */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-96">
            <div className="flex items-center gap-4 mb-8">
              <Shield className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">VPN Connection</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {vpnEnabled ? 'Protected' : 'Disconnected'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setVpnEnabled(!vpnEnabled)}
              className={`
                relative w-full h-32 rounded-xl transition-all duration-500
                ${vpnEnabled 
                  ? 'bg-gradient-to-r from-green-500 to-emerald-600' 
                  : 'bg-gray-200 dark:bg-gray-700'
                }
              `}
            >
              <div className="flex flex-col items-center justify-center h-full">
                {vpnEnabled ? (
                  <ShieldCheck className="w-16 h-16 text-white mb-3" />
                ) : (
                  <Shield className="w-16 h-16 text-gray-400 mb-3" />
                )}
                <span className="text-white font-semibold text-xl">
                  {vpnEnabled ? 'ON' : 'OFF'}
                </span>
              </div>

              {/* Toggle Switch */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
                <div
                  className={`
                    relative w-32 h-16 rounded-full transition-colors duration-500
                    ${vpnEnabled ? 'bg-white/30' : 'bg-white/40'}
                  `}
                >
                  <div
                    className={`
                      absolute top-2 w-12 h-12 rounded-full shadow-lg transition-all duration-500 transform
                      ${vpnEnabled 
                        ? 'translate-x-18 bg-white' 
                        : 'translate-x-2 bg-gray-400'
                      }
                    `}
                  />
                </div>
              </div>
            </button>

            {vpnEnabled && (
              <p className="text-center text-green-100 mt-6 text-sm">
                Your connection is encrypted and secure
              </p>
            )}
          </div>

          {/* Tor VPN Button */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 w-96">
            <div className="flex items-center gap-4 mb-8">
              <Globe className="w-10 h-10 text-purple-600 dark:text-purple-400" />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Tor Network</h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  {torEnabled ? 'Routed through Tor' : 'Direct connection'}
                  {torEnabled && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                </p>
              </div>
            </div>

            <button
              onClick={() => setTorEnabled(!torEnabled)}
              className={`
                relative w-full h-32 rounded-xl overflow-hidden transition-all duration-700
                group
                ${torEnabled
                  ? 'bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700'
                  : 'bg-gray-200 dark:bg-gray-700'
                }
              `}
            >
              {/* Animated onion layers effect when enabled */}
              {torEnabled && (
                <div className="absolute inset-0 opacity-30">
                  <div className="absolute inset-4 rounded-xl bg-white/10 animate-ping" />
                  <div className="absolute inset-8 rounded-xl bg-white/10 animate-ping delay-300" />
                </div>
              )}

              <div className="relative flex flex-col items-center justify-center h-full">
                <Globe className={`w-16 h-16 mb-3 transition-colors duration-500
                  ${torEnabled ? 'text-white' : 'text-gray-400'}
                `} />
                <span className={`font-bold text-2xl transition-all duration-500
                  ${torEnabled ? 'text-white' : 'text-gray-500'}
                `}>
                  {torEnabled ? 'TOR ON' : 'TOR OFF'}
                </span>
              </div>

              {/* Warning indicator when enabled */}
              {torEnabled && (
                <div className="absolute top-4 right-4">
                  <AlertCircle className="w-6 h-6 text-yellow-300 animate-pulse" />
                </div>
              )}
            </button>

            {torEnabled && (
              <p className="text-center text-purple-100 mt-6 text-sm">
                Traffic routed through multiple nodes • Slower but more private
              </p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}