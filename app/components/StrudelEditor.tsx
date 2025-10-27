'use client';

import { useEffect, useRef, useState } from 'react';

export default function StrudelEditor() {
  const [code, setCode] = useState('sound("bd sd bd sd")');
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  useEffect(() => {
    const initAudio = () => {
      try {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioContextRef.current = new AudioContextClass();
      } catch (err) {
        setError('Web Audio API not supported');
      }
    };
    initAudio();
    setInfo('Ready! Write code and press Play.');

    return () => {
      oscillatorsRef.current.forEach((osc) => {
        try {
          osc.stop();
        } catch (e) {
          // Already stopped
        }
      });
    };
  }, []);

  const playTone = (freq: number = 440, duration: number = 0.5) => {
    if (!audioContextRef.current) return;
    const ctx = audioContextRef.current;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.frequency.value = freq;
    osc.type = 'sine';
    gain.gain.setValueAtTime(0.2, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + duration);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
    oscillatorsRef.current.push(osc);
  };

  const handlePlay = async () => {
    try {
      setError('');
      setInfo('');

      if (isPlaying) {
        oscillatorsRef.current.forEach((osc) => {
          try {
            osc.stop();
          } catch (e) {}
        });
        oscillatorsRef.current = [];
        setIsPlaying(false);
        setInfo('Stopped');
        return;
      }

      if (!audioContextRef.current) {
        setError('Audio context not available');
        return;
      }

      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }

      // Demo: play tones based on code
      const codeLength = code.length;
      const freq = 200 + (codeLength % 1000);
      playTone(freq, 0.5);

      const pattern = code.split('').filter((c) => c.match(/[a-z0-9]/i)).length;
      for (let i = 0; i < Math.min(pattern / 10, 5); i++) {
        setTimeout(() => {
          playTone(200 + i * 100, 0.3);
        }, i * 300);
      }

      setIsPlaying(true);
      setInfo('Playing demo... 🎵');
      setTimeout(() => {
        setIsPlaying(false);
        setInfo('');
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Error');
      setIsPlaying(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
        {/* Editor Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-red-500"></div>
            <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
          </div>
          <span className="text-sm text-gray-400 font-mono">strudel.js</span>
          <button
            onClick={handlePlay}
            className={`px-4 py-1.5 rounded-md font-medium text-sm transition-all ${
              isPlaying
                ? 'bg-red-500 hover:bg-red-600 text-white'
                : 'bg-green-500 hover:bg-green-600 text-white'
            }`}
          >
            {isPlaying ? '⏸ Stop' : '▶ Play'}
          </button>
        </div>

        {/* Code Editor */}
        <textarea
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="w-full h-64 p-4 bg-gray-900 text-gray-100 font-mono text-sm resize-none focus:outline-none"
          spellCheck={false}
          placeholder="Enter your Strudel code here..."
        />

        {/* Info/Error Display */}
        {(error || info) && (
          <div className={`px-4 py-2 border-t text-sm font-mono ${
            error 
              ? 'bg-red-900/30 border-red-700 text-red-300' 
              : 'bg-green-900/30 border-green-700 text-green-300'
          }`}>
            {error || info}
          </div>
        )}
      </div>

      {/* Quick Examples */}
      <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-2">
        {[
          { label: '🥁 Drums', code: 'sound("bd sd, ~ cp, hh*4")' },
          { label: '🎹 Piano', code: 'note("c a f e").s("piano")' },
          { label: '🎸 Bass', code: 'note("c2 eb2 g2").s("sawtooth").lpf(400)' },
          { label: '🎵 Arp', code: 'note("<c3 e3 g3 b3>").fast(4).s("triangle")' },
          { label: '🔔 Bell', code: 'note("c4 e4 g4").s("triangle").delay(0.5)' },
          { label: '🎺 Lead', code: 'note("c3 d3 e3 f3 g3").s("square").lpf(1000)' },
          { label: '🪘 Perc', code: 'sound("hh hh:2 hh:3 hh:4").speed(2)' },
          { label: '🎛️ FX', code: 'sound("bd").lpf("<200 400 800>").delay(0.25)' },
        ].map((example) => (
          <button
            key={example.label}
            onClick={() => setCode(example.code)}
            className="px-3 py-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-md text-sm font-medium transition-colors text-left"
          >
            {example.label}
          </button>
        ))}
      </div>

      {/* Tips */}
      <div className="mt-6 p-4 bg-gray-800/50 rounded-lg border border-gray-700">
        <h3 className="text-sm font-semibold text-gray-300 mb-2">💡 Quick Tips:</h3>
        <ul className="text-xs text-gray-400 space-y-1">
          <li>• Use <code className="text-purple-400">note()</code> for melodies and <code className="text-purple-400">sound()</code> for samples</li>
          <li>• Try <code className="text-purple-400">.fast(2)</code> or <code className="text-purple-400">.slow(2)</code> to change speed</li>
          <li>• Add effects: <code className="text-purple-400">.lpf(800)</code>, <code className="text-purple-400">.delay(0.5)</code>, <code className="text-purple-400">.reverb(0.3)</code></li>
          <li>• Use <code className="text-purple-400">&quot;&lt;a b c&gt;&quot;</code> for sequences and <code className="text-purple-400">&quot;[a b c]&quot;</code> for subdivisions</li>
        </ul>
      </div>
    </div>
  );
}
