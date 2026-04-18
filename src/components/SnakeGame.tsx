import { useEffect, useRef, useState, useCallback } from 'react';

interface Point {
  x: number;
  y: number;
}

interface SnakeGameProps {
  onScoreChange: (score: number) => void;
}

const GRID_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 50;

export default function SnakeGame({ onScoreChange }: SnakeGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  
  // Game State Refs (to avoid re-renders during loop)
  const snake = useRef<Point[]>([{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }]);
  const direction = useRef<Point>({ x: 0, y: -1 });
  const nextDirection = useRef<Point>({ x: 0, y: -1 });
  const food = useRef<Point>({ x: 5, y: 5 });
  const speed = useRef(INITIAL_SPEED);
  const lastTime = useRef(0);
  const requestRef = useRef<number>(0);

  const resetGame = useCallback(() => {
    snake.current = [{ x: 10, y: 10 }, { x: 10, y: 11 }, { x: 10, y: 12 }];
    direction.current = { x: 0, y: -1 };
    nextDirection.current = { x: 0, y: -1 };
    food.current = getRandomPoint();
    speed.current = INITIAL_SPEED;
    setScore(0);
    onScoreChange(0);
    setGameOver(false);
  }, [onScoreChange]);

  function getRandomPoint(): Point {
    return {
      x: Math.floor(Math.random() * (400 / GRID_SIZE)),
      y: Math.floor(Math.random() * (400 / GRID_SIZE)),
    };
  }

  const update = useCallback((time: number) => {
    if (gameOver) return;

    if (time - lastTime.current > speed.current) {
      lastTime.current = time;
      direction.current = nextDirection.current;

      const head = { 
        x: snake.current[0].x + direction.current.x, 
        y: snake.current[0].y + direction.current.y 
      };

      // Collision Check: Walls
      if (head.x < 0 || head.x >= 400 / GRID_SIZE || head.y < 0 || head.y >= 400 / GRID_SIZE) {
        setGameOver(true);
        return;
      }

      // Collision Check: Self
      if (snake.current.some(segment => segment.x === head.x && segment.y === head.y)) {
        setGameOver(true);
        return;
      }

      const newSnake = [head, ...snake.current];

      // Collision Check: Food
      if (head.x === food.current.x && head.y === food.current.y) {
        const newScore = score + 10;
        setScore(prev => prev + 10);
        onScoreChange(newScore);
        food.current = getRandomPoint();
        speed.current = Math.max(MIN_SPEED, INITIAL_SPEED - (newScore / 10) * SPEED_INCREMENT);
      } else {
        newSnake.pop();
      }

      snake.current = newSnake;
    }

    draw();
    requestRef.current = requestAnimationFrame(update);
  }, [gameOver, score, onScoreChange]);

  const draw = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear background
    ctx.fillStyle = '#050505';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Grid (Subtle)
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= canvas.width; i += GRID_SIZE) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(canvas.width, i);
      ctx.stroke();
    }

    // Draw Food (Pixelated Glow)
    ctx.shadowBlur = 0;
    ctx.fillStyle = '#ff00ff';
    ctx.fillRect(
      food.current.x * GRID_SIZE + 2, 
      food.current.y * GRID_SIZE + 2, 
      GRID_SIZE - 4, 
      GRID_SIZE - 4
    );

    // Draw Snake (Cyan to Magenta Gradient)
    snake.current.forEach((segment, index) => {
      const isHead = index === 0;
      
      // Gradient effect along the tail
      const ratio = index / snake.current.length;
      ctx.fillStyle = isHead ? '#00ffff' : (index % 2 === 0 ? '#ff00ff' : '#00ffff');
      
      ctx.fillRect(
        segment.x * GRID_SIZE + 1, 
        segment.y * GRID_SIZE + 1, 
        GRID_SIZE - 2, 
        GRID_SIZE - 2
      );

      // Raw eye for the head
      if (isHead) {
        ctx.fillStyle = '#000000';
        const eyeX = segment.x * GRID_SIZE + GRID_SIZE / 2 - 2;
        const eyeY = segment.y * GRID_SIZE + GRID_SIZE / 2 - 2;
        ctx.fillRect(eyeX, eyeY, 4, 4);
      }
    });

    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w':
        case 'arrowup':
          if (direction.current.y === 0) nextDirection.current = { x: 0, y: -1 };
          break;
        case 's':
        case 'arrowdown':
          if (direction.current.y === 0) nextDirection.current = { x: 0, y: 1 };
          break;
        case 'a':
        case 'arrowleft':
          if (direction.current.x === 0) nextDirection.current = { x: -1, y: 0 };
          break;
        case 'd':
        case 'arrowright':
          if (direction.current.x === 0) nextDirection.current = { x: 1, y: 0 };
          break;
        case ' ':
          if (gameOver) resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    requestRef.current = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      cancelAnimationFrame(requestRef.current);
    };
  }, [update, gameOver, resetGame]);

  return (
    <div className="relative">
      <canvas
        ref={canvasRef}
        width={400}
        height={400}
        className="block"
      />
      
      {gameOver && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md tearing">
          <div 
            className="text-6xl font-display font-black text-neon-magenta glitch-text uppercase mb-4"
            data-text="FATAL_ERROR"
          >
            FATAL_ERROR
          </div>
          <div className="text-[12px] font-mono text-neon-cyan flex flex-col items-center gap-1 mb-10 uppercase tracking-widest text-center">
            <span className="animate-pulse underline decoration-neon-magenta decoration-2">CORE_DUMP_IN_PROGRESS</span>
            <span>SEGMENTATION_FAULT at 0x00FF8C</span>
          </div>
          <button
            onClick={resetGame}
            className="px-10 py-4 bg-neon-cyan text-black font-display font-bold uppercase tracking-[0.4em] hover:bg-neon-magenta hover:text-black transition-all duration-100 active:scale-90 border-r-4 border-b-4 border-white"
          >
            RE_INITIALIZE
          </button>
          <p className="mt-6 text-[10px] font-mono text-white/20 uppercase tracking-[0.5em] animate-pulse">
            PRESS [SPACE_BAR] TO RETRY
          </p>
        </div>
      )}
    </div>
  );
}
