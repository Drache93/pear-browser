import { useCallback, useState } from "preact/hooks";
import { useHistory } from "../contexts/History";
import { useSearch } from "../contexts/Search";

export function Header() {
  const {
    history,
    canGoBack,
    canGoForward,
    openApp,
    setOpenHistory,
    openHistory,
  } = useHistory();
  const { search, setSearchValue, searchValue } = useSearch();

  const handleResetSearch = useCallback(() => {
    setSearchValue("");
  }, []);

  return (
    <div className="flex flex-wrap items-center gap-4 py-2 px-2">
      <div className="flex items-center z-10 gap-2">
        <button
          onClick={() => history.back()}
          className="p-2 rounded-full bg-secondary hover:bg-secondary/70 text-accent-foreground transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          title="Go Back"
          disabled={!canGoBack}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 19l-7-7 7-7"
            ></path>
          </svg>
        </button>
        <button
          onClick={() => history.forward()}
          className="p-2 rounded-full bg-secondary hover:bg-secondary/70 text-accent-foreground transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          title="Go Forward"
          disabled={!canGoForward}
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M9 5l7 7-7 7"
            ></path>
          </svg>
        </button>
      </div>

      <div className="order-1 flex-[1_0_100%] md:flex-1 md:order-none md:inset-0 md:flex md:items-center md:justify-center md:pointer-events-none">
        <div className="w-full max-w-xl px-4 md:pointer-events-auto">
          <form onSubmit={search} className="relative flex items-center gap-2">
            <img
              src="../assets/logo.png"
              alt="Pear Logo"
              className="w-4 h-4 m-2"
            />
            <input
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              name="search"
              type="text"
              placeholder={openApp ? openApp.url : "Quick search..."}
              className="flex-1 h-8 rounded-full px-3 py-1 text-sm border border-input focus:outline-none focus:ring-1 focus:ring-ring focus:border-transparent transition bg-card text-card-foreground"
            />
            <button
              onClick={handleResetSearch}
              type="button"
              className="p-2 rounded-full bg-secondary hover:bg-secondary/70 text-accent-foreground transition-colors cursor-pointer"
              title="Home"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                ></path>
              </svg>
            </button>
          </form>
        </div>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        {openApp && (
          <div className="flex items-center gap-2">
            <img
              src={openApp?.icon || "../assets/logo.png"}
              alt={openApp?.name + " icon"}
              className="w-6 h-6 rounded object-cover"
            />
            <div className="min-w-0 flex-1">
              <div className="text-sm font-medium text-foreground truncate max-w-32">
                {openApp?.name || "Unknown App"}
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setOpenHistory(true)}
          className="p-2 rounded-full bg-secondary hover:bg-secondary/70 text-accent-foreground transition-colors cursor-pointer"
          title="History"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
            ></path>
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
            ></path>
          </svg>
        </button>
      </div>
    </div>
  );
}
