import net from "node:net";

export let seen = "";

export function startSpy(from, to) {
  return net.createServer((c) => {
    const up = net.connect(to);
    c.on("data", (d) => {
      seen += d.toString("latin1");
      up.write(d);
    });
    up.pipe(c);
  }).listen(from);
}
