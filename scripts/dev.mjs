// `npm run dev` in the root starts the server and the client together; Ctrl+C stops both.
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const run = (name, folder) =>
  spawn("npm", ["run", "dev"], { cwd: path.join(root, folder), stdio: "inherit", shell: true, env: process.env })
    .on("exit", (code) => {
      console.log(`[${name}] stopped (${code})`);
      process.exit(code ?? 0);
    });

const children = [run("server", "server"), run("client", "client")];

for (const signal of ["SIGINT", "SIGTERM"]) {
  process.on(signal, () => children.forEach((child) => child.kill()));
}
