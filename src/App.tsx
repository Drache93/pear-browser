import type Corestore from "corestore";
import type Hyperswarm from "hyperswarm";
import type BlindPeering from "blind-peering";
import { Header } from "./components/Header";
import { TitleBar } from "./components/TopBar";
import { HistoryProvider } from "./contexts/History";
import { SearchProvider } from "./contexts/Search";
import { NavigationProvider } from "./contexts/Navigation";
import { Navigation } from "./Navigation";

export interface AppProps {
  store: Corestore;
  swarm: Hyperswarm;
  blind: BlindPeering;
  searchKey: Uint8Array;
}

export const App = ({ store, swarm, blind, searchKey }: AppProps) => {
  return (
    <NavigationProvider>
      <HistoryProvider store={store}>
        <SearchProvider
          swarm={swarm}
          store={store}
          blind={blind}
          sheetsKey={searchKey}
        >
          <TitleBar />
          <main className="flex flex-col h-screen justify-start pt-8 bg-white text-foreground">
            <Header />
            <Navigation />
          </main>
        </SearchProvider>
      </HistoryProvider>
    </NavigationProvider>
  );
};
