import { Home } from "./pages/Home";
import { Search } from "./pages/Search";
import { useNavigation } from "./contexts/Navigation";
import { useHistory } from "./contexts/History";
import { useSearch } from "./contexts/Search";
import { PageLoader } from "./components/PageLoader";

export const Navigation = () => {
  const { currentPath } = useNavigation();
  const { isLoading: isHistoryLoading } = useHistory();
  const { isLoading: isNavigationLoading } = useSearch();

  if (isHistoryLoading || isNavigationLoading) {
    return (
      <div className="flex-1">
        <PageLoader />
      </div>
    );
  }

  return (
    <div className="flex-1">
      {currentPath === "/" ? <Home /> : null}
      {currentPath === "/search" ? <Search /> : null}
    </div>
  );
};
