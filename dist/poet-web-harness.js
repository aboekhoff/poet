import { init } from "/js/libpoet.js"

const poetCache = new Map();

const consoleBuffer = [];

function write1(ch) {
  if (ch === "\n") {
    console.log(consoleBuffer.join(""));
    consoleBuffer.length = 0;
  } else {
    consoleBuffer.push(ch);
  }
}

function writeToConsoleBuffer(data) {
  const str = '' + data; // make sure it's a string so we don't crash
  for (let i = 0; i < str.length; i++) {
    write1(str[i]);
  }
}

function loadPoetFile(name) {
  // console.log("loadPoetFile: " + name);

  if (!poetCache.has(name)) {
    // console.log('fetching ' + name + ".poet");
    const promise = fetch("/" + name + ".poet")
      .then(res => res.text())
      .then(txt => poetCache.set(name, txt));
    throw promise;
  }

  return poetCache.get(name);
}

function loadResource(name) {
  throw Error('synchronous load resource not available on web');
}

function poetWebHarnessMain() {
  const RT = window.RT = {
    'poet::EOL': '/',
    'poet::*out*': writeToConsoleBuffer,
    __load_poet_file: loadPoetFile,
    __load_resource: loadResource,
    __poet_cache: poetCache,
  }

  init(RT);

  fetch("/poet-dev/main")
    .then(res => res.text())
    .then(txt => boot(txt))
}

async function boot(mainfn) {
  const [mname, _] = mainfn.split("::");

  while (true) {
    try {
      RT["poet/expander/env::clear-all!"]();
      RT.__retrieve_module(mname);
      RT[mainfn]();
      break;
    } catch (e) {
      if (e instanceof Promise) {
        await e;
        continue;
      } else {
        throw e;
      }
    }
  }
}

poetWebHarnessMain();