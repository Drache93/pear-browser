/* global Pear */
import type Corestore from "corestore";
import { createContext } from "preact";
import { useRef, useEffect, useState, useContext } from "preact/hooks";
import History, { HistoryState } from "../services/hyperhistory";
import type { AppData } from "../types/app";

interface HistoryContextType {
  history: History;
  isLoading: boolean;
  canGoBack: boolean;
  canGoForward: boolean;
  openApp?: AppData;
  openHistory: boolean;
  setOpenHistory: React.Dispatch<React.SetStateAction<boolean>>;
}

export interface HistoryProviderProps {
  children: React.ReactNode;
  store: Corestore;
}

const HistoryContext = createContext<HistoryContextType | null>(null);

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error("useHistory must be used within a HistoryProvider");
  }

  return context;
};

export const HistoryProvider = ({ children, store }: HistoryProviderProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const historyRef = useRef(new History(store));
  const [canGoBack, setCanGoBack] = useState(false);
  const [canGoForward, setCanGoForward] = useState(false);
  const [openApp, setOpenApp] = useState<HistoryState["openApp"] | undefined>(
    undefined,
  );
  const [openHistory, setOpenHistory] = useState<boolean>(false);

  useEffect(() => {
    async function init() {
      await historyRef.current.ready();

      Pear.teardown(async () => {
        await historyRef.current.close();
      });

      const handlePop = () => {
        console.log("popState");

        setCanGoBack(historyRef.current.peek(-1));
        setCanGoForward(historyRef.current.peek(1));
        setOpenApp(historyRef.current.state?.openApp);
      };

      historyRef.current.on("popState", handlePop);

      setIsLoading(false);
    }

    init();

    return () => {
      historyRef.current.removeAllListeners("popState");
    };
  }, [historyRef]);

  return (
    // @ts-ignore
    <HistoryContext.Provider
      value={{
        history: historyRef.current,
        isLoading,
        canGoBack,
        canGoForward,
        openApp,
        openHistory,
        setOpenHistory,
      }}
    >
      {children}
    </HistoryContext.Provider>
  );
};
