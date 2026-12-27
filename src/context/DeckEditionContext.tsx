import React, { createContext, useContext } from 'react';

export type DeckEdition = 'xiongan' | 'chongqing' | 'university';

interface DeckEditionContextValue {
  edition: DeckEdition;
  /** True for Xiong'an Standard and Xiong'an University editions (inherits Xiong'an baseline) */
  isXiongan: boolean;
  isChongqing: boolean;
  isUniversity: boolean;
  setEdition: (edition: DeckEdition) => void;
}

const DeckEditionContext = createContext<DeckEditionContextValue>({
  edition: 'xiongan',
  isXiongan: true,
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
