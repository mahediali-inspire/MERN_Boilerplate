// `npm run build` builds the client into client/dist.
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const result = spawnSync("npm", ["run", "build"], { cwd: path.join(root, "client"), stdio: "inherit", shell: true });

process.exit(result.status ?? 1);
