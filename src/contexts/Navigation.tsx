import { createContext } from "preact";
import { useCallback, useContext, useState } from "preact/hooks";

interface NavigationContextType {
  currentPath: string;
  navigate: (path: string) => void;
}

const NavigationContext = createContext<NavigationContextType | null>(null);

export const NavigationProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [currentPath, setCurrentPath] = useState<string>("/");

  const navigate = useCallback((path: string) => {
    setCurrentPath(path);
  }, []);

  return (
    // @ts-ignore
    <NavigationContext.Provider value={{ currentPath, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
};

export const useNavigation = () => {
  const context = useContext(NavigationContext);
  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }
  return context;
};
