import type Corestore from "corestore";
import type Hyperswarm from "hyperswarm";
import type BlindPeering from "blind-peering";
import { createContext } from "preact";
import {
  useRef,
  useEffect,
  useState,
  useContext,
  useCallback,
} from "preact/hooks";
import SchemaScheets from "schema-sheets";
import { useHistory } from "./History";
import type { AppData } from "../types/app";
import { useNavigation } from "./Navigation";

interface SearchContextType {
  searchValue: string;
  setSearchValue: React.Dispatch<React.SetStateAction<string>>;
  search: (e: React.FormEvent<HTMLFormElement>) => Promise<void>;
  isSearching: boolean;
  searchResults: AppData[];
  isLoading: boolean;
}

export interface SearchProviderProps {
  children: React.ReactNode;
  store: Corestore;
  swarm: Hyperswarm;
  blind: BlindPeering;
  sheetsKey?: Uint8Array;
}

const SearchContext = createContext<SearchContextType | null>(null);

export const useSearch = () => {
  const context = useContext(SearchContext);
  if (!context) {
    throw new Error("useSettings must be used within a SettingsProvider");
  }

  return context;
};

export const SearchProvider = ({
  children,
  store,
  swarm,
  sheetsKey,
}: SearchProviderProps) => {
  const { history } = useHistory();
  const { navigate } = useNavigation();
  const searchRef = useRef(new SchemaScheets(store, sheetsKey));

  const [isLoading, setIsLoading] = useState(true);
  const [searchValue, setSearchValue] = useState<string>("");
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const schemasRef = useRef<Record<string, string>>({});

  useEffect(() => {
    async function init() {
      await searchRef.current.ready();

      console.log("SearchProvider initialized");

      swarm.join(searchRef.current.base.discoveryKey as Uint8Array);

      // TODO: blind

      Pear.teardown(async () => {
        await searchRef.current.close();
      });

      const schemas = await searchRef.current.listSchemas().then((schemas) =>
        schemas.reduce((acc, schema) => {
          acc[schema.name] = schema.schemaId;
          return acc;
        }, {}),
      );

      schemasRef.current = schemas;

      setIsLoading(false);
    }

    init();
  }, [searchRef]);

  const search = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();

      if (!searchValue.trim() || isLoading) {
        return;
      }

      navigate("/search");

      setIsSearching(true);

      await history.pushState({
        searchQuery: searchValue,
      });

      const apps = await searchRef.current?.list(schemasRef.current.apps, {
        query: `[?name = '${searchValue}']`,
      });

      console.log(apps);

      setSearchResults(apps.map((app) => app.json));

      setIsSearching(false);
    },
    [searchValue],
  );

  return (
    // @ts-ignore
    <SearchContext.Provider
      value={{
        search,
        searchValue,
        setSearchValue,
        isSearching,
        isLoading,
        searchResults,
      }}
    >
      {children}
    </SearchContext.Provider>
  );
};
