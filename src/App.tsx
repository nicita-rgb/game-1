import { useState, useEffect, useCallback } from 'react';
import './App.css';

// Game states
type GameState = 'playing' | 'gameover' | 'win';

interface MonsterState {
  doorLeft: boolean;
  doorRight: boolean;
  cabinet: boolean;
  visible: boolean;
}

export default function App() {
  const [gameState, setGameState] = useState<GameState>('playing');
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes in seconds
  const [gameStarted, setGameStarted] = useState(false);
  const [monsters, setMonsters] = useState<MonsterState>({
    doorLeft: false,
    doorRight: false,
    cabinet: false,
    visible: false,
  });
  const [flashlight, setFlashlight] = useState(false);
  const [doorsClosed, setDoorsClosed] = useState({ left: false, right: false });
  const [cabinetOpen, setCabinetOpen] = useState(false);
  const [playerPosition, setPlayerPosition] = useState<'left' | 'center' | 'right'>('center');
  const [monsterAlert, setMonsterAlert] = useState(false);
  const [message, setMessage] = useState('');

  // Timer
  useEffect(() => {
    if (gameState !== 'playing') return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameState('win');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameState]);

  // Auto-open door when player moves away
  useEffect(() => {
    if (playerPosition === 'left' && doorsClosed.left) {
      const timeout = setTimeout(() => {
        setDoorsClosed(prev => ({ ...prev, left: false }));
        setMessage('Левая дверь автоматически открылась');
      }, 2000);
      return () => clearTimeout(timeout);
    } else if (playerPosition === 'right' && doorsClosed.right) {
      const timeout = setTimeout(() => {
        setDoorsClosed(prev => ({ ...prev, right: false }));
        setMessage('Правая дверь автоматически открылась');
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [playerPosition, doorsClosed]);

  const setSingleDoorClosed = useCallback((side: 'left' | 'right') => {
    setDoorsClosed(prev => ({ ...prev, [side]: true }));
  }, []);


  // Monster spawning logic
  const spawnMonster = useCallback(() => {
    setMonsters({
      doorLeft: Math.random() < 0.3,
      doorRight: Math.random() < 0.3,
      cabinet: Math.random() < 0.15, // Less frequent for cabinet
      visible: false,
    });
  }, []);

  // Spawn monster periodically
  useEffect(() => {
    if (gameState !== 'playing') return;
    const spawnInterval = setInterval(spawnMonster, 8000);
    return () => clearInterval(spawnInterval);
  }, [gameState, spawnMonster]);

  // Check for monster visibility (only with flashlight)
  useEffect(() => {
    if (flashlight && playerPosition === 'left' && monsters.doorLeft) {
      setMonsterAlert(true);
      setMessage('МОНСТР В ЛЕВОЙ ДВЕРИ!');
    } else if (flashlight && playerPosition === 'right' && monsters.doorRight) {
      setMonsterAlert(true);
      setMessage('МОНСТР В ПРАВОЙ ДВЕРИ!');
    } else if (flashlight && cabinetOpen && monsters.cabinet) {
      setMonsterAlert(true);
      setMessage('МОНСТР В ШКАФУ!');
    } else {
      setMonsterAlert(false);
      if (message.includes('МОНСТР')) {
        setMessage('');
      }
    }

    // Game over check - monster alert too long without action
    if (monsterAlert) {
      const timeout = setTimeout(() => {
        if (monsterAlert && gameState === 'playing') {
          setGameState('gameover');
        }
      }, 5000);
      return () => clearTimeout(timeout);
    }
  }, [monsters, playerPosition, cabinetOpen, doorsClosed, monsterAlert, gameState, flashlight]);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      setPlayerPosition('left');
      setMessage('Подходит к левой двери');
    } else if (e.key === 'ArrowRight') {
      setPlayerPosition('right');
      setMessage('Подходит к правой двери');
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      setPlayerPosition('center');
      setMessage('Возвращается в центр');
    } else if (e.key === 'Space') {
      if (playerPosition === 'left') {
        setDoorsClosed(prev => ({ ...prev, left: !prev.left }));
        setMessage(doorsClosed.left ? 'Левая дверь открыта' : 'Левая дверь закрыта!');
        // Monster goes away when door is closed
        if (doorsClosed.left) {
          setMonsters(prev => ({ ...prev, doorLeft: false }));
        }
      } else if (playerPosition === 'right') {
        setDoorsClosed(prev => ({ ...prev, right: !prev.right }));
        setMessage(doorsClosed.right ? 'Правая дверь открыта' : 'Правая дверь закрыта!');
        if (doorsClosed.right) {
          setMonsters(prev => ({ ...prev, doorRight: false }));
        }
      } else {
        setCabinetOpen(prev => !prev);
        setMessage(cabinetOpen ? 'Шкаф закрыт' : 'Шкаф открыт');
      }
    } else if (e.key === 'KeyF') {
      setFlashlight(prev => !prev);
      setMessage(flashlight ? 'Фонарик выключен' : 'Фонарик включен!');
    }
  }, [playerPosition, doorsClosed, cabinetOpen, monsterAlert]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const restartGame = () => {
    setGameState('playing');
    setTimeLeft(300);
    setMonsters({ doorLeft: false, doorRight: false, cabinet: false, visible: false });
    setFlashlight(false);
    setDoorsClosed({ left: false, right: false });
    setCabinetOpen(false);
    setPlayerPosition('center');
    setMonsterAlert(false);
    setMessage('');
    setGameStarted(true);
  };

  // Start screen - shown before game begins
  if (!gameStarted) {
    return (
      <>
        <style>{`
          .start-screen { display: flex; flex-direction: column; align-items: center; justify-content: center; min-height: 100vh; background: linear-gradient(to bottom, #0a0a0a, #1a0a0a); color: white; font-family: 'Courier New', monospace; text-align: center; }
          .start-screen h1 { font-size: 48px; color: #ff3333; text-shadow: 0 0 20px #ff0000; margin-bottom: 20px; }
          .start-screen p { font-size: 20px; margin: 10px 0; color: #aaa; }
          .start-btn { padding: 20px 40px; font-size: 24px; background: #3a2a2a; color: white; border: 3px solid #ff6600; cursor: pointer; margin-top: 30px; font-family: 'Courier New', monospace; transition: all 0.3s; }
          .start-btn:hover { background: #5a3a2a; box-shadow: 0 0 20px #ff6600; }
        `}</style>
        <div className="start-screen">
          <h1>🏚️ Хоррор Игра</h1>
          <p>Выживите 5 минут в детской комнате</p>
          <p>Монстры появляются в дверях и шкафу</p>
          <p>Используйте фонарик чтобы увидеть монстров!</p>
          <button className="start-btn" onClick={() => setGameStarted(true)}>Начать игру</button>
        </div>
      </>
    );
  }

  return (
    <div className="game-container">
      {gameState === 'playing' && (
        <>
          {/* Timer display */}
          <div className="timer">{formatTime(timeLeft)}</div>

          {/* Message display */}
          {message && <div className="message">{message}</div>}

          {/* Monster alert */}
          {monsterAlert && <div className="monster-alert">⚠️ ОН ЗДЕСЬ! ⚠️</div>}

          {/* Room scene */}
          <div className="room">
            {/* Lamp light effect */}
            <div className={`lamp ${flashlight ? 'on' : ''}`}></div>

            {/* Left door */}
            <div className={`door left-door ${doorsClosed.left ? 'closed' : ''} ${playerPosition === 'left' ? 'focused' : ''}`} onClick={() => setPlayerPosition('left')}>
              {flashlight && monsters.doorLeft && !doorsClosed.left && (
                <div className="monster">👹</div>
              )}
              <div className="door-frame"></div>
            </div>

            {/* Right door */}
            <div className={`door right-door ${doorsClosed.right ? 'closed' : ''} ${playerPosition === 'right' ? 'focused' : ''}`} onClick={() => setPlayerPosition('right')}>
              {flashlight && monsters.doorRight && !doorsClosed.right && (
                <div className="monster">👹</div>
              )}
              <div className="door-frame"></div>
            </div>

            {/* Cabinet */}
            <div className={`cabinet ${cabinetOpen ? 'open' : ''} ${playerPosition === 'center' ? 'focused' : ''}`} onClick={() => setPlayerPosition('center')}>
              {flashlight && monsters.cabinet && cabinetOpen && (
                <div className="monster">👹</div>
              )}
              <div className="cabinet-doors"></div>
            </div>

            {/* Player indicator */}
            <div className={`player ${playerPosition}`}></div>
          </div>

          {/* Action buttons */}
          <div className="action-buttons">
            {playerPosition === 'left' && (
              <>
                <button className="action-btn flashlight-btn" onClick={() => {
                  setFlashlight(prev => !prev);
                  setMessage(flashlight ? 'Фонарик выключен' : 'Фонарик включен!');
                }}>
                  🔦 Фонарик
                </button>
                <button className="action-btn door-btn" onClick={() => {
                  if (!doorsClosed.left) {
                    setSingleDoorClosed('left');
                    setMessage('Левая дверь закрыта!');
                    setMonsters(prev => ({ ...prev, doorLeft: false }));
                  } else {
                    setMessage('Дверь автоматически откроется когда вы отойдете');
                  }
                }}>
                  {doorsClosed.left ? '🚪 Открыть дверь' : '🔒 Закрыть дверь'}
                </button>
              </>
            )}
            {playerPosition === 'right' && (
              <>
                <button className="action-btn flashlight-btn" onClick={() => {
                  setFlashlight(prev => !prev);
                  setMessage(flashlight ? 'Фонарик выключен' : 'Фонарик включен!');
                }}>
                  🔦 Фонарик
                </button>
                <button className="action-btn door-btn" onClick={() => {
                  if (!doorsClosed.right) {
                    setSingleDoorClosed('right');
                    setMessage('Правая дверь закрыта!');
                    setMonsters(prev => ({ ...prev, doorRight: false }));
                  } else {
                    setMessage('Дверь автоматически откроется когда вы отойдете');
                  }
                }}>
                  {doorsClosed.right ? '🚪 Открыть дверь' : '🔒 Закрыть дверь'}
                </button>
              </>
            )}
            {playerPosition === 'center' && (
              <>
                <button className="action-btn flashlight-btn" onClick={() => {
                  setFlashlight(prev => !prev);
                  setMessage(flashlight ? 'Фонарик выключен' : 'Фонарик включен!');
                }}>
                  🔦 Фонарик
                </button>
                <button className="action-btn cabinet-btn" onClick={() => {
                  setCabinetOpen(prev => !prev);
                  setMessage(cabinetOpen ? 'Шкаф закрыт' : 'Шкаф открыт');
                }}>
                  {cabinetOpen ? '🚪 Закрыть шкаф' : '📦 Открыть шкаф'}
                </button>
              </>
            )}
          </div>

          {/* Controls hint */}
          <div className="controls">
            ← → : Перемещение | ↑ ↓ : Центр | Кнопки внизу экрана
          </div>
        </>
      )}

      {gameState === 'gameover' && (
        <div className="game-over">
          <h1>СКРАЙМЕР!</h1>
          <p>Вы не выдержали страх...</p>
          <button onClick={restartGame}>Начать заново</button>
        </div>
      )}

      {gameState === 'win' && (
        <div className="game-win">
          <h1>ВЫ ВЫЖИЛИ!</h1>
          <p>5 минут прошли. Вы победили страх.</p>
          <button onClick={restartGame}>Играть снова</button>
        </div>
      )}
    </div>
  );
}