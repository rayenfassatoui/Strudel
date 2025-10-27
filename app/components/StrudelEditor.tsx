'use client';

import { useEffect, useRef, useState } from 'react';

export default function StrudelEditor() {
  const [code, setCode] = useState('note("c a f e").s("piano")');
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const strudelRef = useRef<any>(null);

  useEffect(() => {
    // Load Strudel dynamically
    const loadStrudel = async () => {
      try {
        // Dynamic imports
        const { evaluate, controls } = await import('@strudel/core');
        const { samples, webaudioOutput, initAudioOnFirstClick } = await import('@strudel/webaudio');
        
        // Initialize audio (requires user interaction)
        document.addEventListener('click', async () => {
          try {
            await initAudioOnFirstClick();
          } catch (e) {
            console.log('Audio already initialized');
          }
        }, { once: true });
        
        // Store evaluate function
        strudelRef.current = {
          evaluate,
          controls,
          samples,
          webaudioOutput,
          playing: null
        };
        
        setInfo('Ready! Click examples or write your own code.');
      } catch (err: any) {
        console.error('Strudel load error:', err);
        setError('Failed to load Strudel: ' + err.message);
      }
    };
    
    loadStrudel();

    return () => {
      if (strudelRef.current?.playing) {
        strudelRef.current.playing.stop();
      }
    };
  }, []);

  const handlePlay = async () => {
    try {
      setError('');
      setInfo('');
      
      if (!strudelRef.current) {
        setError('Strudel not loaded yet');
        return;
      }

      if (isPlaying && strudelRef.current.playing) {
        // Stop
        strudelRef.current.playing.stop();
        strudelRef.current.playing = null;
        setIsPlaying(false);
        setInfo('Stopped');
      } else {
        // Import ALL Strudel packages
        const core = await import('@strudel/core');
        const { transpiler } = await import('@strudel/transpiler');
        const mini = await import('@strudel/mini');
        const tonal = await import('@strudel/tonal');
        const webaudio = await import('@strudel/webaudio');
        
        // Combine all exports into one object
        const allModules = {
          ...core,
          ...mini,
          ...tonal,
          ...webaudio
        };
        
        // Initialize audio
        await webaudio.initAudioOnFirstClick();
        
        // Evaluate user code with all modules available as parameters
        const moduleKeys = Object.keys(allModules);
        const moduleValues = Object.values(allModules);
        
        const userFn = new Function(...moduleKeys, `return (${code})`);
        const pattern = userFn(...moduleValues);
        
        console.log('Pattern:', pattern);
        console.log('Pattern type:', typeof pattern);
        console.log('Has onTrigger?', typeof pattern?.onTrigger);
        
        if (pattern && typeof pattern.onTrigger === 'function') {
          // Use the pattern's built-in scheduler
          const playback = pattern
            .withHaps((haps: any) => {
              console.log('🎵 Haps:', haps);
              return haps;
            })
            .play({
              onTrigger: (hap: any, deadline: number, duration: number) => {
                console.log('🎵 Playing hap:', hap);
                
                const ctx = webaudio.getAudioContext();
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                
                osc.connect(gain);
                gain.connect(ctx.destination);
                
                osc.frequency.value = 440;
                osc.type = 'sine';
                
                gain.gain.setValueAtTime(0.3, ctx.currentTime);
                gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
                
                osc.start(ctx.currentTime);
                osc.stop(ctx.currentTime + 0.5);
              },
              getTime: () => webaudio.getAudioContext().currentTime
            });
          
          setIsPlaying(true);
          setInfo('Playing... 🎵');
          
          strudelRef.current.playing = playback;
        } else {
          setError('Code did not produce a valid pattern. Check console.');
        }
      }
    } catch (err: any) {
      setError(err.message || 'Error playing code');
      setIsPlaying(false);
      console.error('Play error:', err);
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
