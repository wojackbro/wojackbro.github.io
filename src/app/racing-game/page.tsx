'use client';

import { useEffect, useRef } from 'react';
import CinematicShell from '../components/CinematicShell';

export default function RacingGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    canvas.width = 800;
    canvas.height = 600;

    // Game state
    const car = {
      x: canvas.width / 2,
      y: canvas.height - 100,
      width: 50,
      height: 80,
      speed: 5
    };

    const obstacles: { x: number; y: number; width: number; height: number }[] = [];
    let score = 0;
    let gameOver = false;

    // Draw functions
    function drawCar() {
      if (!ctx) return;
      ctx.fillStyle = '#3498db';
      ctx.fillRect(car.x, car.y, car.width, car.height);
    }

    function drawObstacles() {
      if (!ctx) return;
      ctx.fillStyle = '#e74c3c';
      obstacles.forEach(obstacle => {
        ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
      });
    }

    function drawScore() {
      if (!ctx) return;
      ctx.fillStyle = '#000';
      ctx.font = '24px Arial';
      ctx.fillText(`Score: ${score}`, 20, 30);
    }

    function drawGameOver() {
      if (!ctx || !canvas) return;
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#fff';
      ctx.font = '48px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Game Over!', canvas.width / 2, canvas.height / 2);
      ctx.font = '24px Arial';
      ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 40);
      ctx.fillText('Press R to restart', canvas.width / 2, canvas.height / 2 + 80);
    }

    // Game logic
    function createObstacle() {
      if (!canvas) return;
      const width = 50;
      const x = Math.random() * (canvas.width - width);
      obstacles.push({
        x,
        y: -50,
        width,
        height: 50
      });
    }

    function updateObstacles() {
      if (!canvas) return;
      obstacles.forEach((obstacle, index) => {
        obstacle.y += 5;
        if (obstacle.y > canvas.height) {
          obstacles.splice(index, 1);
          score++;
        }
      });
    }

    function checkCollision() {
      return obstacles.some(obstacle => {
        return (
          car.x < obstacle.x + obstacle.width &&
          car.x + car.width > obstacle.x &&
          car.y < obstacle.y + obstacle.height &&
          car.y + car.height > obstacle.y
        );
      });
    }

    // Game loop
    function gameLoop() {
      if (!ctx || !canvas) return;
      
      if (gameOver) {
        drawGameOver();
        return;
      }

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update and draw
      updateObstacles();
      drawObstacles();
      drawCar();
      drawScore();

      // Check collision
      if (checkCollision()) {
        gameOver = true;
      }

      // Randomly create obstacles
      if (Math.random() < 0.02) {
        createObstacle();
      }

      requestAnimationFrame(gameLoop);
    }

    // Controls
    const keys: { [key: string]: boolean } = {};
    window.addEventListener('keydown', (e) => {
      keys[e.key] = true;
      if (e.key === 'r' && gameOver) {
        // Reset game
        obstacles.length = 0;
        score = 0;
        gameOver = false;
        car.x = canvas.width / 2;
        gameLoop();
      }
    });
    window.addEventListener('keyup', (e) => {
      keys[e.key] = false;
    });

    // Handle car movement
    function handleCarMovement() {
      if (!canvas) return;
      if (keys['ArrowLeft'] && car.x > 0) {
        car.x -= car.speed;
      }
      if (keys['ArrowRight'] && car.x < canvas.width - car.width) {
        car.x += car.speed;
      }
    }

    // Start game
    gameLoop();

    // Animation frame for car movement
    function movementLoop() {
      handleCarMovement();
      requestAnimationFrame(movementLoop);
    }
    movementLoop();

    return () => {
      // Cleanup
      window.removeEventListener('keydown', () => {});
      window.removeEventListener('keyup', () => {});
    };
  }, []);

  return (
    <CinematicShell
      kicker="EXPERIMENTS / PLAYABLE"
      title="Racing Game"
      intro="Steer between falling obstacles and score as the traffic passes. Collision ends the run."
      backHref="/games"
      backLabel="GAMES"
    >
      <div className="cine-game">
        <canvas ref={canvasRef} className="cine-game-canvas" />
      </div>
      <ul className="cine-controls">
        <li>← → — STEER</li>
        <li>AVOID THE RED OBSTACLES</li>
        <li>R — RESTART AFTER GAME OVER</li>
      </ul>
    </CinematicShell>
  );
} 