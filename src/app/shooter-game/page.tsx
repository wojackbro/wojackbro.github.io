'use client';

import { useEffect, useRef } from 'react';
import CinematicShell from '../components/CinematicShell';

export default function ShooterGame() {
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
    const player = {
      x: canvas.width / 2,
      y: canvas.height - 50,
      width: 50,
      height: 50,
      speed: 5
    };

    const bullets: { x: number; y: number; width: number; height: number }[] = [];
    const enemies: { x: number; y: number; width: number; height: number }[] = [];
    let score = 0;
    let gameOver = false;

    // Draw functions
    function drawPlayer() {
      if (!ctx) return;
      ctx.fillStyle = '#3498db';
      ctx.fillRect(player.x, player.y, player.width, player.height);
    }

    function drawBullets() {
      if (!ctx) return;
      ctx.fillStyle = '#f1c40f';
      bullets.forEach(bullet => {
        ctx.fillRect(bullet.x, bullet.y, bullet.width, bullet.height);
      });
    }

    function drawEnemies() {
      if (!ctx) return;
      ctx.fillStyle = '#e74c3c';
      enemies.forEach(enemy => {
        ctx.fillRect(enemy.x, enemy.y, enemy.width, enemy.height);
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
    function createEnemy() {
      if (!canvas) return;
      const width = 40;
      const x = Math.random() * (canvas.width - width);
      enemies.push({
        x,
        y: -40,
        width,
        height: 40
      });
    }

    function updateBullets() {
      bullets.forEach((bullet, index) => {
        bullet.y -= 7;
        if (bullet.y < 0) {
          bullets.splice(index, 1);
        }
      });
    }

    function updateEnemies() {
      if (!canvas) return;
      enemies.forEach((enemy, index) => {
        enemy.y += 3;
        if (enemy.y > canvas.height) {
          enemies.splice(index, 1);
          gameOver = true;
        }
      });
    }

    function checkCollisions() {
      // Check bullet-enemy collisions
      bullets.forEach((bullet, bulletIndex) => {
        enemies.forEach((enemy, enemyIndex) => {
          if (
            bullet.x < enemy.x + enemy.width &&
            bullet.x + bullet.width > enemy.x &&
            bullet.y < enemy.y + enemy.height &&
            bullet.y + bullet.height > enemy.y
          ) {
            bullets.splice(bulletIndex, 1);
            enemies.splice(enemyIndex, 1);
            score += 10;
          }
        });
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
      updateBullets();
      updateEnemies();
      checkCollisions();
      drawBullets();
      drawEnemies();
      drawPlayer();
      drawScore();

      // Randomly create enemies
      if (Math.random() < 0.02) {
        createEnemy();
      }

      requestAnimationFrame(gameLoop);
    }

    // Controls
    const keys: { [key: string]: boolean } = {};
    window.addEventListener('keydown', (e) => {
      keys[e.key] = true;
      if (e.key === ' ' && !gameOver) {
        // Shoot bullet
        bullets.push({
          x: player.x + player.width / 2 - 2.5,
          y: player.y,
          width: 5,
          height: 10
        });
      }
      if (e.key === 'r' && gameOver) {
        // Reset game
        bullets.length = 0;
        enemies.length = 0;
        score = 0;
        gameOver = false;
        player.x = canvas.width / 2;
        gameLoop();
      }
    });
    window.addEventListener('keyup', (e) => {
      keys[e.key] = false;
    });

    // Handle player movement
    function handlePlayerMovement() {
      if (!canvas) return;
      if (keys['ArrowLeft'] && player.x > 0) {
        player.x -= player.speed;
      }
      if (keys['ArrowRight'] && player.x < canvas.width - player.width) {
        player.x += player.speed;
      }
    }

    // Start game
    gameLoop();

    // Animation frame for player movement
    function movementLoop() {
      handlePlayerMovement();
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
      title="Shooter Game"
      intro="Hold the bottom of the screen and shoot descending enemies before they reach you."
      backHref="/games"
      backLabel="GAMES"
    >
      <div className="cine-game">
        <canvas ref={canvasRef} className="cine-game-canvas" />
      </div>
      <ul className="cine-controls">
        <li>← → — MOVE</li>
        <li>SPACE — FIRE</li>
        <li>DESTROY THE RED ENEMIES BEFORE THEY REACH THE BOTTOM</li>
        <li>R — RESTART AFTER GAME OVER</li>
      </ul>
    </CinematicShell>
  );
} 