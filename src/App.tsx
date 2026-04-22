import { useState, useEffect, useRef, useCallback } from 'react';

const TRACKS = [
  {
    id: 1,
    title: "SYS_CORRUPTION.WAV",
    artist: "MEM_LEAK//0x00A",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    id: 2,
    title: "UNHANDLED_EXCEPTION.MP3",
    artist: "BUFFER_OVERFLOW",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    id: 3,
    title: "SECTOR_FAULT.OGG",
    artist: "GHOST_IN_THE_SHELL",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const skipForward = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const skipBackward = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  useEffect(() => {
    if (isPlaying && audioRef.current) {
      audioRef.current.play();
    }
  }, [currentTrackIndex]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handleEnded = () => {
      skipForward();
    };
    
    audio.addEventListener('ended', handleEnded);
    return () => audio.removeEventListener('ended', handleEnded);
  }, [currentTrackIndex]);


  return (
    <div className="flex flex-col h-screen overflow-hidden bg-black text-cyan-500 crt tear-layer relative select-none">
      <div className="noise"></div>
      
      <audio
        ref={audioRef}
        src={TRACKS[currentTrackIndex].url}
      />
      
      {/* brutalist header */}
      <header className="h-16 border-b-4 border-fuchsia-500 bg-[#0a0a0a] flex items-center justify-between px-6 z-10 box-border">
        <div className="flex items-center gap-4">
          <div className="text-fuchsia-500 font-bold text-2xl animate-pulse">!</div>
          <h1 className="text-2xl font-bold tracking-tighter glitch" data-text="SYS.OVERRIDE//SERPENT_PROTOCOL">
            SYS.OVERRIDE//SERPENT_PROTOCOL
          </h1>
        </div>
        <div className="text-xs text-cyan-500 border border-cyan-500 p-1">
          SEC_LVL: COMPROMISED
        </div>
      </header>

      {/* Main Area */}
      <main className="flex-1 relative flex items-center justify-center p-4 z-10 box-border">
        <SnakeGame />
      </main>

      {/* Media Player Console */}
      <footer className="h-28 bg-[#050505] border-t-4 border-cyan-500 px-6 py-2 flex flex-col justify-center relative z-10">
        <div className="flex items-center justify-between">
          
          {/* Track Info */}
          <div className="flex items-center gap-4 w-1/3">
            <div className="w-12 h-12 bg-fuchsia-500 text-black flex flex-col items-center justify-center font-bold text-xs border-2 border-cyan-500">
              <span>AUDIO</span>
              <span>STREAM</span>
            </div>
            <div className="overflow-hidden flex flex-col gap-1">
              <h4 className="text-sm font-bold text-cyan-400 truncate glitch" data-text={`> ${TRACKS[currentTrackIndex].title}`}>
                {">"} {TRACKS[currentTrackIndex].title}
              </h4>
              <p className="text-xs text-fuchsia-500 truncate bg-fuchsia-500/10 inline-block px-1 w-max">
                [SRC: {TRACKS[currentTrackIndex].artist}]
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col items-center justify-center flex-1 gap-2">
            <div className="flex items-center gap-6 text-xl text-cyan-500">
              <button 
                onClick={skipBackward}
                className="hover:text-fuchsia-500 hover:bg-fuchsia-500/20 px-2 border border-transparent hover:border-fuchsia-500 transition-none"
              >
                [ {"<<"} ]
              </button>
              <button 
                onClick={togglePlay}
                className="px-4 py-1 bg-cyan-500 text-black font-bold hover:bg-fuchsia-500 border-2 border-transparent hover:border-cyan-500 transition-none"
              >
                {isPlaying ? "[ SUSPEND ]" : "[ EXECUTE ]"}
              </button>
              <button 
                onClick={skipForward}
                className="hover:text-fuchsia-500 hover:bg-fuchsia-500/20 px-2 border border-transparent hover:border-fuchsia-500 transition-none"
              >
                [ {">>"} ]
              </button>
            </div>
            <div className="text-[10px] text-fuchsia-500 opacity-60">
              -- DECRYPTING SEC_KEY --
            </div>
          </div>

          {/* Volume */}
          <div className="w-1/3 flex justify-end items-center gap-4 text-cyan-500">
             <span className="text-sm">VOL:</span>
             <div className="flex items-center w-32 border-l border-r border-fuchsia-500 px-2">
               <input 
                 type="range" 
                 min="0" 
                 max="1" 
                 step="0.01" 
                 defaultValue="1"
                 className="w-full"
                 onChange={(e) => {
                   if (audioRef.current) {
                     audioRef.current.volume = parseFloat(e.target.value);
                   }
                 }}
               />
             </div>
          </div>

        </div>
      </footer>
    </div>
  );
}

// ------ Snake Game Logic ------
const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };

