export const ROUND_SECONDS = 20;
export const SPARK_LIFETIME_MS = 500;

export function nextCell(previous, random = Math.random()) {
  const offset = 1 + Math.min(7, Math.floor(random * 8));
  return (previous + offset) % 9;
}

export function gameReducer(state, action) {
  switch (action.type) {
    case 'start':
      return { ...state, phase: 'playing', score: 0, remaining: ROUND_SECONDS, cell: action.cell, sequence: 0, hitCell: null, newBest: false };
    case 'catch':
      if (state.phase !== 'playing' || state.cell !== action.cell) return state;
      return { ...state, score: state.score + 1, cell: action.next, sequence: state.sequence + 1, hitCell: action.cell };
    case 'move':
      if (state.phase !== 'playing' || state.sequence !== action.sequence) return state;
      return { ...state, cell: action.next, sequence: state.sequence + 1 };
    case 'tick':
      if (state.phase !== 'playing') return state;
      if (action.remaining <= 0) return { ...state, phase: 'done', remaining: 0, best: Math.max(state.best, state.score), newBest: state.score > state.best, hitCell: null };
      return action.remaining === state.remaining ? state : { ...state, remaining: action.remaining };
    case 'finish':
      if (state.phase !== 'playing') return state;
      return { ...state, phase: 'done', best: Math.max(state.best, state.score), newBest: state.score > state.best, hitCell: null };
    default:
      return state;
  }
}
