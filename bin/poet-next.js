#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath, pathToFileURL } from "node:url";
import * as poet from "../dist/libpoet.next.js";
const POET_PATH = path.join(import.meta.dirname, '../poet');

// install require because reasons
import { createRequire } from 'module';
globalThis.require = createRequire(import.meta.url);

const RT = {};

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function initPoet() {
   RT.__poet_home = path.join(__dirname, "..");
   RT['poet::EOL'] = os.EOL;
   RT['poet::*out*'] = function(x) { process.stdout.write(x); }

   RT.__load_path = [
      POET_PATH,
   ];

   RT.__load_resource = function(filename) {
      return fs.readFileSync(filename);
   }

   RT.__load_poet_file = (name) => {
      const triedPaths = [];
      for (const root of RT.__load_path) {
         const file = path.join(root, name + ".poet");
         triedPaths.push(file);
         if (fs.existsSync(file)) {
            return fs.readFileSync(file, 'utf8');
         }
      }

      const msg = `Unable to load resource ${name} at any of\n` + triedPaths.join('\n'); 
      throw Error(msg);
      return null;
   }

   RT.__is_poet_in_poet = true;

   poet.init(RT);
};

// The cli and its own dependencies load before any artifact store is
// installed, so they come from a bundle instead. A poet source newer than the
// bundle wins, so editing the cli needs no promote.
function newestMtime(dir) {
   let newest = 0;
   for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      const m = entry.isDirectory() ? newestMtime(full) : fs.statSync(full).mtimeMs;
      if (m > newest) newest = m;
   }
   return newest;
}

async function initCli(bundleName) {
   const bundle = path.join(import.meta.dirname, '..', 'dist', bundleName);
   if (!fs.existsSync(bundle)) return;
   if (newestMtime(POET_PATH) > fs.statSync(bundle).mtimeMs) return;
   const cli = await import(pathToFileURL(bundle).href);
   cli.init(RT);
}

async function main() {
   initPoet();
   // console.dir(RT, { depth: null });
   await initCli('libpoet-cli.next.js');
   RT.__retrieve_module('poet/cli');
   RT['poet/cli::main'](process.argv);
}

await main();