function SnakeGame() {
  const [snake, setSnake] = useState<{ x: number, y: number }[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState(INITIAL_DIRECTION);
  const [food, setFood] = useState({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: {x:number, y:number}[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (gameOver) {
        if (e.key === 'Enter' || e.key === ' ') resetGame();
        return;
      }

      const cd = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (cd.y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (cd.y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (cd.x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (cd.x !== -1) setDirection({ x: 1, y: 0 });
          break;
        case ' ':
        case 'p':
        case 'P':
          setIsPaused(p => !p);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameOver]);

  // Game Loop
  useEffect(() => {
    if (gameOver || isPaused) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y
        };

        if (
          newHead.x < 0 || newHead.x >= GRID_SIZE ||
          newHead.y < 0 || newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => {
            const ns = s + 10;
            setHighScore(h => Math.max(h, ns));
            return ns;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        if (newSnake.slice(1).some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        return newSnake;
      });
    };

    const speed = Math.max(40, 120 - Math.floor(score / 40) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [direction, food, gameOver, isPaused, score, generateFood]);

  return (
    <div className="flex flex-col items-center gap-4">
      
      {/* Terminal Score Board */}
      <div className="flex justify-between w-[400px] border-b-2 border-dashed border-fuchsia-500 pb-2 mb-2 bg-black/50 p-2">
        <div className="flex flex-col">
          <span className="text-fuchsia-500 text-xs tracking-widest">% CPU_CYCLES</span>
          <span className="text-2xl text-cyan-400 font-bold glitch" data-text={score.toString().padStart(4, '0')}>
            {score.toString().padStart(4, '0')}
          </span>
        </div>
        <div className="flex flex-col text-right">
          <span className="text-fuchsia-500 text-xs tracking-widest">MAX_OVERLOAD</span>
          <span className="text-2xl text-cyan-400 font-bold glitch" data-text={highScore.toString().padStart(4, '0')}>
            {highScore.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      {/* Glitch Board */}
      <div className="border-glitch bg-[#0a0a0a] p-1 shadow-2xl">
        <div 
          className="relative bg-black overflow-hidden"
          style={{ width: 400, height: 400 }}
        >
          {/* Static Grid */}
          <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: 'linear-gradient(#f0f 1px, transparent 1px), linear-gradient(90deg, #0ff 1px, transparent 1px)',
              backgroundSize: `${400/GRID_SIZE}px ${400/GRID_SIZE}px`
            }}
          />

          {/* Food block */}
          <div
            className="absolute bg-fuchsia-500 animate-ping"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          />
          {/* Solid food core */}
          <div
            className="absolute bg-fuchsia-500 border border-black flex items-center justify-center text-black font-bold text-xs"
            style={{
              width: `${100 / GRID_SIZE}%`,
              height: `${100 / GRID_SIZE}%`,
              left: `${(food.x / GRID_SIZE) * 100}%`,
              top: `${(food.y / GRID_SIZE) * 100}%`,
            }}
          >
             X
          </div>

          {/* Snake */}
          {snake.map((segment, index) => {
            const isHead = index === 0;
            return (
              <div
                key={`${segment.x}-${segment.y}-${index}`}
                className={`absolute border border-black ${
                  isHead 
                    ? 'bg-white z-10' 
                    : 'bg-cyan-500'
                }`}
                style={{
                  width: `${100 / GRID_SIZE}%`,
                  height: `${100 / GRID_SIZE}%`,
                  left: `${(segment.x / GRID_SIZE) * 100}%`,
                  top: `${(segment.y / GRID_SIZE) * 100}%`,
                }}
              />
            );
          })}

          {/* Fatal Error */}
          {gameOver && (
            <div className="absolute inset-0 bg-black/90 flex flex-col items-center justify-center z-20">
              <div className="bg-fuchsia-500 text-black px-4 py-1 font-bold animate-pulse mb-6 text-xl">
                 [ FATAL_EXCEPTION ]
              </div>
              <h2 className="text-3xl font-bold text-cyan-400 mb-2 glitch border-b-2 border-cyan-500" data-text="COLLISION_DETECTED">
                COLLISION_DETECTED
              </h2>
              <p className="text-fuchsia-500 mb-8 mt-2">{">"} DATA_LOSS: {score} BYTES</p>
              
              <button 
                onClick={resetGame}
                className="px-6 py-2 bg-transparent border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-black font-bold text-xl transition-none active:scale-95 uppercase"
              >
                {">"} [ REBOOT_SYS ]_
              </button>
            </div>
          )}

          {/* Freeze */}
          {isPaused && !gameOver && (
            <div className="absolute inset-0 bg-black/70 flex items-center justify-center z-20">
              <div className="border border-fuchsia-500 p-4 bg-[#0a0a0a]">
                <h2 className="text-3xl font-bold text-fuchsia-500 glitch animate-pulse" data-text="AWAITING_INPUT...">AWAITING_INPUT...</h2>
              </div>
            </div>
          )}
          
          {/* Instructions */}
          {score === 0 && !gameOver && snake.length === INITIAL_SNAKE.length && direction.x === 0 && direction.y === -1 && (
             <div className="absolute bottom-4 left-0 right-0 text-center text-cyan-400/50 text-xs uppercase bg-black/80 py-1 border-t border-b border-cyan-500/30">
               {">"} INITIALIZE MOVEMENT: [W,A,S,D] OR [ARROWS]
             </div>
          )}
        </div>
      </div>
    </div>
  );
}
