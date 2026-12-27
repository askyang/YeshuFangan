import React, { createContext, useContext } from 'react';

export type DeckEdition = 'xiongan' | 'chongqing';

interface DeckEditionContextValue {
  edition: DeckEdition;
  isXiongan: boolean;
  isChongqing: boolean;
  setEdition: (edition: DeckEdition) => void;
}

const DeckEditionContext = createContext<DeckEditionContextValue>({
  edition: 'xiongan',
  isXiongan: true,
  isChongqing: false,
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
        isXiongan: edition === 'xiongan',
        isChongqing: edition === 'chongqing',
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
