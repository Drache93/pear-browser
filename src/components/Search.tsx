import { useSearch } from "../contexts/Search";

export const Search = () => {
  const { search, searchValue, setSearchValue } = useSearch();

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <img
        src="../assets/logo.png"
        alt="Pear Logo"
        className="w-64 h-64 mb-8"
      />
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        Search your peers for P2P apps
      </h2>
      <p className="text-gray-500 text-center max-w-md mb-8">
        Find and discover P2P applications in your network.
      </p>

      <div className="w-full max-w-2xl px-4 mb-32">
        <form onSubmit={search} className="relative">
          <input
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            name="search"
            type="text"
            placeholder="Search for P2P apps..."
            className="w-full h-14 rounded-full px-6 py-4 text-lg border-2 border-input focus:outline-none focus:ring-4 focus:ring-ring/20 focus:border-ring transition-all bg-card text-card-foreground"
          />
          <button
            type="submit"
            className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 text-muted-foreground hover:text-foreground transition-colors bg-card rounded-full hover:bg-muted cursor-pointer"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              ></path>
            </svg>
          </button>
        </form>
      </div>
    </div>
  );
};
