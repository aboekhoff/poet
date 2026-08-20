#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";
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

function main() {
   initPoet();
   // console.dir(RT, { depth: null });
   RT.__load_module('poet/cli');
   RT['poet/cli::main'](process.argv);
}

main();