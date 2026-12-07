import React, { useEffect, useMemo, useRef, useState } from 'react';
import jsQR from 'jsqr';
import { ChemicalElement } from '../types';
import { getFullElementList } from '../data/elements';
import { getElementQRUrl, parseElementFromQR } from '../utils/elementQR';
import { QRCodeSVG } from 'qrcode.react';
import { Camera, X, QrCode, Sparkles, AlertTriangle, FlipHorizontal } from 'lucide-react';

interface QRScannerProps {
  onClose: () => void;
  onSelectElement: (element: ChemicalElement) => void;
}

export const QRScanner: React.FC<QRScannerProps> = ({ onClose, onSelectElement }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const hasDetectedRef = useRef<boolean>(false);

  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [showSimulatedQRs, setShowSimulatedQRs] = useState<boolean>(false);
  const [unrecognizedCode, setUnrecognizedCode] = useState<string | null>(null);

  const allElements = useMemo(() => getFullElementList(), []);

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
  };

  // Initialize Web Camera
  const startCamera = async () => {
    try {
      setCameraError(null);
      stopCamera();

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode,
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      });

      streamRef.current = newStream;
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
        await videoRef.current.play().catch(() => {});
      }
    } catch (err) {
      console.warn('Erro ao acessar a câmera:', err);
      setCameraError(
        'Permissão de câmera não concedida ou dispositivo sem câmera. Use o simulador abaixo para abrir a página de um elemento.'
      );
    }
  };

  useEffect(() => {
    hasDetectedRef.current = false;
    startCamera();

    return () => {
      stopCamera();
    };
  }, [facingMode]);

  const handleParsedQRCode = (text: string) => {
    if (hasDetectedRef.current) return;

    const matched = parseElementFromQR(text, allElements);
    if (matched) {
      hasDetectedRef.current = true;
      stopCamera();
      onSelectElement(matched);
    } else {
      setUnrecognizedCode(text);
    }
  };

  // QR Code Continuous Scanner Loop
  useEffect(() => {
    let animId: number;

    const scanFrame = () => {
      const video = videoRef.current;
      const canvas = canvasRef.current;

      if (!hasDetectedRef.current && video && video.readyState === video.HAVE_ENOUGH_DATA && canvas) {
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        if (ctx) {
          canvas.width = video.videoWidth;
          canvas.height = video.videoHeight;
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

          const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const code = jsQR(imageData.data, imageData.width, imageData.height, {
            inversionAttempts: 'dontInvert'
          });

          if (code?.data) {
            handleParsedQRCode(code.data);
          }
        }
      }

      animId = requestAnimationFrame(scanFrame);
    };

    animId = requestAnimationFrame(scanFrame);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, [allElements]);

  const toggleFacing = () => {
    setFacingMode(prev => (prev === 'environment' ? 'user' : 'environment'));
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-between overflow-hidden">
      {/* Top Header Bar */}
      <div className="z-20 w-full bg-white/95 backdrop-blur-md px-4 py-3 border-b border-slate-200 flex items-center justify-between text-slate-900 shadow-md">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-100 text-indigo-700 border border-indigo-200">
            <Camera className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
              Leitor de QR Code
            </h2>
            <p className="text-xs text-slate-600 font-medium">
              Aponte para o QR Code do elemento para abrir sua página e vídeo
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSimulatedQRs(!showSimulatedQRs)}
            className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center gap-1.5 transition-all ${
              showSimulatedQRs
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-amber-100 text-amber-800 hover:bg-amber-200 border border-amber-300'
            }`}
          >
            <QrCode className="w-4 h-4" />
            {showSimulatedQRs ? 'Ocultar QR Codes' : 'Simular QR Code'}
          </button>

          <button
            onClick={toggleFacing}
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all border border-slate-300"
            title="Inverter Câmera"
          >
            <FlipHorizontal className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="p-2 rounded-xl bg-slate-100 text-slate-700 hover:bg-slate-200 transition-all border border-slate-300"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main View Area */}
      <div className="relative w-full flex-1 flex items-center justify-center overflow-hidden bg-black">
        <video
          ref={videoRef}
          playsInline
          muted
          className="absolute inset-0 w-full h-full object-cover"
        />
        <canvas ref={canvasRef} className="hidden" />

        {/* Camera Error / Fallback Alert */}
        {cameraError && (
          <div className="z-10 max-w-md p-6 bg-slate-900/90 backdrop-blur-md rounded-2xl border border-slate-700 text-center m-4">
            <AlertTriangle className="w-12 h-12 text-amber-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-white mb-2">Câmera Indisponível</h3>
            <p className="text-xs text-slate-300 mb-4">{cameraError}</p>
            <button
              onClick={() => setShowSimulatedQRs(true)}
              className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-blue-600 text-white text-xs font-bold rounded-xl shadow-lg hover:brightness-110"
            >
              Escolher Elemento no Simulador
            </button>
          </div>
        )}

        {/* Target Reticle Overlay when scanning */}
        {!cameraError && (
          <div className="z-10 pointer-events-none flex flex-col items-center justify-center gap-3">
            <div className="w-64 h-64 border-2 border-dashed border-cyan-400/80 rounded-3xl relative animate-pulse flex items-center justify-center">
              <div className="w-4 h-4 border-t-2 border-l-2 border-cyan-400 absolute top-2 left-2" />
              <div className="w-4 h-4 border-t-2 border-r-2 border-cyan-400 absolute top-2 right-2" />
              <div className="w-4 h-4 border-b-2 border-l-2 border-cyan-400 absolute bottom-2 left-2" />
              <div className="w-4 h-4 border-b-2 border-r-2 border-cyan-400 absolute bottom-2 right-2" />
              <p className="text-xs font-mono text-cyan-300 bg-slate-950/80 px-3 py-1 rounded-full border border-cyan-500/30">
                Aguardando QR Code...
              </p>
            </div>

            {unrecognizedCode && (
              <p className="text-[11px] font-mono text-amber-300 bg-slate-950/85 px-3 py-1.5 rounded-xl border border-amber-500/40 max-w-xs truncate">
                QR Code não reconhecido: {unrecognizedCode}
              </p>
            )}
          </div>
        )}
      </div>

      {/* Drawer for Simulated QR Codes / On-Screen Testing */}
      {showSimulatedQRs && (
        <div className="z-30 w-full bg-white border-t border-slate-200 p-4 max-h-[280px] overflow-y-auto animate-slide-up text-slate-900 shadow-2xl">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-600" /> Simulador de QR Code (Clique para abrir a página e vídeo do elemento)
              </h3>
              <button
                onClick={() => setShowSimulatedQRs(false)}
                className="text-xs text-slate-500 hover:text-slate-900 font-bold"
              >
                Fechar
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-2">
              {allElements.slice(0, 24).map(elem => (
                <button
                  key={elem.number}
                  onClick={() => {
                    handleParsedQRCode(getElementQRUrl(elem.number));
                    setShowSimulatedQRs(false);
                  }}
                  className="p-2 rounded-xl border bg-slate-50 border-slate-200 hover:bg-indigo-50 hover:border-indigo-400 flex flex-col items-center justify-center gap-1 transition-all"
                >
                  <div className="bg-white p-1 rounded-lg border border-slate-200">
                    <QRCodeSVG value={getElementQRUrl(elem.number)} size={44} />
                  </div>
                  <span className="text-[11px] font-bold text-slate-800 font-mono truncate w-full text-center">
                    {elem.symbol} - {elem.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
