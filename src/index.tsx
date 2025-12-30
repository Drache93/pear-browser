/* global Pear */

import { render } from "preact";
import { App } from "./App";
import Corestore from "corestore";
import Hyperswarm from "hyperswarm";
import BlindPeering from "blind-peering";
import Wakeup from "protomux-wakeup";
import b4a from "b4a";

const keyValue = Pear.config.args.find((arg) => arg.startsWith("--key="));

const blindPeers = ["3x4bak4wh5tar1w3ai5h7ixipq8gpagifggag83k1xetjmhqynxo"];
const key: Uint8Array = keyValue
  ? b4a.from(keyValue.split("=")[1], "hex")
  : b4a.from(
      "0d5336f6ce7fa12c717cae34ba7a1e956c98bb971eff6dd6dcf3b2819f0c5a15",
      "hex",
    );

const store = new Corestore(Pear.config.storage);
const swarm = new Hyperswarm();
const wakeup = new Wakeup();
const blind = new BlindPeering(swarm, store, { wakeup, mirrors: blindPeers });

swarm.on("connection", (c) => {
  c.on("close", function () {});
  store.replicate(c);
  wakeup.addStream(c);
});

render(
  <App store={store} swarm={swarm} blind={blind} searchKey={key} />,
  document.querySelector("#root")!,
);
