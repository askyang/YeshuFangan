import React, { createContext, useContext } from 'react';

export type DeckEdition = 'xiongan' | 'xiongan-exec' | 'chongqing' | 'university';

interface DeckEditionContextValue {
  edition: DeckEdition;
  /** True for Xiong'an Standard (full & concise) and Xiong'an University editions (inherits Xiong'an regional copy) */
  isXiongan: boolean;
  /** True ONLY for the concise, back-row-legible Xiong'an Executive edition ('xiongan-exec') */
  isXionganExec: boolean;
  isChongqing: boolean;
  isUniversity: boolean;
  setEdition: (edition: DeckEdition) => void;
}

const DeckEditionContext = createContext<DeckEditionContextValue>({
  edition: 'xiongan',
  isXiongan: true,
  isXionganExec: false,
  isChongqing: false,
  isUniversity: false,
  setEdition: () => {},
});

export const DeckEditionProvider: React.FC<{
  edition: DeckEdition;
  setEdition: (edition: DeckEdition) => void;
  children: React.ReactNode;
}> = ({ edition, setEdition, children }) => {
  return (
    <DeckEditionContext.Provider
      value={{
        edition,
        isXiongan: edition !== 'chongqing',
        isXionganExec: edition === 'xiongan-exec',
        isChongqing: edition === 'chongqing',
        isUniversity: edition === 'university',
        setEdition,
      }}
    >
      {children}
    </DeckEditionContext.Provider>
  );
};

export function useDeckEdition(): DeckEditionContextValue {
  return useContext(DeckEditionContext);
}
