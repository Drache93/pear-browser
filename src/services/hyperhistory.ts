import ReadyResource from "ready-resource";
import b4a from "b4a";
import Hypercore from "hypercore";
import Corestore from "corestore";
import type { AppData } from "../types/app";

export interface HistoryState {
  url?: string;
  searchQuery?: string;
  openApp?: AppData;
}

export default class History extends ReadyResource {
  #history: Hypercore;
  #key: Uint8Array | string | null = null;
  #currentState: HistoryState | null = null;
  #currentIndex = -1;
  #sessionMinIndex = 0;

  constructor(store: Corestore, key: Uint8Array | string | null = null) {
    super();

    this.#key = key
      ? Buffer.isBuffer(key)
        ? key
        : b4a.from(key, "hex")
      : null;

    this.#history = store.get({
      name: this.#key ? undefined : "history",
      key: this.#key,
      valueEncoding: "json",
    });
  }

  /**
   * Get the length of the history.
   */
  get length() {
    return this.#history.length;
  }

  /**
   * Get the current position in the history.
   */
  get position() {
    return this.#currentIndex;
  }

  /**
   * Get the current state.
   */
  get state() {
    return this.#currentState;
  }

  /**
   * Go to the previous state.
   */
  back() {
    return this.go(-1);
  }

  /**
   * Go to the next state.
   */
  forward() {
    return this.go(1);
  }

  /**
   * Check if the history has a state at the given index.
   * This is useful to check if the history has a state before calling go.
   */
  peek(delta = 0) {
    const index = this.#currentIndex + delta;

    // Trying to go back to initial state
    if (index === this.#sessionMinIndex) {
      return true;
    }

    return index >= this.#sessionMinIndex && index < this.#history.length;
  }

  /**
   * Go to the given index.
   */
  async go(delta = 0) {
    if (!this.peek(delta)) {
      return this.#currentState;
    }

    const index = this.#currentIndex + delta;

    if (index === this.#sessionMinIndex) {
      this.#currentState = null;
    } else {
      this.#currentState = await this.#history.get(index);
    }

    this.#currentIndex = index;

    this.emit("popState", this.#currentState);

    return this.#currentState;
  }

  /**
   * Push a new state onto the history stack.
   */
  async pushState(state: HistoryState) {
    // If we're not at the tip, truncate the history
    if (this.#currentIndex !== this.#history.length - 1) {
      await this.#history.truncate(this.#currentIndex + 1);
    }

    const { length } = await this.#history.append(state);
    this.#currentState = state;
    this.#currentIndex = length - 1;

    this.emit("popState", state);
  }

  async list() {
    const stream = this.#history.createReadStream<HistoryState>();
    const states: HistoryState[] = [];

    for await (const state of stream) {
      states.push(state);
    }
    return states;
  }

  /**
   * Clear all history entries.
   */
  async clear() {
    await this.#history.truncate(0);
    this.#currentState = null;
    this.#currentIndex = -1;
    this.#sessionMinIndex = 0;
    this.emit("popState", null);
  }

  async _open() {
    await this.#history.ready();

    // TODO: fix going back in time
    this.#sessionMinIndex = this.#history.length - 1;
    this.#currentIndex = this.#history.length - 1;
  }

  async _close() {
    await this.#history.close();
  }
}
