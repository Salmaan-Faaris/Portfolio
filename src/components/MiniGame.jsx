import { useEffect, useReducer, useRef } from 'react';
import { FiAward, FiClock, FiPlay, FiRefreshCw } from 'react-icons/fi';
import { gameReducer, nextCell, ROUND_SECONDS, SPARK_LIFETIME_MS } from '../lib/sparkGame';

function initialState() {
  let best = 0;
  try {
    const stored = Number(localStorage.getItem('portfolio-spark-best'));
    if (Number.isFinite(stored) && stored >= 0) best = Math.floor(stored);
  } catch { /* The game works without storage. */ }
  return { phase: 'idle', score: 0, remaining: ROUND_SECONDS, cell: 4, sequence: 0, best, hitCell: null, newBest: false };
}

export default function MiniGame() {
  const [state, dispatch] = useReducer(gameReducer, undefined, initialState);
  const deadline = useRef(0);
  const cells = useRef([]);
  const board = useRef(null);
  const startButton = useRef(null);
  const focusOnStart = useRef(false);
  const returnFocus = useRef(false);
  const playing = state.phase === 'playing';

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      const remaining = Math.ceil((deadline.current - performance.now()) / 1000);
      if (remaining <= 0) returnFocus.current = board.current?.contains(document.activeElement);
      dispatch({ type: 'tick', remaining });
    }, 100);
    return () => clearInterval(timer);
  }, [playing]);

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => dispatch({ type: 'move', sequence: state.sequence, next: nextCell(state.cell) }), SPARK_LIFETIME_MS);
    return () => clearTimeout(timer);
  }, [playing, state.cell, state.sequence]);

  useEffect(() => {
    if (playing && (focusOnStart.current || board.current?.contains(document.activeElement))) {
      cells.current[state.cell]?.focus({ preventScroll: true }); focusOnStart.current = false;
    }
  }, [playing, state.cell]);

  useEffect(() => {
    if (state.phase !== 'done') return;
    if (returnFocus.current) { startButton.current?.focus({ preventScroll: true }); returnFocus.current = false; }
    try { localStorage.setItem('portfolio-spark-best', String(state.best)); } catch { /* Best score is optional. */ }
  }, [state.phase, state.best]);

  const start = () => {
    deadline.current = performance.now() + ROUND_SECONDS * 1000;
    focusOnStart.current = true;
    dispatch({ type: 'start', cell: nextCell(state.cell) });
  };
  const catchSpark = (cell, eventTime) => {
    if (eventTime >= deadline.current) { returnFocus.current = board.current?.contains(document.activeElement); dispatch({ type: 'tick', remaining: 0 }); return; }
    dispatch({ type: 'catch', cell, next: nextCell(cell) });
  };
  const keyboard = event => {
    if (!playing || event.repeat || event.altKey || event.ctrlKey || event.metaKey || !/^[1-9]$/.test(event.key)) return;
    event.preventDefault(); catchSpark(Number(event.key) - 1, event.timeStamp);
  };

  return <section id="play" className="section container game-section" aria-labelledby="game-title">
    <div className="section-heading"><div><p className="eyebrow">A LITTLE PLAY BREAK</p><h2 id="game-title">Catch a spark<span>.</span><br />Keep the curiosity.</h2></div><p>A tiny detour from the serious stuff. Twenty seconds, a few glowing stars, and absolutely no pressure.</p></div>
    <div className="game-shell">
      <div className="game-intro"><span className="game-symbol" aria-hidden="true">✦</span><span className="game-kicker">SMALL GAME. GOOD ENERGY.</span><h3>A little joy, <br />one spark at a time.</h3><p>Tap the glowing spark before it hops away. Catch as many as you can in 20 seconds.</p><ul className="game-instructions"><li>Tap or click the bright star</li><li>Missed one? No penalty. Keep going.</li><li>Keyboard: keys 1–9, or Enter on the spark</li></ul><div className="game-personal-best"><FiAward /><span>Your best <strong>{state.best}</strong></span></div><p className="game-local-note">Just for fun. Your best stays in this browser.</p></div>
      <div className="game-panel">
        <div className="game-stats"><div><span>SPARKS</span><strong aria-live="polite" aria-atomic="true">{state.score}</strong></div><div className={state.remaining <= 5 && playing ? 'game-time is-low' : 'game-time'}><span><FiClock /> SECONDS</span><strong>{state.remaining}<small> / {ROUND_SECONDS}</small></strong></div></div>
        <div ref={board} className={`spark-board game-${state.phase}`} role="group" aria-label="Catch the Spark playfield" aria-describedby="game-help" onKeyDown={keyboard}>
          <svg className="game-constellation" viewBox="0 0 300 300" aria-hidden="true"><path d="M50 50 150 150 250 50M50 150 150 50 250 150 150 250 50 150M50 250 150 150 250 250" /></svg>
          {Array.from({ length: 9 }, (_, cell) => <button key={cell} ref={element => { cells.current[cell] = element; }} className={`spark-cell ${cell === state.cell ? 'has-spark' : ''}`} type="button" aria-label={cell === state.cell && playing ? `Catch spark in cell ${cell + 1}` : `Empty cell ${cell + 1}`} tabIndex={playing && cell === state.cell ? 0 : -1} disabled={!playing} onClick={event => catchSpark(cell, event.timeStamp)}><span className="cell-number" aria-hidden="true">{cell + 1}</span><span key={cell === state.cell ? state.sequence : 'empty'} className="cell-star" aria-hidden="true">{cell === state.cell ? '✦' : '·'}</span></button>)}
          {playing && state.hitCell !== null && <span key={state.sequence} className="spark-caught" style={{ left: `${(state.hitCell % 3 + .5) / 3 * 100}%`, top: `${(Math.floor(state.hitCell / 3) + .5) / 3 * 100}%` }} aria-hidden="true">+1 ✧</span>}
          {!playing && <div className="game-overlay"><span className="overlay-star" aria-hidden="true">✦</span>{state.phase === 'done' && <h4>{state.score} {state.score === 1 ? 'spark' : 'sparks'}</h4>}<button ref={startButton} className="btn-primary game-start" onClick={start}>{state.phase === 'done' ? <FiRefreshCw /> : <FiPlay />}{state.phase === 'done' ? 'Play again' : 'Start playing'}</button></div>}
        </div>
        <div className="game-timer-bar" aria-hidden="true"><span style={{ transform: `scaleX(${state.remaining / ROUND_SECONDS})` }} /></div>
        <p id="game-help" className="sr-only">Tap or click the bright spark. Keyboard: press the matching number from 1 to 9, or Enter on the focused spark.</p>
        {playing && <div className="game-bottom"><button className="text-button" onClick={() => { returnFocus.current = true; dispatch({ type: 'finish' }); }}>End round</button></div>}
        <span className="sr-only" role="status">{state.phase === 'done' ? `Round finished. ${state.score} sparks caught. ${state.newBest ? 'New personal best.' : ''}` : ''}</span>
      </div>
    </div>
  </section>;
}
