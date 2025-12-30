import { useSearch } from "../contexts/Search";
import { PageLoader } from "./PageLoader";

export const SearchResults = () => {
  const { searchResults, isSearching } = useSearch();

  return (
    <div className="h-full p-6 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {isSearching && <PageLoader />}
        {searchResults.length === 0 && (
          <p className="text-gray-500 text-center py-8">
            No apps found matching your search.
          </p>
        )}
        {searchResults.length > 0 && (
          <div className="grid grid-cols-1 gap-6">
            {searchResults.map((app) => (
              <div className="max-w-2xl mb-6">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 mt-1">
                    <img
                      src={app.icon || "./assets/logo.png"}
                      alt={`${app.name} icon`}
                      className="w-6 h-6 rounded object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <a
                        onClick={() => {}}
                        className="text-blue-600 hover:underline text-lg font-medium leading-6 cursor-pointer"
                      >
                        {app.name}
                      </a>
                      <span className="text-gray-500 text-sm">•</span>
                      <span className="text-green-700 text-sm font-medium">
                        {app.type}
                      </span>
                    </div>
                    <div className="text-sm text-green-600 mb-1">
                      {app.url || ""}
                    </div>
                    <p
                      className="text-sm text-gray-600 leading-5"
                      x-text="app.description || 'No description available'"
                    ></p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
