import { useMemo, useState } from 'react';
import { caseOne } from '../data/caseOne';
import type { AppName, CaseConclusion, Clue, GameState } from '../types/game';

const initialState: GameState = {
  activeApp: 'home',
  discoveredClueIds: [],
  unlockedFileIds: [],
  finished: false,
};

export function useGameState() {
  const [state, setState] = useState<GameState>(initialState);

  const discoveredClues = useMemo(
    () =>
      state.discoveredClueIds
        .map((id) => caseOne.clues.find((clue) => clue.id === id))
        .filter((clue): clue is Clue => Boolean(clue)),
    [state.discoveredClueIds],
  );

  const progress = Math.round((state.discoveredClueIds.length / caseOne.clues.length) * 100);

  const openApp = (app: AppName) => {
    setState((current) => ({ ...current, activeApp: app }));
  };

  const goHome = () => {
    setState((current) => ({ ...current, activeApp: 'home' }));
  };

  const discoverClue = (clueId?: string) => {
    if (!clueId) return;
    setState((current) => {
      if (current.discoveredClueIds.includes(clueId)) return current;
      return { ...current, discoveredClueIds: [...current.discoveredClueIds, clueId] };
    });
  };

  const unlockFile = (fileId: string) => {
    setState((current) => {
      if (current.unlockedFileIds.includes(fileId)) return current;
      return { ...current, unlockedFileIds: [...current.unlockedFileIds, fileId] };
    });
  };

  const finishCase = (conclusionId: CaseConclusion['id']) => {
    setState((current) => ({
      ...current,
      selectedConclusionId: conclusionId,
      finished: true,
    }));
  };

  const restart = () => {
    setState(initialState);
  };

  return {
    caseData: caseOne,
    state,
    discoveredClues,
    progress,
    openApp,
    goHome,
    discoverClue,
    unlockFile,
    finishCase,
    restart,
  };
}
