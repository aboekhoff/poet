export const init = function(RT) {
// begin poet
(function init(RT) {
if (RT.__modules) { RT.__modules['poet'].ready = true; }

  RT["__truthy"] = Function("x", "return (x !== false) && (x != null)");
  if (RT.__truthy(RT["__bootstrapped"])) {
  } else {
    RT["__macros"] = Object();
    RT["__modules"] = Object();
    RT["__ensure_module"] = Function("\r\n        return function(RT) {\r\n          return function(name) {\r\n            if (!RT.__modules[name]) {\r\n              RT.__modules[name] = {\r\n                name: name,\r\n                definitions: new Set(),\r\n                imports: new Map(),\r\n              };\r\n            };\r\n            return RT.__modules[name]; \r\n          };\r\n        };\r\n      ")()(RT);
    RT["__def"] = Function("\r\n      return function(RT) {\r\n        return function(qname, value) {\r\n          const pair = qname.split('::');\r\n          const mname = pair[0];\r\n          const name = pair[1];\r\n          RT[qname] = value;\r\n          RT.__ensure_module(mname);\r\n          RT.__modules[mname].definitions.add(name);\r\n          return value;\r\n        }\r\n      }\r\n    ")()(RT);
    RT["__defmacro"] = Function("\r\n      return function(RT) {\r\n        return function(qname, thunk) {\r\n          const pair = qname.split('::');\r\n          const mname = pair[0];\r\n          const name = pair[1];\r\n          RT.__ensure_module(mname);\r\n          RT.__modules[mname].definitions.add(name);\r\n          RT.__macros[qname] = {\r\n            thunk: thunk,\r\n            resolved: false,\r\n            value: null,\r\n            getValue: function() {\r\n              if (!this.resolved) {\r\n                this.value = this.thunk();\r\n                this.thunk = null;\r\n                this.resolved = true;\r\n              }\r\n              return this.value;\r\n            }\r\n          };\r\n          return RT.__macros[qname];\r\n        }\r\n      }\r\n  ")()(RT);
    RT["__ensure_module"]("poet");
    RT["__modules"]["poet"]["ready"] = true;
  };
  RT.__def("poet::*metadata*", null);
  RT.__def("poet::set-meta!", Function("\r\nreturn function(RT) {\r\n  const M = 'poet::*metadata*';\r\n  return function(key, obj, data) {\r\n    if (!RT[M]) {\r\n      RT[M] = new Map();\r\n    }\r\n    const _key = (typeof key === 'string') ? key : key.name;\r\n    if (!RT[M].has(_key)) {\r\n      RT[M].set(_key, new WeakMap());\r\n    }\r\n    const store = RT[M].get(_key);\r\n    store.set(obj, data);\r\n    return obj;\r\n  }\r\n}\r\n")()(RT));
  let x_1;
  x_1 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defsyntax"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc:string?"), RT["poet::sym"]("?forms"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), "doc", RT["poet::list"](RT["poet::sym"]("defsyntax"), RT["poet::sym"]("?name"), RT["poet::sym"]("?forms"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), RT["poet::sym"]("?forms"), RT["poet::keyword"]("every-other"))), RT["poet::list"](RT["poet::sym"]("defsyntax"), RT["poet::sym"]("?forms"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$defsyntax"), RT["poet::sym"]("?forms"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::defsyntax", x_1);
  let x_2;
  x_2 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defmacro*"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?doc:string?"), RT["poet::sym"]("?params"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), "doc", RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name"), RT["poet::sym"]("?params"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), RT["poet::sym"]("?params"), RT["poet::keyword"]("none"))), RT["poet::list"](RT["poet::sym"]("defmacro*"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?form:sym?"), RT["poet::sym"]("?hygiene-tag:sym?"), RT["poet::sym"]("?calling-env:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$defmacro"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("macro-module-name")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?form"), RT["poet::sym"]("?hygiene-tag"), RT["poet::sym"]("?calling-env")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("raw"), RT["poet::sym"]("calling-env")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("env"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-lexical-env-from-module"), RT["poet::sym"]("macro-module-name"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tag"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-tag"), RT["poet::sym"]("env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tagged"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("raw"), RT["poet::sym"]("tag"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformed"), RT["poet::list"](RT["poet::sym"]("transformer"), RT["poet::sym"]("tagged"), RT["poet::sym"]("tag"), RT["poet::sym"]("calling-env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("retagged"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("transformed"), RT["poet::sym"]("tag"))), RT["poet::sym"]("retagged"))))]);
  };
  RT["poet::set-meta!"]("doc", RT["__defmacro"]("poet::defmacro*", x_2), "poet::defmacro*\n#void\n#void\n#void\nlow-level macro definition. takes a params list of [original form, the hygiene tag, and the macro body]");
  let x_3;
  x_3 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("doc?:string?"), RT["poet::sym"]("?params"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), "doc", RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name"), RT["poet::sym"]("?params"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), RT["poet::sym"]("?params"), RT["poet::keyword"]("none"))), RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?forms"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."), RT["poet::list"](RT["poet::sym"]("defmacro*"), RT["poet::sym"]("?name"), [RT["poet::sym"]("raw-forms"), RT["poet::sym"]("_tag"), RT["poet::sym"]("_env")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?forms"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("apply"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("rest"), RT["poet::sym"]("raw-forms")))))]);
  };
  RT["__defmacro"]("poet::defmacro", x_3);
  let x_4;
  x_4 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("$$quote"), RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quote", x_4);
  let x_5;
  x_5 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("$$if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then")), RT["poet::list"](RT["poet::sym"]("$$if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), (void 0))]);
  };
  RT["__defmacro"]("poet::if", x_5);
  let x_6;
  x_6 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("if-not"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?else"), RT["poet::sym"]("?then"))]);
  };
  RT["__defmacro"]("poet::if-not", x_6);
  let x_7;
  x_7 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("do")), null, RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::do", x_7);
  let x_8;
  x_8 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("let*"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::let*", x_8);
  let x_9;
  x_9 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("let"), [], RT["poet::sym"]("?"), RT["poet::sym"]("body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?val"), RT["poet::sym"]("?var"), RT["poet::keyword"]("="), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?val"), RT["poet::sym"]("?var"), RT["poet::keyword"]("="), RT["poet::list"](RT["poet::sym"]("match-let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::let", x_9);
  let x_10;
  x_10 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("match-let"), [], RT["poet::sym"]("?"), RT["poet::sym"]("body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("match-let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?val"), RT["poet::sym"]("?var"), RT["poet::keyword"]("="), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("match-let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?val"), RT["poet::sym"]("?var"), RT["poet::keyword"]("="), RT["poet::list"](RT["poet::sym"]("match-let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::match-let", x_10);
  let x_11;
  x_11 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], null, RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::fn*", x_11);
  let x_12;
  x_12 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("fn"), RT["poet::sym"]("?pats"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?args"), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?args"), RT["poet::sym"]("?pats"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::fn", x_12);
  let x_13;
  x_13 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::while", x_13);
  let x_14;
  x_14 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params"), RT["poet::sym"]("...")), RT["poet::sym"]("?doc:string?"), RT["poet::sym"]("?body1"), RT["poet::sym"]("?bodyn"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), "doc", RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name"), RT["poet::sym"]("?params"), RT["poet::sym"]("...")), RT["poet::sym"]("?body1"), RT["poet::sym"]("?bodyn"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), [RT["poet::sym"]("?params"), RT["poet::sym"]("...")], RT["poet::keyword"]("none"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("...")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?params"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?params"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?doc:string?"), RT["poet::sym"]("?params1"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), "doc", RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::sym"]("?params1"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), [RT["poet::sym"]("?params"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::keyword"]("none"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params1"), RT["poet::sym"]("?delim1:keyword?"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), RT["poet::sym"]("?params1"), RT["poet::sym"]("?delim1"), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), (void 0))]);
  };
  RT["__defmacro"]("poet::def", x_14);
  let x_15;
  x_15 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defn"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc:string?"), RT["poet::sym"]("?pat:not-keyword?"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("set-meta!"), RT["poet::keyword"]("doc"), RT["poet::list"](RT["poet::sym"]("defn"), RT["poet::sym"]("?name"), RT["poet::sym"]("?pat"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("gen-doc-string"), RT["poet::sym"]("?name"), RT["poet::sym"]("?doc"), [RT["poet::sym"]("?pat"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::keyword"]("none"))), RT["poet::list"](RT["poet::sym"]("defn"), RT["poet::sym"]("?name"), RT["poet::sym"]("?pats"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?args"), RT["poet::list"](RT["poet::sym"]("poet/match::match"), RT["poet::sym"]("?args"), RT["poet::sym"]("?pats"), RT["poet::sym"]("..."))))]);
  };
  RT["__defmacro"]("poet::defn", x_15);
  let x_16;
  x_16 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defonce"), RT["poet::list"](RT["poet::sym"]("?name"), RT["poet::sym"]("?args"), RT["poet::sym"]("...")), RT["poet::sym"]("body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?name"), null, RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name"), RT["poet::sym"]("?args"), RT["poet::sym"]("...")), RT["poet::sym"]("body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("defonce"), RT["poet::sym"]("?name"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?name"), null, RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::sym"]("?val")))]);
  };
  RT["__defmacro"]("poet::defonce", x_16);
  let x_17;
  x_17 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), [RT["poet::sym"]("?args"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"]("$$invoke"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), RT["poet::sym"]("?args"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::.", x_17);
  let x_18;
  x_18 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::..", x_18);
  let x_19;
  x_19 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::set!", x_19);
  let x_20;
  x_20 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("_"), null, RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::sym"]("?finally-expr"))]);
  };
  RT["__defmacro"]("poet::try", x_20);
  let x_21;
  x_21 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("throw!"), RT["poet::sym"]("err")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::sym"]("err"))]);
  };
  RT["__defmacro"]("poet::throw!", x_21);
  let x_22;
  x_22 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::list"](RT["poet::sym"]("new"), RT["poet::sym"]("js::Error"), RT["poet::sym"]("?msg")))]);
  };
  RT["__defmacro"]("poet::panic!", x_22);
  let x_23;
  x_23 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("cond")), null, RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::keyword"]("else"), RT["poet::sym"]("?expr")), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), null), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::cond", x_23);
  let x_24;
  x_24 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case"), RT["poet::sym"]("?expr"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?expr")], RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("tmp"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case", x_24);
  let x_25;
  x_25 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr")), null, RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?default")), RT["poet::sym"]("?default"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::list"](RT["poet::sym"]("="), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test")), RT["poet::sym"]("?then"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case*", x_25);
  let x_26;
  x_26 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("or")), false, RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))))]);
  };
  RT["__defmacro"]("poet::or", x_26);
  let x_27;
  x_27 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("and")), true, RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::sym"]("tmp")))]);
  };
  RT["__defmacro"]("poet::and", x_27);
  let x_28;
  x_28 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), null)]);
  };
  RT["__defmacro"]("poet::when", x_28);
  let x_29;
  x_29 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("when"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("?test")), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::when-not", x_29);
  RT.__def("poet::inc", function(x_30) {
    return RT["poet::+"](x_30, 1);
  });
  RT.__def("poet::dec", function(x_31) {
    return RT["poet::-"](x_31, 1);
  });
  let x_32;
  x_32 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inc!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("inc"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::inc!", x_32);
  let x_33;
  x_33 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("dec!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("dec"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::dec!", x_33);
  RT.__def("poet::*release-build*", false);
  let x_34;
  x_34 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("assert"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("*release-build*"), null, RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg"))))]);
  };
  RT["__defmacro"]("poet::assert!", x_34);
  let x_35;
  x_35 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for*", x_35);
  let x_36;
  x_36 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for", x_36);
  let x_37;
  x_37 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inspect-form"), RT["poet::sym"]("?form")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("quoted"), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?form")), RT["poet::sym"]("value"), RT["poet::sym"]("?form")], RT["poet::list"](RT["poet::sym"]("print"), "[inspect-form] "), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[92m"), RT["poet::list"](RT["poet::sym"]("pr"), RT["poet::sym"]("quoted")), RT["poet::list"](RT["poet::sym"]("println"), "\u001b[93m "), RT["poet::list"](RT["poet::sym"]("prn"), RT["poet::sym"]("value")), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[0m"), RT["poet::sym"]("value"))]);
  };
  RT["__defmacro"]("poet::inspect-form", x_37);
  let x_38;
  x_38 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), (void 0))), RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name"), RT["poet::sym"]("?default-impl")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), RT["poet::sym"]("?default-impl")))]);
  };
  RT["__defmacro"]("poet::defgeneric", x_38);
  let x_39;
  x_39 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic-fn*"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl"), RT["poet::sym"]("more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::extend-generic", x_39);
  RT.__def("poet::-str", function(...x_40) {
    return x_40["join"]("");
  });
  RT.__def("poet::jsfn", function(x_41, x_42) {
    let x_43;
    x_43 = RT["poet::-str"]("return function(", x_41["join"](", "), ") {", x_42, "}");
    let x_44;
    x_44 = Function(x_43);
    return x_44();
  });
  let x_45;
  x_45 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def-jsfn"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?args"), RT["poet::sym"]("?body")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("jsfn"), RT["poet::sym"]("?args"), RT["poet::list"](RT["poet::sym"](".trim"), RT["poet::sym"]("?body"))))]);
  };
  RT["__defmacro"]("poet::def-jsfn", x_45);
  let x_46;
  x_46 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quasiquote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quasiquote", x_46);
  let x_47;
  x_47 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:quasiquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::quasiquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:inc"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")])), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("apply"), RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x:sym?")), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("_"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x")]);
  };
  RT["__defmacro"]("poet::-quasiquote-lvl", x_47);
  let x_48;
  x_48 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?xs")), RT["poet::sym"]("...")]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq", x_48);
  let x_49;
  x_49 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), [RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote-splicing")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x")))], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x")), [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x"))]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq*", x_49);
  RT.__def("poet::quasiquote?", function(x_50) {
    return RT["poet::="](x_50, RT["poet::sym"]("poet::quasiquote"));
  });
  RT.__def("poet::unquote?", function(x_51) {
    return RT["poet::="](x_51, RT["poet::sym"]("poet::unquote"));
  });
  RT.__def("poet::unquote-splicing?", function(x_52) {
    return RT["poet::="](x_52, RT["poet::sym"]("poet::unquote-splicing"));
  });
  let x_53;
  x_53 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("doto"), RT["poet::sym"]("?x")), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("doto"), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?ys"), RT["poet::sym"]("...")), RT["poet::sym"]("more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?x"), RT["poet::sym"]("?ys"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("doto"), RT["poet::sym"]("?x"), RT["poet::sym"]("more"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("doto"), RT["poet::sym"]("?x"), RT["poet::sym"]("?y"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?x")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."), RT["poet::list"](RT["poet::sym"]("doto"), RT["poet::sym"]("?x"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::doto", x_53);
  let x_54;
  x_54 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("->"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("->"), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?ys"), RT["poet::sym"]("...")), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?x"), RT["poet::sym"]("?ys"), RT["poet::sym"]("..."))], RT["poet::list"](RT["poet::sym"]("->"), RT["poet::sym"]("tmp"), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("->"), RT["poet::sym"]("?x"), RT["poet::sym"]("?y"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?x"))], RT["poet::list"](RT["poet::sym"]("->"), RT["poet::sym"]("tmp"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::->", x_54);
  let x_55;
  x_55 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("->>"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("->>"), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("?ys"), RT["poet::sym"]("...")), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("?ys"), RT["poet::sym"]("..."), RT["poet::sym"]("?x"))], RT["poet::list"](RT["poet::sym"]("->>"), RT["poet::sym"]("tmp"), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("->>"), RT["poet::sym"]("?x"), RT["poet::sym"]("?y"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("?y"), RT["poet::sym"]("?x"))], RT["poet::list"](RT["poet::sym"]("->>"), RT["poet::sym"]("tmp"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::->>", x_55);
  RT.__def("poet::+", RT["poet::jsfn"](["...args"], "\r\nreturn args.reduce((a, b) => a + b, 0);\r\n"["trim"]()));
  RT.__def("poet::-", RT["poet::jsfn"](["...args"], "\r\nif (args.length === 0) return 0;\r\nif (args.length === 1) return -args[0];\r\nreturn args.reduce((a, b) => a - b);\r\n"["trim"]()));
  RT.__def("poet::*", RT["poet::jsfn"](["...args"], "\r\nreturn args.reduce((a, b) => a * b, 1);\r\n"["trim"]()));
  RT.__def("poet::/", RT["poet::jsfn"](["...args"], "\r\nif (args.length === 0) return 1;\r\nif (args.length === 1) return 1 / args[0];\r\nreturn args.reduce((a, b) => a / b);\r\n"["trim"]()));
  RT.__def("poet::mod", RT["poet::jsfn"](["a", "b"], "return a % b;"["trim"]()));
  RT.__def("poet::<", RT["poet::jsfn"](["a", "b"], "return a < b;"["trim"]()));
  RT.__def("poet::>", RT["poet::jsfn"](["a", "b"], "return a > b;"["trim"]()));
  RT.__def("poet::<=", RT["poet::jsfn"](["a", "b"], "return a <= b;"["trim"]()));
  RT.__def("poet::>=", RT["poet::jsfn"](["a", "b"], "return a >= b;"["trim"]()));
  RT.__def("poet::==", RT["poet::jsfn"](["a", "b"], "return a === b;"["trim"]()));
  RT.__def("poet::not==", RT["poet::jsfn"](["a", "b"], "return a !== b;"["trim"]()));
  RT.__def("poet::not", RT["poet::jsfn"](["x"], "return (x === false || x == null);"["trim"]()));
  RT.__def("poet::bit-or", RT["poet::jsfn"](["a", "b"], "return a | b;"["trim"]()));
  RT.__def("poet::bit-and", RT["poet::jsfn"](["a", "b"], "return a & b;"["trim"]()));
  RT.__def("poet::bit-xor", RT["poet::jsfn"](["a", "b"], "return a ^ b;"["trim"]()));
  RT.__def("poet::bit-not", RT["poet::jsfn"](["x"], "return ~x;"["trim"]()));
  RT.__def("poet::>>", RT["poet::jsfn"](["x", "n"], "return x >> n"["trim"]()));
  RT.__def("poet::>>>", RT["poet::jsfn"](["x", "n"], "return x >>> n"["trim"]()));
  RT.__def("poet::<<", RT["poet::jsfn"](["x", "n"], "return x << n"["trim"]()));
  RT.__def("poet::new", RT["poet::jsfn"](["klass", "...args"], "return new klass(...args)"["trim"]()));
  RT.__def("poet::instance?", RT["poet::jsfn"](["obj", "type"], "return obj instanceof type"["trim"]()));
  RT.__def("poet::typeof", RT["poet::jsfn"](["obj"], "return typeof obj"["trim"]()));
  RT.__def("poet::in-object?", RT["poet::jsfn"](["key", "obj"], "return key in obj"["trim"]()));
  RT.__def("poet::apply", RT["poet::jsfn"](["f", "...args"], "const last = args.pop();\r\n  return f(...args, ...last)"["trim"]()));
  RT.__def("poet::array", function(...x_56) {
    return x_56;
  });
  RT.__def("poet::array?", function(x_57) {
    return RT["poet::instance?"](x_57, Array);
  });
  RT.__def("poet::string?", function(x_58) {
    return RT["poet::=="](RT["poet::typeof"](x_58), "string");
  });
  RT.__def("poet::number?", function(x_59) {
    return RT["poet::=="](RT["poet::typeof"](x_59), "number");
  });
  RT.__def("poet::bool?", function(x_60) {
    return RT["poet::=="](RT["poet::typeof"](x_60), "boolean");
  });
  RT.__def("poet::fn?", function(x_61) {
    return RT["poet::=="](RT["poet::typeof"](x_61), "function");
  });
  RT.__def("poet::nil?", function(x_62) {
    return RT["poet::=="](x_62, null);
  });
  RT.__def("poet::void?", function(x_63) {
    return RT["poet::=="](x_63, (void 0));
  });
  RT.__def("poet::true?", function(x_64) {
    return RT["poet::=="](x_64, true);
  });
  RT.__def("poet::false?", function(x_65) {
    return RT["poet::=="](x_65, false);
  });
  RT.__def("poet::sym", function(x_66) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_66)))) {
        throw RT["poet::new"](Error, "sym name must be a string");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::sym"]))) {
      this["name"] = x_66;
      return RT["poet::this"];
    } else {
      return RT["poet::new"](RT["poet::sym"], x_66);
    };
  });
  RT.__def("poet::sym?", function(x_67) {
    return RT["poet::instance?"](x_67, RT["poet::sym"]);
  });
  RT.__def("poet::-keyword-interns", Object());
  RT.__def("poet::keyword", function(x_68) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_68)))) {
        throw RT["poet::new"](Error, "keyword name must be a string");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::in-object?"](x_68, RT["poet::-keyword-interns"]))) {
      return RT["poet::-keyword-interns"][x_68];
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::instance?"](this, RT["poet::keyword"])))) {
        return RT["poet::new"](RT["poet::keyword"], x_68);
      } else {
        if (RT.__truthy(true)) {
          RT["poet::-keyword-interns"][x_68] = this;
          this["name"] = x_68;
          return this;
        } else {
          return null;
        };
      };
    };
  });
  RT["poet::keyword"]["prototype"]["toString"] = function() {
    return this["name"];
  };
  RT.__def("poet::keyword?", function(x_69) {
    return RT["poet::instance?"](x_69, RT["poet::keyword"]);
  });
  RT.__def("poet::not-keyword?", function(x_70) {
    return RT["poet::not"](RT["poet::keyword?"](x_70));
  });
  RT.__def("poet::-record-symbol", Symbol("poet-record"));
  RT.__def("poet::-object-symbol", Symbol("poet-object"));
  RT.__def("poet::record", function(...x_71) {
    let x_72;
    x_72 = Object();
    x_72[RT["poet::-record-symbol"]] = true;
    let x_73;
    x_73 = 0;
    let x_74;
    for (;;) {
      let x_75;
      x_75 = RT["poet::<"](x_73, x_71["length"]);
      if (RT.__truthy(x_75)) {
        ;
      } else {
        break;
      };
      let x_76;
      x_76 = false;
      let x_77;
      x_77 = null;
      let x_78;
      x_78 = RT["poet::->name*"](x_71[x_73]);
      if (RT.__truthy(RT["poet::not"](x_76))) {
        let x_79;
        x_79 = x_78;
        x_76 = true;
        let x_80;
        x_80 = false;
        let x_81;
        x_81 = null;
        let x_82;
        x_82 = x_71[RT["poet::inc"](x_73)];
        if (RT.__truthy(RT["poet::not"](x_80))) {
          let x_83;
          x_83 = x_82;
          x_80 = true;
          x_73 = RT["poet::+"](x_73, 2);
          x_72[x_79] = x_83;
          x_81 = x_72[x_79];
        } else {
        };
        x_77 = x_81;
      } else {
      };
      x_74 = x_77;
    };
    Object["freeze"](x_72);
    return x_72;
  });
  RT.__def("poet::object", function(...x_84) {
    let x_85;
    x_85 = Object();
    x_85[RT["poet::-object-symbol"]] = true;
    let x_86;
    x_86 = 0;
    let x_87;
    for (;;) {
      let x_88;
      x_88 = RT["poet::<"](x_86, x_84["length"]);
      if (RT.__truthy(x_88)) {
        ;
      } else {
        break;
      };
      let x_89;
      x_89 = false;
      let x_90;
      x_90 = null;
      let x_91;
      x_91 = RT["poet::->name*"](x_84[x_86]);
      if (RT.__truthy(RT["poet::not"](x_89))) {
        let x_92;
        x_92 = x_91;
        x_89 = true;
        let x_93;
        x_93 = false;
        let x_94;
        x_94 = null;
        let x_95;
        x_95 = x_84[RT["poet::inc"](x_86)];
        if (RT.__truthy(RT["poet::not"](x_93))) {
          let x_96;
          x_96 = x_95;
          x_93 = true;
          x_86 = RT["poet::+"](x_86, 2);
          x_85[x_92] = x_96;
          x_94 = x_85[x_92];
        } else {
        };
        x_90 = x_94;
      } else {
      };
      x_87 = x_90;
    };
    return x_85;
  });
  RT.__def("poet::object?", function(x_97) {
    let x_98;
    x_98 = RT["poet::instance?"](x_97, Object);
    if (RT.__truthy(x_98)) {
      return RT["poet::in-object?"](RT["poet::-object-symbol"], x_97);
    } else {
      return x_98;
    };
  });
  RT.__def("poet::record?", function(x_99) {
    let x_100;
    x_100 = RT["poet::instance?"](x_99, Object);
    if (RT.__truthy(x_100)) {
      return RT["poet::in-object?"](RT["poet::-record-symbol"], x_99);
    } else {
      return x_100;
    };
  });
  RT.__def("poet::->array", function(x_101) {
    let x_102;
    x_102 = false;
    let x_103;
    x_103 = null;
    let x_104;
    x_104 = [];
    if (RT.__truthy(RT["poet::not"](x_102))) {
      let x_105;
      x_105 = x_104;
      x_102 = true;
      let x_106;
      x_106 = false;
      let x_107;
      x_107 = null;
      let x_108;
      x_108 = x_101[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_106))) {
        let x_109;
        x_109 = x_108;
        x_106 = true;
        let x_110;
        x_110 = false;
        let x_111;
        x_111 = null;
        let x_112;
        x_112 = x_109["next"]();
        if (RT.__truthy(RT["poet::not"](x_110))) {
          let x_113;
          x_113 = x_112;
          x_110 = true;
          let x_114;
          for (;;) {
            let x_115;
            x_115 = RT["poet::not"](x_113["done"]);
            if (RT.__truthy(x_115)) {
              ;
            } else {
              break;
            };
            let x_116;
            x_116 = false;
            let x_117;
            x_117 = null;
            let x_118;
            x_118 = x_113["value"];
            if (RT.__truthy(RT["poet::not"](x_116))) {
              let x_119;
              x_119 = x_118;
              x_116 = true;
              x_113 = x_109["next"]();
              x_117 = x_105["push"](x_119);
            } else {
            };
            x_114 = x_117;
          };
          x_111 = x_105;
        } else {
        };
        x_107 = x_111;
      } else {
      };
      x_103 = x_107;
    } else {
    };
    return x_103;
  });
  RT.__def("poet::range", function(x_120, x_121, x_122) {
    let x_123;
    x_123 = arguments["length"];
    if (RT.__truthy(RT["poet::=="](x_123, 0))) {
      throw RT["poet::new"](Error, "range takes at least 1 argument but got 0");
    } else {
      if (RT.__truthy(RT["poet::=="](x_123, 1))) {
        return RT["poet::range*"](0, x_120, 1);
      } else {
        if (RT.__truthy(RT["poet::=="](x_123, 2))) {
          let x_124;
          if (RT.__truthy(RT["poet::<="](x_120, x_121))) {
            x_124 = 1;
          } else {
            x_124 = -1;
          };
          return RT["poet::range*"](x_120, x_121, x_124);
        } else {
          if (RT.__truthy(RT["poet::=="](x_123, 3))) {
            return RT["poet::range*"](x_120, x_121, x_122);
          } else {
            if (RT.__truthy(true)) {
              return RT["poet::panic"]("range takes 1 to 3 arguments but got more than 3");
            } else {
              return null;
            };
          };
        };
      };
    };
  });
  RT.__def("poet::range*", function(x_125, x_126, x_127) {
    if (RT.__truthy(RT["poet::<="](x_125, x_126))) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::>"](x_127, 0)))) {
          throw RT["poet::new"](Error, "start is lower than end but called with step zero or negative step");
        } else {
        };
      };
    } else {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::<"](x_127, 0)))) {
          throw RT["poet::new"](Error, "start is greater than end but called with positive or zero step");
        } else {
        };
      };
    };
    let x_128;
    x_128 = Object();
    x_128[Symbol["iterator"]] = function() {
      let x_129;
      x_129 = x_125;
      let x_130;
      x_130 = function() {
        let x_131;
        if (RT.__truthy(RT["poet::>"](x_127, 0))) {
          x_131 = RT["poet::>="](x_129, x_126);
        } else {
          x_131 = RT["poet::<="](x_129, x_126);
        };
        if (RT.__truthy(x_131)) {
          return RT["poet::record"](RT["poet::keyword"]("value"), (void 0), RT["poet::keyword"]("done"), true);
        } else {
          let x_132;
          x_132 = x_129;
          x_129 = RT["poet::+"](x_129, x_127);
          return RT["poet::record"](RT["poet::keyword"]("value"), x_132, RT["poet::keyword"]("done"), false);
        };
      };
      return RT["poet::record"](RT["poet::keyword"]("next"), x_130);
    };
    return x_128;
  });
  RT.__def("poet::->name*", function(x_133) {
    if (RT.__truthy(RT["poet::string?"](x_133))) {
      return x_133;
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_133))) {
        return x_133["name"];
      } else {
        if (RT.__truthy(true)) {
          throw RT["poet::new"](Error, "expected string or keyword but got ");
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet::generic-default-symbol", Symbol("gfn-default"));
  RT.__def("poet::generic-void-symbol", Symbol("gfn-void"));
  RT.__def("poet::generic-nil-symbol", Symbol("gfn-nil"));
  RT.__def("poet::generic-unique-symbol", Symbol("gfn-unique"));
  RT.__def("poet::generic-alias-symbol", Symbol("gfn-alias"));
  RT.__def("poet::make-generic-fn*", function(x_134, x_135) {
    let x_136;
    x_136 = Symbol(x_134);
    let x_137;
    x_137 = function(x_138, ...x_139) {
      let x_140;
      x_140 = x_137[RT["poet::generic-default-symbol"]];
      let x_141;
      if (RT.__truthy(RT["poet::void?"](x_138))) {
        let x_142;
        x_142 = x_137[RT["poet::generic-void-symbol"]];
        if (RT.__truthy(x_142)) {
          x_141 = x_142;
        } else {
          x_141 = x_140;
        };
      } else {
        if (RT.__truthy(RT["poet::nil?"](x_138))) {
          let x_143;
          x_143 = x_137[RT["poet::generic-nil-symbol"]];
          if (RT.__truthy(x_143)) {
            x_141 = x_143;
          } else {
            x_141 = x_140;
          };
        } else {
          if (RT.__truthy(x_138["constructor"])) {
            let x_144;
            x_144 = x_138["constructor"][x_136];
            if (RT.__truthy(x_144)) {
              x_141 = x_144;
            } else {
              x_141 = x_140;
            };
          } else {
            x_141 = null;
          };
        };
      };
      if (RT.__truthy(RT["poet::not"](x_141))) {
        throw RT["poet::new"](Error, RT["poet::-str"]("no implementation found for generic function: ", x_134));
      } else {
      };
      return RT["poet::apply"](x_141, x_138, x_139);
    };
    x_137[RT["poet::generic-default-symbol"]] = x_135;
    x_137[RT["poet::generic-unique-symbol"]] = x_136;
    return x_137;
  });
  RT.__def("poet::extend-generic-fn*", function(x_145, x_146, x_147) {
    if (RT.__truthy(RT["poet::void?"](x_146))) {
      x_145[RT["poet::generic-void-symbol"]] = x_147;
    } else {
      if (RT.__truthy(RT["poet::nil?"](x_146))) {
        x_145[RT["poet::generic-nil-symbol"]] = x_147;
      } else {
        if (RT.__truthy(RT["poet::in-object?"](RT["poet::generic-alias-symbol"], x_146))) {
          RT["poet::extend-generic-fn*"](x_145, x_146[RT["poet::generic-alias-symbol"]], x_147);
        } else {
          x_146[x_145[RT["poet::generic-unique-symbol"]]] = x_147;
        };
      };
    };
    return null;
  });
  RT.__def("poet::set-generic-alias", function(x_148, x_149) {
    x_148[RT["poet::generic-alias-symbol"]] = x_149;
    return x_148[RT["poet::generic-alias-symbol"]];
  });
  RT.__def("poet::set-generic-default!", function(x_150, x_151) {
    x_150[RT["poet::generic-default-symbol"]] = x_151;
    return x_150[RT["poet::generic-default-symbol"]];
  });
  RT.__def("poet::->name", RT["poet::make-generic-fn*"](RT["poet::sym"]("->name")["name"], (void 0)));
  RT.__def("poet::empty?", RT["poet::make-generic-fn*"](RT["poet::sym"]("empty?")["name"], (void 0)));
  RT.__def("poet::dup", RT["poet::make-generic-fn*"](RT["poet::sym"]("dup")["name"], (void 0)));
  RT.__def("poet::len", RT["poet::make-generic-fn*"](RT["poet::sym"]("len")["name"], (void 0)));
  RT.__def("poet::first", RT["poet::make-generic-fn*"](RT["poet::sym"]("first")["name"], (void 0)));
  RT.__def("poet::rest", RT["poet::make-generic-fn*"](RT["poet::sym"]("rest")["name"], (void 0)));
  let x_152;
  x_152 = function(x_153) {
    return JSON["stringify"](x_153);
  };
  RT.__def("poet::stringify", RT["poet::make-generic-fn*"](RT["poet::sym"]("stringify")["name"], x_152));
  let x_154;
  x_154 = function(x_155, x_156, x_157) {
    return RT["poet::=="](x_155, x_156);
  };
  RT.__def("poet::=", RT["poet::make-generic-fn*"](RT["poet::sym"]("=")["name"], x_154));
  RT.__def("poet::not=", function(x_158, x_159) {
    return RT["poet::not"](RT["poet::="](x_158, x_159));
  });
  RT.__def("poet::List", function(x_160, x_161) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::number?"](x_160)))) {
        throw RT["poet::new"](Error, "size must be a number");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      let x_162;
      let x_163;
      x_163 = RT["poet::nil?"](x_161);
      if (RT.__truthy(x_163)) {
        x_162 = x_163;
      } else {
        x_162 = RT["poet::instance?"](x_161, RT["poet::ListNode"]);
      };
      if (RT.__truthy(RT["poet::not"](x_162))) {
        throw RT["poet::new"](Error, "nodes must be #nil or ListNode");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::List"]))) {
      this["size"] = x_160;
      this["nodes"] = x_161;
      return this;
    } else {
      return RT["poet::new"](RT["poet::List"], x_160, x_161);
    };
  });
  RT.__def("poet::ListNode", function(x_164, x_165) {
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::ListNode"]))) {
      this["head"] = x_164;
      this["tail"] = x_165;
      return this;
    } else {
      return RT["poet::new"](RT["poet::ListNode"], x_164, x_165);
    };
  });
  RT.__def("poet::cons", function(x_166, x_167) {
    return RT["poet::List"](RT["poet::inc"](x_167["size"]), RT["poet::ListNode"](x_166, x_167["nodes"]));
  });
  RT["poet::List"]["prototype"][Symbol["iterator"]] = function() {
    let x_168;
    x_168 = this["nodes"];
    let x_169;
    x_169 = function() {
      if (RT.__truthy(RT["poet::nil?"](x_168))) {
        return RT["poet::record"](RT["poet::keyword"]("done"), true);
      } else {
        let x_170;
        x_170 = false;
        let x_171;
        x_171 = null;
        let x_172;
        x_172 = x_168["head"];
        if (RT.__truthy(RT["poet::not"](x_170))) {
          let x_173;
          x_173 = x_172;
          x_170 = true;
          x_168 = x_168["tail"];
          x_171 = RT["poet::record"](RT["poet::keyword"]("value"), x_173, RT["poet::keyword"]("done"), false);
        } else {
        };
        return x_171;
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("next"), x_169);
  };
  RT.__def("poet::array->list", function(x_174) {
    let x_175;
    x_175 = RT["poet::List"](0, null);
    let x_176;
    x_176 = RT["poet::dec"](x_174["length"]);
    let x_177;
    for (;;) {
      let x_178;
      x_178 = RT["poet::>="](x_176, 0);
      if (RT.__truthy(x_178)) {
        ;
      } else {
        break;
      };
      x_175 = RT["poet::cons"](x_174[x_176], x_175);
      x_176 = RT["poet::dec"](x_176);
      x_177 = x_176;
    };
    return x_175;
  });
  RT.__def("poet::list", function(...x_179) {
    return RT["poet::array->list"](x_179);
  });
  RT.__def("poet::list?", function(x_180) {
    return RT["poet::instance?"](x_180, RT["poet::List"]);
  });
  RT["poet::set-generic-alias"](RT["poet::list"], RT["poet::List"]);
  RT.__def("poet::array", function(...x_181) {
    return x_181;
  });
  RT.__def("poet::array?", function(x_182) {
    return Array["isArray"](x_182);
  });
  let x_183;
  x_183 = function(x_184) {
    return x_184["slice"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Array, x_183);
  let x_185;
  x_185 = function(x_186) {
    return RT["poet::new"](Map, Array["from"](x_186));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Map, x_185);
  let x_187;
  x_187 = function(x_188) {
    return RT["poet::new"](Set, Array["from"](x_188));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Set, x_187);
  let x_189;
  x_189 = function(x_190) {
    return Object["assign"](Object(), x_190);
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Object, x_189);
  let x_191;
  x_191 = function(x_192) {
    return x_192;
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], String, x_191);
  let x_193;
  x_193 = function(x_194) {
    return x_194["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::sym"], x_193);
  let x_195;
  x_195 = function(x_196) {
    return x_196["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::keyword"], x_195);
  let x_197;
  x_197 = function(x_198) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], null, x_197);
  let x_199;
  x_199 = function(x_200) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], (void 0), x_199);
  let x_201;
  x_201 = function(x_202) {
    return RT["poet::=="](x_202, "");
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], String, x_201);
  let x_203;
  x_203 = function(x_204) {
    return RT["poet::=="](x_204["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Array, x_203);
  let x_205;
  x_205 = function(x_206) {
    return RT["poet::=="](x_206["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], RT["poet::List"], x_205);
  let x_207;
  x_207 = function(x_208) {
    return RT["poet::=="](x_208["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Map, x_207);
  let x_209;
  x_209 = function(x_210) {
    return RT["poet::=="](x_210["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Set, x_209);
  let x_211;
  x_211 = function(x_212) {
    return RT["poet::=="](Object["keys"](x_212)["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Object, x_211);
  let x_213;
  x_213 = function(x_214) {
    return x_214["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], String, x_213);
  let x_215;
  x_215 = function(x_216) {
    return x_216["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Array, x_215);
  let x_217;
  x_217 = function(x_218) {
    return x_218["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], RT["poet::List"], x_217);
  let x_219;
  x_219 = function(x_220) {
    return x_220["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Map, x_219);
  let x_221;
  x_221 = function(x_222) {
    return x_222["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Set, x_221);
  let x_223;
  x_223 = function(x_224) {
    return Object["keys"](x_224)["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Object, x_223);
  let x_225;
  x_225 = function(x_226) {
    return x_226[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], String, x_225);
  let x_227;
  x_227 = function(x_228) {
    return x_228[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], Array, x_227);
  let x_229;
  x_229 = function(x_230) {
    let x_231;
    x_231 = x_230["nodes"];
    if (RT.__truthy(x_231)) {
      return x_230["nodes"]["head"];
    } else {
      return x_231;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], RT["poet::List"], x_229);
  let x_232;
  x_232 = function(x_233) {
    return x_233["substring"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], String, x_232);
  let x_234;
  x_234 = function(x_235) {
    return x_235["slice"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], Array, x_234);
  let x_236;
  x_236 = function(x_237) {
    if (RT.__truthy(RT["poet::="](0, x_237["size"]))) {
      return x_237;
    } else {
      return RT["poet::List"](RT["poet::dec"](x_237["size"]), x_237["nodes"]["tail"]);
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], RT["poet::List"], x_236);
  RT.__def("poet::circular-stringify-token", "<circular>");
  RT.__def("poet::-stringifier", function(x_238) {
    return function(x_239, x_240) {
      let x_241;
      x_241 = x_240;
      if (RT.__truthy(x_241)) {
        x_240 = x_241;
      } else {
        x_240 = RT["poet::new"](Set);
      };
      if (RT.__truthy(x_240["has"](x_239))) {
        return RT["poet::circular-stringify-token"];
      } else {
        x_240["add"](x_239);
        let x_242;
        x_242 = x_238(x_239, x_240);
        x_240["delete"](x_239);
        return x_242;
      };
    };
  });
  let x_243;
  x_243 = function(x_244, x_245) {
    let x_246;
    let x_247;
    x_247 = false;
    let x_248;
    x_248 = null;
    let x_249;
    x_249 = [];
    if (RT.__truthy(RT["poet::not"](x_247))) {
      let x_250;
      x_250 = x_249;
      x_247 = true;
      let x_251;
      x_251 = false;
      let x_252;
      x_252 = null;
      let x_253;
      x_253 = Object["keys"](x_244)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_251))) {
        let x_254;
        x_254 = x_253;
        x_251 = true;
        let x_255;
        x_255 = false;
        let x_256;
        x_256 = null;
        let x_257;
        x_257 = x_254["next"]();
        if (RT.__truthy(RT["poet::not"](x_255))) {
          let x_258;
          x_258 = x_257;
          x_255 = true;
          let x_259;
          for (;;) {
            let x_260;
            x_260 = RT["poet::not"](x_258["done"]);
            if (RT.__truthy(x_260)) {
              ;
            } else {
              break;
            };
            let x_261;
            x_261 = false;
            let x_262;
            x_262 = null;
            let x_263;
            x_263 = x_258["value"];
            if (RT.__truthy(RT["poet::not"](x_261))) {
              let x_264;
              x_264 = x_263;
              x_261 = true;
              x_258 = x_254["next"]();
              x_262 = x_250["push"](RT["poet::-str"](":", x_264, " ", RT["poet::stringify"](x_244[x_264], x_245)));
            } else {
            };
            x_259 = x_262;
          };
          x_256 = x_250;
        } else {
        };
        x_252 = x_256;
      } else {
      };
      x_248 = x_252;
    } else {
    };
    x_246 = x_248;
    return RT["poet::-str"]("{", x_246["join"](" "), "}");
  };
  RT.__def("poet::-stringify-object", RT["poet::-stringifier"](x_243));
  let x_265;
  x_265 = function(x_266, x_267) {
    if (RT.__truthy(RT["poet::instance?"](x_266, Object))) {
      return RT["poet::-stringify-object"](x_266, x_267);
    } else {
      return JSON["stringify"](x_266);
    };
  };
  RT["poet::set-generic-default!"](RT["poet::stringify"], x_265);
  let x_268;
  x_268 = function(x_269, x_270) {
    return "#nil";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], null, x_268);
  let x_271;
  x_271 = function(x_272, x_273) {
    return "#void";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], (void 0), x_271);
  let x_274;
  x_274 = function(x_275, x_276) {
    if (RT.__truthy(x_275)) {
      return "#t";
    } else {
      return "#f";
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Boolean, x_274);
  let x_277;
  x_277 = function(x_278, x_279) {
    return x_278["toString"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Number, x_277);
  let x_280;
  x_280 = function(x_281, x_282) {
    return RT["poet::str"]("#<js::Symbol ", x_281["toString"]());
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Symbol, x_280);
  let x_283;
  x_283 = function(x_284, x_285) {
    return x_284["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::sym"], x_283);
  let x_286;
  x_286 = function(x_287, x_288) {
    return RT["poet::str"](":", x_287["name"]);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::keyword"], x_286);
  let x_289;
  x_289 = function(x_290, x_291) {
    return JSON["stringify"](x_290);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], String, x_289);
  let x_292;
  x_292 = function(x_293, x_294) {
    let x_295;
    let x_296;
    x_296 = false;
    let x_297;
    x_297 = null;
    let x_298;
    x_298 = [];
    if (RT.__truthy(RT["poet::not"](x_296))) {
      let x_299;
      x_299 = x_298;
      x_296 = true;
      let x_300;
      x_300 = false;
      let x_301;
      x_301 = null;
      let x_302;
      x_302 = x_293[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_300))) {
        let x_303;
        x_303 = x_302;
        x_300 = true;
        let x_304;
        x_304 = false;
        let x_305;
        x_305 = null;
        let x_306;
        x_306 = x_303["next"]();
        if (RT.__truthy(RT["poet::not"](x_304))) {
          let x_307;
          x_307 = x_306;
          x_304 = true;
          let x_308;
          for (;;) {
            let x_309;
            x_309 = RT["poet::not"](x_307["done"]);
            if (RT.__truthy(x_309)) {
              ;
            } else {
              break;
            };
            let x_310;
            x_310 = false;
            let x_311;
            x_311 = null;
            let x_312;
            x_312 = x_307["value"];
            if (RT.__truthy(RT["poet::not"](x_310))) {
              let x_313;
              x_313 = x_312;
              x_310 = true;
              x_307 = x_303["next"]();
              x_311 = x_299["push"](RT["poet::stringify"](x_313, x_294));
            } else {
            };
            x_308 = x_311;
          };
          x_305 = x_299;
        } else {
        };
        x_301 = x_305;
      } else {
      };
      x_297 = x_301;
    } else {
    };
    x_295 = x_297;
    return RT["poet::-str"]("[", x_295["join"](" "), "]");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Array, RT["poet::-stringifier"](x_292));
  let x_314;
  x_314 = function(x_315, x_316) {
    let x_317;
    let x_318;
    x_318 = false;
    let x_319;
    x_319 = null;
    let x_320;
    x_320 = [];
    if (RT.__truthy(RT["poet::not"](x_318))) {
      let x_321;
      x_321 = x_320;
      x_318 = true;
      let x_322;
      x_322 = false;
      let x_323;
      x_323 = null;
      let x_324;
      x_324 = x_315[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_322))) {
        let x_325;
        x_325 = x_324;
        x_322 = true;
        let x_326;
        x_326 = false;
        let x_327;
        x_327 = null;
        let x_328;
        x_328 = x_325["next"]();
        if (RT.__truthy(RT["poet::not"](x_326))) {
          let x_329;
          x_329 = x_328;
          x_326 = true;
          let x_330;
          for (;;) {
            let x_331;
            x_331 = RT["poet::not"](x_329["done"]);
            if (RT.__truthy(x_331)) {
              ;
            } else {
              break;
            };
            let x_332;
            x_332 = false;
            let x_333;
            x_333 = null;
            let x_334;
            x_334 = x_329["value"];
            if (RT.__truthy(RT["poet::not"](x_332))) {
              let x_335;
              x_335 = x_334;
              x_332 = true;
              x_329 = x_325["next"]();
              x_333 = x_321["push"](RT["poet::stringify"](x_335, x_316));
            } else {
            };
            x_330 = x_333;
          };
          x_327 = x_321;
        } else {
        };
        x_323 = x_327;
      } else {
      };
      x_319 = x_323;
    } else {
    };
    x_317 = x_319;
    return RT["poet::-str"]("(", x_317["join"](" "), ")");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::List"], RT["poet::-stringifier"](x_314));
  let x_336;
  x_336 = function(x_337, x_338) {
    let x_339;
    let x_340;
    x_340 = false;
    let x_341;
    x_341 = null;
    let x_342;
    x_342 = [];
    if (RT.__truthy(RT["poet::not"](x_340))) {
      let x_343;
      x_343 = x_342;
      x_340 = true;
      let x_344;
      x_344 = false;
      let x_345;
      x_345 = null;
      let x_346;
      x_346 = x_337["entries"]()[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_344))) {
        let x_347;
        x_347 = x_346;
        x_344 = true;
        let x_348;
        x_348 = false;
        let x_349;
        x_349 = null;
        let x_350;
        x_350 = x_347["next"]();
        if (RT.__truthy(RT["poet::not"](x_348))) {
          let x_351;
          x_351 = x_350;
          x_348 = true;
          let x_352;
          for (;;) {
            let x_353;
            x_353 = RT["poet::not"](x_351["done"]);
            if (RT.__truthy(x_353)) {
              ;
            } else {
              break;
            };
            let x_354;
            x_354 = false;
            let x_355;
            x_355 = null;
            let x_356;
            x_356 = x_351["value"];
            if (RT.__truthy(RT["poet::not"](x_354))) {
              let x_357;
              x_357 = x_356;
              x_354 = true;
              x_351 = x_347["next"]();
              x_355 = x_343["push"](RT["poet::stringify"](x_357, x_338));
            } else {
            };
            x_352 = x_355;
          };
          x_349 = x_343;
        } else {
        };
        x_345 = x_349;
      } else {
      };
      x_341 = x_345;
    } else {
    };
    x_339 = x_341;
    return RT["poet::-str"]("#<js::Map ", x_339["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Map, RT["poet::-stringifier"](x_336));
  let x_358;
  x_358 = function(x_359, x_360) {
    let x_361;
    let x_362;
    x_362 = false;
    let x_363;
    x_363 = null;
    let x_364;
    x_364 = [];
    if (RT.__truthy(RT["poet::not"](x_362))) {
      let x_365;
      x_365 = x_364;
      x_362 = true;
      let x_366;
      x_366 = false;
      let x_367;
      x_367 = null;
      let x_368;
      x_368 = x_359["values"]()[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_366))) {
        let x_369;
        x_369 = x_368;
        x_366 = true;
        let x_370;
        x_370 = false;
        let x_371;
        x_371 = null;
        let x_372;
        x_372 = x_369["next"]();
        if (RT.__truthy(RT["poet::not"](x_370))) {
          let x_373;
          x_373 = x_372;
          x_370 = true;
          let x_374;
          for (;;) {
            let x_375;
            x_375 = RT["poet::not"](x_373["done"]);
            if (RT.__truthy(x_375)) {
              ;
            } else {
              break;
            };
            let x_376;
            x_376 = false;
            let x_377;
            x_377 = null;
            let x_378;
            x_378 = x_373["value"];
            if (RT.__truthy(RT["poet::not"](x_376))) {
              let x_379;
              x_379 = x_378;
              x_376 = true;
              x_373 = x_369["next"]();
              x_377 = x_365["push"](RT["poet::stringify"](x_379, x_360));
            } else {
            };
            x_374 = x_377;
          };
          x_371 = x_365;
        } else {
        };
        x_367 = x_371;
      } else {
      };
      x_363 = x_367;
    } else {
    };
    x_361 = x_363;
    return RT["poet::-str"]("#<js::Set ", x_361["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Set, RT["poet::-stringifier"](x_358));
  RT.__def("poet::str", function(...x_380) {
    let x_381;
    let x_382;
    x_382 = false;
    let x_383;
    x_383 = null;
    let x_384;
    x_384 = [];
    if (RT.__truthy(RT["poet::not"](x_382))) {
      let x_385;
      x_385 = x_384;
      x_382 = true;
      let x_386;
      x_386 = false;
      let x_387;
      x_387 = null;
      let x_388;
      x_388 = x_380[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_386))) {
        let x_389;
        x_389 = x_388;
        x_386 = true;
        let x_390;
        x_390 = false;
        let x_391;
        x_391 = null;
        let x_392;
        x_392 = x_389["next"]();
        if (RT.__truthy(RT["poet::not"](x_390))) {
          let x_393;
          x_393 = x_392;
          x_390 = true;
          let x_394;
          for (;;) {
            let x_395;
            x_395 = RT["poet::not"](x_393["done"]);
            if (RT.__truthy(x_395)) {
              ;
            } else {
              break;
            };
            let x_396;
            x_396 = false;
            let x_397;
            x_397 = null;
            let x_398;
            x_398 = x_393["value"];
            if (RT.__truthy(RT["poet::not"](x_396))) {
              let x_399;
              x_399 = x_398;
              x_396 = true;
              x_393 = x_389["next"]();
              let x_400;
              if (RT.__truthy(RT["poet::string?"](x_399))) {
                x_400 = x_399;
              } else {
                x_400 = RT["poet::stringify"](x_399);
              };
              x_397 = x_385["push"](x_400);
            } else {
            };
            x_394 = x_397;
          };
          x_391 = x_385;
        } else {
        };
        x_387 = x_391;
      } else {
      };
      x_383 = x_387;
    } else {
    };
    x_381 = x_383;
    return x_381["join"]("");
  });
  RT.__def("poet::pr", function(...x_401) {
    let x_402;
    let x_403;
    x_403 = false;
    let x_404;
    x_404 = null;
    let x_405;
    x_405 = [];
    if (RT.__truthy(RT["poet::not"](x_403))) {
      let x_406;
      x_406 = x_405;
      x_403 = true;
      let x_407;
      x_407 = false;
      let x_408;
      x_408 = null;
      let x_409;
      x_409 = x_401[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_407))) {
        let x_410;
        x_410 = x_409;
        x_407 = true;
        let x_411;
        x_411 = false;
        let x_412;
        x_412 = null;
        let x_413;
        x_413 = x_410["next"]();
        if (RT.__truthy(RT["poet::not"](x_411))) {
          let x_414;
          x_414 = x_413;
          x_411 = true;
          let x_415;
          for (;;) {
            let x_416;
            x_416 = RT["poet::not"](x_414["done"]);
            if (RT.__truthy(x_416)) {
              ;
            } else {
              break;
            };
            let x_417;
            x_417 = false;
            let x_418;
            x_418 = null;
            let x_419;
            x_419 = x_414["value"];
            if (RT.__truthy(RT["poet::not"](x_417))) {
              let x_420;
              x_420 = x_419;
              x_417 = true;
              x_414 = x_410["next"]();
              x_418 = x_406["push"](RT["poet::stringify"](x_420));
            } else {
            };
            x_415 = x_418;
          };
          x_412 = x_406;
        } else {
        };
        x_408 = x_412;
      } else {
      };
      x_404 = x_408;
    } else {
    };
    x_402 = x_404;
    return RT["poet::*out*"](x_402["join"](" "));
  });
  RT.__def("poet::prn", function(...x_421) {
    RT["poet::apply"](RT["poet::pr"], x_421);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::print", function(...x_422) {
    return RT["poet::*out*"](RT["poet::apply"](RT["poet::str"], x_422));
  });
  RT.__def("poet::println", function(...x_423) {
    RT["poet::apply"](RT["poet::print"], x_423);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::pr-str", function(...x_424) {
    let x_425;
    x_425 = function() {
      return RT["poet::apply"](RT["poet::pr"], x_424);
    };
    return RT["poet::with-out-string"](x_425);
  });
  RT.__def("poet::with-out-string", function(x_426) {
    let x_427;
    x_427 = RT["poet::*out*"];
    let x_428;
    x_428 = [];
    RT["poet::*out*"] = function(x_429) {
      return x_428["push"](x_429);
    };
    try {
      x_426();
    } catch (x_430) {
      throw x_430;
    } finally {
      RT["poet::*out*"] = x_427;
    };
    return x_428["join"]("");
  });
  RT.__def("poet::-has-pair?", function(x_431, x_432, x_433) {
    let x_434;
    x_434 = false;
    let x_435;
    x_435 = false;
    let x_436;
    x_436 = null;
    let x_437;
    x_437 = [];
    if (RT.__truthy(RT["poet::not"](x_435))) {
      let x_438;
      x_438 = x_437;
      x_435 = true;
      let x_439;
      x_439 = false;
      let x_440;
      x_440 = null;
      let x_441;
      x_441 = x_433[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_439))) {
        let x_442;
        x_442 = x_441;
        x_439 = true;
        let x_443;
        x_443 = false;
        let x_444;
        x_444 = null;
        let x_445;
        x_445 = x_442["next"]();
        if (RT.__truthy(RT["poet::not"](x_443))) {
          let x_446;
          x_446 = x_445;
          x_443 = true;
          let x_447;
          for (;;) {
            let x_448;
            x_448 = RT["poet::not"](x_446["done"]);
            if (RT.__truthy(x_448)) {
              ;
            } else {
              break;
            };
            let x_449;
            x_449 = false;
            let x_450;
            x_450 = null;
            let x_451;
            x_451 = x_446["value"];
            if (RT.__truthy(RT["poet::not"](x_449))) {
              let x_452;
              x_452 = x_451;
              x_449 = true;
              x_446 = x_442["next"]();
              let x_453;
              let x_454;
              let x_455;
              x_455 = RT["poet::=="](x_452[0], x_431);
              if (RT.__truthy(x_455)) {
                x_454 = RT["poet::=="](x_452[1], x_432);
              } else {
                x_454 = x_455;
              };
              if (RT.__truthy(x_454)) {
                x_434 = true;
                x_453 = x_434;
              } else {
                x_453 = null;
              };
              x_450 = x_438["push"](x_453);
            } else {
            };
            x_447 = x_450;
          };
          x_444 = x_438;
        } else {
        };
        x_440 = x_444;
      } else {
      };
      x_436 = x_440;
    } else {
    };
    return x_434;
  });
  RT.__def("poet::-iterable-compare", function(x_456, x_457, x_458) {
    let x_459;
    x_459 = x_458;
    if (RT.__truthy(x_459)) {
      x_458 = x_459;
    } else {
      x_458 = [];
    };
    x_458["push"]([x_456, x_457]);
    let x_460;
    x_460 = x_456[Symbol["iterator"]]();
    let x_461;
    x_461 = x_457[Symbol["iterator"]]();
    let x_462;
    x_462 = x_460["next"]();
    let x_463;
    x_463 = x_461["next"]();
    let x_464;
    x_464 = true;
    let x_465;
    for (;;) {
      let x_466;
      let x_467;
      x_467 = x_464;
      if (RT.__truthy(x_467)) {
        let x_468;
        x_468 = RT["poet::="](x_462["done"], false);
        if (RT.__truthy(x_468)) {
          x_466 = RT["poet::="](x_463["done"], false);
        } else {
          x_466 = x_468;
        };
      } else {
        x_466 = x_467;
      };
      if (RT.__truthy(x_466)) {
        ;
      } else {
        break;
      };
      x_464 = RT["poet::="](x_462["value"], x_463["value"], x_458);
      x_462 = x_460["next"]();
      x_463 = x_461["next"]();
      x_465 = x_458["pop"]();
    };
    let x_469;
    x_469 = x_464;
    if (RT.__truthy(x_469)) {
      let x_470;
      x_470 = RT["poet::="](x_462["done"], true);
      if (RT.__truthy(x_470)) {
        return RT["poet::="](x_463["done"], true);
      } else {
        return x_470;
      };
    } else {
      return x_469;
    };
  });
  let x_471;
  x_471 = function(x_472, x_473) {
    let x_474;
    x_474 = RT["poet::instance?"](x_473, RT["poet::sym"]);
    if (RT.__truthy(x_474)) {
      return RT["poet::=="](x_472["name"], x_473["name"]);
    } else {
      return x_474;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::sym"], x_471);
  let x_475;
  x_475 = function(x_476, x_477, x_478) {
    let x_479;
    x_479 = x_478;
    if (RT.__truthy(x_479)) {
      x_478 = x_479;
    } else {
      x_478 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_477)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_476["length"], x_477["length"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_476, x_477, x_478))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_476, x_477, x_478);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], Array, x_475);
  let x_480;
  x_480 = function(x_481, x_482, x_483) {
    let x_484;
    x_484 = x_483;
    if (RT.__truthy(x_484)) {
      x_483 = x_484;
    } else {
      x_483 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::list?"](x_482)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_481["size"], x_482["size"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_481, x_482, x_483))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_481, x_482, x_483);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::List"], x_480);
  RT.__def("poet::interleave", function(x_485, x_486) {
    let x_487;
    x_487 = [];
    let x_488;
    x_488 = Math["max"](RT["poet::len"](x_485), RT["poet::len"](x_486));
    let x_489;
    x_489 = x_485[Symbol["iterator"]]();
    let x_490;
    x_490 = x_486[Symbol["iterator"]]();
    let x_491;
    x_491 = x_489["next"]()["value"];
    let x_492;
    x_492 = x_490["next"]()["value"];
    let x_493;
    x_493 = false;
    let x_494;
    x_494 = null;
    let x_495;
    x_495 = [];
    if (RT.__truthy(RT["poet::not"](x_493))) {
      let x_496;
      x_496 = x_495;
      x_493 = true;
      let x_497;
      x_497 = false;
      let x_498;
      x_498 = null;
      let x_499;
      x_499 = RT["poet::range"](0, x_488)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_497))) {
        let x_500;
        x_500 = x_499;
        x_497 = true;
        let x_501;
        x_501 = false;
        let x_502;
        x_502 = null;
        let x_503;
        x_503 = x_500["next"]();
        if (RT.__truthy(RT["poet::not"](x_501))) {
          let x_504;
          x_504 = x_503;
          x_501 = true;
          let x_505;
          for (;;) {
            let x_506;
            x_506 = RT["poet::not"](x_504["done"]);
            if (RT.__truthy(x_506)) {
              ;
            } else {
              break;
            };
            let x_507;
            x_507 = false;
            let x_508;
            x_508 = null;
            let x_509;
            x_509 = x_504["value"];
            if (RT.__truthy(RT["poet::not"](x_507))) {
              let x_510;
              x_510 = x_509;
              x_507 = true;
              x_504 = x_500["next"]();
              let x_511;
              x_487["push"](x_491);
              x_487["push"](x_492);
              x_491 = x_489["next"]()["value"];
              x_492 = x_490["next"]()["value"];
              x_511 = x_492;
              x_508 = x_496["push"](x_511);
            } else {
            };
            x_505 = x_508;
          };
          x_502 = x_496;
        } else {
        };
        x_498 = x_502;
      } else {
      };
      x_494 = x_498;
    } else {
    };
    return x_487;
  });
  RT.__def("poet::-get-meta-store", function(x_512) {
    if (RT.__truthy(RT["poet::string?"](x_512))) {
      return RT["poet::*metadata*"]["get"](x_512);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_512))) {
        return RT["poet::*metadata*"]["get"](x_512["name"]);
      } else {
        throw RT["poet::new"](Error, "meta store key must be a string or keyword");
      };
    };
  });
  RT.__def("poet::get-meta", function(x_513, x_514) {
    let x_515;
    x_515 = RT["poet::-get-meta-store"](x_513);
    if (RT.__truthy(x_515)) {
      return x_515["get"](x_514);
    } else {
      return null;
    };
  });
  RT.__def("poet::macroexpand", function(x_516, x_517) {
    let x_518;
    x_518 = RT["__current_module"];
    let x_519;
    let x_520;
    x_520 = x_517;
    if (RT.__truthy(x_520)) {
      x_519 = x_520;
    } else {
      x_519 = x_518;
    };
    RT["__set_current_module"](x_519);
    try {
      let x_521;
      x_521 = RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]);
      return RT["poet/expander::expand"](x_516, x_521);
    } catch (x_522) {
      throw x_522;
    } finally {
      RT["__set_current_module"](x_518);
    };
  });
  if (RT.__truthy(RT["poet::*module*"])) {
  } else {
    RT.__def("poet::*module*", "poet");
  };
  if (RT.__truthy(RT["poet::*load-path*"])) {
  } else {
    RT.__def("poet::*load-path*", []);
  };
  let x_523;
  x_523 = function() {
    let x_524;
    x_524 = function(x_525) {
      let x_526;
      x_526 = function(x_527, x_528, x_529) {
        let x_530;
        x_530 = false;
        let x_531;
        x_531 = null;
        let x_532;
        x_532 = RT["poet::->array"](x_527);
        if (RT.__truthy(RT["poet::not"](x_530))) {
          if (RT.__truthy(RT["poet::instance?"](x_532, Array))) {
            if (RT.__truthy(RT["poet::=="](x_532["length"], 5))) {
              let x_533;
              x_533 = x_532[0];
              let x_534;
              x_534 = x_532[1];
              let x_535;
              x_535 = x_532[2];
              let x_536;
              x_536 = x_532[3];
              let x_537;
              x_537 = x_532[4];
              x_530 = true;
              let x_538;
              x_538 = false;
              let x_539;
              x_539 = null;
              let x_540;
              x_540 = RT["poet/expander/env::resolve"](x_534, x_529);
              if (RT.__truthy(RT["poet::not"](x_538))) {
                let x_541;
                x_541 = x_540;
                x_538 = true;
                let x_542;
                x_542 = false;
                let x_543;
                x_543 = null;
                let x_544;
                let x_545;
                x_545 = false;
                let x_546;
                x_546 = null;
                let x_547;
                x_547 = [];
                if (RT.__truthy(RT["poet::not"](x_545))) {
                  let x_548;
                  x_548 = x_547;
                  x_545 = true;
                  let x_549;
                  x_549 = false;
                  let x_550;
                  x_550 = null;
                  let x_551;
                  let x_552;
                  let x_553;
                  x_553 = x_536;
                  if (RT.__truthy(x_553)) {
                    x_552 = x_553;
                  } else {
                    x_552 = [];
                  };
                  x_551 = RT["poet::-select-doc-params"](x_552, x_537)[Symbol["iterator"]]();
                  if (RT.__truthy(RT["poet::not"](x_549))) {
                    let x_554;
                    x_554 = x_551;
                    x_549 = true;
                    let x_555;
                    x_555 = false;
                    let x_556;
                    x_556 = null;
                    let x_557;
                    x_557 = x_554["next"]();
                    if (RT.__truthy(RT["poet::not"](x_555))) {
                      let x_558;
                      x_558 = x_557;
                      x_555 = true;
                      let x_559;
                      for (;;) {
                        let x_560;
                        x_560 = RT["poet::not"](x_558["done"]);
                        if (RT.__truthy(x_560)) {
                          ;
                        } else {
                          break;
                        };
                        let x_561;
                        x_561 = false;
                        let x_562;
                        x_562 = null;
                        let x_563;
                        x_563 = x_558["value"];
                        if (RT.__truthy(RT["poet::not"](x_561))) {
                          let x_564;
                          x_564 = x_563;
                          x_561 = true;
                          x_558 = x_554["next"]();
                          x_562 = x_548["push"](RT["poet::pr-str"](x_564));
                        } else {
                        };
                        x_559 = x_562;
                      };
                      x_556 = x_548;
                    } else {
                    };
                    x_550 = x_556;
                  } else {
                  };
                  x_546 = x_550;
                } else {
                };
                x_544 = x_546;
                if (RT.__truthy(RT["poet::not"](x_542))) {
                  let x_565;
                  x_565 = x_544;
                  x_542 = true;
                  x_543 = Array["prototype"]["concat"]["apply"]([], [[x_541["name"]], x_565, [x_535]])["join"]("\n");
                } else {
                };
                x_539 = x_543;
              } else {
              };
              x_531 = x_539;
            } else {
            };
          } else {
          };
        } else {
        };
        if (RT.__truthy(RT["poet::not"](x_530))) {
          let x_566;
          x_566 = x_532;
          x_530 = true;
          throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_566, "` among\n", "[[_ name text params hint]]"));
        } else {
        };
        return x_531;
      };
      return function(x_567, x_568) {
        let x_569;
        x_569 = RT["poet/expander/env::make-lexical-env-from-module"](x_525);
        let x_570;
        x_570 = RT["poet/expander/env::make-tag"](x_569);
        let x_571;
        x_571 = RT["poet/expander/env::apply-tag"](x_567, x_570);
        let x_572;
        x_572 = x_526(x_571, x_570, x_568);
        let x_573;
        x_573 = RT["poet/expander/env::apply-tag"](x_572, x_570);
        return x_573;
      };
    };
    return x_524("poet");
  };
  RT["__defmacro"]("poet::gen-doc-string", x_523);
  RT.__def("poet::-select-doc-params", function(x_574, x_575) {
    let x_576;
    x_576 = false;
    let x_577;
    x_577 = null;
    let x_578;
    x_578 = RT["poet::->array"](x_574);
    if (RT.__truthy(RT["poet::not"](x_576))) {
      let x_579;
      x_579 = x_578;
      x_576 = true;
      let x_580;
      x_580 = x_575;
      if (RT.__truthy(RT["poet::="](x_580, RT["poet::keyword"]("none")))) {
        x_577 = x_574;
      } else {
        if (RT.__truthy(RT["poet::="](x_580, RT["poet::keyword"]("every-other")))) {
          let x_581;
          x_581 = false;
          let x_582;
          x_582 = null;
          let x_583;
          x_583 = [];
          if (RT.__truthy(RT["poet::not"](x_581))) {
            let x_584;
            x_584 = x_583;
            x_581 = true;
            let x_585;
            x_585 = false;
            let x_586;
            x_586 = null;
            let x_587;
            x_587 = RT["poet::range"](0, RT["poet::len"](x_574), 2)[Symbol["iterator"]]();
            if (RT.__truthy(RT["poet::not"](x_585))) {
              let x_588;
              x_588 = x_587;
              x_585 = true;
              let x_589;
              x_589 = false;
              let x_590;
              x_590 = null;
              let x_591;
              x_591 = x_588["next"]();
              if (RT.__truthy(RT["poet::not"](x_589))) {
                let x_592;
                x_592 = x_591;
                x_589 = true;
                let x_593;
                for (;;) {
                  let x_594;
                  x_594 = RT["poet::not"](x_592["done"]);
                  if (RT.__truthy(x_594)) {
                    ;
                  } else {
                    break;
                  };
                  let x_595;
                  x_595 = false;
                  let x_596;
                  x_596 = null;
                  let x_597;
                  x_597 = x_592["value"];
                  if (RT.__truthy(RT["poet::not"](x_595))) {
                    let x_598;
                    x_598 = x_597;
                    x_595 = true;
                    x_592 = x_588["next"]();
                    x_596 = x_584["push"](x_574[x_598]);
                  } else {
                  };
                  x_593 = x_596;
                };
                x_590 = x_584;
              } else {
              };
              x_586 = x_590;
            } else {
            };
            x_582 = x_586;
          } else {
          };
          x_577 = x_582;
        } else {
          if (RT.__truthy(RT["poet::="](x_580, RT["poet::keyword"]("patterns")))) {
            throw RT["poet::new"](Error, "patterns not implemented yet");
          } else {
            throw RT["poet::new"](Error, RT["poet::str"]("fall-through on hint ", x_575));
          };
        };
      };
    } else {
    };
    return x_577;
  });
  RT["__retrieve_module"] = function(x_599) {
    let x_600;
    x_600 = RT["__modules"][x_599];
    let x_601;
    let x_602;
    x_602 = RT["poet::not"](x_600);
    if (RT.__truthy(x_602)) {
      x_601 = x_602;
    } else {
      let x_603;
      x_603 = RT["poet::not"](x_600["loading"]);
      if (RT.__truthy(x_603)) {
        x_601 = RT["poet::not"](x_600["ready"]);
      } else {
        x_601 = x_603;
      };
    };
    if (RT.__truthy(x_601)) {
      RT["__load_module"](x_599);
    } else {
    };
    return RT["__modules"][x_599];
  };
  let x_604;
  x_604 = RT["__import"];
  if (RT.__truthy(x_604)) {
    RT["__import"] = x_604;
  } else {
    RT["__import"] = function(x_605, x_606, x_607) {
      RT["__ensure_module"](x_605);
      return RT["__modules"][x_605]["imports"]["set"](x_606, RT["poet::record"](RT["poet::keyword"]("name"), x_606, RT["poet::keyword"]("prefix"), x_607));
    };
  };
  let x_608;
  x_608 = RT["__load_resource"];
  if (RT.__truthy(x_608)) {
    RT["__load_resource"] = x_608;
  } else {
    RT["__load_resource"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_resource");
    };
  };
  let x_609;
  x_609 = RT["__load_poet_file"];
  if (RT.__truthy(x_609)) {
    RT["__load_poet_file"] = x_609;
  } else {
    RT["__load_poet_file"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_poet_file");
    };
  };
  let x_610;
  x_610 = RT["__load_path"];
  if (RT.__truthy(x_610)) {
    RT["__load_path"] = x_610;
  } else {
    RT["__load_path"] = [];
  };
  RT["__add_load_path"] = function(x_611) {
    if (RT.__truthy(RT["poet::="](RT["__load_path"]["indexOf"](x_611), -1))) {
      return RT["__load_path"]["push"](x_611);
    } else {
      return null;
    };
  };
  RT["__set_current_module"] = function(x_612) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_612)))) {
        throw RT["poet::new"](Error, "__current_module must be a string");
      } else {
      };
    };
    RT["__current_module"] = x_612;
    return RT["__current_module"];
  };
  RT["__load_module"] = function(x_613) {
    try {
      let x_614;
      x_614 = RT["__ensure_module"](x_613);
      x_614["loading"] = true;
      let x_615;
      x_615 = RT["__load_poet_file"](x_613);
      let x_616;
      x_616 = RT["poet/reader::make-reader"](x_615, RT["poet::str"](x_613, ".poet"));
      let x_617;
      x_617 = RT["poet/reader::read-form"](x_616);
      RT["__process_module_header"](x_617, x_613);
      RT["__set_current_module"](x_613);
      RT["poet/compiler::compile-and-eval"](RT["poet/reader::read-all*"](x_616), x_613, RT);
      x_614["ready"] = true;
      return x_614["ready"];
    } catch (x_618) {
      throw x_618;
    } finally {
      RT["__modules"][x_613]["loading"] = false;
    };
  };
  RT["__process_module_header"] = function(x_619, x_620) {
    let x_621;
    x_621 = RT["poet::first"](RT["poet::rest"](x_619));
    if (RT.__truthy(RT["poet::not="](x_620, x_621["name"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("expected ", x_620, ".poet to define ", x_620, " but found ", x_621));
    } else {
    };
    let x_622;
    x_622 = RT["__ensure_module"](x_620);
    let x_623;
    x_623 = RT["poet::rest"](RT["poet::rest"](x_619));
    let x_624;
    x_624 = false;
    let x_625;
    x_625 = null;
    let x_626;
    x_626 = [];
    if (RT.__truthy(RT["poet::not"](x_624))) {
      let x_627;
      x_627 = x_626;
      x_624 = true;
      let x_628;
      x_628 = false;
      let x_629;
      x_629 = null;
      let x_630;
      x_630 = x_623[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_628))) {
        let x_631;
        x_631 = x_630;
        x_628 = true;
        let x_632;
        x_632 = false;
        let x_633;
        x_633 = null;
        let x_634;
        x_634 = x_631["next"]();
        if (RT.__truthy(RT["poet::not"](x_632))) {
          let x_635;
          x_635 = x_634;
          x_632 = true;
          let x_636;
          for (;;) {
            let x_637;
            x_637 = RT["poet::not"](x_635["done"]);
            if (RT.__truthy(x_637)) {
              ;
            } else {
              break;
            };
            let x_638;
            x_638 = false;
            let x_639;
            x_639 = null;
            let x_640;
            x_640 = x_635["value"];
            if (RT.__truthy(RT["poet::not"](x_638))) {
              let x_641;
              x_641 = x_640;
              x_638 = true;
              x_635 = x_631["next"]();
              let x_642;
              let x_643;
              x_643 = RT["poet::apply"](RT["poet::object"], x_641);
              x_643["name"] = x_643["use"]["name"];
              RT["__retrieve_module"](x_643["use"]["name"]);
              x_642 = x_622["imports"]["set"](x_643["use"]["name"], x_643);
              x_639 = x_627["push"](x_642);
            } else {
            };
            x_636 = x_639;
          };
          x_633 = x_627;
        } else {
        };
        x_629 = x_633;
      } else {
      };
      x_625 = x_629;
    } else {
    };
    return x_625;
  };
  RT["__bootstrapped"] = true;
})(RT);// begin poet/reader
(function init(RT) {
RT.__import('poet/reader', 'poet', null);
if (RT.__modules) { RT.__modules['poet/reader'].ready = true; }

  RT.__def("poet/reader::make-reader", function(x_1, x_2) {
    return RT["poet::object"](RT["poet::keyword"]("input"), x_1, RT["poet::keyword"]("offset"), 0, RT["poet::keyword"]("position"), RT["poet::object"](RT["poet::keyword"]("line"), 0, RT["poet::keyword"]("column"), 0, RT["poet::keyword"]("origin"), x_2));
  });
  RT.__def("poet/reader::whitespace-regex", RegExp("\\s"));
  RT.__def("poet/reader::int-regex", RegExp("^(\\+|\\-)?\\d+$"));
  RT.__def("poet/reader::float-regex", RegExp("^(\\+|\\-)?\\d+\\.\\d+"));
  RT.__def("poet/reader::hex-regex", RegExp("([A-Fa-f0-9])+"));
  RT.__def("poet/reader::terminal-set", RT["poet::new"](Set, [" ", "\n", "\t", "\r", "\f", "(", ")", "[", "]", "{", "}", "'", ";", ",", "`"]));
  RT.__def("poet/reader::terminal?", function(x_3) {
    return RT["poet/reader::terminal-set"]["has"](x_3);
  });
  RT.__def("poet/reader::read-regex", function(x_4) {
    let x_5;
    x_5 = RT["poet::dup"](x_4["position"]);
    let x_6;
    x_6 = [];
    let x_7;
    x_7 = false;
    RT["poet/reader::get-char"](x_4);
    let x_8;
    for (;;) {
      let x_9;
      x_9 = RT["poet::not"](x_7);
      if (RT.__truthy(x_9)) {
        ;
      } else {
        break;
      };
      let x_10;
      x_10 = RT["poet/reader::get-char"](x_4);
      if (RT.__truthy(RT["poet::="](x_10, "#void"))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unclosed regex literal starting at ", x_5));
      } else {
        if (RT.__truthy(RT["poet::="](x_10, "/"))) {
          x_7 = true;
          x_8 = x_7;
        } else {
          if (RT.__truthy(RT["poet::="](x_10, "\\"))) {
            let x_11;
            x_11 = false;
            let x_12;
            x_12 = null;
            let x_13;
            x_13 = RT["poet/reader::peek-char"](x_4);
            if (RT.__truthy(RT["poet::not"](x_11))) {
              let x_14;
              x_14 = x_13;
              x_11 = true;
              if (RT.__truthy(RT["poet::="](x_14, "/"))) {
                RT["poet/reader::get-char"](x_4);
                x_12 = x_6["push"]("/");
              } else {
                x_12 = x_6["push"]("\\");
              };
            } else {
            };
            x_8 = x_12;
          } else {
            x_8 = x_6["push"](x_10);
          };
        };
      };
    };
    return RT["poet::list"](RT["poet::sym"]("js::RegExp"), x_6["join"](""));
  });
  RT.__def("poet/reader::apply-log-macro", function(x_15) {
    let x_16;
    x_16 = RT["poet/reader::read-form"](x_15);
    return RT["poet::list"](RT["poet::sym"]("poet::inspect-form"), x_16);
  });
  let x_17;
  x_17 = function() {
    return true;
  };
  let x_18;
  x_18 = function() {
    return false;
  };
  let x_19;
  x_19 = function() {
    return null;
  };
  let x_20;
  x_20 = function() {
    return (void 0);
  };
  let x_21;
  x_21 = function(x_22) {
    return RT["poet/reader::-read-doc-macro"](x_22);
  };
  let x_23;
  x_23 = function(x_24) {
    RT["poet/reader::unget-char"](x_24);
    return RT["poet/reader::read-regex"](x_24);
  };
  let x_25;
  x_25 = function(x_26) {
    RT["poet/reader::unget-char"](x_26);
    return RT["poet/reader::read-object"](x_26);
  };
  RT.__def("poet/reader::reader-macros", RT["poet::record"]("t", x_17, "f", x_18, "nil", x_19, "void", x_20, "doc", x_21, "p", RT["poet/reader::apply-log-macro"], "/", x_23, "{", x_25));
  RT.__def("poet/reader::-read-doc-macro", function(x_27) {
    let x_28;
    x_28 = false;
    let x_29;
    x_29 = null;
    let x_30;
    x_30 = RT["poet/reader::read-form"](x_27);
    if (RT.__truthy(RT["poet::not"](x_28))) {
      let x_31;
      x_31 = x_30;
      x_28 = true;
      let x_32;
      x_32 = false;
      let x_33;
      x_33 = null;
      let x_34;
      x_34 = RT["poet/reader::read-form"](x_27);
      if (RT.__truthy(RT["poet::not"](x_32))) {
        let x_35;
        x_35 = x_34;
        x_32 = true;
        let x_36;
        x_36 = false;
        let x_37;
        x_37 = null;
        let x_38;
        x_38 = [RT["poet::sym"]("doc"), RT["poet::sym"]("form")];
        if (RT.__truthy(RT["poet::not"](x_36))) {
          let x_39;
          x_39 = x_38;
          x_36 = true;
          let x_40;
          x_40 = false;
          let x_41;
          x_41 = null;
          let x_42;
          x_42 = [x_31, x_35];
          if (RT.__truthy(RT["poet::not"](x_40))) {
            let x_43;
            x_43 = x_42;
            x_40 = true;
            RT["poet::print"]("[inspect-form] ");
            RT["poet::print"]("\u001b[92m");
            RT["poet::pr"](x_39);
            RT["poet::println"]("\u001b[93m ");
            RT["poet::prn"](x_43);
            RT["poet::print"]("\u001b[0m");
            x_41 = x_43;
          } else {
          };
          x_37 = x_41;
        } else {
        };
        x_33 = RT["poet::list"](RT["poet::sym"]("poet::set-meta!"), "doc", x_35, x_31["trim"]());
      } else {
      };
      x_29 = x_33;
    } else {
    };
    return x_29;
  });
  RT.__def("poet/reader::-build-macro-trie", function() {
    let x_44;
    x_44 = RT["poet::object"]();
    let x_45;
    x_45 = false;
    let x_46;
    x_46 = null;
    let x_47;
    x_47 = [];
    if (RT.__truthy(RT["poet::not"](x_45))) {
      let x_48;
      x_48 = x_47;
      x_45 = true;
      let x_49;
      x_49 = false;
      let x_50;
      x_50 = null;
      let x_51;
      x_51 = Object["keys"](RT["poet/reader::reader-macros"])[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_49))) {
        let x_52;
        x_52 = x_51;
        x_49 = true;
        let x_53;
        x_53 = false;
        let x_54;
        x_54 = null;
        let x_55;
        x_55 = x_52["next"]();
        if (RT.__truthy(RT["poet::not"](x_53))) {
          let x_56;
          x_56 = x_55;
          x_53 = true;
          let x_57;
          for (;;) {
            let x_58;
            x_58 = RT["poet::not"](x_56["done"]);
            if (RT.__truthy(x_58)) {
              ;
            } else {
              break;
            };
            let x_59;
            x_59 = false;
            let x_60;
            x_60 = null;
            let x_61;
            x_61 = x_56["value"];
            if (RT.__truthy(RT["poet::not"](x_59))) {
              let x_62;
              x_62 = x_61;
              x_59 = true;
              x_56 = x_52["next"]();
              let x_63;
              let x_64;
              x_64 = x_44;
              let x_65;
              x_65 = false;
              let x_66;
              x_66 = null;
              let x_67;
              x_67 = [];
              if (RT.__truthy(RT["poet::not"](x_65))) {
                let x_68;
                x_68 = x_67;
                x_65 = true;
                let x_69;
                x_69 = false;
                let x_70;
                x_70 = null;
                let x_71;
                x_71 = x_62[Symbol["iterator"]]();
                if (RT.__truthy(RT["poet::not"](x_69))) {
                  let x_72;
                  x_72 = x_71;
                  x_69 = true;
                  let x_73;
                  x_73 = false;
                  let x_74;
                  x_74 = null;
                  let x_75;
                  x_75 = x_72["next"]();
                  if (RT.__truthy(RT["poet::not"](x_73))) {
                    let x_76;
                    x_76 = x_75;
                    x_73 = true;
                    let x_77;
                    for (;;) {
                      let x_78;
                      x_78 = RT["poet::not"](x_76["done"]);
                      if (RT.__truthy(x_78)) {
                        ;
                      } else {
                        break;
                      };
                      let x_79;
                      x_79 = false;
                      let x_80;
                      x_80 = null;
                      let x_81;
                      x_81 = x_76["value"];
                      if (RT.__truthy(RT["poet::not"](x_79))) {
                        let x_82;
                        x_82 = x_81;
                        x_79 = true;
                        x_76 = x_72["next"]();
                        let x_83;
                        let x_84;
                        x_84 = x_64[x_82];
                        if (RT.__truthy(x_84)) {
                          x_64[x_82] = x_84;
                        } else {
                          x_64[x_82] = RT["poet::object"]();
                        };
                        x_64 = x_64[x_82];
                        x_83 = x_64;
                        x_80 = x_68["push"](x_83);
                      } else {
                      };
                      x_77 = x_80;
                    };
                    x_74 = x_68;
                  } else {
                  };
                  x_70 = x_74;
                } else {
                };
                x_66 = x_70;
              } else {
              };
              x_64["key"] = x_62;
              x_63 = x_64["key"];
              x_60 = x_48["push"](x_63);
            } else {
            };
            x_57 = x_60;
          };
          x_54 = x_48;
        } else {
        };
        x_50 = x_54;
      } else {
      };
      x_46 = x_50;
    } else {
    };
    return x_44;
  });
  RT.__def("poet/reader::-macro-trie", RT["poet/reader::-build-macro-trie"](RT["poet/reader::reader-macros"]));
  RT.__def("poet/reader::peek-char", function(x_85) {
    return x_85["input"][x_85["offset"]];
  });
  RT.__def("poet/reader::unget-char", function(x_86) {
    x_86["offset"] = RT["poet::dec"](x_86["offset"]);
    return x_86["offset"];
  });
  RT.__def("poet/reader::get-char", function(x_87) {
    let x_88;
    x_88 = false;
    let x_89;
    x_89 = null;
    let x_90;
    x_90 = RT["poet/reader::peek-char"](x_87);
    if (RT.__truthy(RT["poet::not"](x_88))) {
      let x_91;
      x_91 = x_90;
      x_88 = true;
      x_87["offset"] = RT["poet::inc"](x_87["offset"]);
      RT["poet/reader::update-position"](x_87, x_91);
      x_89 = x_91;
    } else {
    };
    return x_89;
  });
  RT.__def("poet/reader::update-position", function(x_92, x_93) {
    if (RT.__truthy(RT["poet::="](x_93, "\n"))) {
      x_92["position"]["line"] = RT["poet::inc"](x_92["position"]["line"]);
      x_92["position"]["column"] = 0;
      return x_92["position"]["column"];
    } else {
      x_92["position"]["column"] = RT["poet::inc"](x_92["position"]["column"]);
      return x_92["position"]["column"];
    };
  });
  RT.__def("poet/reader::whitespace?", function(x_94) {
    return RT["poet/reader::whitespace-regex"]["test"](x_94);
  });
  RT.__def("poet/reader::comment-start?", function(x_95) {
    return RT["poet::="](x_95, ";");
  });
  RT.__def("poet/reader::newline?", function(x_96) {
    return RT["poet::="](x_96, "\n");
  });
  RT.__def("poet/reader::eof?", function(x_97) {
    return RT["poet::>="](x_97["offset"], x_97["input"]["length"]);
  });
  RT.__def("poet/reader::skip-comment", function(x_98) {
    RT["poet/reader::get-char"](x_98);
    let x_99;
    for (;;) {
      let x_100;
      let x_101;
      let x_102;
      x_102 = RT["poet/reader::eof?"](x_98);
      if (RT.__truthy(x_102)) {
        x_101 = x_102;
      } else {
        x_101 = RT["poet/reader::newline?"](RT["poet/reader::peek-char"](x_98));
      };
      x_100 = RT["poet::not"](x_101);
      if (RT.__truthy(x_100)) {
        ;
      } else {
        break;
      };
      x_99 = RT["poet/reader::get-char"](x_98);
    };
    return x_99;
  });
  RT.__def("poet/reader::skip-whitespace", function(x_103) {
    let x_104;
    x_104 = true;
    let x_105;
    for (;;) {
      if (RT.__truthy(x_104)) {
        ;
      } else {
        break;
      };
      let x_106;
      x_106 = false;
      let x_107;
      x_107 = null;
      let x_108;
      x_108 = RT["poet/reader::peek-char"](x_103);
      if (RT.__truthy(RT["poet::not"](x_106))) {
        let x_109;
        x_109 = x_108;
        x_106 = true;
        if (RT.__truthy(RT["poet/reader::whitespace?"](x_109))) {
          x_107 = RT["poet/reader::get-char"](x_103);
        } else {
          if (RT.__truthy(RT["poet/reader::comment-start?"](x_109))) {
            x_107 = RT["poet/reader::skip-comment"](x_103);
          } else {
            x_104 = false;
            x_107 = x_104;
          };
        };
      } else {
      };
      x_105 = x_107;
    };
    return x_105;
  });
  RT.__def("poet/reader::mismatched-delimiter-error", function(x_110, x_111) {
    throw RT["poet::new"](Error, RT["poet::str"]("mismatched delimiter ", x_110, " at: ", x_111));
  });
  RT.__def("poet/reader::unclosed-delimiter-error", function(x_112, x_113) {
    throw RT["poet::new"](Error, RT["poet::str"]("unclosed ", x_112, " starting at: ", x_113));
  });
  RT.__def("poet/reader::read-all", function(x_114, x_115) {
    let x_116;
    x_116 = RT["poet/reader::make-reader"](x_114, x_115);
    return RT["poet/reader::read-all*"](x_116);
  });
  RT.__def("poet/reader::read-all*", function(x_117) {
    let x_118;
    x_118 = [];
    RT["poet/reader::skip-whitespace"](x_117);
    let x_119;
    for (;;) {
      let x_120;
      x_120 = RT["poet::not"](RT["poet/reader::eof?"](x_117));
      if (RT.__truthy(x_120)) {
        ;
      } else {
        break;
      };
      x_118["push"](RT["poet/reader::read-form"](x_117));
      x_119 = RT["poet/reader::skip-whitespace"](x_117);
    };
    return x_118;
  });
  RT.__def("poet/reader::read-form", function(x_121) {
    let x_122;
    x_122 = false;
    let x_123;
    x_123 = null;
    let x_124;
    x_124 = RT["poet::dup"](x_121["position"]);
    if (RT.__truthy(RT["poet::not"](x_122))) {
      let x_125;
      x_125 = x_124;
      x_122 = true;
      let x_126;
      x_126 = false;
      let x_127;
      x_127 = null;
      let x_128;
      x_128 = RT["poet/reader::read-form*"](x_121);
      if (RT.__truthy(RT["poet::not"](x_126))) {
        let x_129;
        x_129 = x_128;
        x_126 = true;
        let x_130;
        let x_131;
        x_131 = RT["poet::list?"](x_129);
        if (RT.__truthy(x_131)) {
          x_130 = x_131;
        } else {
          let x_132;
          x_132 = RT["poet::sym?"](x_129);
          if (RT.__truthy(x_132)) {
            x_130 = x_132;
          } else {
            x_130 = RT["poet::array?"](x_129);
          };
        };
        if (RT.__truthy(x_130)) {
          RT["poet::set-meta!"](RT["poet::keyword"]("poet/reader::source"), x_129, x_125);
        } else {
        };
        x_127 = x_129;
      } else {
      };
      x_123 = x_127;
    } else {
    };
    return x_123;
  });
  RT.__def("poet/reader::read-form*", function(x_133) {
    RT["poet/reader::skip-whitespace"](x_133);
    let x_134;
    x_134 = false;
    let x_135;
    x_135 = null;
    let x_136;
    x_136 = RT["poet::dup"](x_133["position"]);
    if (RT.__truthy(RT["poet::not"](x_134))) {
      let x_137;
      x_137 = x_136;
      x_134 = true;
      let x_138;
      x_138 = RT["poet/reader::peek-char"](x_133);
      if (RT.__truthy(RT["poet::="](x_138, (void 0)))) {
        x_135 = null;
      } else {
        if (RT.__truthy(RT["poet::="](x_138, "#"))) {
          x_135 = RT["poet/reader::read-macro"](x_133);
        } else {
          if (RT.__truthy(RT["poet::="](x_138, "\""))) {
            x_135 = RT["poet/reader::read-string"](x_133);
          } else {
            if (RT.__truthy(RT["poet::="](x_138, "("))) {
              x_135 = RT["poet/reader::read-list"](x_133);
            } else {
              if (RT.__truthy(RT["poet::="](x_138, "["))) {
                x_135 = RT["poet/reader::read-array"](x_133);
              } else {
                if (RT.__truthy(RT["poet::="](x_138, "{"))) {
                  x_135 = RT["poet/reader::read-record"](x_133);
                } else {
                  if (RT.__truthy(RT["poet::="](x_138, "'"))) {
                    x_135 = RT["poet/reader::read-quote"](x_133);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_138, "`"))) {
                      x_135 = RT["poet/reader::read-quasiquote"](x_133);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_138, ","))) {
                        x_135 = RT["poet/reader::read-unquote"](x_133);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_138, ")"))) {
                          x_135 = RT["poet/reader::mismatched-delimiter-error"](")", x_137);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_138, "]"))) {
                            x_135 = RT["poet/reader::mismatched-delimiter-error"]("]", x_137);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_138, "}"))) {
                              x_135 = RT["poet/reader::mismatched-delimiter-error"]("}", x_137);
                            } else {
                              x_135 = RT["poet/reader::read-atom"](x_133);
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    } else {
    };
    return x_135;
  });
  RT.__def("poet/reader::read-macro", function(x_139) {
    let x_140;
    x_140 = RT["poet::dup"](x_139["position"]);
    RT["poet/reader::get-char"](x_139);
    let x_141;
    x_141 = "";
    let x_142;
    x_142 = RT["poet/reader::-macro-trie"];
    let x_143;
    x_143 = true;
    let x_144;
    for (;;) {
      if (RT.__truthy(x_143)) {
        ;
      } else {
        break;
      };
      let x_145;
      x_145 = RT["poet/reader::peek-char"](x_139);
      if (RT.__truthy(x_142[x_145])) {
        RT["poet/reader::get-char"](x_139);
        x_141 = RT["poet::str"](x_141, x_145);
        x_142 = x_142[x_145];
        x_144 = x_142;
      } else {
        x_143 = false;
        x_144 = x_143;
      };
    };
    if (RT.__truthy(RT["poet::not"](x_142["key"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_141, " ", x_140));
    } else {
    };
    let x_146;
    x_146 = RT["poet/reader::reader-macros"][x_141];
    if (RT.__truthy(RT["poet::not"](x_146))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_141, " ", x_140));
    } else {
    };
    return x_146(x_139);
  });
  RT.__def("poet/reader::escape-string-char", function(x_147, x_148) {
    let x_149;
    x_149 = x_147;
    if (RT.__truthy(RT["poet::="](x_149, "\\"))) {
      return "\\";
    } else {
      if (RT.__truthy(RT["poet::="](x_149, "\""))) {
        return "\"";
      } else {
        if (RT.__truthy(RT["poet::="](x_149, "f"))) {
          return "\f";
        } else {
          if (RT.__truthy(RT["poet::="](x_149, "t"))) {
            return "\t";
          } else {
            if (RT.__truthy(RT["poet::="](x_149, "n"))) {
              return "\n";
            } else {
              if (RT.__truthy(RT["poet::="](x_149, "r"))) {
                return "\r";
              } else {
                if (RT.__truthy(RT["poet::="](x_149, "b"))) {
                  return "\b";
                } else {
                  if (RT.__truthy(RT["poet::="](x_149, "x"))) {
                    let x_150;
                    x_150 = false;
                    let x_151;
                    x_151 = null;
                    let x_152;
                    x_152 = RT["poet/reader::get-char"](x_148);
                    if (RT.__truthy(RT["poet::not"](x_150))) {
                      let x_153;
                      x_153 = x_152;
                      x_150 = true;
                      let x_154;
                      x_154 = false;
                      let x_155;
                      x_155 = null;
                      let x_156;
                      x_156 = RT["poet/reader::get-char"](x_148);
                      if (RT.__truthy(RT["poet::not"](x_154))) {
                        let x_157;
                        x_157 = x_156;
                        x_154 = true;
                        let x_158;
                        x_158 = false;
                        let x_159;
                        x_159 = null;
                        let x_160;
                        x_160 = [x_153, x_157]["join"]("");
                        if (RT.__truthy(RT["poet::not"](x_158))) {
                          let x_161;
                          x_161 = x_160;
                          x_158 = true;
                          let x_162;
                          x_162 = false;
                          let x_163;
                          x_163 = null;
                          let x_164;
                          x_164 = parseInt(x_161, 16);
                          if (RT.__truthy(RT["poet::not"](x_162))) {
                            let x_165;
                            x_165 = x_164;
                            x_162 = true;
                            x_163 = String["fromCharCode"](x_165);
                          } else {
                          };
                          x_159 = x_163;
                        } else {
                        };
                        x_155 = x_159;
                      } else {
                      };
                      x_151 = x_155;
                    } else {
                    };
                    return x_151;
                  } else {
                    if (RT.__truthy(RT["poet::="](x_149, "u"))) {
                      let x_166;
                      x_166 = false;
                      let x_167;
                      x_167 = null;
                      let x_168;
                      x_168 = RT["poet/reader::get-char"](x_148);
                      if (RT.__truthy(RT["poet::not"](x_166))) {
                        let x_169;
                        x_169 = x_168;
                        x_166 = true;
                        let x_170;
                        x_170 = false;
                        let x_171;
                        x_171 = null;
                        let x_172;
                        x_172 = RT["poet/reader::get-char"](x_148);
                        if (RT.__truthy(RT["poet::not"](x_170))) {
                          let x_173;
                          x_173 = x_172;
                          x_170 = true;
                          let x_174;
                          x_174 = false;
                          let x_175;
                          x_175 = null;
                          let x_176;
                          x_176 = RT["poet/reader::get-char"](x_148);
                          if (RT.__truthy(RT["poet::not"](x_174))) {
                            let x_177;
                            x_177 = x_176;
                            x_174 = true;
                            let x_178;
                            x_178 = false;
                            let x_179;
                            x_179 = null;
                            let x_180;
                            x_180 = RT["poet/reader::get-char"](x_148);
                            if (RT.__truthy(RT["poet::not"](x_178))) {
                              let x_181;
                              x_181 = x_180;
                              x_178 = true;
                              let x_182;
                              x_182 = false;
                              let x_183;
                              x_183 = null;
                              let x_184;
                              x_184 = [x_169, x_173, x_177, x_181]["join"]("");
                              if (RT.__truthy(RT["poet::not"](x_182))) {
                                let x_185;
                                x_185 = x_184;
                                x_182 = true;
                                let x_186;
                                x_186 = false;
                                let x_187;
                                x_187 = null;
                                let x_188;
                                x_188 = parseInt(x_185, 16);
                                if (RT.__truthy(RT["poet::not"](x_186))) {
                                  let x_189;
                                  x_189 = x_188;
                                  x_186 = true;
                                  x_187 = null;
                                } else {
                                };
                                x_183 = x_187;
                              } else {
                              };
                              x_179 = x_183;
                            } else {
                            };
                            x_175 = x_179;
                          } else {
                          };
                          x_171 = x_175;
                        } else {
                        };
                        x_167 = x_171;
                      } else {
                      };
                      return x_167;
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("unrecognized escape char ", x_147));
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/reader::read-string", function(x_190) {
    let x_191;
    x_191 = RT["poet::dup"](x_190["position"]);
    let x_192;
    x_192 = [];
    RT["poet/reader::get-char"](x_190);
    let x_193;
    for (;;) {
      let x_194;
      let x_195;
      let x_196;
      x_196 = RT["poet/reader::eof?"](x_190);
      if (RT.__truthy(x_196)) {
        x_195 = x_196;
      } else {
        x_195 = RT["poet::="](RT["poet/reader::peek-char"](x_190), "\"");
      };
      x_194 = RT["poet::not"](x_195);
      if (RT.__truthy(x_194)) {
        ;
      } else {
        break;
      };
      let x_197;
      x_197 = RT["poet/reader::get-char"](x_190);
      if (RT.__truthy(RT["poet::not="](x_197, "\\"))) {
        x_193 = x_192["push"](x_197);
      } else {
        x_193 = x_192["push"](RT["poet/reader::escape-string-char"](RT["poet/reader::get-char"](x_190), x_190));
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](RT["poet/reader::peek-char"](x_190), "\"")))) {
      throw RT["poet::new"](Error, RT["poet::str"]("unclosed string literal at ", x_191));
    } else {
    };
    RT["poet/reader::get-char"](x_190);
    return x_192["join"]("");
  });
  RT.__def("poet/reader::read-list", function(x_198) {
    return RT["poet::apply"](RT["poet::list"], RT["poet/reader::read-sequence"](x_198, "(", ")"));
  });
  RT.__def("poet/reader::read-array", function(x_199) {
    return RT["poet/reader::read-sequence"](x_199, "[", "]");
  });
  RT.__def("poet/reader::read-record", function(x_200) {
    let x_201;
    x_201 = RT["poet/reader::read-sequence"](x_200, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::record")], x_201]));
  });
  RT.__def("poet/reader::read-object", function(x_202) {
    let x_203;
    x_203 = RT["poet/reader::read-sequence"](x_202, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::object")], x_203]));
  });
  RT.__def("poet/reader::read-sequence", function(x_204, x_205, x_206) {
    let x_207;
    x_207 = RT["poet::dup"](x_204["position"]);
    let x_208;
    x_208 = [];
    RT["poet/reader::get-char"](x_204);
    RT["poet/reader::skip-whitespace"](x_204);
    let x_209;
    for (;;) {
      let x_210;
      let x_211;
      let x_212;
      x_212 = RT["poet/reader::eof?"](x_204);
      if (RT.__truthy(x_212)) {
        x_211 = x_212;
      } else {
        x_211 = RT["poet::="](x_206, RT["poet/reader::peek-char"](x_204));
      };
      x_210 = RT["poet::not"](x_211);
      if (RT.__truthy(x_210)) {
        ;
      } else {
        break;
      };
      x_208["push"](RT["poet/reader::read-form"](x_204));
      x_209 = RT["poet/reader::skip-whitespace"](x_204);
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_206, RT["poet/reader::peek-char"](x_204))))) {
      RT["poet/reader::unclosed-delimiter-error"](x_205, x_207);
    } else {
    };
    RT["poet/reader::get-char"](x_204);
    return x_208;
  });
  RT.__def("poet/reader::read-quote", function(x_213) {
    RT["poet/reader::get-char"](x_213);
    return RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet/reader::read-form"](x_213));
  });
  RT.__def("poet/reader::read-quasiquote", function(x_214) {
    RT["poet/reader::get-char"](x_214);
    return RT["poet::list"](RT["poet::sym"]("poet::quasiquote"), RT["poet/reader::read-form"](x_214));
  });
  RT.__def("poet/reader::read-unquote", function(x_215) {
    RT["poet/reader::get-char"](x_215);
    if (RT.__truthy(RT["poet::="](RT["poet/reader::peek-char"](x_215), "@"))) {
      RT["poet/reader::get-char"](x_215);
      return RT["poet::list"](RT["poet::sym"]("poet::unquote-splicing"), RT["poet/reader::read-form"](x_215));
    } else {
      return RT["poet::list"](RT["poet::sym"]("poet::unquote"), RT["poet/reader::read-form"](x_215));
    };
  });
  RT.__def("poet/reader::read-atom", function(x_216) {
    let x_217;
    x_217 = [];
    let x_218;
    for (;;) {
      let x_219;
      let x_220;
      let x_221;
      x_221 = RT["poet/reader::eof?"](x_216);
      if (RT.__truthy(x_221)) {
        x_220 = x_221;
      } else {
        x_220 = RT["poet/reader::terminal?"](RT["poet/reader::peek-char"](x_216));
      };
      x_219 = RT["poet::not"](x_220);
      if (RT.__truthy(x_219)) {
        ;
      } else {
        break;
      };
      x_218 = x_217["push"](RT["poet/reader::get-char"](x_216));
    };
    return RT["poet/reader::parse-atom"](x_217["join"](""));
  });
  RT.__def("poet/reader::parse-atom", function(x_222) {
    if (RT.__truthy(RT["poet/reader::float-regex"]["test"](x_222))) {
      return parseFloat(x_222);
    } else {
      if (RT.__truthy(RT["poet/reader::int-regex"]["test"](x_222))) {
        return parseInt(x_222, 10);
      } else {
        if (RT.__truthy(x_222["startsWith"](":"))) {
          return RT["poet::keyword"](x_222["slice"](1));
        } else {
          return RT["poet::sym"](x_222);
        };
      };
    };
  });
})(RT);// begin poet/expander
(function init(RT) {
RT.__import('poet/expander', 'poet', null);
RT.__import('poet/expander', 'poet/expander/env', null);
if (RT.__modules) { RT.__modules['poet/expander'].ready = true; }

  RT.__def("poet/expander::*log-macro-expansions*", false);
  RT.__def("poet/expander::special-names", RT["poet::new"](Set, ["poet::$$quote", "poet::$$do", "poet::$$def", "poet::$$fn", "poet::$$defsyntax", "poet::$$defmacro", "poet::$$set!", "poet::$$if", "poet::$$let", "poet::$$while", "poet::$$invoke", "poet::$$get-property", "poet::$$set-property!", "poet::$$throw", "poet::$$try"]));
  RT.__def("poet/expander::special?", function(x_1) {
    let x_2;
    x_2 = RT["poet::sym?"](x_1);
    if (RT.__truthy(x_2)) {
      return RT["poet/expander::special-names"]["has"](x_1["name"]);
    } else {
      return x_2;
    };
  });
  RT.__def("poet/expander::expand", function(x_3, x_4) {
    let x_5;
    x_5 = null;
    let x_6;
    let x_7;
    x_7 = RT["poet::list?"](x_3);
    if (RT.__truthy(x_7)) {
      x_6 = x_7;
    } else {
      let x_8;
      x_8 = RT["poet::array?"](x_3);
      if (RT.__truthy(x_8)) {
        x_6 = x_8;
      } else {
        x_6 = RT["poet::sym?"](x_3);
      };
    };
    if (RT.__truthy(x_6)) {
      x_5 = RT["poet::get-meta"](RT["poet::keyword"]("poet/reader::source"), x_3);
    } else {
    };
    let x_9;
    x_9 = RT["poet/expander::expand*"](x_3, x_4);
    if (RT.__truthy(x_5)) {
      RT["poet::set-meta!"](RT["poet::keyword"]("poet/reader::source"), x_9, x_5);
    } else {
    };
    return x_9;
  });
  RT.__def("poet/expander::expand*", function(x_10, x_11) {
    if (RT.__truthy(RT["poet::list?"](x_10))) {
      return RT["poet/expander::expand-list"](x_10, x_11);
    } else {
      if (RT.__truthy(RT["poet::array?"](x_10))) {
        let x_12;
        x_12 = false;
        let x_13;
        x_13 = null;
        let x_14;
        x_14 = [];
        if (RT.__truthy(RT["poet::not"](x_12))) {
          let x_15;
          x_15 = x_14;
          x_12 = true;
          let x_16;
          x_16 = false;
          let x_17;
          x_17 = null;
          let x_18;
          x_18 = x_10[Symbol["iterator"]]();
          if (RT.__truthy(RT["poet::not"](x_16))) {
            let x_19;
            x_19 = x_18;
            x_16 = true;
            let x_20;
            x_20 = false;
            let x_21;
            x_21 = null;
            let x_22;
            x_22 = x_19["next"]();
            if (RT.__truthy(RT["poet::not"](x_20))) {
              let x_23;
              x_23 = x_22;
              x_20 = true;
              let x_24;
              for (;;) {
                let x_25;
                x_25 = RT["poet::not"](x_23["done"]);
                if (RT.__truthy(x_25)) {
                  ;
                } else {
                  break;
                };
                let x_26;
                x_26 = false;
                let x_27;
                x_27 = null;
                let x_28;
                x_28 = x_23["value"];
                if (RT.__truthy(RT["poet::not"](x_26))) {
                  let x_29;
                  x_29 = x_28;
                  x_26 = true;
                  x_23 = x_19["next"]();
                  x_27 = x_15["push"](RT["poet/expander::expand"](x_29, x_11));
                } else {
                };
                x_24 = x_27;
              };
              x_21 = x_15;
            } else {
            };
            x_17 = x_21;
          } else {
          };
          x_13 = x_17;
        } else {
        };
        return x_13;
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_10))) {
          return RT["poet/expander::expand-symbol"](x_10, x_11);
        } else {
          return x_10;
        };
      };
    };
  });
  RT.__def("poet/expander::expand-symbol", function(x_30, x_31) {
    let x_32;
    x_32 = x_30["name"]["split"](".");
    if (RT.__truthy(RT["poet::="](x_32["length"], 1))) {
      return RT["poet/expander/env::resolve"](x_30, x_31);
    } else {
      let x_33;
      x_33 = function(x_34) {
        return RT["poet::="](x_34, "");
      };
      if (RT.__truthy(x_32["some"](x_33))) {
        return RT["poet/expander/env::resolve"](x_30, x_31);
      } else {
        let x_35;
        x_35 = false;
        let x_36;
        x_36 = null;
        let x_37;
        x_37 = x_32[0];
        if (RT.__truthy(RT["poet::not"](x_35))) {
          let x_38;
          x_38 = x_37;
          x_35 = true;
          let x_39;
          x_39 = false;
          let x_40;
          x_40 = null;
          let x_41;
          x_41 = x_32["slice"](1);
          if (RT.__truthy(RT["poet::not"](x_39))) {
            let x_42;
            x_42 = x_41;
            x_39 = true;
            let x_43;
            x_43 = false;
            let x_44;
            x_44 = null;
            let x_45;
            x_45 = RT["poet::sym"](x_38);
            if (RT.__truthy(RT["poet::not"](x_43))) {
              let x_46;
              x_46 = x_45;
              x_43 = true;
              let x_47;
              x_47 = false;
              let x_48;
              x_48 = null;
              let x_49;
              x_49 = RT["poet/expander/env::get-tags"](x_30);
              if (RT.__truthy(RT["poet::not"](x_47))) {
                let x_50;
                x_50 = x_49;
                x_47 = true;
                let x_51;
                x_51 = false;
                let x_52;
                x_52 = null;
                let x_53;
                x_53 = RT["poet/expander/env::set-tags"](x_46, x_50);
                if (RT.__truthy(RT["poet::not"](x_51))) {
                  let x_54;
                  x_54 = x_53;
                  x_51 = true;
                  let x_55;
                  x_55 = false;
                  let x_56;
                  x_56 = null;
                  let x_57;
                  x_57 = RT["poet/expander/env::resolve"](x_46, x_31);
                  if (RT.__truthy(RT["poet::not"](x_55))) {
                    let x_58;
                    x_58 = x_57;
                    x_55 = true;
                    let x_59;
                    x_59 = false;
                    let x_60;
                    x_60 = null;
                    let x_61;
                    x_61 = x_58;
                    if (RT.__truthy(RT["poet::not"](x_59))) {
                      let x_62;
                      x_62 = x_61;
                      x_59 = true;
                      let x_63;
                      x_63 = false;
                      let x_64;
                      x_64 = null;
                      let x_65;
                      x_65 = [];
                      if (RT.__truthy(RT["poet::not"](x_63))) {
                        let x_66;
                        x_66 = x_65;
                        x_63 = true;
                        let x_67;
                        x_67 = false;
                        let x_68;
                        x_68 = null;
                        let x_69;
                        x_69 = x_42[Symbol["iterator"]]();
                        if (RT.__truthy(RT["poet::not"](x_67))) {
                          let x_70;
                          x_70 = x_69;
                          x_67 = true;
                          let x_71;
                          x_71 = false;
                          let x_72;
                          x_72 = null;
                          let x_73;
                          x_73 = x_70["next"]();
                          if (RT.__truthy(RT["poet::not"](x_71))) {
                            let x_74;
                            x_74 = x_73;
                            x_71 = true;
                            let x_75;
                            for (;;) {
                              let x_76;
                              x_76 = RT["poet::not"](x_74["done"]);
                              if (RT.__truthy(x_76)) {
                                ;
                              } else {
                                break;
                              };
                              let x_77;
                              x_77 = false;
                              let x_78;
                              x_78 = null;
                              let x_79;
                              x_79 = x_74["value"];
                              if (RT.__truthy(RT["poet::not"](x_77))) {
                                let x_80;
                                x_80 = x_79;
                                x_77 = true;
                                x_74 = x_70["next"]();
                                let x_81;
                                let x_82;
                                x_82 = false;
                                let x_83;
                                x_83 = null;
                                let x_84;
                                x_84 = parseInt(x_80, 10);
                                if (RT.__truthy(RT["poet::not"](x_82))) {
                                  let x_85;
                                  x_85 = x_84;
                                  x_82 = true;
                                  let x_86;
                                  x_86 = false;
                                  let x_87;
                                  x_87 = null;
                                  let x_88;
                                  if (RT.__truthy(isNaN(x_85))) {
                                    x_88 = x_80;
                                  } else {
                                    x_88 = x_85;
                                  };
                                  if (RT.__truthy(RT["poet::not"](x_86))) {
                                    let x_89;
                                    x_89 = x_88;
                                    x_86 = true;
                                    x_62 = RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), x_62, x_89);
                                    x_87 = x_62;
                                  } else {
                                  };
                                  x_83 = x_87;
                                } else {
                                };
                                x_81 = x_83;
                                x_78 = x_66["push"](x_81);
                              } else {
                              };
                              x_75 = x_78;
                            };
                            x_72 = x_66;
                          } else {
                          };
                          x_68 = x_72;
                        } else {
                        };
                        x_64 = x_68;
                      } else {
                      };
                      x_60 = x_62;
                    } else {
                    };
                    x_56 = x_60;
                  } else {
                  };
                  x_52 = x_56;
                } else {
                };
                x_48 = x_52;
              } else {
              };
              x_44 = x_48;
            } else {
            };
            x_40 = x_44;
          } else {
          };
          x_36 = x_40;
        } else {
        };
        return x_36;
      };
    };
  });
  RT.__def("poet/expander::macro?", function(x_90, x_91) {
    let x_92;
    x_92 = RT["poet::sym?"](x_90);
    if (RT.__truthy(x_92)) {
      return RT["__macros"][RT["poet/expander/env::resolve"](x_90, x_91)["name"]];
    } else {
      return x_92;
    };
  });
  RT.__def("poet/expander::front-dotted?", function(x_93) {
    let x_94;
    x_94 = RT["poet::sym?"](x_93);
    if (RT.__truthy(x_94)) {
      let x_95;
      x_95 = RT["poet::>"](x_93["name"]["length"], 1);
      if (RT.__truthy(x_95)) {
        let x_96;
        x_96 = RT["poet::="](x_93["name"][0], ".");
        if (RT.__truthy(x_96)) {
          let x_97;
          x_97 = RT["poet::not="](x_93["name"][1], ".");
          if (RT.__truthy(x_97)) {
            return RT["poet::="](2, x_93["name"]["split"](".")["length"]);
          } else {
            return x_97;
          };
        } else {
          return x_96;
        };
      } else {
        return x_95;
      };
    } else {
      return x_94;
    };
  });
  RT.__def("poet/expander::expand-front-dotted-list", function(x_98, x_99) {
    let x_100;
    x_100 = RT["poet::apply"](RT["poet::array"], x_98);
    let x_101;
    x_101 = x_100[0]["name"]["substring"](1);
    let x_102;
    let x_103;
    x_103 = false;
    let x_104;
    x_104 = null;
    let x_105;
    x_105 = [];
    if (RT.__truthy(RT["poet::not"](x_103))) {
      let x_106;
      x_106 = x_105;
      x_103 = true;
      let x_107;
      x_107 = false;
      let x_108;
      x_108 = null;
      let x_109;
      x_109 = x_100["slice"](1)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_107))) {
        let x_110;
        x_110 = x_109;
        x_107 = true;
        let x_111;
        x_111 = false;
        let x_112;
        x_112 = null;
        let x_113;
        x_113 = x_110["next"]();
        if (RT.__truthy(RT["poet::not"](x_111))) {
          let x_114;
          x_114 = x_113;
          x_111 = true;
          let x_115;
          for (;;) {
            let x_116;
            x_116 = RT["poet::not"](x_114["done"]);
            if (RT.__truthy(x_116)) {
              ;
            } else {
              break;
            };
            let x_117;
            x_117 = false;
            let x_118;
            x_118 = null;
            let x_119;
            x_119 = x_114["value"];
            if (RT.__truthy(RT["poet::not"](x_117))) {
              let x_120;
              x_120 = x_119;
              x_117 = true;
              x_114 = x_110["next"]();
              x_118 = x_106["push"](RT["poet/expander::expand"](x_120, x_99));
            } else {
            };
            x_115 = x_118;
          };
          x_112 = x_106;
        } else {
        };
        x_108 = x_112;
      } else {
      };
      x_104 = x_108;
    } else {
    };
    x_102 = x_104;
    let x_121;
    x_121 = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("poet::$$invoke"), x_102[0], x_101, x_102["slice"](1));
    return x_121;
  });
  RT.__def("poet/expander::expand-list", function(x_122, x_123) {
    if (RT.__truthy(RT["poet/expander::front-dotted?"](RT["poet::first"](x_122)))) {
      return RT["poet/expander::expand-front-dotted-list"](x_122, x_123);
    } else {
      return RT["poet/expander::expand-list*"](x_122, x_123);
    };
  });
  RT.__def("poet/expander::expand-list*", function(x_124, x_125) {
    let x_126;
    x_126 = RT["poet/expander::expand"](RT["poet::first"](x_124), x_125);
    let x_127;
    x_127 = RT["poet::rest"](x_124);
    if (RT.__truthy(RT["poet/expander::front-dotted?"](x_126))) {
      return RT["poet/expander::expand-front-dotted-list"](RT["poet::apply"](RT["poet::list"], x_126, x_127), x_125);
    } else {
      if (RT.__truthy(RT["poet/expander::macro?"](x_126, x_125))) {
        return RT["poet/expander::expand-macro"](x_126, x_124, x_125);
      } else {
        if (RT.__truthy(RT["poet/expander::special?"](x_126, x_125))) {
          return RT["poet/expander::expand-special"](x_126, x_127, x_125);
        } else {
          let x_128;
          let x_129;
          x_129 = false;
          let x_130;
          x_130 = null;
          let x_131;
          x_131 = [];
          if (RT.__truthy(RT["poet::not"](x_129))) {
            let x_132;
            x_132 = x_131;
            x_129 = true;
            let x_133;
            x_133 = false;
            let x_134;
            x_134 = null;
            let x_135;
            x_135 = x_127[Symbol["iterator"]]();
            if (RT.__truthy(RT["poet::not"](x_133))) {
              let x_136;
              x_136 = x_135;
              x_133 = true;
              let x_137;
              x_137 = false;
              let x_138;
              x_138 = null;
              let x_139;
              x_139 = x_136["next"]();
              if (RT.__truthy(RT["poet::not"](x_137))) {
                let x_140;
                x_140 = x_139;
                x_137 = true;
                let x_141;
                for (;;) {
                  let x_142;
                  x_142 = RT["poet::not"](x_140["done"]);
                  if (RT.__truthy(x_142)) {
                    ;
                  } else {
                    break;
                  };
                  let x_143;
                  x_143 = false;
                  let x_144;
                  x_144 = null;
                  let x_145;
                  x_145 = x_140["value"];
                  if (RT.__truthy(RT["poet::not"](x_143))) {
                    let x_146;
                    x_146 = x_145;
                    x_143 = true;
                    x_140 = x_136["next"]();
                    x_144 = x_132["push"](RT["poet/expander::expand"](x_146, x_125));
                  } else {
                  };
                  x_141 = x_144;
                };
                x_138 = x_132;
              } else {
              };
              x_134 = x_138;
            } else {
            };
            x_130 = x_134;
          } else {
          };
          x_128 = x_130;
          return RT["poet::apply"](RT["poet::list"], x_126, x_128);
        };
      };
    };
  });
  RT.__def("poet/expander::expand-macro", function(x_147, x_148, x_149) {
    if (RT.__truthy(RT["poet/expander::*log-macro-expansions*"])) {
      let x_150;
      x_150 = false;
      let x_151;
      x_151 = null;
      let x_152;
      x_152 = RT["poet::sym"]("form");
      if (RT.__truthy(RT["poet::not"](x_150))) {
        let x_153;
        x_153 = x_152;
        x_150 = true;
        let x_154;
        x_154 = false;
        let x_155;
        x_155 = null;
        let x_156;
        x_156 = x_148;
        if (RT.__truthy(RT["poet::not"](x_154))) {
          let x_157;
          x_157 = x_156;
          x_154 = true;
          RT["poet::print"]("[inspect-form] ");
          RT["poet::print"]("\u001b[92m");
          RT["poet::pr"](x_153);
          RT["poet::println"]("\u001b[93m ");
          RT["poet::prn"](x_157);
          RT["poet::print"]("\u001b[0m");
          x_155 = x_157;
        } else {
        };
        x_151 = x_155;
      } else {
      };
    } else {
    };
    let x_158;
    x_158 = RT["__macros"][x_147["name"]]["getValue"]();
    let x_159;
    x_159 = x_158(x_148, x_149);
    if (RT.__truthy(RT["poet/expander::*log-macro-expansion*"])) {
      let x_160;
      x_160 = false;
      let x_161;
      x_161 = null;
      let x_162;
      x_162 = RT["poet::sym"]("transformed");
      if (RT.__truthy(RT["poet::not"](x_160))) {
        let x_163;
        x_163 = x_162;
        x_160 = true;
        let x_164;
        x_164 = false;
        let x_165;
        x_165 = null;
        let x_166;
        x_166 = x_159;
        if (RT.__truthy(RT["poet::not"](x_164))) {
          let x_167;
          x_167 = x_166;
          x_164 = true;
          RT["poet::print"]("[inspect-form] ");
          RT["poet::print"]("\u001b[92m");
          RT["poet::pr"](x_163);
          RT["poet::println"]("\u001b[93m ");
          RT["poet::prn"](x_167);
          RT["poet::print"]("\u001b[0m");
          x_165 = x_167;
        } else {
        };
        x_161 = x_165;
      } else {
      };
    } else {
    };
    return RT["poet/expander::expand"](x_159, x_149);
  });
  RT.__def("poet/expander::expand-special", function(x_168, x_169, x_170) {
    let x_171;
    x_171 = RT["poet::apply"](RT["poet::array"], x_169);
    let x_172;
    x_172 = x_168;
    if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$do")))) {
      return RT["poet::apply"](RT["poet::list"], x_168, RT["poet/expander::expand-body"](x_171, x_170));
    } else {
      if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$def")))) {
        return RT["poet/expander::expand-def"](x_168, x_171, x_170);
      } else {
        if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$fn")))) {
          return RT["poet/expander::expand-fn"](x_168, x_171, x_170);
        } else {
          if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$let")))) {
            return RT["poet/expander::expand-let"](x_168, x_171, x_170);
          } else {
            if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$defsyntax")))) {
              return RT["poet/expander::expand-defsyntax"](x_168, x_171, x_170);
            } else {
              if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$defmacro")))) {
                return RT["poet/expander::expand-defmacro"](x_168, x_171, x_170);
              } else {
                if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$set!")))) {
                  let x_173;
                  x_173 = false;
                  let x_174;
                  x_174 = null;
                  let x_175;
                  x_175 = RT["poet/expander::expand"](x_171[0], x_170);
                  if (RT.__truthy(RT["poet::not"](x_173))) {
                    let x_176;
                    x_176 = x_175;
                    x_173 = true;
                    let x_177;
                    let x_178;
                    x_178 = RT["poet::list?"](x_176);
                    if (RT.__truthy(x_178)) {
                      x_177 = RT["poet::="](RT["poet::first"](x_176), RT["poet::sym"]("poet::$$get-property"));
                    } else {
                      x_177 = x_178;
                    };
                    if (RT.__truthy(x_177)) {
                      let x_179;
                      x_179 = false;
                      let x_180;
                      x_180 = null;
                      let x_181;
                      x_181 = RT["poet::apply"](RT["poet::array"], x_176);
                      if (RT.__truthy(RT["poet::not"](x_179))) {
                        let x_182;
                        x_182 = x_181;
                        x_179 = true;
                        x_180 = RT["poet::list"](RT["poet::sym"]("poet::$$set-property!"), x_182[1], x_182[2], RT["poet/expander::expand"](x_171[1], x_170));
                      } else {
                      };
                      x_174 = x_180;
                    } else {
                      x_174 = RT["poet::list"](x_168, RT["poet/expander::expand"](x_171[0], x_170), RT["poet/expander::expand"](x_171[1], x_170));
                    };
                  } else {
                  };
                  return x_174;
                } else {
                  if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet::list"](x_168, RT["poet/expander::expand"](x_171[0], x_170), RT["poet/expander::expand"](x_171[1], x_170), RT["poet/expander::expand"](x_171[2], x_170));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$while")))) {
                      let x_183;
                      let x_184;
                      x_184 = false;
                      let x_185;
                      x_185 = null;
                      let x_186;
                      x_186 = [];
                      if (RT.__truthy(RT["poet::not"](x_184))) {
                        let x_187;
                        x_187 = x_186;
                        x_184 = true;
                        let x_188;
                        x_188 = false;
                        let x_189;
                        x_189 = null;
                        let x_190;
                        x_190 = x_171[Symbol["iterator"]]();
                        if (RT.__truthy(RT["poet::not"](x_188))) {
                          let x_191;
                          x_191 = x_190;
                          x_188 = true;
                          let x_192;
                          x_192 = false;
                          let x_193;
                          x_193 = null;
                          let x_194;
                          x_194 = x_191["next"]();
                          if (RT.__truthy(RT["poet::not"](x_192))) {
                            let x_195;
                            x_195 = x_194;
                            x_192 = true;
                            let x_196;
                            for (;;) {
                              let x_197;
                              x_197 = RT["poet::not"](x_195["done"]);
                              if (RT.__truthy(x_197)) {
                                ;
                              } else {
                                break;
                              };
                              let x_198;
                              x_198 = false;
                              let x_199;
                              x_199 = null;
                              let x_200;
                              x_200 = x_195["value"];
                              if (RT.__truthy(RT["poet::not"](x_198))) {
                                let x_201;
                                x_201 = x_200;
                                x_198 = true;
                                x_195 = x_191["next"]();
                                x_199 = x_187["push"](RT["poet/expander::expand"](x_201, x_170));
                              } else {
                              };
                              x_196 = x_199;
                            };
                            x_193 = x_187;
                          } else {
                          };
                          x_189 = x_193;
                        } else {
                        };
                        x_185 = x_189;
                      } else {
                      };
                      x_183 = x_185;
                      return RT["poet::apply"](RT["poet::list"], x_168, x_183);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$invoke")))) {
                        let x_202;
                        x_202 = false;
                        let x_203;
                        x_203 = null;
                        let x_204;
                        let x_205;
                        let x_206;
                        x_206 = false;
                        let x_207;
                        x_207 = null;
                        let x_208;
                        x_208 = [];
                        if (RT.__truthy(RT["poet::not"](x_206))) {
                          let x_209;
                          x_209 = x_208;
                          x_206 = true;
                          let x_210;
                          x_210 = false;
                          let x_211;
                          x_211 = null;
                          let x_212;
                          x_212 = x_171[Symbol["iterator"]]();
                          if (RT.__truthy(RT["poet::not"](x_210))) {
                            let x_213;
                            x_213 = x_212;
                            x_210 = true;
                            let x_214;
                            x_214 = false;
                            let x_215;
                            x_215 = null;
                            let x_216;
                            x_216 = x_213["next"]();
                            if (RT.__truthy(RT["poet::not"](x_214))) {
                              let x_217;
                              x_217 = x_216;
                              x_214 = true;
                              let x_218;
                              for (;;) {
                                let x_219;
                                x_219 = RT["poet::not"](x_217["done"]);
                                if (RT.__truthy(x_219)) {
                                  ;
                                } else {
                                  break;
                                };
                                let x_220;
                                x_220 = false;
                                let x_221;
                                x_221 = null;
                                let x_222;
                                x_222 = x_217["value"];
                                if (RT.__truthy(RT["poet::not"](x_220))) {
                                  let x_223;
                                  x_223 = x_222;
                                  x_220 = true;
                                  x_217 = x_213["next"]();
                                  x_221 = x_209["push"](RT["poet/expander::expand"](x_223, x_170));
                                } else {
                                };
                                x_218 = x_221;
                              };
                              x_215 = x_209;
                            } else {
                            };
                            x_211 = x_215;
                          } else {
                          };
                          x_207 = x_211;
                        } else {
                        };
                        x_205 = x_207;
                        x_204 = RT["poet::apply"](RT["poet::list"], x_168, x_205);
                        if (RT.__truthy(RT["poet::not"](x_202))) {
                          let x_224;
                          x_224 = x_204;
                          x_202 = true;
                          x_203 = x_224;
                        } else {
                        };
                        return x_203;
                      } else {
                        if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$get-property")))) {
                          let x_225;
                          let x_226;
                          x_226 = false;
                          let x_227;
                          x_227 = null;
                          let x_228;
                          x_228 = [];
                          if (RT.__truthy(RT["poet::not"](x_226))) {
                            let x_229;
                            x_229 = x_228;
                            x_226 = true;
                            let x_230;
                            x_230 = false;
                            let x_231;
                            x_231 = null;
                            let x_232;
                            x_232 = x_171[Symbol["iterator"]]();
                            if (RT.__truthy(RT["poet::not"](x_230))) {
                              let x_233;
                              x_233 = x_232;
                              x_230 = true;
                              let x_234;
                              x_234 = false;
                              let x_235;
                              x_235 = null;
                              let x_236;
                              x_236 = x_233["next"]();
                              if (RT.__truthy(RT["poet::not"](x_234))) {
                                let x_237;
                                x_237 = x_236;
                                x_234 = true;
                                let x_238;
                                for (;;) {
                                  let x_239;
                                  x_239 = RT["poet::not"](x_237["done"]);
                                  if (RT.__truthy(x_239)) {
                                    ;
                                  } else {
                                    break;
                                  };
                                  let x_240;
                                  x_240 = false;
                                  let x_241;
                                  x_241 = null;
                                  let x_242;
                                  x_242 = x_237["value"];
                                  if (RT.__truthy(RT["poet::not"](x_240))) {
                                    let x_243;
                                    x_243 = x_242;
                                    x_240 = true;
                                    x_237 = x_233["next"]();
                                    x_241 = x_229["push"](RT["poet/expander::expand"](x_243, x_170));
                                  } else {
                                  };
                                  x_238 = x_241;
                                };
                                x_235 = x_229;
                              } else {
                              };
                              x_231 = x_235;
                            } else {
                            };
                            x_227 = x_231;
                          } else {
                          };
                          x_225 = x_227;
                          return RT["poet::apply"](RT["poet::list"], x_168, x_225);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$set-property!")))) {
                            let x_244;
                            let x_245;
                            x_245 = false;
                            let x_246;
                            x_246 = null;
                            let x_247;
                            x_247 = [];
                            if (RT.__truthy(RT["poet::not"](x_245))) {
                              let x_248;
                              x_248 = x_247;
                              x_245 = true;
                              let x_249;
                              x_249 = false;
                              let x_250;
                              x_250 = null;
                              let x_251;
                              x_251 = x_171[Symbol["iterator"]]();
                              if (RT.__truthy(RT["poet::not"](x_249))) {
                                let x_252;
                                x_252 = x_251;
                                x_249 = true;
                                let x_253;
                                x_253 = false;
                                let x_254;
                                x_254 = null;
                                let x_255;
                                x_255 = x_252["next"]();
                                if (RT.__truthy(RT["poet::not"](x_253))) {
                                  let x_256;
                                  x_256 = x_255;
                                  x_253 = true;
                                  let x_257;
                                  for (;;) {
                                    let x_258;
                                    x_258 = RT["poet::not"](x_256["done"]);
                                    if (RT.__truthy(x_258)) {
                                      ;
                                    } else {
                                      break;
                                    };
                                    let x_259;
                                    x_259 = false;
                                    let x_260;
                                    x_260 = null;
                                    let x_261;
                                    x_261 = x_256["value"];
                                    if (RT.__truthy(RT["poet::not"](x_259))) {
                                      let x_262;
                                      x_262 = x_261;
                                      x_259 = true;
                                      x_256 = x_252["next"]();
                                      x_260 = x_248["push"](RT["poet/expander::expand"](x_262, x_170));
                                    } else {
                                    };
                                    x_257 = x_260;
                                  };
                                  x_254 = x_248;
                                } else {
                                };
                                x_250 = x_254;
                              } else {
                              };
                              x_246 = x_250;
                            } else {
                            };
                            x_244 = x_246;
                            return RT["poet::apply"](RT["poet::list"], x_168, x_244);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$throw")))) {
                              let x_263;
                              let x_264;
                              x_264 = false;
                              let x_265;
                              x_265 = null;
                              let x_266;
                              x_266 = [];
                              if (RT.__truthy(RT["poet::not"](x_264))) {
                                let x_267;
                                x_267 = x_266;
                                x_264 = true;
                                let x_268;
                                x_268 = false;
                                let x_269;
                                x_269 = null;
                                let x_270;
                                x_270 = x_171[Symbol["iterator"]]();
                                if (RT.__truthy(RT["poet::not"](x_268))) {
                                  let x_271;
                                  x_271 = x_270;
                                  x_268 = true;
                                  let x_272;
                                  x_272 = false;
                                  let x_273;
                                  x_273 = null;
                                  let x_274;
                                  x_274 = x_271["next"]();
                                  if (RT.__truthy(RT["poet::not"](x_272))) {
                                    let x_275;
                                    x_275 = x_274;
                                    x_272 = true;
                                    let x_276;
                                    for (;;) {
                                      let x_277;
                                      x_277 = RT["poet::not"](x_275["done"]);
                                      if (RT.__truthy(x_277)) {
                                        ;
                                      } else {
                                        break;
                                      };
                                      let x_278;
                                      x_278 = false;
                                      let x_279;
                                      x_279 = null;
                                      let x_280;
                                      x_280 = x_275["value"];
                                      if (RT.__truthy(RT["poet::not"](x_278))) {
                                        let x_281;
                                        x_281 = x_280;
                                        x_278 = true;
                                        x_275 = x_271["next"]();
                                        x_279 = x_267["push"](RT["poet/expander::expand"](x_281, x_170));
                                      } else {
                                      };
                                      x_276 = x_279;
                                    };
                                    x_273 = x_267;
                                  } else {
                                  };
                                  x_269 = x_273;
                                } else {
                                };
                                x_265 = x_269;
                              } else {
                              };
                              x_263 = x_265;
                              return RT["poet::apply"](RT["poet::list"], x_168, x_263);
                            } else {
                              if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$try")))) {
                                return RT["poet/expander::expand-try"](x_168, x_171, x_170);
                              } else {
                                if (RT.__truthy(RT["poet::="](x_172, RT["poet::sym"]("poet::$$quote")))) {
                                  return RT["poet::list"](x_168, x_171[0]);
                                } else {
                                  throw RT["poet::new"](Error, RT["poet::str"]("fallthrough on special form ", x_168));
                                };
                              };
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander::expand-body", function(x_282, x_283) {
    let x_284;
    x_284 = false;
    let x_285;
    x_285 = null;
    let x_286;
    x_286 = [];
    if (RT.__truthy(RT["poet::not"](x_284))) {
      let x_287;
      x_287 = x_286;
      x_284 = true;
      let x_288;
      x_288 = false;
      let x_289;
      x_289 = null;
      let x_290;
      x_290 = x_282[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_288))) {
        let x_291;
        x_291 = x_290;
        x_288 = true;
        let x_292;
        x_292 = false;
        let x_293;
        x_293 = null;
        let x_294;
        x_294 = x_291["next"]();
        if (RT.__truthy(RT["poet::not"](x_292))) {
          let x_295;
          x_295 = x_294;
          x_292 = true;
          let x_296;
          for (;;) {
            let x_297;
            x_297 = RT["poet::not"](x_295["done"]);
            if (RT.__truthy(x_297)) {
              ;
            } else {
              break;
            };
            let x_298;
            x_298 = false;
            let x_299;
            x_299 = null;
            let x_300;
            x_300 = x_295["value"];
            if (RT.__truthy(RT["poet::not"](x_298))) {
              let x_301;
              x_301 = x_300;
              x_298 = true;
              x_295 = x_291["next"]();
              x_299 = x_287["push"](RT["poet/expander::expand"](x_301, x_283));
            } else {
            };
            x_296 = x_299;
          };
          x_293 = x_287;
        } else {
        };
        x_289 = x_293;
      } else {
      };
      x_285 = x_289;
    } else {
    };
    return x_285;
  });
  RT.__def("poet/expander::expand-object", function(x_302, x_303) {
    let x_304;
    x_304 = Object["keys"](x_302);
    let x_305;
    let x_306;
    x_306 = false;
    let x_307;
    x_307 = null;
    let x_308;
    x_308 = [];
    if (RT.__truthy(RT["poet::not"](x_306))) {
      let x_309;
      x_309 = x_308;
      x_306 = true;
      let x_310;
      x_310 = false;
      let x_311;
      x_311 = null;
      let x_312;
      x_312 = Object["values"](x_302)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_310))) {
        let x_313;
        x_313 = x_312;
        x_310 = true;
        let x_314;
        x_314 = false;
        let x_315;
        x_315 = null;
        let x_316;
        x_316 = x_313["next"]();
        if (RT.__truthy(RT["poet::not"](x_314))) {
          let x_317;
          x_317 = x_316;
          x_314 = true;
          let x_318;
          for (;;) {
            let x_319;
            x_319 = RT["poet::not"](x_317["done"]);
            if (RT.__truthy(x_319)) {
              ;
            } else {
              break;
            };
            let x_320;
            x_320 = false;
            let x_321;
            x_321 = null;
            let x_322;
            x_322 = x_317["value"];
            if (RT.__truthy(RT["poet::not"](x_320))) {
              let x_323;
              x_323 = x_322;
              x_320 = true;
              x_317 = x_313["next"]();
              x_321 = x_309["push"](RT["poet/expander::expand"](x_323, x_303));
            } else {
            };
            x_318 = x_321;
          };
          x_315 = x_309;
        } else {
        };
        x_311 = x_315;
      } else {
      };
      x_307 = x_311;
    } else {
    };
    x_305 = x_307;
    return RT["poet::apply"](RT["poet::object"], RT["poet::interleave"](x_304, x_305));
  });
  RT.__def("poet/expander::expand-record", function(x_324, x_325) {
    let x_326;
    x_326 = Object["keys"](x_324);
    let x_327;
    let x_328;
    x_328 = false;
    let x_329;
    x_329 = null;
    let x_330;
    x_330 = [];
    if (RT.__truthy(RT["poet::not"](x_328))) {
      let x_331;
      x_331 = x_330;
      x_328 = true;
      let x_332;
      x_332 = false;
      let x_333;
      x_333 = null;
      let x_334;
      x_334 = Object["values"](x_324)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_332))) {
        let x_335;
        x_335 = x_334;
        x_332 = true;
        let x_336;
        x_336 = false;
        let x_337;
        x_337 = null;
        let x_338;
        x_338 = x_335["next"]();
        if (RT.__truthy(RT["poet::not"](x_336))) {
          let x_339;
          x_339 = x_338;
          x_336 = true;
          let x_340;
          for (;;) {
            let x_341;
            x_341 = RT["poet::not"](x_339["done"]);
            if (RT.__truthy(x_341)) {
              ;
            } else {
              break;
            };
            let x_342;
            x_342 = false;
            let x_343;
            x_343 = null;
            let x_344;
            x_344 = x_339["value"];
            if (RT.__truthy(RT["poet::not"](x_342))) {
              let x_345;
              x_345 = x_344;
              x_342 = true;
              x_339 = x_335["next"]();
              x_343 = x_331["push"](RT["poet/expander::expand"](x_345, x_325));
            } else {
            };
            x_340 = x_343;
          };
          x_337 = x_331;
        } else {
        };
        x_333 = x_337;
      } else {
      };
      x_329 = x_333;
    } else {
    };
    x_327 = x_329;
    RT["poet::interleave"](x_326, x_327);
    return RT["poet::apply"](RT["poet::record"], RT["poet::interleave"](x_326, x_327));
  });
  RT.__def("poet/expander::expand-def", function(x_346, x_347, x_348) {
    let x_349;
    x_349 = RT["poet/expander/env::bind"](x_347[0], x_348);
    let x_350;
    x_350 = RT["poet::list"](x_346, x_349, RT["poet/expander::expand"](x_347[1], x_348));
    return x_350;
  });
  RT.__def("poet/expander::expand-fn", function(x_351, x_352, x_353) {
    let x_354;
    x_354 = RT["poet/expander/env::extend"](x_353);
    let x_355;
    x_355 = x_352[0];
    let x_356;
    x_356 = x_352[1];
    let x_357;
    let x_358;
    x_358 = false;
    let x_359;
    x_359 = null;
    let x_360;
    x_360 = [];
    if (RT.__truthy(RT["poet::not"](x_358))) {
      let x_361;
      x_361 = x_360;
      x_358 = true;
      let x_362;
      x_362 = false;
      let x_363;
      x_363 = null;
      let x_364;
      x_364 = x_355[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_362))) {
        let x_365;
        x_365 = x_364;
        x_362 = true;
        let x_366;
        x_366 = false;
        let x_367;
        x_367 = null;
        let x_368;
        x_368 = x_365["next"]();
        if (RT.__truthy(RT["poet::not"](x_366))) {
          let x_369;
          x_369 = x_368;
          x_366 = true;
          let x_370;
          for (;;) {
            let x_371;
            x_371 = RT["poet::not"](x_369["done"]);
            if (RT.__truthy(x_371)) {
              ;
            } else {
              break;
            };
            let x_372;
            x_372 = false;
            let x_373;
            x_373 = null;
            let x_374;
            x_374 = x_369["value"];
            if (RT.__truthy(RT["poet::not"](x_372))) {
              let x_375;
              x_375 = x_374;
              x_372 = true;
              x_369 = x_365["next"]();
              x_373 = x_361["push"](RT["poet/expander/env::bind"](x_375, x_354));
            } else {
            };
            x_370 = x_373;
          };
          x_367 = x_361;
        } else {
        };
        x_363 = x_367;
      } else {
      };
      x_359 = x_363;
    } else {
    };
    x_357 = x_359;
    let x_376;
    if (RT.__truthy(x_356)) {
      x_376 = RT["poet/expander/env::bind"](x_356, x_354);
    } else {
      x_376 = null;
    };
    return RT["poet::apply"](RT["poet::list"], x_351, x_357, x_376, RT["poet/expander::expand-body"](x_352["slice"](2), x_354));
  });
  RT.__def("poet/expander::expand-let", function(x_377, x_378, x_379) {
    let x_380;
    x_380 = RT["poet/expander/env::extend"](x_379);
    let x_381;
    x_381 = x_378[0][0];
    let x_382;
    x_382 = RT["poet/expander::expand"](x_378[0][1], x_379);
    let x_383;
    x_383 = RT["poet/expander/env::bind"](x_381, x_380);
    return RT["poet::apply"](RT["poet::list"], x_377, [x_383, x_382], RT["poet/expander::expand-body"](x_378["slice"](1), x_380));
  });
  RT.__def("poet/expander::expand-defsyntax", function(x_384, x_385, x_386) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_386)))) {
      throw RT["poet::new"](Error, "defsyntax is only allowed at top level");
    } else {
    };
    let x_387;
    x_387 = RT["poet/expander/env::resolve"](x_385[0], x_386);
    let x_388;
    x_388 = x_385["slice"](1);
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_387["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet::list"](RT["poet::sym"]("poet/expander/syntax::make-syntax-rules-macro"), x_386["name"], RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_388))));
  });
  RT.__def("poet/expander::expand-defmacro", function(x_389, x_390, x_391) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_391)))) {
      throw RT["poet::new"](Error, "defmacro is only allowed at top level");
    } else {
    };
    let x_392;
    x_392 = RT["poet/expander/env::resolve"](x_390[0], x_391);
    let x_393;
    x_393 = x_390[1];
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$get-property")], [RT["poet::sym"]("js::RT")], ["__defmacro"]]))], [x_392["name"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$fn")], [Array["prototype"]["concat"]["apply"]([], [])], [null], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet/expander::expand"](x_393, x_391)], [x_391["name"]]]))]]))]]));
  });
  RT.__def("poet/expander::expand-try", function(x_394, x_395, x_396) {
    let x_397;
    x_397 = RT["poet/expander/env::extend"](x_396);
    if (RT.__truthy(x_395[1])) {
      RT["poet/expander/env::bind"](x_395[1], x_397);
    } else {
    };
    return RT["poet::list"](x_394, RT["poet/expander::expand"](x_395[0], x_396), x_395[1], RT["poet/expander::expand"](x_395[2], x_397), RT["poet/expander::expand"](x_395[3], x_396));
  });
})(RT);// begin poet/expander/env
(function init(RT) {
RT.__import('poet/expander/env', 'poet', null);
if (RT.__modules) { RT.__modules['poet/expander/env'].ready = true; }

  RT.__def("poet/expander/env::next-tag-id", 1);
  RT.__def("poet/expander/env::uids", RT["poet::new"](Map));
  RT.__def("poet/expander/env::tag-metadata", RT["poet::new"](Map));
  RT.__def("poet/expander/env::lexical-tag", function(x_1, x_2) {
    return RT["poet::record"](RT["poet::keyword"]("env"), x_1, RT["poet::keyword"]("id"), x_2);
  });
  RT.__def("poet/expander/env::lexical-env", function(x_3, x_4, x_5) {
    return RT["poet::record"](RT["poet::keyword"]("name"), x_3, RT["poet::keyword"]("bindings"), x_4, RT["poet::keyword"]("parent"), x_5);
  });
  RT.__def("poet/expander/env::apply-tag", function(x_6, x_7) {
    if (RT.__truthy(RT["poet::sym?"](x_6))) {
      return RT["poet/expander/env::apply-tag*"](x_6, x_7);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_6))) {
        let x_8;
        let x_9;
        x_9 = false;
        let x_10;
        x_10 = null;
        let x_11;
        x_11 = [];
        if (RT.__truthy(RT["poet::not"](x_9))) {
          let x_12;
          x_12 = x_11;
          x_9 = true;
          let x_13;
          x_13 = false;
          let x_14;
          x_14 = null;
          let x_15;
          x_15 = x_6[Symbol["iterator"]]();
          if (RT.__truthy(RT["poet::not"](x_13))) {
            let x_16;
            x_16 = x_15;
            x_13 = true;
            let x_17;
            x_17 = false;
            let x_18;
            x_18 = null;
            let x_19;
            x_19 = x_16["next"]();
            if (RT.__truthy(RT["poet::not"](x_17))) {
              let x_20;
              x_20 = x_19;
              x_17 = true;
              let x_21;
              for (;;) {
                let x_22;
                x_22 = RT["poet::not"](x_20["done"]);
                if (RT.__truthy(x_22)) {
                  ;
                } else {
                  break;
                };
                let x_23;
                x_23 = false;
                let x_24;
                x_24 = null;
                let x_25;
                x_25 = x_20["value"];
                if (RT.__truthy(RT["poet::not"](x_23))) {
                  let x_26;
                  x_26 = x_25;
                  x_23 = true;
                  x_20 = x_16["next"]();
                  x_24 = x_12["push"](RT["poet/expander/env::apply-tag"](x_26, x_7));
                } else {
                };
                x_21 = x_24;
              };
              x_18 = x_12;
            } else {
            };
            x_14 = x_18;
          } else {
          };
          x_10 = x_14;
        } else {
        };
        x_8 = x_10;
        return RT["poet::apply"](RT["poet::list"], x_8);
      } else {
        if (RT.__truthy(RT["poet::array?"](x_6))) {
          let x_27;
          x_27 = false;
          let x_28;
          x_28 = null;
          let x_29;
          x_29 = [];
          if (RT.__truthy(RT["poet::not"](x_27))) {
            let x_30;
            x_30 = x_29;
            x_27 = true;
            let x_31;
            x_31 = false;
            let x_32;
            x_32 = null;
            let x_33;
            x_33 = x_6[Symbol["iterator"]]();
            if (RT.__truthy(RT["poet::not"](x_31))) {
              let x_34;
              x_34 = x_33;
              x_31 = true;
              let x_35;
              x_35 = false;
              let x_36;
              x_36 = null;
              let x_37;
              x_37 = x_34["next"]();
              if (RT.__truthy(RT["poet::not"](x_35))) {
                let x_38;
                x_38 = x_37;
                x_35 = true;
                let x_39;
                for (;;) {
                  let x_40;
                  x_40 = RT["poet::not"](x_38["done"]);
                  if (RT.__truthy(x_40)) {
                    ;
                  } else {
                    break;
                  };
                  let x_41;
                  x_41 = false;
                  let x_42;
                  x_42 = null;
                  let x_43;
                  x_43 = x_38["value"];
                  if (RT.__truthy(RT["poet::not"](x_41))) {
                    let x_44;
                    x_44 = x_43;
                    x_41 = true;
                    x_38 = x_34["next"]();
                    x_42 = x_30["push"](RT["poet/expander/env::apply-tag"](x_44, x_7));
                  } else {
                  };
                  x_39 = x_42;
                };
                x_36 = x_30;
              } else {
              };
              x_32 = x_36;
            } else {
            };
            x_28 = x_32;
          } else {
          };
          return x_28;
        } else {
          return x_6;
        };
      };
    };
  });
  RT.__def("poet/expander/env::apply-tag*", function(x_45, x_46) {
    let x_47;
    x_47 = RT["poet/expander/env::get-tags"](x_45);
    let x_48;
    x_48 = x_47["slice"]();
    let x_49;
    x_49 = x_47[RT["poet::dec"](x_47["length"])];
    let x_50;
    x_50 = RT["poet::sym"](x_45["name"]);
    if (RT.__truthy(RT["poet::="](x_46, x_49))) {
      x_48["pop"]();
    } else {
      x_48["push"](x_46);
    };
    RT["poet/expander/env::set-tags"](x_50, x_48);
    return x_50;
  });
  RT.__def("poet/expander/env::top-level?", function(x_51) {
    return RT["poet::="](x_51["parent"], null);
  });
  RT.__def("poet/expander/env::bind", function(x_52, x_53) {
    let x_54;
    x_54 = RT["poet/expander/env::reify"](x_52);
    let x_55;
    if (RT.__truthy(RT["poet/expander/env::top-level?"](x_53))) {
      x_55 = RT["poet/expander/env::qualify"](x_54, x_53);
    } else {
      x_55 = x_54;
    };
    x_53["bindings"]["set"](x_54["name"], x_55);
    return x_55;
  });
  RT.__def("poet/expander/env::qualified?", function(x_56) {
    let x_57;
    x_57 = x_56["name"]["split"]("::");
    return RT["poet::>"](x_57["length"], 1);
  });
  RT.__def("poet/expander/env::qualify", function(x_58, x_59) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_58))) {
      return x_58;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_59["name"], "::", x_58["name"]));
    };
  });
  RT.__def("poet/expander/env::clear-tag-metadata", function() {
    return RT["poet/expander/env::tag-metadata"]["clear"]();
  });
  RT.__def("poet/expander/env::get-tags", function(x_60) {
    let x_61;
    x_61 = RT["poet/expander/env::tag-metadata"]["get"](x_60);
    if (RT.__truthy(x_61)) {
      return x_61;
    } else {
      return [];
    };
  });
  RT.__def("poet/expander/env::set-tags", function(x_62, x_63) {
    return RT["poet/expander/env::tag-metadata"]["set"](x_62, x_63);
  });
  RT.__def("poet/expander/env::with-tags", function(x_64, x_65) {
    let x_66;
    x_66 = RT["poet::sym"](x_64["name"]);
    RT["poet/expander/env::set-tag-metadata"](x_66, x_65);
    return x_64;
  });
  RT.__def("poet/expander/env::make-tag", function(x_67) {
    let x_68;
    RT["poet/expander/env::next-tag-id"] = RT["poet::inc"](RT["poet/expander/env::next-tag-id"]);
    x_68 = RT["poet/expander/env::next-tag-id"];
    return RT["poet/expander/env::lexical-tag"](x_67, x_68);
  });
  RT.__def("poet/expander/env::tags-to-uid", function(x_69) {
    if (RT.__truthy(RT["poet::="](0, x_69["length"]))) {
      return "";
    } else {
      return RT["poet/expander/env::tags-to-uid*"](x_69);
    };
  });
  RT.__def("poet/expander/env::tags-to-uid*", function(x_70) {
    let x_71;
    let x_72;
    x_72 = function(x_73) {
      return x_73["id"];
    };
    x_71 = x_70["map"](x_72)["join"](".");
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::uids"]["has"](x_71)))) {
      RT["poet/expander/env::uids"]["set"](x_71, RT["poet::str"]("__g", RT["poet/expander/env::uids"]["size"]["toString"](16)));
    } else {
    };
    return RT["poet/expander/env::uids"]["get"](x_71);
  });
  RT.__def("poet/expander/env::reify", function(x_74) {
    return RT["poet/expander/env::reify*"](x_74, RT["poet/expander/env::get-tags"](x_74));
  });
  RT.__def("poet/expander/env::reify*", function(x_75, x_76) {
    if (RT.__truthy(RT["poet::="](0, x_76["length"]))) {
      return x_75;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_75["name"], RT["poet/expander/env::tags-to-uid"](x_76)));
    };
  });
  RT.__def("poet/expander/env::make-lexical-env", function(x_77) {
    return RT["poet/expander/env::lexical-env"](x_77, RT["poet::new"](Map), null);
  });
  RT.__def("poet/expander/env::extend", function(x_78) {
    return RT["poet/expander/env::lexical-env"](x_78["name"], RT["poet::new"](Map), x_78);
  });
  RT.__def("poet/expander/env::make-lexical-env-from-module", function(x_79) {
    let x_80;
    x_80 = RT["__retrieve_module"](x_79);
    let x_81;
    x_81 = RT["poet/expander/env::make-lexical-env"](x_79);
    let x_82;
    x_82 = false;
    let x_83;
    x_83 = null;
    let x_84;
    x_84 = [];
    if (RT.__truthy(RT["poet::not"](x_82))) {
      let x_85;
      x_85 = x_84;
      x_82 = true;
      let x_86;
      x_86 = false;
      let x_87;
      x_87 = null;
      let x_88;
      x_88 = x_80["imports"]["values"]()[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_86))) {
        let x_89;
        x_89 = x_88;
        x_86 = true;
        let x_90;
        x_90 = false;
        let x_91;
        x_91 = null;
        let x_92;
        x_92 = x_89["next"]();
        if (RT.__truthy(RT["poet::not"](x_90))) {
          let x_93;
          x_93 = x_92;
          x_90 = true;
          let x_94;
          for (;;) {
            let x_95;
            x_95 = RT["poet::not"](x_93["done"]);
            if (RT.__truthy(x_95)) {
              ;
            } else {
              break;
            };
            let x_96;
            x_96 = false;
            let x_97;
            x_97 = null;
            let x_98;
            x_98 = x_93["value"];
            if (RT.__truthy(RT["poet::not"](x_96))) {
              let x_99;
              x_99 = x_98;
              x_96 = true;
              x_93 = x_89["next"]();
              let x_100;
              let x_101;
              if (RT.__truthy(x_99["prefix"])) {
                x_101 = RT["poet::str"](x_99["prefix"], "/");
              } else {
                x_101 = "";
              };
              let x_102;
              x_102 = RT["__retrieve_module"](x_99["name"]);
              let x_103;
              x_103 = false;
              let x_104;
              x_104 = null;
              let x_105;
              x_105 = [];
              if (RT.__truthy(RT["poet::not"](x_103))) {
                let x_106;
                x_106 = x_105;
                x_103 = true;
                let x_107;
                x_107 = false;
                let x_108;
                x_108 = null;
                let x_109;
                x_109 = x_102["definitions"][Symbol["iterator"]]();
                if (RT.__truthy(RT["poet::not"](x_107))) {
                  let x_110;
                  x_110 = x_109;
                  x_107 = true;
                  let x_111;
                  x_111 = false;
                  let x_112;
                  x_112 = null;
                  let x_113;
                  x_113 = x_110["next"]();
                  if (RT.__truthy(RT["poet::not"](x_111))) {
                    let x_114;
                    x_114 = x_113;
                    x_111 = true;
                    let x_115;
                    for (;;) {
                      let x_116;
                      x_116 = RT["poet::not"](x_114["done"]);
                      if (RT.__truthy(x_116)) {
                        ;
                      } else {
                        break;
                      };
                      let x_117;
                      x_117 = false;
                      let x_118;
                      x_118 = null;
                      let x_119;
                      x_119 = x_114["value"];
                      if (RT.__truthy(RT["poet::not"](x_117))) {
                        let x_120;
                        x_120 = x_119;
                        x_117 = true;
                        x_114 = x_110["next"]();
                        let x_121;
                        let x_122;
                        x_122 = RT["poet::sym"](RT["poet::str"](x_102["name"], "::", x_120));
                        let x_123;
                        x_123 = RT["poet::str"](x_101, x_120);
                        x_121 = x_81["bindings"]["set"](x_123, x_122);
                        x_118 = x_106["push"](x_121);
                      } else {
                      };
                      x_115 = x_118;
                    };
                    x_112 = x_106;
                  } else {
                  };
                  x_108 = x_112;
                } else {
                };
                x_104 = x_108;
              } else {
              };
              x_100 = x_104;
              x_97 = x_85["push"](x_100);
            } else {
            };
            x_94 = x_97;
          };
          x_91 = x_85;
        } else {
        };
        x_87 = x_91;
      } else {
      };
      x_83 = x_87;
    } else {
    };
    let x_124;
    x_124 = false;
    let x_125;
    x_125 = null;
    let x_126;
    x_126 = [];
    if (RT.__truthy(RT["poet::not"](x_124))) {
      let x_127;
      x_127 = x_126;
      x_124 = true;
      let x_128;
      x_128 = false;
      let x_129;
      x_129 = null;
      let x_130;
      x_130 = x_80["definitions"][Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_128))) {
        let x_131;
        x_131 = x_130;
        x_128 = true;
        let x_132;
        x_132 = false;
        let x_133;
        x_133 = null;
        let x_134;
        x_134 = x_131["next"]();
        if (RT.__truthy(RT["poet::not"](x_132))) {
          let x_135;
          x_135 = x_134;
          x_132 = true;
          let x_136;
          for (;;) {
            let x_137;
            x_137 = RT["poet::not"](x_135["done"]);
            if (RT.__truthy(x_137)) {
              ;
            } else {
              break;
            };
            let x_138;
            x_138 = false;
            let x_139;
            x_139 = null;
            let x_140;
            x_140 = x_135["value"];
            if (RT.__truthy(RT["poet::not"](x_138))) {
              let x_141;
              x_141 = x_140;
              x_138 = true;
              x_135 = x_131["next"]();
              let x_142;
              let x_143;
              x_143 = RT["poet::sym"](RT["poet::str"](x_79, "::", x_141));
              x_142 = x_81["bindings"]["set"](x_141, x_143);
              x_139 = x_127["push"](x_142);
            } else {
            };
            x_136 = x_139;
          };
          x_133 = x_127;
        } else {
        };
        x_129 = x_133;
      } else {
      };
      x_125 = x_129;
    } else {
    };
    return x_81;
  });
  RT.__def("poet/expander/env::get-binding", function(x_144, x_145) {
    if (RT.__truthy(x_145["bindings"]["has"](x_144))) {
      return x_145["bindings"]["get"](x_144);
    } else {
      if (RT.__truthy(x_145["parent"])) {
        return RT["poet/expander/env::get-binding"](x_144, x_145["parent"]);
      } else {
        return null;
      };
    };
  });
  RT.__def("poet/expander/env::resolve", function(x_146, x_147) {
    if (RT.__truthy(RT["poet::void?"](x_147))) {
      throw RT["poet::new"](Error, "resolve called with void env");
    } else {
    };
    return RT["poet/expander/env::resolve*"](x_146, RT["poet/expander/env::get-tags"](x_146), x_147);
  });
  RT.__def("poet/expander/env::resolve*", function(x_148, x_149, x_150) {
    let x_151;
    x_151 = false;
    let x_152;
    x_152 = null;
    let x_153;
    x_153 = RT["poet/expander/env::reify*"](x_148, x_149);
    if (RT.__truthy(RT["poet::not"](x_151))) {
      let x_154;
      x_154 = x_153;
      x_151 = true;
      let x_155;
      x_155 = false;
      let x_156;
      x_156 = null;
      let x_157;
      x_157 = RT["poet/expander/env::get-binding"](x_154["name"], x_150);
      if (RT.__truthy(RT["poet::not"](x_155))) {
        let x_158;
        x_158 = x_157;
        x_155 = true;
        if (RT.__truthy(RT["poet/expander/env::qualified?"](x_148))) {
          x_156 = x_148;
        } else {
          if (RT.__truthy(x_158)) {
            x_156 = x_158;
          } else {
            if (RT.__truthy(RT["poet::>"](x_149["length"], 0))) {
              let x_159;
              x_159 = false;
              let x_160;
              x_160 = null;
              let x_161;
              x_161 = RT["poet::dup"](x_149);
              if (RT.__truthy(RT["poet::not"](x_159))) {
                let x_162;
                x_162 = x_161;
                x_159 = true;
                let x_163;
                x_163 = false;
                let x_164;
                x_164 = null;
                let x_165;
                x_165 = x_162["pop"]();
                if (RT.__truthy(RT["poet::not"](x_163))) {
                  let x_166;
                  x_166 = x_165;
                  x_163 = true;
                  x_164 = RT["poet/expander/env::resolve*"](x_148, x_162, x_166["env"]);
                } else {
                };
                x_160 = x_164;
              } else {
              };
              x_156 = x_160;
            } else {
              x_156 = RT["poet/expander/env::qualify"](x_148, x_150);
            };
          };
        };
      } else {
      };
      x_152 = x_156;
    } else {
    };
    return x_152;
  });
})(RT);// begin poet/expander/syntax
(function init(RT) {
RT.__import('poet/expander/syntax', 'poet', null);
RT.__import('poet/expander/syntax', 'poet/expander/env', null);
if (RT.__modules) { RT.__modules['poet/expander/syntax'].ready = true; }

  RT.__def("poet/expander/syntax::parse-var", function(x_1) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_1))) {
      throw RT["poet::new"](Error, "cannot use qualified name as pattern variable");
    } else {
    };
    let x_2;
    x_2 = x_1["name"]["split"](":");
    if (RT.__truthy(RT["poet::>"](x_2["length"], 2))) {
      throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_1, ". pattern variables must contain at most one colon"));
    } else {
    };
    let x_3;
    x_3 = x_2[0];
    let x_4;
    let x_5;
    x_5 = x_2[1];
    if (RT.__truthy(x_5)) {
      x_4 = x_5;
    } else {
      x_4 = null;
    };
    return [x_3, x_4];
  });
  RT.__def("poet/expander/syntax::ellipsis?", function(x_6) {
    return RT["poet::="](x_6, RT["poet::sym"]("..."));
  });
  RT.__def("poet/expander/syntax::make-set-of-current-bindings", function(x_7) {
    return RT["poet::new"](Set, Array["from"](x_7["keys"]()));
  });
  RT.__def("poet/expander/syntax::get-free-bindings", function(x_8, x_9) {
    let x_10;
    x_10 = RT["poet::new"](Set);
    let x_11;
    x_11 = false;
    let x_12;
    x_12 = null;
    let x_13;
    x_13 = [];
    if (RT.__truthy(RT["poet::not"](x_11))) {
      let x_14;
      x_14 = x_13;
      x_11 = true;
      let x_15;
      x_15 = false;
      let x_16;
      x_16 = null;
      let x_17;
      x_17 = x_8["keys"]()[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_15))) {
        let x_18;
        x_18 = x_17;
        x_15 = true;
        let x_19;
        x_19 = false;
        let x_20;
        x_20 = null;
        let x_21;
        x_21 = x_18["next"]();
        if (RT.__truthy(RT["poet::not"](x_19))) {
          let x_22;
          x_22 = x_21;
          x_19 = true;
          let x_23;
          for (;;) {
            let x_24;
            x_24 = RT["poet::not"](x_22["done"]);
            if (RT.__truthy(x_24)) {
              ;
            } else {
              break;
            };
            let x_25;
            x_25 = false;
            let x_26;
            x_26 = null;
            let x_27;
            x_27 = x_22["value"];
            if (RT.__truthy(RT["poet::not"](x_25))) {
              let x_28;
              x_28 = x_27;
              x_25 = true;
              x_22 = x_18["next"]();
              let x_29;
              if (RT.__truthy(RT["poet::not"](x_9["has"](x_28)))) {
                x_29 = x_10["add"](x_28);
              } else {
                x_29 = null;
              };
              x_26 = x_14["push"](x_29);
            } else {
            };
            x_23 = x_26;
          };
          x_20 = x_14;
        } else {
        };
        x_16 = x_20;
      } else {
      };
      x_12 = x_16;
    } else {
    };
    return x_10;
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-macro", function(x_30, x_31) {
    let x_32;
    x_32 = RT["poet/expander/env::make-lexical-env-from-module"](x_30, RT);
    let x_33;
    x_33 = RT["poet/expander/syntax::make-syntax-rules-transformer"](x_31, x_32);
    return function(x_34, x_35) {
      let x_36;
      x_36 = RT["poet/expander/env::make-lexical-env-from-module"](x_30, RT);
      let x_37;
      x_37 = RT["poet/expander/env::make-tag"](x_36);
      let x_38;
      x_38 = RT["poet/expander/env::apply-tag"](x_34, x_37);
      let x_39;
      x_39 = x_33(x_38, RT["poet/expander/syntax::env"]);
      let x_40;
      x_40 = RT["poet/expander/env::apply-tag"](x_39, x_37);
      return x_40;
    };
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer", function(x_41, x_42) {
    let x_43;
    x_43 = [];
    let x_44;
    x_44 = [];
    let x_45;
    x_45 = false;
    let x_46;
    x_46 = null;
    let x_47;
    x_47 = [];
    if (RT.__truthy(RT["poet::not"](x_45))) {
      let x_48;
      x_48 = x_47;
      x_45 = true;
      let x_49;
      x_49 = false;
      let x_50;
      x_50 = null;
      let x_51;
      x_51 = RT["poet::range"](0, x_41["length"], 2)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_49))) {
        let x_52;
        x_52 = x_51;
        x_49 = true;
        let x_53;
        x_53 = false;
        let x_54;
        x_54 = null;
        let x_55;
        x_55 = x_52["next"]();
        if (RT.__truthy(RT["poet::not"](x_53))) {
          let x_56;
          x_56 = x_55;
          x_53 = true;
          let x_57;
          for (;;) {
            let x_58;
            x_58 = RT["poet::not"](x_56["done"]);
            if (RT.__truthy(x_58)) {
              ;
            } else {
              break;
            };
            let x_59;
            x_59 = false;
            let x_60;
            x_60 = null;
            let x_61;
            x_61 = x_56["value"];
            if (RT.__truthy(RT["poet::not"](x_59))) {
              let x_62;
              x_62 = x_61;
              x_59 = true;
              x_56 = x_52["next"]();
              let x_63;
              x_43["push"](x_41[x_62]);
              x_63 = x_44["push"](x_41[RT["poet::inc"](x_62)]);
              x_60 = x_48["push"](x_63);
            } else {
            };
            x_57 = x_60;
          };
          x_54 = x_48;
        } else {
        };
        x_50 = x_54;
      } else {
      };
      x_46 = x_50;
    } else {
    };
    return RT["poet/expander/syntax::make-syntax-rules-transformer*"](x_43, x_44, x_42);
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer*", function(x_64, x_65, x_66) {
    let x_67;
    let x_68;
    x_68 = false;
    let x_69;
    x_69 = null;
    let x_70;
    x_70 = [];
    if (RT.__truthy(RT["poet::not"](x_68))) {
      let x_71;
      x_71 = x_70;
      x_68 = true;
      let x_72;
      x_72 = false;
      let x_73;
      x_73 = null;
      let x_74;
      x_74 = x_64[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_72))) {
        let x_75;
        x_75 = x_74;
        x_72 = true;
        let x_76;
        x_76 = false;
        let x_77;
        x_77 = null;
        let x_78;
        x_78 = x_75["next"]();
        if (RT.__truthy(RT["poet::not"](x_76))) {
          let x_79;
          x_79 = x_78;
          x_76 = true;
          let x_80;
          for (;;) {
            let x_81;
            x_81 = RT["poet::not"](x_79["done"]);
            if (RT.__truthy(x_81)) {
              ;
            } else {
              break;
            };
            let x_82;
            x_82 = false;
            let x_83;
            x_83 = null;
            let x_84;
            x_84 = x_79["value"];
            if (RT.__truthy(RT["poet::not"](x_82))) {
              let x_85;
              x_85 = x_84;
              x_82 = true;
              x_79 = x_75["next"]();
              x_83 = x_71["push"](RT["poet/expander/syntax::compile-top-level-pattern"](x_85, x_66));
            } else {
            };
            x_80 = x_83;
          };
          x_77 = x_71;
        } else {
        };
        x_73 = x_77;
      } else {
      };
      x_69 = x_73;
    } else {
    };
    x_67 = x_69;
    let x_86;
    let x_87;
    x_87 = false;
    let x_88;
    x_88 = null;
    let x_89;
    x_89 = [];
    if (RT.__truthy(RT["poet::not"](x_87))) {
      let x_90;
      x_90 = x_89;
      x_87 = true;
      let x_91;
      x_91 = false;
      let x_92;
      x_92 = null;
      let x_93;
      x_93 = RT["poet::range"](x_67["length"])[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_91))) {
        let x_94;
        x_94 = x_93;
        x_91 = true;
        let x_95;
        x_95 = false;
        let x_96;
        x_96 = null;
        let x_97;
        x_97 = x_94["next"]();
        if (RT.__truthy(RT["poet::not"](x_95))) {
          let x_98;
          x_98 = x_97;
          x_95 = true;
          let x_99;
          for (;;) {
            let x_100;
            x_100 = RT["poet::not"](x_98["done"]);
            if (RT.__truthy(x_100)) {
              ;
            } else {
              break;
            };
            let x_101;
            x_101 = false;
            let x_102;
            x_102 = null;
            let x_103;
            x_103 = x_98["value"];
            if (RT.__truthy(RT["poet::not"](x_101))) {
              let x_104;
              x_104 = x_103;
              x_101 = true;
              x_98 = x_94["next"]();
              let x_105;
              let x_106;
              x_106 = false;
              let x_107;
              x_107 = null;
              let x_108;
              x_108 = x_67[x_104];
              if (RT.__truthy(RT["poet::not"](x_106))) {
                let x_109;
                x_109 = x_108;
                x_106 = true;
                let x_110;
                x_110 = false;
                let x_111;
                x_111 = null;
                let x_112;
                x_112 = x_65[x_104];
                if (RT.__truthy(RT["poet::not"](x_110))) {
                  let x_113;
                  x_113 = x_112;
                  x_110 = true;
                  x_111 = RT["poet/expander/syntax::compile-template"](x_113, x_109[1], RT["poet::new"](Set), 0);
                } else {
                };
                x_107 = x_111;
              } else {
              };
              x_105 = x_107;
              x_102 = x_90["push"](x_105);
            } else {
            };
            x_99 = x_102;
          };
          x_96 = x_90;
        } else {
        };
        x_92 = x_96;
      } else {
      };
      x_88 = x_92;
    } else {
    };
    x_86 = x_88;
    let x_114;
    x_114 = function(x_115, x_116, x_117) {
      if (RT.__truthy(RT["poet::>="](x_117, x_67["length"]))) {
        let x_118;
        let x_119;
        x_119 = false;
        let x_120;
        x_120 = null;
        let x_121;
        x_121 = [];
        if (RT.__truthy(RT["poet::not"](x_119))) {
          let x_122;
          x_122 = x_121;
          x_119 = true;
          let x_123;
          x_123 = false;
          let x_124;
          x_124 = null;
          let x_125;
          x_125 = x_67[Symbol["iterator"]]();
          if (RT.__truthy(RT["poet::not"](x_123))) {
            let x_126;
            x_126 = x_125;
            x_123 = true;
            let x_127;
            x_127 = false;
            let x_128;
            x_128 = null;
            let x_129;
            x_129 = x_126["next"]();
            if (RT.__truthy(RT["poet::not"](x_127))) {
              let x_130;
              x_130 = x_129;
              x_127 = true;
              let x_131;
              for (;;) {
                let x_132;
                x_132 = RT["poet::not"](x_130["done"]);
                if (RT.__truthy(x_132)) {
                  ;
                } else {
                  break;
                };
                let x_133;
                x_133 = false;
                let x_134;
                x_134 = null;
                let x_135;
                x_135 = x_130["value"];
                if (RT.__truthy(RT["poet::not"](x_133))) {
                  let x_136;
                  x_136 = x_135;
                  x_133 = true;
                  x_130 = x_126["next"]();
                  x_134 = x_122["push"](x_136[0]);
                } else {
                };
                x_131 = x_134;
              };
              x_128 = x_122;
            } else {
            };
            x_124 = x_128;
          } else {
          };
          x_120 = x_124;
        } else {
        };
        x_118 = x_120;
        throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input ", RT["poet::pr-str"](x_115), " among ", x_118));
      } else {
      };
      x_116["clear"]();
      if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_67[x_117][0], RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_115)), x_116, 0))) {
        return RT["poet/expander/syntax::hydrate-template"](x_86[x_117], x_116, 0, x_66);
      } else {
        return x_114(x_115, x_116, RT["poet::inc"](x_117));
      };
    };
    return function(x_137) {
      return x_114(x_137, RT["poet::new"](Map), 0);
    };
  });
  RT.__def("poet/expander/syntax::compile-top-level-pattern", function(x_138, x_139) {
    let x_140;
    x_140 = RT["poet::new"](Map);
    let x_141;
    x_141 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_138)), x_140, 0, x_139);
    return [x_141, x_140];
  });
  RT.__def("poet/expander/syntax::compile-pattern", function(x_142, x_143, x_144, x_145) {
    if (RT.__truthy(RT["poet::list?"](x_142))) {
      let x_146;
      x_146 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], x_142), x_143, x_144, x_145);
      return [RT["poet::keyword"]("list"), x_146];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_142))) {
        let x_147;
        x_147 = RT["poet/expander/syntax::compile-seq-pattern"](x_142, x_143, x_144, x_145);
        return [RT["poet::keyword"]("array"), x_147];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_142))) {
          let x_148;
          x_148 = false;
          let x_149;
          x_149 = null;
          let x_150;
          x_150 = RT["poet/expander/syntax::parse-var"](x_142);
          if (RT.__truthy(RT["poet::not"](x_148))) {
            let x_151;
            x_151 = x_150;
            x_148 = true;
            let x_152;
            x_152 = false;
            let x_153;
            x_153 = null;
            let x_154;
            x_154 = x_151[0];
            if (RT.__truthy(RT["poet::not"](x_152))) {
              let x_155;
              x_155 = x_154;
              x_152 = true;
              let x_156;
              x_156 = false;
              let x_157;
              x_157 = null;
              let x_158;
              x_158 = x_151[1];
              if (RT.__truthy(RT["poet::not"](x_156))) {
                let x_159;
                x_159 = x_158;
                x_156 = true;
                if (RT.__truthy(x_143["has"](x_155))) {
                  throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern: ", x_142["name"], " occurs more than once."));
                } else {
                };
                x_143["set"](x_155, x_144);
                if (RT.__truthy(x_159)) {
                  let x_160;
                  x_160 = false;
                  let x_161;
                  x_161 = null;
                  let x_162;
                  x_162 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_159), x_145);
                  if (RT.__truthy(RT["poet::not"](x_160))) {
                    let x_163;
                    x_163 = x_162;
                    x_160 = true;
                    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::qualified?"](x_163)))) {
                      throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve predicate ", RT["poet/expander/syntax::resolved"]));
                    } else {
                    };
                    let x_164;
                    x_164 = x_163["name"];
                    let x_165;
                    x_165 = [RT["poet::keyword"]("var"), x_155];
                    x_161 = [RT["poet::keyword"]("query"), x_164, x_165];
                  } else {
                  };
                  x_157 = x_161;
                } else {
                  x_157 = [RT["poet::keyword"]("var"), x_155];
                };
              } else {
              };
              x_153 = x_157;
            } else {
            };
            x_149 = x_153;
          } else {
          };
          return x_149;
        } else {
          return [RT["poet::keyword"]("lit"), x_142];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-pattern", function(x_166, x_167, x_168, x_169) {
    let x_170;
    x_170 = [];
    let x_171;
    x_171 = 0;
    let x_172;
    for (;;) {
      let x_173;
      x_173 = RT["poet::<"](x_171, x_166["length"]);
      if (RT.__truthy(x_173)) {
        ;
      } else {
        break;
      };
      let x_174;
      x_174 = x_166[x_171];
      let x_175;
      x_175 = x_166[RT["poet::inc"](x_171)];
      x_171 = RT["poet::inc"](x_171);
      if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_175))) {
        let x_176;
        x_176 = false;
        let x_177;
        x_177 = null;
        let x_178;
        x_178 = RT["poet/expander/syntax::make-set-of-current-bindings"](x_167);
        if (RT.__truthy(RT["poet::not"](x_176))) {
          let x_179;
          x_179 = x_178;
          x_176 = true;
          let x_180;
          x_180 = false;
          let x_181;
          x_181 = null;
          let x_182;
          x_182 = RT["poet/expander/syntax::compile-pattern"](x_174, x_167, RT["poet::inc"](x_168), x_169);
          if (RT.__truthy(RT["poet::not"](x_180))) {
            let x_183;
            x_183 = x_182;
            x_180 = true;
            let x_184;
            x_184 = false;
            let x_185;
            x_185 = null;
            let x_186;
            x_186 = RT["poet/expander/syntax::get-free-bindings"](x_167, x_179);
            if (RT.__truthy(RT["poet::not"](x_184))) {
              let x_187;
              x_187 = x_186;
              x_184 = true;
              x_171 = RT["poet::inc"](x_171);
              x_185 = x_170["push"]([RT["poet::keyword"]("many"), x_183, x_187]);
            } else {
            };
            x_181 = x_185;
          } else {
          };
          x_177 = x_181;
        } else {
        };
        x_172 = x_177;
      } else {
        x_172 = x_170["push"](RT["poet/expander/syntax::compile-pattern"](x_174, x_167, x_168, x_169));
      };
    };
    return [RT["poet::keyword"]("seq"), x_170];
  });
  RT.__def("poet/expander/syntax::try-pattern", function(x_188, x_189, x_190, x_191) {
    let x_192;
    x_192 = x_188[0];
    let x_193;
    x_193 = x_192;
    if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("query")))) {
      let x_194;
      x_194 = false;
      let x_195;
      x_195 = null;
      let x_196;
      x_196 = RT[x_188[1]];
      if (RT.__truthy(RT["poet::not"](x_194))) {
        let x_197;
        x_197 = x_196;
        x_194 = true;
        if (RT.__truthy(x_197(x_189))) {
          x_195 = RT["poet/expander/syntax::try-pattern"](x_188[2], x_189, x_190, x_191);
        } else {
          x_195 = null;
        };
      } else {
      };
      return x_195;
    } else {
      if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("lit")))) {
        return RT["poet::="](x_189, x_188[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("var")))) {
          if (RT.__truthy(RT["poet::="](x_191, 0))) {
            return x_190["set"](x_188[1], RT["poet::record"](RT["poet::keyword"]("value"), x_189));
          } else {
            if (RT.__truthy(RT["poet::not"](x_190["has"](x_188[1])))) {
              x_190["set"](x_188[1], []);
            } else {
            };
            return x_190["get"](x_188[1])["push"](RT["poet::record"](RT["poet::keyword"]("value"), x_189));
          };
        } else {
          if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("list")))) {
            let x_198;
            x_198 = RT["poet::list?"](x_189);
            if (RT.__truthy(x_198)) {
              return RT["poet/expander/syntax::try-pattern"](x_188[1], RT["poet::apply"](RT["poet::array"], x_189), x_190, x_191);
            } else {
              return x_198;
            };
          } else {
            if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("array")))) {
              let x_199;
              x_199 = RT["poet::array?"](x_189);
              if (RT.__truthy(x_199)) {
                return RT["poet/expander/syntax::try-pattern"](x_188[1], x_189, x_190, x_191);
              } else {
                return x_199;
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_193, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::try-seq-pattern"](x_188[1], x_189, x_190, x_191, 0, 0);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fall through in try-pattern on ", x_188));
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-seq-pattern", function(x_200, x_201, x_202, x_203, x_204, x_205) {
    if (RT.__truthy(RT["poet::="](x_204, x_200["length"]))) {
      return RT["poet::="](x_205, x_201["length"]);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("many"), x_200[x_204][0]))) {
        let x_206;
        x_206 = RT["poet/expander/syntax::try-many-pattern"](x_200[x_204], x_201, x_202, x_203, x_204, x_205);
        return RT["poet/expander/syntax::try-seq-pattern"](x_200, x_201, x_202, x_203, RT["poet::inc"](x_204), x_206);
      } else {
        if (RT.__truthy(RT["poet::>="](x_205, x_201["length"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_200[x_204], x_201[x_205], x_202, x_203))) {
            return RT["poet/expander/syntax::try-seq-pattern"](x_200, x_201, x_202, x_203, RT["poet::inc"](x_204), RT["poet::inc"](x_205));
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-many-pattern", function(x_207, x_208, x_209, x_210, x_211, x_212) {
    let x_213;
    x_213 = x_207[1];
    let x_214;
    x_214 = x_207[2];
    let x_215;
    x_215 = false;
    let x_216;
    x_216 = null;
    let x_217;
    x_217 = [];
    if (RT.__truthy(RT["poet::not"](x_215))) {
      let x_218;
      x_218 = x_217;
      x_215 = true;
      let x_219;
      x_219 = false;
      let x_220;
      x_220 = null;
      let x_221;
      x_221 = x_214[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_219))) {
        let x_222;
        x_222 = x_221;
        x_219 = true;
        let x_223;
        x_223 = false;
        let x_224;
        x_224 = null;
        let x_225;
        x_225 = x_222["next"]();
        if (RT.__truthy(RT["poet::not"](x_223))) {
          let x_226;
          x_226 = x_225;
          x_223 = true;
          let x_227;
          for (;;) {
            let x_228;
            x_228 = RT["poet::not"](x_226["done"]);
            if (RT.__truthy(x_228)) {
              ;
            } else {
              break;
            };
            let x_229;
            x_229 = false;
            let x_230;
            x_230 = null;
            let x_231;
            x_231 = x_226["value"];
            if (RT.__truthy(RT["poet::not"](x_229))) {
              let x_232;
              x_232 = x_231;
              x_229 = true;
              x_226 = x_222["next"]();
              x_230 = x_218["push"](x_209["set"](x_232, []));
            } else {
            };
            x_227 = x_230;
          };
          x_224 = x_218;
        } else {
        };
        x_220 = x_224;
      } else {
      };
      x_216 = x_220;
    } else {
    };
    return RT["poet/expander/syntax::try-many-pattern*"](x_213, x_208, x_209, x_210, x_211, x_212);
  });
  RT.__def("poet/expander/syntax::try-many-pattern*", function(x_233, x_234, x_235, x_236, x_237, x_238) {
    let x_239;
    let x_240;
    x_240 = RT["poet::<"](x_238, x_234["length"]);
    if (RT.__truthy(x_240)) {
      x_239 = RT["poet/expander/syntax::try-pattern"](x_233, x_234[x_238], x_235, RT["poet::inc"](x_236));
    } else {
      x_239 = x_240;
    };
    if (RT.__truthy(x_239)) {
      return RT["poet/expander/syntax::try-many-pattern*"](x_233, x_234, x_235, x_236, x_237, RT["poet::inc"](x_238));
    } else {
      return x_238;
    };
  });
  RT.__def("poet/expander/syntax::hydrate-template", function(x_241, x_242, x_243, x_244) {
    let x_245;
    x_245 = x_241[0];
    if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("var")))) {
      let x_246;
      x_246 = false;
      let x_247;
      x_247 = null;
      let x_248;
      x_248 = x_242["get"](x_241[1]);
      if (RT.__truthy(RT["poet::not"](x_246))) {
        let x_249;
        x_249 = x_248;
        x_246 = true;
        if (RT.__truthy(RT["poet::array?"](x_249))) {
          x_247 = x_249[x_243]["value"];
        } else {
          x_247 = x_249["value"];
        };
      } else {
      };
      return x_247;
    } else {
      if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("sym")))) {
        return RT["poet::sym"](x_241[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("lit")))) {
          return x_241[1];
        } else {
          if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("list")))) {
            return RT["poet::apply"](RT["poet::list"], RT["poet/expander/syntax::hydrate-template"](x_241[1], x_242, x_243, x_244));
          } else {
            if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("array")))) {
              return RT["poet/expander/syntax::hydrate-template"](x_241[1], x_242, x_243, x_244);
            } else {
              if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::hydrate-seq-template"](x_241[1], x_242, x_243, x_244);
              } else {
                if (RT.__truthy(RT["poet::="](x_245, RT["poet::keyword"]("modify")))) {
                  let x_250;
                  x_250 = false;
                  let x_251;
                  x_251 = null;
                  let x_252;
                  x_252 = RT["poet/expander/syntax::hydrate-template"](x_241[2], x_242, x_243, x_244);
                  if (RT.__truthy(RT["poet::not"](x_250))) {
                    let x_253;
                    x_253 = x_252;
                    x_250 = true;
                    let x_254;
                    x_254 = false;
                    let x_255;
                    x_255 = null;
                    let x_256;
                    x_256 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_241[1]), x_244);
                    if (RT.__truthy(RT["poet::not"](x_254))) {
                      let x_257;
                      x_257 = x_256;
                      x_254 = true;
                      let x_258;
                      x_258 = false;
                      let x_259;
                      x_259 = null;
                      let x_260;
                      x_260 = RT[x_257["name"]];
                      if (RT.__truthy(RT["poet::not"](x_258))) {
                        let x_261;
                        x_261 = x_260;
                        x_258 = true;
                        x_259 = x_261(x_253);
                      } else {
                      };
                      x_255 = x_259;
                    } else {
                    };
                    x_251 = x_255;
                  } else {
                  };
                  return x_251;
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("no opcode matched in hydrate-template: ", x_241[0]));
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::hydrate-seq-template", function(x_262, x_263, x_264, x_265) {
    let x_266;
    x_266 = [];
    let x_267;
    x_267 = false;
    let x_268;
    x_268 = null;
    let x_269;
    x_269 = [];
    if (RT.__truthy(RT["poet::not"](x_267))) {
      let x_270;
      x_270 = x_269;
      x_267 = true;
      let x_271;
      x_271 = false;
      let x_272;
      x_272 = null;
      let x_273;
      x_273 = x_262[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_271))) {
        let x_274;
        x_274 = x_273;
        x_271 = true;
        let x_275;
        x_275 = false;
        let x_276;
        x_276 = null;
        let x_277;
        x_277 = x_274["next"]();
        if (RT.__truthy(RT["poet::not"](x_275))) {
          let x_278;
          x_278 = x_277;
          x_275 = true;
          let x_279;
          for (;;) {
            let x_280;
            x_280 = RT["poet::not"](x_278["done"]);
            if (RT.__truthy(x_280)) {
              ;
            } else {
              break;
            };
            let x_281;
            x_281 = false;
            let x_282;
            x_282 = null;
            let x_283;
            x_283 = x_278["value"];
            if (RT.__truthy(RT["poet::not"](x_281))) {
              let x_284;
              x_284 = x_283;
              x_281 = true;
              x_278 = x_274["next"]();
              let x_285;
              if (RT.__truthy(RT["poet::="](x_284[0], RT["poet::keyword"]("many")))) {
                let x_286;
                x_286 = false;
                let x_287;
                x_287 = null;
                let x_288;
                x_288 = RT["poet/expander/syntax::validate-bindings"](x_284[2], x_263);
                if (RT.__truthy(RT["poet::not"](x_286))) {
                  let x_289;
                  x_289 = x_288;
                  x_286 = true;
                  let x_290;
                  x_290 = false;
                  let x_291;
                  x_291 = null;
                  let x_292;
                  x_292 = [];
                  if (RT.__truthy(RT["poet::not"](x_290))) {
                    let x_293;
                    x_293 = x_292;
                    x_290 = true;
                    let x_294;
                    x_294 = false;
                    let x_295;
                    x_295 = null;
                    let x_296;
                    x_296 = RT["poet::range"](x_289)[Symbol["iterator"]]();
                    if (RT.__truthy(RT["poet::not"](x_294))) {
                      let x_297;
                      x_297 = x_296;
                      x_294 = true;
                      let x_298;
                      x_298 = false;
                      let x_299;
                      x_299 = null;
                      let x_300;
                      x_300 = x_297["next"]();
                      if (RT.__truthy(RT["poet::not"](x_298))) {
                        let x_301;
                        x_301 = x_300;
                        x_298 = true;
                        let x_302;
                        for (;;) {
                          let x_303;
                          x_303 = RT["poet::not"](x_301["done"]);
                          if (RT.__truthy(x_303)) {
                            ;
                          } else {
                            break;
                          };
                          let x_304;
                          x_304 = false;
                          let x_305;
                          x_305 = null;
                          let x_306;
                          x_306 = x_301["value"];
                          if (RT.__truthy(RT["poet::not"](x_304))) {
                            let x_307;
                            x_307 = x_306;
                            x_304 = true;
                            x_301 = x_297["next"]();
                            x_305 = x_293["push"](x_266["push"](RT["poet/expander/syntax::hydrate-template"](x_284[1], x_263, x_307, x_265)));
                          } else {
                          };
                          x_302 = x_305;
                        };
                        x_299 = x_293;
                      } else {
                      };
                      x_295 = x_299;
                    } else {
                    };
                    x_291 = x_295;
                  } else {
                  };
                  x_287 = x_291;
                } else {
                };
                x_285 = x_287;
              } else {
                x_285 = x_266["push"](RT["poet/expander/syntax::hydrate-template"](x_284, x_263, x_264, x_265));
              };
              x_282 = x_270["push"](x_285);
            } else {
            };
            x_279 = x_282;
          };
          x_276 = x_270;
        } else {
        };
        x_272 = x_276;
      } else {
      };
      x_268 = x_272;
    } else {
    };
    return x_266;
  });
  RT.__def("poet/expander/syntax::compile-template", function(x_308, x_309, x_310, x_311) {
    if (RT.__truthy(RT["poet::list?"](x_308))) {
      let x_312;
      x_312 = RT["poet/expander/syntax::compile-seq-template"](RT["poet::apply"](RT["poet::array"], x_308), x_309, x_310, x_311);
      return [RT["poet::keyword"]("list"), x_312];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_308))) {
        let x_313;
        x_313 = RT["poet/expander/syntax::compile-seq-template"](x_308, x_309, x_310, x_311);
        return [RT["poet::keyword"]("array"), x_313];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_308))) {
          return RT["poet/expander/syntax::compile-sym-template"](x_308, x_309, x_310, x_311);
        } else {
          return [RT["poet::keyword"]("lit"), x_308];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::parse-template-var", function(x_314) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_314))) {
      let x_315;
      x_315 = x_314["name"];
      return [x_315, null];
    } else {
      let x_316;
      x_316 = x_314["name"]["split"](":");
      if (RT.__truthy(RT["poet::>"](x_316["length"], 2))) {
        throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_314, ". pattern variables must contain at most one colon"));
      } else {
        let x_317;
        x_317 = x_316[0];
        let x_318;
        let x_319;
        x_319 = x_316[1];
        if (RT.__truthy(x_319)) {
          x_318 = x_319;
        } else {
          x_318 = null;
        };
        return [x_317, x_318];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-sym-template", function(x_320, x_321, x_322, x_323) {
    let x_324;
    x_324 = RT["poet/expander/syntax::parse-template-var"](x_320);
    let x_325;
    x_325 = x_324[0];
    let x_326;
    x_326 = x_324[1];
    let x_327;
    x_327 = x_321["has"](x_325);
    let x_328;
    let x_329;
    x_329 = x_326;
    if (RT.__truthy(x_329)) {
      x_328 = RT["poet::not"](x_327);
    } else {
      x_328 = x_329;
    };
    if (RT.__truthy(x_328)) {
      throw RT["poet::new"](Error, RT["poet::str"]("modifiers can only be used on bound variables but ", x_325, " in ", x_320, " is unbound"));
    } else {
    };
    if (RT.__truthy(x_327)) {
      x_322["add"](x_325);
    } else {
    };
    if (RT.__truthy(x_326)) {
      let x_330;
      x_330 = [RT["poet::keyword"]("var"), x_325];
      return [RT["poet::keyword"]("modify"), x_326, x_330];
    } else {
      if (RT.__truthy(x_327)) {
        return [RT["poet::keyword"]("var"), x_325];
      } else {
        return [RT["poet::keyword"]("sym"), x_325];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-template", function(x_331, x_332, x_333, x_334) {
    let x_335;
    x_335 = [];
    let x_336;
    x_336 = 0;
    let x_337;
    for (;;) {
      let x_338;
      x_338 = RT["poet::<"](x_336, x_331["length"]);
      if (RT.__truthy(x_338)) {
        ;
      } else {
        break;
      };
      let x_339;
      x_339 = x_331[x_336];
      let x_340;
      x_340 = x_331[RT["poet::inc"](x_336)];
      x_336 = RT["poet::inc"](x_336);
      if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_340))) {
        let x_341;
        x_341 = RT["poet::new"](Set);
        let x_342;
        x_342 = RT["poet/expander/syntax::compile-template"](x_339, x_332, x_341, RT["poet::inc"](x_334));
        x_335["push"]([RT["poet::keyword"]("many"), x_342, x_341]);
        x_336 = RT["poet::inc"](x_336);
        x_337 = x_336;
      } else {
        x_337 = x_335["push"](RT["poet/expander/syntax::compile-template"](x_339, x_332, x_333, RT["poet::inc"](x_334)));
      };
    };
    return [RT["poet::keyword"]("seq"), x_335];
  });
  RT.__def("poet/expander/syntax::validate-bindings", function(x_343, x_344) {
    let x_345;
    x_345 = false;
    let x_346;
    x_346 = -1;
    let x_347;
    x_347 = false;
    let x_348;
    x_348 = null;
    let x_349;
    x_349 = [];
    if (RT.__truthy(RT["poet::not"](x_347))) {
      let x_350;
      x_350 = x_349;
      x_347 = true;
      let x_351;
      x_351 = false;
      let x_352;
      x_352 = null;
      let x_353;
      x_353 = x_343[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_351))) {
        let x_354;
        x_354 = x_353;
        x_351 = true;
        let x_355;
        x_355 = false;
        let x_356;
        x_356 = null;
        let x_357;
        x_357 = x_354["next"]();
        if (RT.__truthy(RT["poet::not"](x_355))) {
          let x_358;
          x_358 = x_357;
          x_355 = true;
          let x_359;
          for (;;) {
            let x_360;
            x_360 = RT["poet::not"](x_358["done"]);
            if (RT.__truthy(x_360)) {
              ;
            } else {
              break;
            };
            let x_361;
            x_361 = false;
            let x_362;
            x_362 = null;
            let x_363;
            x_363 = x_358["value"];
            if (RT.__truthy(RT["poet::not"](x_361))) {
              let x_364;
              x_364 = x_363;
              x_361 = true;
              x_358 = x_354["next"]();
              let x_365;
              let x_366;
              x_366 = x_344["get"](x_364);
              if (RT.__truthy(RT["poet::array?"](x_366))) {
                if (RT.__truthy(RT["poet::not"](x_345))) {
                  x_345 = true;
                  x_346 = x_366["length"];
                  x_365 = x_346;
                } else {
                  if (RT.__truthy(RT["poet::not="](x_366["length"], x_346))) {
                    throw RT["poet::new"](Error, "invalid binding");
                  } else {
                    x_365 = null;
                  };
                };
              } else {
                x_365 = null;
              };
              x_362 = x_350["push"](x_365);
            } else {
            };
            x_359 = x_362;
          };
          x_356 = x_350;
        } else {
        };
        x_352 = x_356;
      } else {
      };
      x_348 = x_352;
    } else {
    };
    return x_346;
  });
  RT["poet/syntax::make-syntax-rules-macro"] = RT["poet/expander/syntax::make-syntax-rules-macro"];
})(RT);// begin poet/match
(function init(RT) {
RT.__import('poet/match', 'poet', null);
RT.__import('poet/match', 'poet/expander/env', 'env');
if (RT.__modules) { RT.__modules['poet/match'].ready = true; }

  RT.__def("poet/match::-next-gensym-id", 1);
  RT.__def("poet/match::-gensym", function(x_1) {
    let x_2;
    RT["poet/match::-next-gensym-id"] = RT["poet::inc"](RT["poet/match::-next-gensym-id"]);
    x_2 = RT["poet/match::-next-gensym-id"];
    return RT["poet::sym"](RT["poet::str"](x_1, "__g", x_2));
  });
  RT.__def("poet/match::acat", function(...x_3) {
    return Array["prototype"]["concat"]["apply"]([], x_3);
  });
  RT.__def("poet/match::variadic?", function(x_4) {
    return RT["poet::="](x_4[RT["poet::-"](RT["poet::len"](x_4), 2)], RT["poet::keyword"](""));
  });
  RT.__def("poet/match::variadic-array?", function(x_5) {
    let x_6;
    x_6 = RT["poet::array?"](x_5);
    if (RT.__truthy(x_6)) {
      return RT["poet/match::variadic?"](x_5);
    } else {
      return x_6;
    };
  });
  RT.__def("poet/match::predicated-sym?", function(x_7) {
    if (RT.__truthy(RT["poet::sym?"](x_7))) {
      let x_8;
      x_8 = x_7["name"]["split"](":");
      return RT["poet::="](RT["poet::len"](x_8), 2);
    } else {
      return null;
    };
  });
  RT.__def("poet/match::split-predicated-sym", function(x_9, x_10) {
    let x_11;
    x_11 = x_9["name"]["split"](":");
    let x_12;
    x_12 = RT["poet/expander/env::apply-tag"](RT["poet::sym"](x_11[0]), x_10);
    let x_13;
    x_13 = RT["poet/expander/env::apply-tag"](RT["poet::sym"](x_11[1]), x_10);
    return [x_12, x_13];
  });
  RT.__def("poet/match::refutable?", function(x_14) {
    let x_15;
    x_15 = false;
    let x_16;
    x_16 = false;
    let x_17;
    x_17 = null;
    let x_18;
    x_18 = [];
    if (RT.__truthy(RT["poet::not"](x_16))) {
      let x_19;
      x_19 = x_18;
      x_16 = true;
      let x_20;
      x_20 = false;
      let x_21;
      x_21 = null;
      let x_22;
      x_22 = x_14[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_20))) {
        let x_23;
        x_23 = x_22;
        x_20 = true;
        let x_24;
        x_24 = false;
        let x_25;
        x_25 = null;
        let x_26;
        x_26 = x_23["next"]();
        if (RT.__truthy(RT["poet::not"](x_24))) {
          let x_27;
          x_27 = x_26;
          x_24 = true;
          let x_28;
          for (;;) {
            let x_29;
            x_29 = RT["poet::not"](x_27["done"]);
            if (RT.__truthy(x_29)) {
              ;
            } else {
              break;
            };
            let x_30;
            x_30 = false;
            let x_31;
            x_31 = null;
            let x_32;
            x_32 = x_27["value"];
            if (RT.__truthy(RT["poet::not"](x_30))) {
              let x_33;
              x_33 = x_32;
              x_30 = true;
              x_27 = x_23["next"]();
              let x_34;
              let x_35;
              let x_36;
              x_36 = RT["poet::="](x_33["type"], RT["poet::keyword"]("bind"));
              if (RT.__truthy(x_36)) {
                x_35 = x_36;
              } else {
                let x_37;
                x_37 = RT["poet::="](x_33["type"], RT["poet::keyword"]("bind-slice"));
                if (RT.__truthy(x_37)) {
                  x_35 = x_37;
                } else {
                  x_35 = RT["poet::="](x_33["type"], RT["poet::keyword"]("let"));
                };
              };
              if (RT.__truthy(RT["poet::not"](x_35))) {
                x_15 = true;
                x_34 = x_15;
              } else {
                x_34 = null;
              };
              x_31 = x_19["push"](x_34);
            } else {
            };
            x_28 = x_31;
          };
          x_25 = x_19;
        } else {
        };
        x_21 = x_25;
      } else {
      };
      x_17 = x_21;
    } else {
    };
    return x_15;
  });
  RT.__def("poet/match::irrefutable?", function(x_38) {
    return RT["poet::not"](RT["poet/match::refutable?"](x_38));
  });
  RT.__def("poet/match::any?", function(x_39, x_40) {
    let x_41;
    x_41 = false;
    let x_42;
    x_42 = x_40[Symbol["iterator"]]();
    let x_43;
    x_43 = x_42["next"]();
    let x_44;
    for (;;) {
      let x_45;
      let x_46;
      x_46 = RT["poet::not"](x_41);
      if (RT.__truthy(x_46)) {
        x_45 = RT["poet::not"](x_43["done"]);
      } else {
        x_45 = x_46;
      };
      if (RT.__truthy(x_45)) {
        ;
      } else {
        break;
      };
      if (RT.__truthy(x_39(x_43["value"]))) {
        x_41 = true;
      } else {
      };
      x_43 = x_42["next"]();
      x_44 = x_43;
    };
    return x_41;
  });
  RT.__def("poet/match::target-var", RT["poet::sym"]("target"));
  RT.__def("poet/match::success-var", RT["poet::sym"]("success"));
  RT.__def("poet/match::result-var", RT["poet::sym"]("result"));
  RT.__def("poet/match::wrap-success", function(x_47) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("do")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::success-var"]], [true]]))], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::result-var"]], [x_47]]))]]));
  });
  RT.__def("poet/match::wrap-clause", function(x_48) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when-not")], [RT["poet/match::success-var"]], [x_48]]));
  });
  RT.__def("poet/match::wrap-clauses", function(x_49, x_50) {
    let x_51;
    let x_52;
    x_52 = [];
    let x_53;
    x_53 = x_50[Symbol["iterator"]]();
    let x_54;
    x_54 = x_53["next"]();
    let x_55;
    for (;;) {
      let x_56;
      x_56 = RT["poet::not"](x_54["done"]);
      if (RT.__truthy(x_56)) {
        ;
      } else {
        break;
      };
      let x_57;
      x_57 = x_54["value"];
      x_54 = x_53["next"]();
      x_55 = x_52["push"](RT["poet/match::wrap-clause"](x_57));
    };
    x_51 = x_52;
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[RT["poet/match::success-var"]], [false], [RT["poet/match::result-var"]], [null], [RT["poet/match::target-var"]], [x_49]])], x_51, [RT["poet/match::result-var"]]]));
  });
  RT.__def("poet/match::lit?", function(x_58) {
    let x_59;
    x_59 = RT["poet::keyword?"](x_58);
    if (RT.__truthy(x_59)) {
      return x_59;
    } else {
      let x_60;
      x_60 = RT["poet::string?"](x_58);
      if (RT.__truthy(x_60)) {
        return x_60;
      } else {
        let x_61;
        x_61 = RT["poet::number?"](x_58);
        if (RT.__truthy(x_61)) {
          return x_61;
        } else {
          let x_62;
          x_62 = RT["poet::bool?"](x_58);
          if (RT.__truthy(x_62)) {
            return x_62;
          } else {
            let x_63;
            x_63 = RT["poet::nil?"](x_58);
            if (RT.__truthy(x_63)) {
              return x_63;
            } else {
              return RT["poet::void?"](x_58);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-pattern", function(x_64, x_65, x_66, x_67) {
    if (RT.__truthy(RT["poet/match::lit?"](x_64))) {
      let x_68;
      x_68 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check="), RT["poet::keyword"]("value"), x_64, RT["poet::keyword"]("target"), x_67, RT["poet::keyword"]("path"), x_65);
      return [x_68];
    } else {
      if (RT.__truthy(RT["poet/match::predicated-sym?"](x_64))) {
        let x_69;
        x_69 = RT["poet/match::split-predicated-sym"](x_64, x_66);
        return RT["poet/match::acat"]([RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("predicate"), RT["poet::keyword"]("sym"), x_69[1], RT["poet::keyword"]("target"), x_67, RT["poet::keyword"]("path"), x_65)], RT["poet/match::compile-pattern"](x_69[0], x_65, x_66, x_67));
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_64))) {
          let x_70;
          x_70 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), x_64, RT["poet::keyword"]("target"), x_67, RT["poet::keyword"]("path"), x_65);
          return [x_70];
        } else {
          if (RT.__truthy(RT["poet/match::variadic-array?"](x_64))) {
            return RT["poet/match::compile-variadic-array"](x_64, x_65, x_66, x_67);
          } else {
            if (RT.__truthy(RT["poet::array?"](x_64))) {
              return RT["poet/match::compile-fixed-length-array"](x_64, x_65, x_66, x_67);
            } else {
              if (RT.__truthy(RT["poet::list?"](x_64))) {
                return RT["poet/match::compile-list-pattern"](x_64, x_65, x_66, x_67);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in compile-pattern on ", x_64));
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-list-pattern", function(x_71, x_72, x_73, x_74) {
    if (RT.__truthy(RT["poet::sym?"](RT["poet::first"](x_71)))) {
      return RT["poet/match::compile-constructor-pattern"](x_71, x_72, x_73, x_74);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("props"), RT["poet::first"](x_71)))) {
        return RT["poet/match::compile-props-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_71)), x_72, x_73, x_74);
      } else {
        throw RT["poet::new"](Error, RT["poet::str"]("unrecognized match operator ", RT["poet::first"](x_71)));
      };
    };
  });
  RT.__def("poet/match::compile-props-pattern", function(x_75, x_76, x_77, x_78) {
    let x_79;
    x_79 = 0;
    let x_80;
    x_80 = [];
    let x_81;
    for (;;) {
      let x_82;
      x_82 = RT["poet::<"](x_79, RT["poet::len"](x_75));
      if (RT.__truthy(x_82)) {
        ;
      } else {
        break;
      };
      let x_83;
      x_83 = x_75[x_79];
      let x_84;
      x_84 = x_75[RT["poet::inc"](x_79)];
      if (RT.__truthy(RT["poet::sym?"](x_83))) {
        x_80["push"](RT["poet/match::compile-pattern"](x_83, Array["prototype"]["concat"]["apply"]([], [x_76, [x_83["name"]]]), x_77, x_78));
        x_79 = RT["poet::inc"](x_79);
        x_81 = x_79;
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_83))) {
          x_80["push"](RT["poet/match::compile-pattern"](x_84, Array["prototype"]["concat"]["apply"]([], [x_76, [x_83["name"]]]), x_77, x_78));
          x_79 = RT["poet::+"](x_79, 2);
          x_81 = x_79;
        } else {
          if (RT.__truthy(RT["poet::string?"](x_83))) {
            x_80["push"](RT["poet/match::compile-pattern"](x_84, Array["prototype"]["concat"]["apply"]([], [x_76, [x_83]]), x_77, x_78));
            x_79 = RT["poet::+"](x_79, 2);
            x_81 = x_79;
          } else {
            throw RT["poet::new"](Error, RT["poet::str"]("invalid :props arguments ", x_75));
          };
        };
      };
    };
    return RT["poet::apply"](RT["poet/match::acat"], x_80);
  });
  RT.__def("poet/match::compile-variadic-array", function(x_85, x_86, x_87, x_88) {
    let x_89;
    x_89 = RT["poet::len"](x_85);
    let x_90;
    x_90 = RT["poet::-"](x_89, 2);
    let x_91;
    x_91 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_88, RT["poet::keyword"]("path"), x_86);
    let x_92;
    x_92 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check>="), RT["poet::keyword"]("value"), x_90, RT["poet::keyword"]("target"), x_88, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_86, [RT["poet::keyword"]("length")]]));
    let x_93;
    let x_94;
    x_94 = [];
    let x_95;
    x_95 = RT["poet::range"](x_90)[Symbol["iterator"]]();
    let x_96;
    x_96 = x_95["next"]();
    let x_97;
    for (;;) {
      let x_98;
      x_98 = RT["poet::not"](x_96["done"]);
      if (RT.__truthy(x_98)) {
        ;
      } else {
        break;
      };
      let x_99;
      x_99 = x_96["value"];
      x_96 = x_95["next"]();
      x_97 = x_94["push"](RT["poet/match::compile-pattern"](x_85[x_99], Array["prototype"]["concat"]["apply"]([], [x_86, [x_99]]), x_87, x_88));
    };
    x_93 = x_94;
    let x_100;
    x_100 = RT["poet/match::-gensym"]("slice");
    let x_101;
    let x_102;
    x_102 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind-slice"), RT["poet::keyword"]("sym"), x_100, RT["poet::keyword"]("index"), x_90, RT["poet::keyword"]("target"), x_88, RT["poet::keyword"]("path"), x_86);
    x_101 = [x_102];
    let x_103;
    x_103 = RT["poet/match::compile-pattern"](x_85[RT["poet::dec"](x_89)], [], x_87, x_100);
    let x_104;
    x_104 = Array["prototype"]["concat"]["apply"]([], [x_93, [x_101], x_103]);
    return Array["prototype"]["concat"]["apply"]([], [[x_91], [x_92], RT["poet::apply"](RT["poet/match::acat"], x_104)]);
  });
  RT.__def("poet/match::compile-fixed-length-array", function(x_105, x_106, x_107, x_108) {
    let x_109;
    x_109 = RT["poet::len"](x_105);
    let x_110;
    x_110 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_108, RT["poet::keyword"]("path"), x_106);
    let x_111;
    x_111 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check=="), RT["poet::keyword"]("value"), x_109, RT["poet::keyword"]("target"), x_108, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_106, [RT["poet::keyword"]("length")]]));
    let x_112;
    let x_113;
    x_113 = [];
    let x_114;
    x_114 = RT["poet::range"](x_109)[Symbol["iterator"]]();
    let x_115;
    x_115 = x_114["next"]();
    let x_116;
    for (;;) {
      let x_117;
      x_117 = RT["poet::not"](x_115["done"]);
      if (RT.__truthy(x_117)) {
        ;
      } else {
        break;
      };
      let x_118;
      x_118 = x_115["value"];
      x_115 = x_114["next"]();
      x_116 = x_113["push"](RT["poet/match::compile-pattern"](x_105[x_118], Array["prototype"]["concat"]["apply"]([], [x_106, [x_118]]), x_107, x_108));
    };
    x_112 = x_113;
    return Array["prototype"]["concat"]["apply"]([], [[x_110], [x_111], RT["poet::apply"](RT["poet/match::acat"], x_112)]);
  });
  RT.__def("poet/match::project", function(x_119, x_120) {
    if (RT.__truthy(RT["poet::empty?"](x_120))) {
      return x_119;
    } else {
      let x_121;
      let x_122;
      x_122 = [];
      let x_123;
      x_123 = x_120[Symbol["iterator"]]();
      let x_124;
      x_124 = x_123["next"]();
      let x_125;
      for (;;) {
        let x_126;
        x_126 = RT["poet::not"](x_124["done"]);
        if (RT.__truthy(x_126)) {
          ;
        } else {
          break;
        };
        let x_127;
        x_127 = x_124["value"];
        x_124 = x_123["next"]();
        let x_128;
        if (RT.__truthy(RT["poet::keyword?"](x_127))) {
          x_128 = x_127["name"];
        } else {
          x_128 = x_127;
        };
        x_125 = x_122["push"](x_128);
      };
      x_121 = x_122;
      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("..")], [x_119], x_121]));
    };
  });
  RT.__def("poet/match::make-failure-clause", function(x_129) {
    let x_130;
    let x_131;
    x_131 = function(x_132) {
      return RT["poet::pr-str"](x_132);
    };
    x_130 = x_129["map"](x_131)["join"]("\n");
    let x_133;
    x_133 = RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("panic!")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("str")], ["no patterns matched input `"], [RT["poet::sym"]("wildcard")], ["` among\n"], [x_130]]))]]));
    return RT["poet::record"](RT["poet::keyword"]("pattern"), [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), RT["poet::sym"]("wildcard"), RT["poet::keyword"]("target"), RT["poet/match::target-var"], RT["poet::keyword"]("path"), [])], RT["poet::keyword"]("success"), x_133);
  });
  RT.__def("poet/match::collect-clause", function(x_134, x_135, x_136, x_137) {
    let x_138;
    x_138 = RT["poet/match::compile-pattern"](x_135[x_137], [], x_136, x_134);
    let x_139;
    let x_140;
    x_140 = x_135[x_137];
    x_139 = [x_140];
    let x_141;
    x_141 = RT["poet::object"](RT["poet::keyword"]("pattern"), x_138, RT["poet::keyword"]("success"), null);
    x_137 = RT["poet::inc"](x_137);
    let x_142;
    x_142 = false;
    let x_143;
    for (;;) {
      let x_144;
      x_144 = RT["poet::not"](x_142);
      if (RT.__truthy(x_144)) {
        ;
      } else {
        break;
      };
      let x_145;
      x_145 = x_135[x_137];
      let x_146;
      x_146 = x_135[RT["poet::inc"](x_137)];
      x_137 = RT["poet::+"](x_137, 2);
      let x_147;
      x_147 = x_145;
      if (RT.__truthy(RT["poet::="](x_147, RT["poet::keyword"]("=")))) {
        x_142 = true;
        x_141["success"] = x_146;
      } else {
        if (RT.__truthy(RT["poet::="](x_147, RT["poet::keyword"]("do")))) {
          x_142 = true;
          x_141["success"] = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("do"), x_135["slice"](RT["poet::dec"](x_137)));
          x_137 = RT["poet::len"](x_135);
        } else {
          if (RT.__truthy(RT["poet::="](x_147, RT["poet::keyword"]("when")))) {
            x_141["pattern"] = RT["poet/match::acat"](x_141["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("when"), RT["poet::keyword"]("expr"), x_146)]);
          } else {
            if (RT.__truthy(RT["poet::="](x_147, RT["poet::keyword"]("let")))) {
              x_141["pattern"] = RT["poet/match::acat"](x_141["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("let"), RT["poet::keyword"]("expr"), x_146)]);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("invalid match delimiter ", x_145));
            };
          };
        };
      };
      if (RT.__truthy(RT["poet::not"](x_142))) {
        x_139["push"](x_145);
        x_143 = x_139["push"](x_146);
      } else {
        x_143 = null;
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("clause"), x_141, RT["poet::keyword"]("idx"), x_137, RT["poet::keyword"]("tokens"), x_139);
  });
  RT.__def("poet/match::collect-clauses", function(x_148, x_149, x_150) {
    let x_151;
    x_151 = 0;
    let x_152;
    x_152 = [];
    let x_153;
    x_153 = [];
    let x_154;
    for (;;) {
      let x_155;
      x_155 = RT["poet::<"](x_151, RT["poet::len"](x_149));
      if (RT.__truthy(x_155)) {
        ;
      } else {
        break;
      };
      let x_156;
      x_156 = RT["poet/match::collect-clause"](x_148, x_149, x_150, x_151);
      x_152["push"](x_156["clause"]);
      x_153["push"](x_156["tokens"]);
      x_151 = x_156["idx"];
      x_154 = x_151;
    };
    return RT["poet::record"](RT["poet::keyword"]("clauses"), x_152, RT["poet::keyword"]("tokens"), x_153);
  });
  let x_157;
  x_157 = function() {
    let x_158;
    x_158 = function(x_159) {
      let x_160;
      x_160 = function(x_161, x_162, x_163) {
        let x_164;
        x_164 = RT["poet::first"](RT["poet::rest"](x_161));
        let x_165;
        x_165 = RT["poet::apply"](RT["poet::array"], RT["poet::rest"](RT["poet::rest"](x_161)));
        let x_166;
        x_166 = RT["poet/match::collect-clauses"](RT["poet/match::target-var"], x_165, x_162);
        let x_167;
        x_167 = x_166["clauses"];
        let x_168;
        x_168 = x_166["tokens"];
        let x_169;
        x_169 = RT["poet/match::make-failure-clause"](x_168);
        let x_170;
        let x_171;
        x_171 = false;
        let x_172;
        x_172 = null;
        let x_173;
        x_173 = [];
        if (RT.__truthy(RT["poet::not"](x_171))) {
          let x_174;
          x_174 = x_173;
          x_171 = true;
          let x_175;
          x_175 = false;
          let x_176;
          x_176 = null;
          let x_177;
          x_177 = x_167[Symbol["iterator"]]();
          if (RT.__truthy(RT["poet::not"](x_175))) {
            let x_178;
            x_178 = x_177;
            x_175 = true;
            let x_179;
            x_179 = false;
            let x_180;
            x_180 = null;
            let x_181;
            x_181 = x_178["next"]();
            if (RT.__truthy(RT["poet::not"](x_179))) {
              let x_182;
              x_182 = x_181;
              x_179 = true;
              let x_183;
              for (;;) {
                let x_184;
                x_184 = RT["poet::not"](x_182["done"]);
                if (RT.__truthy(x_184)) {
                  ;
                } else {
                  break;
                };
                let x_185;
                x_185 = false;
                let x_186;
                x_186 = null;
                let x_187;
                x_187 = x_182["value"];
                if (RT.__truthy(RT["poet::not"](x_185))) {
                  let x_188;
                  x_188 = x_187;
                  x_185 = true;
                  x_182 = x_178["next"]();
                  x_186 = x_174["push"](x_188["pattern"]);
                } else {
                };
                x_183 = x_186;
              };
              x_180 = x_174;
            } else {
            };
            x_176 = x_180;
          } else {
          };
          x_172 = x_176;
        } else {
        };
        x_170 = x_172;
        if (RT.__truthy(RT["poet::not"](RT["poet/match::any?"](RT["poet/match::irrefutable?"], x_170)))) {
          x_167["push"](x_169);
        } else {
        };
        let x_189;
        let x_190;
        x_190 = [];
        let x_191;
        x_191 = x_167[Symbol["iterator"]]();
        let x_192;
        x_192 = x_191["next"]();
        let x_193;
        for (;;) {
          let x_194;
          x_194 = RT["poet::not"](x_192["done"]);
          if (RT.__truthy(x_194)) {
            ;
          } else {
            break;
          };
          let x_195;
          x_195 = x_192["value"];
          x_192 = x_191["next"]();
          x_193 = x_190["push"](RT["poet/match::nodes->syntax"](x_195["pattern"], RT["poet/match::wrap-success"](x_195["success"])));
        };
        x_189 = x_190;
        return RT["poet/match::wrap-clauses"](x_164, x_189);
      };
      return function(x_196, x_197) {
        let x_198;
        x_198 = RT["poet/expander/env::make-lexical-env-from-module"](x_159);
        let x_199;
        x_199 = RT["poet/expander/env::make-tag"](x_198);
        let x_200;
        x_200 = RT["poet/expander/env::apply-tag"](x_196, x_199);
        let x_201;
        x_201 = x_160(x_200, x_199, x_197);
        let x_202;
        x_202 = RT["poet/expander/env::apply-tag"](x_201, x_199);
        return x_202;
      };
    };
    return x_158("poet/match");
  };
  RT["__defmacro"]("poet/match::match", x_157);
  RT.__def("poet/match::nodes->syntax", function(x_203, x_204) {
    if (RT.__truthy(RT["poet::empty?"](x_203))) {
      return x_204;
    } else {
      let x_205;
      x_205 = RT["poet::first"](x_203);
      let x_206;
      x_206 = RT["poet/match::nodes->syntax"](RT["poet::rest"](x_203), x_204);
      let x_207;
      x_207 = x_205["type"];
      if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("bind")))) {
        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_205["sym"]], [RT["poet/match::project"](x_205["target"], x_205["path"])]])], [x_206]]));
      } else {
        if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("bind-slice")))) {
          return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_205["sym"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](".slice")], [RT["poet/match::project"](x_205["target"], x_205["path"])], [x_205["index"]]]))]])], [x_206]]));
        } else {
          if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("check==")))) {
            return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("==")], [RT["poet/match::project"](x_205["target"], x_205["path"])], [x_205["value"]]]))], [x_206]]));
          } else {
            if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("check=")))) {
              return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("=")], [RT["poet/match::project"](x_205["target"], x_205["path"])], [x_205["value"]]]))], [x_206]]));
            } else {
              if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("check>=")))) {
                return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](">=")], [RT["poet/match::project"](x_205["target"], x_205["path"])], [x_205["value"]]]))], [x_206]]));
              } else {
                if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("check-type")))) {
                  return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("instance?")], [RT["poet/match::project"](x_205["target"], x_205["path"])], [x_205["value"]]]))], [x_206]]));
                } else {
                  if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("predicate")))) {
                    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[x_205["sym"]], [RT["poet/match::project"](x_205["target"], x_205["path"])]]))], [x_206]]));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("when")))) {
                      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [x_205["expr"]], [x_206]]));
                    } else {
                      if (RT.__truthy(RT["poet::="](x_207, RT["poet::keyword"]("let")))) {
                        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [x_205["expr"]], [x_206]]));
                      } else {
                        throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in nodes->syntax on node ", x_205));
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
})(RT);// begin poet/compiler/linearizer
(function init(RT) {
RT.__import('poet/compiler/linearizer', 'poet', null);
if (RT.__modules) { RT.__modules['poet/compiler/linearizer'].ready = true; }

  RT.__def("poet/compiler/linearizer::local-env", function(x_1, x_2) {
    return RT["poet::record"](RT["poet::keyword"]("bindings"), x_1, RT["poet::keyword"]("parent"), x_2);
  });
  RT.__def("poet/compiler/linearizer::next-gensym-id", 1);
  RT.__def("poet/compiler/linearizer::gensym", function() {
    let x_3;
    x_3 = false;
    let x_4;
    x_4 = null;
    let x_5;
    x_5 = RT["poet::str"]("x_", RT["poet/compiler/linearizer::next-gensym-id"]);
    if (RT.__truthy(RT["poet::not"](x_3))) {
      let x_6;
      x_6 = x_5;
      x_3 = true;
      RT["poet/compiler/linearizer::next-gensym-id"] = RT["poet::inc"](RT["poet/compiler/linearizer::next-gensym-id"]);
      x_4 = x_6;
    } else {
    };
    return x_4;
  });
  RT.__def("poet/compiler/linearizer::reset-gensyms", function() {
    RT["poet/compiler/linearizer::next-gensym-id"] = 1;
    return RT["poet/compiler/linearizer::next-gensym-id"];
  });
  RT.__def("poet/compiler/linearizer::gen-local", function(x_7) {
    let x_8;
    x_8 = RT["poet/compiler/linearizer::gensym"]();
    x_7["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_8]]);
    return [RT["poet::keyword"]("local"), x_8];
  });
  RT.__def("poet/compiler/linearizer::top-level?", function(x_9) {
    return RT["poet::nil?"](x_9["parent"]);
  });
  RT.__def("poet/compiler/linearizer::make-env", function() {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), null);
  });
  RT.__def("poet/compiler/linearizer::extend-env", function(x_10) {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), x_10);
  });
  RT.__def("poet/compiler/linearizer::bind-local", function(x_11, x_12, x_13, x_14) {
    let x_15;
    x_15 = RT["poet/compiler/linearizer::gensym"]();
    x_13["bindings"]["set"](x_11["name"], x_15);
    if (RT.__truthy(x_14)) {
      x_12["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_15]]);
    } else {
    };
    return [RT["poet::keyword"]("local"), x_15];
  });
  RT.__def("poet/compiler/linearizer::resolve", function(x_16, x_17) {
    if (RT.__truthy(x_16["name"]["includes"]("::"))) {
      let x_18;
      x_18 = x_16["name"];
      return [RT["poet::keyword"]("global"), x_18];
    } else {
      if (RT.__truthy(RT["poet::not"](x_17))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve symbol: ", x_16));
      } else {
        if (RT.__truthy(x_17["bindings"]["has"](x_16["name"]))) {
          let x_19;
          x_19 = x_17["bindings"]["get"](x_16["name"]);
          return [RT["poet::keyword"]("local"), x_19];
        } else {
          return RT["poet/compiler/linearizer::resolve"](x_16, x_17["parent"]);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::make-var-tracer", function(x_20) {
    return function(x_21) {
      return [RT["poet::keyword"]("set"), x_20, x_21];
    };
  });
  RT.__def("poet/compiler/linearizer::make-def-tracer", function(x_22) {
    return function(x_23) {
      return [RT["poet::keyword"]("def"), x_22, x_23];
    };
  });
  RT.__def("poet/compiler/linearizer::make-prop-tracer", function(x_24, x_25) {
    return function(x_26) {
      let x_27;
      x_27 = [RT["poet::keyword"]("prop"), x_24, x_25];
      return [RT["poet::keyword"]("set"), x_27, x_26];
    };
  });
  RT.__def("poet/compiler/linearizer::return-tracer", function(x_28) {
    return [RT["poet::keyword"]("return"), x_28];
  });
  RT.__def("poet/compiler/linearizer::throw-tracer", function(x_29) {
    return [RT["poet::keyword"]("throw"), x_29];
  });
  RT.__def("poet/compiler/linearizer::nop-tracer", function(x_30) {
    return x_30;
  });
  RT.__def("poet/compiler/linearizer::has-side-effects?", function(x_31) {
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_31)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("break"), x_31[0]))) {
        return true;
      } else {
        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("loop"), x_31[0]))) {
          return true;
        } else {
          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("def"), x_31[0]))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_31[0]))) {
              return true;
            } else {
              if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("return"), x_31[0]))) {
                return true;
              } else {
                if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set"), x_31[0]))) {
                  return true;
                } else {
                  if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set-prop"), x_31[0]))) {
                    return true;
                  } else {
                    if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("call"), x_31[0]))) {
                      return true;
                    } else {
                      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("try"), x_31[0]))) {
                        return true;
                      } else {
                        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_31[0]))) {
                          return true;
                        } else {
                          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("while"), x_31[0]))) {
                            return true;
                          } else {
                            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("if"), x_31[0]))) {
                              return true;
                            } else {
                              return false;
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::write!", function(x_32, x_33) {
    if (RT.__truthy(RT["poet/compiler/linearizer::has-side-effects?"](x_33))) {
      return x_32["push"](x_33);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/linearizer::lit?", function(x_34) {
    let x_35;
    x_35 = RT["poet::keyword?"](x_34);
    if (RT.__truthy(x_35)) {
      return x_35;
    } else {
      let x_36;
      x_36 = RT["poet::string?"](x_34);
      if (RT.__truthy(x_36)) {
        return x_36;
      } else {
        let x_37;
        x_37 = RT["poet::number?"](x_34);
        if (RT.__truthy(x_37)) {
          return x_37;
        } else {
          let x_38;
          x_38 = RT["poet::bool?"](x_34);
          if (RT.__truthy(x_38)) {
            return x_38;
          } else {
            let x_39;
            x_39 = RT["poet::nil?"](x_34);
            if (RT.__truthy(x_39)) {
              return x_39;
            } else {
              return RT["poet::void?"](x_34);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize", function(x_40) {
    let x_41;
    x_41 = [];
    RT["poet/compiler/linearizer::linearize*"](x_40, x_41, RT["poet/compiler/linearizer::nop-tracer"], RT["poet/compiler/linearizer::make-env"]());
    return x_41;
  });
  RT.__def("poet/compiler/linearizer::linearize*", function(x_42, x_43, x_44, x_45) {
    if (RT.__truthy(RT["poet::array?"](x_42))) {
      return RT["poet/compiler/linearizer::linearize-array"](x_42, x_43, x_44, x_45);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_42))) {
        return RT["poet/compiler/linearizer::linearize-list"](x_42, x_43, x_44, x_45);
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_42))) {
          return RT["poet/compiler/linearizer::linearize-sym"](x_42, x_43, x_44, x_45);
        } else {
          return RT["poet/compiler/linearizer::linearize-literal"](x_42, x_43, x_44, x_45);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr", function(x_46, x_47, x_48) {
    if (RT.__truthy(RT["poet::sym?"](x_46))) {
      return RT["poet/compiler/linearizer::resolve"](x_46, x_48);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_46))) {
        let x_49;
        x_49 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_50;
        let x_51;
        let x_52;
        x_52 = x_46["name"];
        x_51 = [RT["poet::keyword"]("lit"), x_52];
        x_50 = [x_51];
        return [RT["poet::keyword"]("call"), x_49, x_50];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_46))) {
          return [RT["poet::keyword"]("lit"), x_46];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_46))) {
            let x_53;
            let x_54;
            x_54 = function(x_55) {
              return RT["poet/compiler/linearizer::linearize-expr"](x_55, x_47, x_48);
            };
            x_53 = x_46["map"](x_54);
            return [RT["poet::keyword"]("array"), x_53];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_46))) {
              return RT["poet/compiler/linearizer::linearize-expr-list"](x_46, x_47, x_48);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in linearize-expr on ", x_46));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-exprs", function(x_56, x_57, x_58) {
    let x_59;
    x_59 = false;
    let x_60;
    x_60 = null;
    let x_61;
    x_61 = [];
    if (RT.__truthy(RT["poet::not"](x_59))) {
      let x_62;
      x_62 = x_61;
      x_59 = true;
      let x_63;
      x_63 = false;
      let x_64;
      x_64 = null;
      let x_65;
      x_65 = x_56[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_63))) {
        let x_66;
        x_66 = x_65;
        x_63 = true;
        let x_67;
        x_67 = false;
        let x_68;
        x_68 = null;
        let x_69;
        x_69 = x_66["next"]();
        if (RT.__truthy(RT["poet::not"](x_67))) {
          let x_70;
          x_70 = x_69;
          x_67 = true;
          let x_71;
          for (;;) {
            let x_72;
            x_72 = RT["poet::not"](x_70["done"]);
            if (RT.__truthy(x_72)) {
              ;
            } else {
              break;
            };
            let x_73;
            x_73 = false;
            let x_74;
            x_74 = null;
            let x_75;
            x_75 = x_70["value"];
            if (RT.__truthy(RT["poet::not"](x_73))) {
              let x_76;
              x_76 = x_75;
              x_73 = true;
              x_70 = x_66["next"]();
              x_74 = x_62["push"](RT["poet/compiler/linearizer::linearize-expr"](x_76, x_57, x_58));
            } else {
            };
            x_71 = x_74;
          };
          x_68 = x_62;
        } else {
        };
        x_64 = x_68;
      } else {
      };
      x_60 = x_64;
    } else {
    };
    return x_60;
  });
  RT.__def("poet/compiler/linearizer::linearize-quote-expr", function(x_77, x_78, x_79) {
    if (RT.__truthy(RT["poet::sym?"](x_77))) {
      let x_80;
      x_80 = [RT["poet::keyword"]("global"), "poet::sym"];
      let x_81;
      let x_82;
      let x_83;
      x_83 = x_77["name"];
      x_82 = [RT["poet::keyword"]("lit"), x_83];
      x_81 = [x_82];
      return [RT["poet::keyword"]("call"), x_80, x_81];
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_77))) {
        let x_84;
        x_84 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_85;
        let x_86;
        let x_87;
        x_87 = x_77["name"];
        x_86 = [RT["poet::keyword"]("lit"), x_87];
        x_85 = [x_86];
        return [RT["poet::keyword"]("call"), x_84, x_85];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_77))) {
          return [RT["poet::keyword"]("lit"), x_77];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_77))) {
            let x_88;
            let x_89;
            x_89 = false;
            let x_90;
            x_90 = null;
            let x_91;
            x_91 = [];
            if (RT.__truthy(RT["poet::not"](x_89))) {
              let x_92;
              x_92 = x_91;
              x_89 = true;
              let x_93;
              x_93 = false;
              let x_94;
              x_94 = null;
              let x_95;
              x_95 = x_77[Symbol["iterator"]]();
              if (RT.__truthy(RT["poet::not"](x_93))) {
                let x_96;
                x_96 = x_95;
                x_93 = true;
                let x_97;
                x_97 = false;
                let x_98;
                x_98 = null;
                let x_99;
                x_99 = x_96["next"]();
                if (RT.__truthy(RT["poet::not"](x_97))) {
                  let x_100;
                  x_100 = x_99;
                  x_97 = true;
                  let x_101;
                  for (;;) {
                    let x_102;
                    x_102 = RT["poet::not"](x_100["done"]);
                    if (RT.__truthy(x_102)) {
                      ;
                    } else {
                      break;
                    };
                    let x_103;
                    x_103 = false;
                    let x_104;
                    x_104 = null;
                    let x_105;
                    x_105 = x_100["value"];
                    if (RT.__truthy(RT["poet::not"](x_103))) {
                      let x_106;
                      x_106 = x_105;
                      x_103 = true;
                      x_100 = x_96["next"]();
                      x_104 = x_92["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_106, x_78, x_79));
                    } else {
                    };
                    x_101 = x_104;
                  };
                  x_98 = x_92;
                } else {
                };
                x_94 = x_98;
              } else {
              };
              x_90 = x_94;
            } else {
            };
            x_88 = x_90;
            return [RT["poet::keyword"]("array"), x_88];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_77))) {
              let x_107;
              x_107 = [RT["poet::keyword"]("global"), "poet::list"];
              let x_108;
              let x_109;
              x_109 = false;
              let x_110;
              x_110 = null;
              let x_111;
              x_111 = [];
              if (RT.__truthy(RT["poet::not"](x_109))) {
                let x_112;
                x_112 = x_111;
                x_109 = true;
                let x_113;
                x_113 = false;
                let x_114;
                x_114 = null;
                let x_115;
                x_115 = x_77[Symbol["iterator"]]();
                if (RT.__truthy(RT["poet::not"](x_113))) {
                  let x_116;
                  x_116 = x_115;
                  x_113 = true;
                  let x_117;
                  x_117 = false;
                  let x_118;
                  x_118 = null;
                  let x_119;
                  x_119 = x_116["next"]();
                  if (RT.__truthy(RT["poet::not"](x_117))) {
                    let x_120;
                    x_120 = x_119;
                    x_117 = true;
                    let x_121;
                    for (;;) {
                      let x_122;
                      x_122 = RT["poet::not"](x_120["done"]);
                      if (RT.__truthy(x_122)) {
                        ;
                      } else {
                        break;
                      };
                      let x_123;
                      x_123 = false;
                      let x_124;
                      x_124 = null;
                      let x_125;
                      x_125 = x_120["value"];
                      if (RT.__truthy(RT["poet::not"](x_123))) {
                        let x_126;
                        x_126 = x_125;
                        x_123 = true;
                        x_120 = x_116["next"]();
                        x_124 = x_112["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_126, x_78, x_79));
                      } else {
                      };
                      x_121 = x_124;
                    };
                    x_118 = x_112;
                  } else {
                  };
                  x_114 = x_118;
                } else {
                };
                x_110 = x_114;
              } else {
              };
              x_108 = x_110;
              return [RT["poet::keyword"]("call"), x_107, x_108];
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("unquotable form: ", x_77));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr-list", function(x_127, x_128, x_129) {
    let x_130;
    x_130 = RT["poet::apply"](RT["poet::array"], x_127);
    let x_131;
    x_131 = x_130[0];
    if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$throw")))) {
      return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
    } else {
      if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$let")))) {
        return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
      } else {
        if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$set!")))) {
          return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
        } else {
          if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$def")))) {
            return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
          } else {
            if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$do")))) {
              return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
            } else {
              if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$set-property!")))) {
                return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
              } else {
                if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$fn")))) {
                  return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
                } else {
                  if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$while")))) {
                      return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$quote")))) {
                        return RT["poet/compiler/linearizer::linearize-quote-expr"](x_130[1], x_128, x_129);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$try")))) {
                          return RT["poet/compiler/linearizer::linearize-name"](x_127, x_128, x_129);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$get-property")))) {
                            let x_132;
                            x_132 = false;
                            let x_133;
                            x_133 = null;
                            let x_134;
                            let x_135;
                            x_135 = function(x_136) {
                              return RT["poet/compiler/linearizer::linearize-expr"](x_136, x_128, x_129);
                            };
                            x_134 = x_130["slice"](1)["map"](x_135);
                            if (RT.__truthy(RT["poet::not"](x_132))) {
                              let x_137;
                              x_137 = x_134;
                              x_132 = true;
                              let x_138;
                              x_138 = x_137[0];
                              let x_139;
                              x_139 = x_137[1];
                              x_133 = [RT["poet::keyword"]("prop"), x_138, x_139];
                            } else {
                            };
                            return x_133;
                          } else {
                            if (RT.__truthy(RT["poet::="](x_131, RT["poet::sym"]("poet::$$invoke")))) {
                              let x_140;
                              x_140 = false;
                              let x_141;
                              x_141 = null;
                              let x_142;
                              let x_143;
                              x_143 = function(x_144) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_144, x_128, x_129);
                              };
                              x_142 = x_130["slice"](1)["map"](x_143);
                              if (RT.__truthy(RT["poet::not"](x_140))) {
                                let x_145;
                                x_145 = x_142;
                                x_140 = true;
                                let x_146;
                                let x_147;
                                x_147 = x_145[0];
                                let x_148;
                                x_148 = x_145[1];
                                x_146 = [RT["poet::keyword"]("prop"), x_147, x_148];
                                let x_149;
                                x_149 = x_145["slice"](2);
                                x_141 = [RT["poet::keyword"]("call"), x_146, x_149];
                              } else {
                              };
                              return x_141;
                            } else {
                              let x_150;
                              x_150 = false;
                              let x_151;
                              x_151 = null;
                              let x_152;
                              let x_153;
                              x_153 = function(x_154) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_154, x_128, x_129);
                              };
                              x_152 = x_130["map"](x_153);
                              if (RT.__truthy(RT["poet::not"](x_150))) {
                                let x_155;
                                x_155 = x_152;
                                x_150 = true;
                                let x_156;
                                x_156 = x_155[0];
                                let x_157;
                                x_157 = x_155["slice"](1);
                                x_151 = [RT["poet::keyword"]("call"), x_156, x_157];
                              } else {
                              };
                              return x_151;
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-name", function(x_158, x_159, x_160) {
    if (RT.__truthy(RT["poet::sym?"](x_158))) {
      return RT["poet/compiler/linearizer::resolve"](x_158, x_160);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_158))) {
        let x_161;
        x_161 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_162;
        let x_163;
        let x_164;
        x_164 = x_158["name"];
        x_163 = [RT["poet::keyword"]("lit"), x_164];
        x_162 = [x_163];
        return [RT["poet::keyword"]("call"), x_161, x_162];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_158))) {
          return [RT["poet::keyword"]("lit"), x_158];
        } else {
          let x_165;
          x_165 = false;
          let x_166;
          x_166 = null;
          let x_167;
          x_167 = RT["poet/compiler/linearizer::gen-local"](x_159);
          if (RT.__truthy(RT["poet::not"](x_165))) {
            let x_168;
            x_168 = x_167;
            x_165 = true;
            let x_169;
            x_169 = false;
            let x_170;
            x_170 = null;
            let x_171;
            x_171 = RT["poet/compiler/linearizer::make-var-tracer"](x_168);
            if (RT.__truthy(RT["poet::not"](x_169))) {
              let x_172;
              x_172 = x_171;
              x_169 = true;
              RT["poet/compiler/linearizer::linearize*"](x_158, x_159, x_172, x_160);
              x_170 = x_168;
            } else {
            };
            x_166 = x_170;
          } else {
          };
          return x_166;
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-names", function(x_173, x_174, x_175) {
    let x_176;
    x_176 = false;
    let x_177;
    x_177 = null;
    let x_178;
    x_178 = [];
    if (RT.__truthy(RT["poet::not"](x_176))) {
      let x_179;
      x_179 = x_178;
      x_176 = true;
      let x_180;
      x_180 = false;
      let x_181;
      x_181 = null;
      let x_182;
      x_182 = x_173[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_180))) {
        let x_183;
        x_183 = x_182;
        x_180 = true;
        let x_184;
        x_184 = false;
        let x_185;
        x_185 = null;
        let x_186;
        x_186 = x_183["next"]();
        if (RT.__truthy(RT["poet::not"](x_184))) {
          let x_187;
          x_187 = x_186;
          x_184 = true;
          let x_188;
          for (;;) {
            let x_189;
            x_189 = RT["poet::not"](x_187["done"]);
            if (RT.__truthy(x_189)) {
              ;
            } else {
              break;
            };
            let x_190;
            x_190 = false;
            let x_191;
            x_191 = null;
            let x_192;
            x_192 = x_187["value"];
            if (RT.__truthy(RT["poet::not"](x_190))) {
              let x_193;
              x_193 = x_192;
              x_190 = true;
              x_187 = x_183["next"]();
              x_191 = x_179["push"](RT["poet/compiler/linearizer::linearize-name"](x_193, x_174, x_175));
            } else {
            };
            x_188 = x_191;
          };
          x_185 = x_179;
        } else {
        };
        x_181 = x_185;
      } else {
      };
      x_177 = x_181;
    } else {
    };
    return x_177;
  });
  RT.__def("poet/compiler/linearizer::linearize-literal", function(x_194, x_195, x_196, x_197) {
    if (RT.__truthy(RT["poet::keyword?"](x_194))) {
      return RT["poet/compiler/linearizer::write!"](x_195, x_196([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_194["name"]]]]));
    } else {
      return RT["poet/compiler/linearizer::write!"](x_195, x_196([RT["poet::keyword"]("lit"), x_194]));
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-array", function(x_198, x_199, x_200, x_201) {
    return RT["poet/compiler/linearizer::write!"](x_199, x_200([RT["poet::keyword"]("array"), RT["poet/compiler/linearizer::linearize-names"](x_198, x_199, x_201)]));
  });
  RT.__def("poet/compiler/linearizer::linearize-sym", function(x_202, x_203, x_204, x_205) {
    return RT["poet/compiler/linearizer::write!"](x_203, x_204(RT["poet/compiler/linearizer::resolve"](x_202, x_205)));
  });
  RT.__def("poet/compiler/linearizer::linearize-list", function(x_206, x_207, x_208, x_209) {
    let x_210;
    x_210 = RT["poet::apply"](RT["poet::array"], x_206);
    let x_211;
    x_211 = x_210[0];
    if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$let")))) {
      return RT["poet/compiler/linearizer::linearize-let"](x_210, x_207, x_208, x_209);
    } else {
      if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$set!")))) {
        return RT["poet/compiler/linearizer::linearize-set"](x_210, x_207, x_208, x_209);
      } else {
        if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$def")))) {
          return RT["poet/compiler/linearizer::linearize-def"](x_210, x_207, x_208, x_209);
        } else {
          if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$do")))) {
            return RT["poet/compiler/linearizer::linearize-body"](x_210["slice"](1), x_207, x_208, x_209);
          } else {
            if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$set-property!")))) {
              return RT["poet/compiler/linearizer::linearize-set-property"](x_210, x_207, x_208, x_209);
            } else {
              if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$invoke")))) {
                return RT["poet/compiler/linearizer::linearize-invoke"](x_210, x_207, x_208, x_209);
              } else {
                if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$get-property")))) {
                  return RT["poet/compiler/linearizer::linearize-get-property"](x_210, x_207, x_208, x_209);
                } else {
                  if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$fn")))) {
                    return RT["poet/compiler/linearizer::linearize-fn"](x_210, x_207, x_208, x_209);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$if")))) {
                      return RT["poet/compiler/linearizer::linearize-if"](x_210, x_207, x_208, x_209);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$while")))) {
                        return RT["poet/compiler/linearizer::linearize-while"](x_210, x_207, x_208, x_209);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$quote")))) {
                          return RT["poet/compiler/linearizer::linearize-quote"](x_210, x_207, x_208, x_209);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$try")))) {
                            return RT["poet/compiler/linearizer::linearize-try"](x_210, x_207, x_208, x_209);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_211, RT["poet::sym"]("poet::$$throw")))) {
                              return RT["poet/compiler/linearizer::linearize-throw"](x_210, x_207, x_208, x_209);
                            } else {
                              return RT["poet/compiler/linearizer::linearize-call"](x_210, x_207, x_208, x_209);
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-throw", function(x_212, x_213, x_214, x_215) {
    let x_216;
    x_216 = RT["poet/compiler/linearizer::linearize-expr"](x_212[1], x_213, x_215);
    return RT["poet/compiler/linearizer::write!"](x_213, [RT["poet::keyword"]("throw"), x_216]);
  });
  RT.__def("poet/compiler/linearizer::linearize-set", function(x_217, x_218, x_219, x_220) {
    let x_221;
    x_221 = x_217[1];
    let x_222;
    x_222 = x_217[2];
    RT["poet/compiler/linearizer::linearize*"](x_222, x_218, RT["poet/compiler/linearizer::make-var-tracer"](RT["poet/compiler/linearizer::resolve"](x_221, x_220)), x_220);
    return RT["poet/compiler/linearizer::linearize*"](x_221, x_218, x_219, x_220);
  });
  RT.__def("poet/compiler/linearizer::linearize-let", function(x_223, x_224, x_225, x_226) {
    let x_227;
    x_227 = RT["poet/compiler/linearizer::extend-env"](x_226);
    let x_228;
    x_228 = x_223[1][0];
    let x_229;
    x_229 = x_223[1][1];
    let x_230;
    x_230 = x_223["slice"](2);
    let x_231;
    x_231 = RT["poet/compiler/linearizer::bind-local"](x_228, x_224, x_227, true);
    RT["poet/compiler/linearizer::linearize*"](x_229, x_224, RT["poet/compiler/linearizer::make-var-tracer"](x_231), x_226);
    return RT["poet/compiler/linearizer::linearize-body"](x_230, x_224, x_225, x_227);
  });
  RT.__def("poet/compiler/linearizer::linearize-body", function(x_232, x_233, x_234, x_235) {
    let x_236;
    x_236 = function(x_237, x_238) {
      let x_239;
      if (RT.__truthy(RT["poet::="](x_238, RT["poet::dec"](x_232["length"])))) {
        x_239 = x_234;
      } else {
        x_239 = RT["poet/compiler/linearizer::nop-tracer"];
      };
      return RT["poet/compiler/linearizer::linearize*"](x_237, x_233, x_239, x_235);
    };
    return x_232["forEach"](x_236);
  });
  RT.__def("poet/compiler/linearizer::linearize-set-property", function(x_240, x_241, x_242, x_243) {
    let x_244;
    x_244 = RT["poet/compiler/linearizer::linearize-expr"](x_240[1], x_241, x_243);
    let x_245;
    x_245 = RT["poet/compiler/linearizer::linearize-expr"](x_240[2], x_241, x_243);
    RT["poet/compiler/linearizer::linearize*"](x_240[3], x_241, RT["poet/compiler/linearizer::make-prop-tracer"](x_244, x_245), x_243);
    return RT["poet/compiler/linearizer::write!"](x_241, x_242([RT["poet::keyword"]("prop"), x_244, x_245]));
  });
  RT.__def("poet/compiler/linearizer::linearize-get-property", function(x_246, x_247, x_248, x_249) {
    let x_250;
    x_250 = RT["poet/compiler/linearizer::linearize-expr"](x_246[1], x_247, x_249);
    let x_251;
    x_251 = RT["poet/compiler/linearizer::linearize-expr"](x_246[2], x_247, x_249);
    return RT["poet/compiler/linearizer::write!"](x_247, x_248([RT["poet::keyword"]("prop"), x_250, x_251]));
  });
  RT.__def("poet/compiler/linearizer::linearize-if", function(x_252, x_253, x_254, x_255) {
    let x_256;
    x_256 = x_252[1];
    let x_257;
    x_257 = x_252[2];
    let x_258;
    x_258 = x_252[3];
    let x_259;
    x_259 = RT["poet/compiler/linearizer::linearize-expr"](x_256, x_253, x_255);
    let x_260;
    x_260 = [];
    let x_261;
    x_261 = [];
    RT["poet/compiler/linearizer::linearize*"](x_257, x_260, x_254, x_255);
    RT["poet/compiler/linearizer::linearize*"](x_258, x_261, x_254, x_255);
    return RT["poet/compiler/linearizer::write!"](x_253, [RT["poet::keyword"]("if"), x_259, x_260, x_261]);
  });
  RT.__def("poet/compiler/linearizer::linearize-fn", function(x_262, x_263, x_264, x_265) {
    let x_266;
    x_266 = RT["poet/compiler/linearizer::extend-env"](x_265);
    let x_267;
    x_267 = x_262[1];
    let x_268;
    x_268 = x_262[2];
    let x_269;
    x_269 = x_262["slice"](3);
    let x_270;
    x_270 = [];
    let x_271;
    let x_272;
    x_272 = function(x_273) {
      return RT["poet/compiler/linearizer::bind-local"](x_273, null, x_266, false);
    };
    x_271 = x_267["map"](x_272);
    let x_274;
    if (RT.__truthy(x_268)) {
      x_274 = RT["poet/compiler/linearizer::bind-local"](x_268, null, x_266, false);
    } else {
      x_274 = null;
    };
    RT["poet/compiler/linearizer::linearize-body"](x_269, x_270, RT["poet/compiler/linearizer::return-tracer"], x_266);
    return RT["poet/compiler/linearizer::write!"](x_263, x_264([RT["poet::keyword"]("fn"), x_271, x_274, x_270]));
  });
  RT.__def("poet/compiler/linearizer::linearize-while", function(x_275, x_276, x_277, x_278) {
    let x_279;
    x_279 = RT["poet/compiler/linearizer::gen-local"](x_276);
    let x_280;
    x_280 = [];
    let x_281;
    x_281 = [];
    let x_282;
    x_282 = x_275[1];
    let x_283;
    x_283 = x_275["slice"](2);
    let x_284;
    x_284 = RT["poet/compiler/linearizer::linearize-name"](x_282, x_280, x_278);
    RT["poet/compiler/linearizer::linearize-body"](x_283, x_281, RT["poet/compiler/linearizer::make-var-tracer"](x_279), x_278);
    let x_285;
    x_285 = x_280["concat"]([[RT["poet::keyword"]("if"), x_284, [[RT["poet::keyword"]("nop")]], [[RT["poet::keyword"]("break")]]]], x_281);
    let x_286;
    x_286 = [RT["poet::keyword"]("loop"), x_285];
    RT["poet/compiler/linearizer::write!"](x_276, x_286);
    return RT["poet/compiler/linearizer::write!"](x_276, x_277(x_279));
  });
  RT.__def("poet/compiler/linearizer::linearize-call", function(x_287, x_288, x_289, x_290) {
    let x_291;
    x_291 = RT["poet/compiler/linearizer::linearize-exprs"](x_287, x_288, x_290);
    let x_292;
    let x_293;
    x_293 = x_291[0];
    let x_294;
    x_294 = x_291["slice"](1);
    x_292 = [RT["poet::keyword"]("call"), x_293, x_294];
    return RT["poet/compiler/linearizer::write!"](x_288, x_289(x_292));
  });
  RT.__def("poet/compiler/linearizer::linearize-invoke", function(x_295, x_296, x_297, x_298) {
    let x_299;
    x_299 = RT["poet/compiler/linearizer::linearize-exprs"](x_295["slice"](1), x_296, x_298);
    let x_300;
    let x_301;
    let x_302;
    x_302 = x_299[0];
    let x_303;
    x_303 = x_299[1];
    x_301 = [RT["poet::keyword"]("prop"), x_302, x_303];
    let x_304;
    x_304 = x_299["slice"](2);
    x_300 = [RT["poet::keyword"]("call"), x_301, x_304];
    return RT["poet/compiler/linearizer::write!"](x_296, x_297(x_300));
  });
  RT.__def("poet/compiler/linearizer::linearize-def", function(x_305, x_306, x_307, x_308) {
    let x_309;
    x_309 = x_305[1];
    let x_310;
    x_310 = x_305[2];
    let x_311;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_308))) {
      let x_312;
      x_312 = x_309["name"];
      x_311 = [RT["poet::keyword"]("global"), x_312];
    } else {
      x_311 = RT["poet/compiler/linearizer::bind-local"](x_309, x_306, x_308, true);
    };
    let x_313;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_308))) {
      x_313 = RT["poet/compiler/linearizer::make-def-tracer"](x_311);
    } else {
      x_313 = RT["poet/compiler/linearizer::make-var-tracer"](x_311);
    };
    RT["poet/compiler/linearizer::linearize*"](x_310, x_306, x_313, x_308);
    return RT["poet/compiler/linearizer::write!"](x_306, x_307(x_311));
  });
  RT.__def("poet/compiler/linearizer::linearize-quote", function(x_314, x_315, x_316, x_317) {
    if (RT.__truthy(RT["poet::array?"](x_314[1]))) {
      let x_318;
      x_318 = false;
      let x_319;
      x_319 = null;
      let x_320;
      let x_321;
      x_321 = false;
      let x_322;
      x_322 = null;
      let x_323;
      x_323 = [];
      if (RT.__truthy(RT["poet::not"](x_321))) {
        let x_324;
        x_324 = x_323;
        x_321 = true;
        let x_325;
        x_325 = false;
        let x_326;
        x_326 = null;
        let x_327;
        x_327 = x_314[1][Symbol["iterator"]]();
        if (RT.__truthy(RT["poet::not"](x_325))) {
          let x_328;
          x_328 = x_327;
          x_325 = true;
          let x_329;
          x_329 = false;
          let x_330;
          x_330 = null;
          let x_331;
          x_331 = x_328["next"]();
          if (RT.__truthy(RT["poet::not"](x_329))) {
            let x_332;
            x_332 = x_331;
            x_329 = true;
            let x_333;
            for (;;) {
              let x_334;
              x_334 = RT["poet::not"](x_332["done"]);
              if (RT.__truthy(x_334)) {
                ;
              } else {
                break;
              };
              let x_335;
              x_335 = false;
              let x_336;
              x_336 = null;
              let x_337;
              x_337 = x_332["value"];
              if (RT.__truthy(RT["poet::not"](x_335))) {
                let x_338;
                x_338 = x_337;
                x_335 = true;
                x_332 = x_328["next"]();
                x_336 = x_324["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_338), x_315, x_317));
              } else {
              };
              x_333 = x_336;
            };
            x_330 = x_324;
          } else {
          };
          x_326 = x_330;
        } else {
        };
        x_322 = x_326;
      } else {
      };
      x_320 = x_322;
      if (RT.__truthy(RT["poet::not"](x_318))) {
        let x_339;
        x_339 = x_320;
        x_318 = true;
        x_319 = RT["poet/compiler/linearizer::write!"](x_315, x_316([RT["poet::keyword"]("array"), x_339]));
      } else {
      };
      return x_319;
    } else {
      if (RT.__truthy(RT["poet::list?"](x_314[1]))) {
        let x_340;
        x_340 = false;
        let x_341;
        x_341 = null;
        let x_342;
        let x_343;
        x_343 = false;
        let x_344;
        x_344 = null;
        let x_345;
        x_345 = [];
        if (RT.__truthy(RT["poet::not"](x_343))) {
          let x_346;
          x_346 = x_345;
          x_343 = true;
          let x_347;
          x_347 = false;
          let x_348;
          x_348 = null;
          let x_349;
          x_349 = x_314[1][Symbol["iterator"]]();
          if (RT.__truthy(RT["poet::not"](x_347))) {
            let x_350;
            x_350 = x_349;
            x_347 = true;
            let x_351;
            x_351 = false;
            let x_352;
            x_352 = null;
            let x_353;
            x_353 = x_350["next"]();
            if (RT.__truthy(RT["poet::not"](x_351))) {
              let x_354;
              x_354 = x_353;
              x_351 = true;
              let x_355;
              for (;;) {
                let x_356;
                x_356 = RT["poet::not"](x_354["done"]);
                if (RT.__truthy(x_356)) {
                  ;
                } else {
                  break;
                };
                let x_357;
                x_357 = false;
                let x_358;
                x_358 = null;
                let x_359;
                x_359 = x_354["value"];
                if (RT.__truthy(RT["poet::not"](x_357))) {
                  let x_360;
                  x_360 = x_359;
                  x_357 = true;
                  x_354 = x_350["next"]();
                  x_358 = x_346["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_360), x_315, x_317));
                } else {
                };
                x_355 = x_358;
              };
              x_352 = x_346;
            } else {
            };
            x_348 = x_352;
          } else {
          };
          x_344 = x_348;
        } else {
        };
        x_342 = x_344;
        if (RT.__truthy(RT["poet::not"](x_340))) {
          let x_361;
          x_361 = x_342;
          x_340 = true;
          x_341 = RT["poet/compiler/linearizer::write!"](x_315, x_316([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::list"], x_361]));
        } else {
        };
        return x_341;
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_314[1]))) {
          return RT["poet/compiler/linearizer::write!"](x_315, x_316([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_314[1]["name"]]]]));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_314[1]))) {
            return RT["poet/compiler/linearizer::write!"](x_315, x_316([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::sym"], [[RT["poet::keyword"]("lit"), x_314[1]["name"]]]]));
          } else {
            return RT["poet/compiler/linearizer::linearize*"](x_314[1], x_315, x_316, x_317);
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-try", function(x_362, x_363, x_364, x_365) {
    let x_366;
    x_366 = x_362[1];
    let x_367;
    x_367 = x_362[2];
    let x_368;
    x_368 = x_362[3];
    let x_369;
    x_369 = x_362[4];
    let x_370;
    x_370 = [];
    let x_371;
    x_371 = [];
    let x_372;
    x_372 = [];
    let x_373;
    x_373 = null;
    RT["poet/compiler/linearizer::linearize*"](x_366, x_370, x_364, x_365);
    if (RT.__truthy(x_367)) {
      let x_374;
      x_374 = RT["poet/compiler/linearizer::extend-env"](x_365);
      x_373 = RT["poet/compiler/linearizer::bind-local"](x_367, null, x_374, false);
      RT["poet/compiler/linearizer::linearize*"](x_368, x_371, x_364, x_374);
    } else {
    };
    if (RT.__truthy(x_369)) {
      RT["poet/compiler/linearizer::linearize*"](x_369, x_372, RT["poet/compiler/linearizer::nop-tracer"], x_365);
    } else {
    };
    return RT["poet/compiler/linearizer::write!"](x_363, [RT["poet::keyword"]("try"), x_370, x_373, x_371, x_372]);
  });
})(RT);// begin poet/compiler/emitter
(function init(RT) {
RT.__import('poet/compiler/emitter', 'poet', null);
if (RT.__modules) { RT.__modules['poet/compiler/emitter'].ready = true; }

  RT.__def("poet/compiler/emitter::emit-string", function(x_1) {
    let x_2;
    x_2 = function() {
      return RT["poet/compiler/emitter::emit-block"](x_1);
    };
    return RT["poet::with-out-string"](x_2);
  });
  RT.__def("poet/compiler/emitter::reset-indention!", function() {
    RT["poet/compiler/emitter::*indention*"] = 0;
    return RT["poet/compiler/emitter::*indention*"];
  });
  RT.__def("poet/compiler/emitter::*tab-size*", 2);
  RT.__def("poet/compiler/emitter::*indention*", 0);
  RT.__def("poet/compiler/emitter::indent!", function() {
    RT["poet/compiler/emitter::*indention*"] = RT["poet::inc"](RT["poet/compiler/emitter::*indention*"]);
    return RT["poet/compiler/emitter::*indention*"];
  });
  RT.__def("poet/compiler/emitter::dedent!", function() {
    RT["poet/compiler/emitter::*indention*"] = RT["poet::inc"](RT["poet/compiler/emitter::*indention*"]);
    return RT["poet/compiler/emitter::*indention*"];
  });
  RT.__def("poet/compiler/emitter::tab", function() {
    let x_3;
    x_3 = false;
    let x_4;
    x_4 = null;
    let x_5;
    x_5 = [];
    if (RT.__truthy(RT["poet::not"](x_3))) {
      let x_6;
      x_6 = x_5;
      x_3 = true;
      let x_7;
      x_7 = false;
      let x_8;
      x_8 = null;
      let x_9;
      x_9 = RT["poet::range"](RT["poet::*"](RT["poet/compiler/emitter::*indention*"], RT["poet/compiler/emitter::*tab-size*"]))[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_7))) {
        let x_10;
        x_10 = x_9;
        x_7 = true;
        let x_11;
        x_11 = false;
        let x_12;
        x_12 = null;
        let x_13;
        x_13 = x_10["next"]();
        if (RT.__truthy(RT["poet::not"](x_11))) {
          let x_14;
          x_14 = x_13;
          x_11 = true;
          let x_15;
          for (;;) {
            let x_16;
            x_16 = RT["poet::not"](x_14["done"]);
            if (RT.__truthy(x_16)) {
              ;
            } else {
              break;
            };
            let x_17;
            x_17 = false;
            let x_18;
            x_18 = null;
            let x_19;
            x_19 = x_14["value"];
            if (RT.__truthy(RT["poet::not"](x_17))) {
              let x_20;
              x_20 = x_19;
              x_17 = true;
              x_14 = x_10["next"]();
              x_18 = x_6["push"](RT["poet::print"](" "));
            } else {
            };
            x_15 = x_18;
          };
          x_12 = x_6;
        } else {
        };
        x_8 = x_12;
      } else {
      };
      x_4 = x_8;
    } else {
    };
    return x_4;
  });
  RT.__def("poet/compiler/emitter::start-block", function() {
    RT["poet/compiler/emitter::*indention*"] = RT["poet::inc"](RT["poet/compiler/emitter::*indention*"]);
    return RT["poet::print"]("{");
  });
  RT.__def("poet/compiler/emitter::end-block", function() {
    RT["poet/compiler/emitter::*indention*"] = RT["poet::dec"](RT["poet/compiler/emitter::*indention*"]);
    RT["poet::println"]();
    RT["poet/compiler/emitter::tab"]();
    return RT["poet::print"]("}");
  });
  RT.__def("poet/compiler/emitter::emit-block", function(x_21, x_22) {
    RT["poet/compiler/emitter::start-block"]();
    if (RT.__truthy(x_22)) {
      RT["poet::print"](x_22);
    } else {
    };
    let x_23;
    x_23 = function(x_24) {
      RT["poet::println"]();
      RT["poet/compiler/emitter::tab"]();
      RT["poet/compiler/emitter::emit"](x_24);
      return RT["poet::print"](";");
    };
    x_21["forEach"](x_23);
    return RT["poet/compiler/emitter::end-block"]();
  });
  RT.__def("poet/compiler/emitter::emit-params", function(x_25) {
    let x_26;
    x_26 = function(x_27, x_28) {
      RT["poet/compiler/emitter::emit"](x_27);
      if (RT.__truthy(RT["poet::<"](x_28, RT["poet::dec"](x_25["length"])))) {
        return RT["poet::print"](", ");
      } else {
        return null;
      };
    };
    return x_25["forEach"](x_26);
  });
  RT.__def("poet/compiler/emitter::emit-try", function(x_29) {
    let x_30;
    x_30 = x_29[1];
    let x_31;
    x_31 = x_29[2];
    let x_32;
    x_32 = x_29[3];
    let x_33;
    x_33 = x_29[4];
    RT["poet::print"]("try ");
    RT["poet/compiler/emitter::emit-block"](x_30);
    if (RT.__truthy(x_31)) {
      RT["poet::print"](" catch (");
      RT["poet/compiler/emitter::emit"](x_31);
      RT["poet::print"](") ");
    } else {
    };
    RT["poet/compiler/emitter::emit-block"](x_32);
    if (RT.__truthy(RT["poet::>"](x_33["length"], 0))) {
      RT["poet::print"](" finally ");
      return RT["poet/compiler/emitter::emit-block"](x_33);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/emitter::emit", function(x_34) {
    let x_35;
    x_35 = x_34[0];
    if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("nop")))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("try")))) {
        return RT["poet/compiler/emitter::emit-try"](x_34);
      } else {
        if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("let")))) {
          RT["poet::print"]("let ");
          return RT["poet/compiler/emitter::emit"](x_34[1]);
        } else {
          if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("local")))) {
            return RT["poet::print"](x_34[1]);
          } else {
            if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("global")))) {
              if (RT.__truthy(x_34[1]["startsWith"]("js::"))) {
                return RT["poet::print"](x_34[1]["substring"](4));
              } else {
                return RT["poet::print"](RT["poet::str"]("RT[\"", x_34[1], "\"]"));
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("throw")))) {
                RT["poet::print"]("throw ");
                return RT["poet/compiler/emitter::emit"](x_34[1]);
              } else {
                if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("return")))) {
                  RT["poet::print"]("return ");
                  return RT["poet/compiler/emitter::emit"](x_34[1]);
                } else {
                  if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("lit")))) {
                    if (RT.__truthy(RT["poet::="](x_34[1], null))) {
                      return RT["poet::print"]("null");
                    } else {
                      if (RT.__truthy(RT["poet::="](x_34[1], (void 0)))) {
                        return RT["poet::print"]("(void 0)");
                      } else {
                        if (RT.__truthy(RT["poet::="](x_34[1], true))) {
                          return RT["poet::print"]("true");
                        } else {
                          if (RT.__truthy(RT["poet::="](x_34[1], false))) {
                            return RT["poet::print"]("false");
                          } else {
                            return RT["poet::pr"](x_34[1]);
                          };
                        };
                      };
                    };
                  } else {
                    if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("array")))) {
                      RT["poet::print"]("[");
                      RT["poet/compiler/emitter::emit-params"](x_34[1]);
                      return RT["poet::print"]("]");
                    } else {
                      if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("fn")))) {
                        RT["poet::print"]("function(");
                        RT["poet/compiler/emitter::emit-params"](x_34[1]);
                        let x_36;
                        let x_37;
                        x_37 = RT["poet::>"](x_34[1]["length"], 0);
                        if (RT.__truthy(x_37)) {
                          x_36 = x_34[2];
                        } else {
                          x_36 = x_37;
                        };
                        if (RT.__truthy(x_36)) {
                          RT["poet::print"](", ");
                        } else {
                        };
                        if (RT.__truthy(x_34[2])) {
                          RT["poet::print"]("...");
                          RT["poet/compiler/emitter::emit"](x_34[2]);
                        } else {
                        };
                        RT["poet::print"](") ");
                        return RT["poet/compiler/emitter::emit-block"](x_34[3]);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("call")))) {
                          RT["poet/compiler/emitter::emit"](x_34[1]);
                          RT["poet::print"]("(");
                          RT["poet/compiler/emitter::emit-params"](x_34[2]);
                          return RT["poet::print"](")");
                        } else {
                          if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("if")))) {
                            RT["poet::print"]("if (RT.__truthy(");
                            RT["poet/compiler/emitter::emit"](x_34[1]);
                            RT["poet::print"](")) ");
                            RT["poet/compiler/emitter::emit-block"](x_34[2]);
                            RT["poet::print"](" else ");
                            return RT["poet/compiler/emitter::emit-block"](x_34[3]);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("break")))) {
                              return RT["poet::print"]("break");
                            } else {
                              if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("loop")))) {
                                RT["poet::print"]("for (;;) ");
                                return RT["poet/compiler/emitter::emit-block"](x_34[1]);
                              } else {
                                if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("def")))) {
                                  RT["poet::print"]("RT.__def(");
                                  RT["poet::pr"](x_34[1][1]);
                                  RT["poet::print"](", ");
                                  RT["poet/compiler/emitter::emit"](x_34[2]);
                                  return RT["poet::print"](")");
                                } else {
                                  if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("defmacro")))) {
                                    RT["poet::print"]("RT.__defmacro(");
                                    RT["poet::pr"](x_34[1][1]);
                                    RT["poet::print"](", ");
                                    RT["poet/compiler/emitter::emit"](x_34[2]);
                                    return RT["poet::print"](")");
                                  } else {
                                    if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("set")))) {
                                      RT["poet/compiler/emitter::emit"](x_34[1]);
                                      RT["poet::print"](" = ");
                                      return RT["poet/compiler/emitter::emit"](x_34[2]);
                                    } else {
                                      if (RT.__truthy(RT["poet::="](x_35, RT["poet::keyword"]("prop")))) {
                                        RT["poet/compiler/emitter::emit"](x_34[1]);
                                        RT["poet::print"]("[");
                                        RT["poet/compiler/emitter::emit"](x_34[2]);
                                        return RT["poet::print"]("]");
                                      } else {
                                        return null;
                                      };
                                    };
                                  };
                                };
                              };
                            };
                          };
                        };
                      };
                    };
                  };
                };
              };
            };
          };
        };
      };
    };
  });
})(RT);// begin poet/compiler
(function init(RT) {
RT.__import('poet/compiler', 'poet', null);
RT.__import('poet/compiler', 'poet/reader', 'r');
RT.__import('poet/compiler', 'poet/compiler/linearizer', 'l');
RT.__import('poet/compiler', 'poet/compiler/emitter', 'e');
if (RT.__modules) { RT.__modules['poet/compiler'].ready = true; }

  RT.__def("poet/compiler::strict", "'use strict';\n");
  RT.__def("poet/compiler::*last-source-position*", null);
  RT.__def("poet/compiler::macroexpand*", function(x_1, x_2) {
    return RT["poet/expander::expand"](x_1, RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]));
  });
  RT.__def("poet/compiler::compile-top-level", function(x_3, x_4, x_5) {
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_6;
    x_6 = [];
    let x_7;
    x_7 = false;
    let x_8;
    x_8 = null;
    let x_9;
    x_9 = [];
    if (RT.__truthy(RT["poet::not"](x_7))) {
      let x_10;
      x_10 = x_9;
      x_7 = true;
      let x_11;
      x_11 = false;
      let x_12;
      x_12 = null;
      let x_13;
      x_13 = x_3[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_11))) {
        let x_14;
        x_14 = x_13;
        x_11 = true;
        let x_15;
        x_15 = false;
        let x_16;
        x_16 = null;
        let x_17;
        x_17 = x_14["next"]();
        if (RT.__truthy(RT["poet::not"](x_15))) {
          let x_18;
          x_18 = x_17;
          x_15 = true;
          let x_19;
          for (;;) {
            let x_20;
            x_20 = RT["poet::not"](x_18["done"]);
            if (RT.__truthy(x_20)) {
              ;
            } else {
              break;
            };
            let x_21;
            x_21 = false;
            let x_22;
            x_22 = null;
            let x_23;
            x_23 = x_18["value"];
            if (RT.__truthy(RT["poet::not"](x_21))) {
              let x_24;
              x_24 = x_23;
              x_21 = true;
              x_18 = x_14["next"]();
              let x_25;
              let x_26;
              x_26 = RT["poet/compiler::macroexpand*"](x_24, x_4);
              let x_27;
              x_27 = RT["poet/compiler/linearizer::linearize"](x_26);
              let x_28;
              x_28 = false;
              let x_29;
              x_29 = null;
              let x_30;
              x_30 = [];
              if (RT.__truthy(RT["poet::not"](x_28))) {
                let x_31;
                x_31 = x_30;
                x_28 = true;
                let x_32;
                x_32 = false;
                let x_33;
                x_33 = null;
                let x_34;
                x_34 = x_27[Symbol["iterator"]]();
                if (RT.__truthy(RT["poet::not"](x_32))) {
                  let x_35;
                  x_35 = x_34;
                  x_32 = true;
                  let x_36;
                  x_36 = false;
                  let x_37;
                  x_37 = null;
                  let x_38;
                  x_38 = x_35["next"]();
                  if (RT.__truthy(RT["poet::not"](x_36))) {
                    let x_39;
                    x_39 = x_38;
                    x_36 = true;
                    let x_40;
                    for (;;) {
                      let x_41;
                      x_41 = RT["poet::not"](x_39["done"]);
                      if (RT.__truthy(x_41)) {
                        ;
                      } else {
                        break;
                      };
                      let x_42;
                      x_42 = false;
                      let x_43;
                      x_43 = null;
                      let x_44;
                      x_44 = x_39["value"];
                      if (RT.__truthy(RT["poet::not"](x_42))) {
                        let x_45;
                        x_45 = x_44;
                        x_42 = true;
                        x_39 = x_35["next"]();
                        x_43 = x_31["push"](x_6["push"](x_45));
                      } else {
                      };
                      x_40 = x_43;
                    };
                    x_37 = x_31;
                  } else {
                  };
                  x_33 = x_37;
                } else {
                };
                x_29 = x_33;
              } else {
              };
              x_25 = x_29;
              x_22 = x_10["push"](x_25);
            } else {
            };
            x_19 = x_22;
          };
          x_16 = x_10;
        } else {
        };
        x_12 = x_16;
      } else {
      };
      x_8 = x_12;
    } else {
    };
    let x_46;
    let x_47;
    x_47 = function() {
      return RT["poet/compiler/emitter::emit-block"](x_6, x_5);
    };
    x_46 = RT["poet::with-out-string"](x_47);
    let x_48;
    x_48 = RT["poet::str"]("function init(RT) ", x_46);
    return x_48;
  });
  RT.__def("poet/compiler::compile-and-eval", function(x_49, x_50, x_51) {
    let x_52;
    x_52 = false;
    let x_53;
    x_53 = null;
    let x_54;
    x_54 = [];
    if (RT.__truthy(RT["poet::not"](x_52))) {
      let x_55;
      x_55 = x_54;
      x_52 = true;
      let x_56;
      x_56 = false;
      let x_57;
      x_57 = null;
      let x_58;
      x_58 = x_49[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_56))) {
        let x_59;
        x_59 = x_58;
        x_56 = true;
        let x_60;
        x_60 = false;
        let x_61;
        x_61 = null;
        let x_62;
        x_62 = x_59["next"]();
        if (RT.__truthy(RT["poet::not"](x_60))) {
          let x_63;
          x_63 = x_62;
          x_60 = true;
          let x_64;
          for (;;) {
            let x_65;
            x_65 = RT["poet::not"](x_63["done"]);
            if (RT.__truthy(x_65)) {
              ;
            } else {
              break;
            };
            let x_66;
            x_66 = false;
            let x_67;
            x_67 = null;
            let x_68;
            x_68 = x_63["value"];
            if (RT.__truthy(RT["poet::not"](x_66))) {
              let x_69;
              x_69 = x_68;
              x_66 = true;
              x_63 = x_59["next"]();
              let x_70;
              let x_71;
              x_71 = RT["poet::get-meta"](RT["poet::keyword"]("poet/reader::source"), x_69);
              try {
                let x_72;
                x_72 = RT["poet/compiler::compile-top-level"]([x_69], x_50);
                let x_73;
                x_73 = RT["poet::new"](Function, RT["poet::str"](RT["poet/compiler::strict"], "return ", x_72));
                let x_74;
                x_74 = x_73();
                x_70 = x_74(x_51);
              } catch (x_75) {
                RT["poet::print"]("error on form ");
                RT["poet::pr"](x_69);
                RT["poet::print"](" at ");
                RT["poet::prn"](x_71);
                throw x_75;
              };
              x_67 = x_55["push"](x_70);
            } else {
            };
            x_64 = x_67;
          };
          x_61 = x_55;
        } else {
        };
        x_57 = x_61;
      } else {
      };
      x_53 = x_57;
    } else {
    };
    return x_53;
  });
  RT.__def("poet/compiler::compile-and-eval-module", function(x_76, x_77) {
    let x_78;
    x_78 = RT["poet/compiler::get-or-load-module"](x_76);
    let x_79;
    x_79 = RT["poet/compiler::*load-resource*"](RT["poet::str"](x_76, ".poet"));
    let x_80;
    x_80 = RT["poet/reader::read-all"](x_79, x_76);
    let x_81;
    x_81 = [];
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_82;
    x_82 = false;
    let x_83;
    x_83 = null;
    let x_84;
    x_84 = [];
    if (RT.__truthy(RT["poet::not"](x_82))) {
      let x_85;
      x_85 = x_84;
      x_82 = true;
      let x_86;
      x_86 = false;
      let x_87;
      x_87 = null;
      let x_88;
      x_88 = RT["poet::rest"](x_80)[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_86))) {
        let x_89;
        x_89 = x_88;
        x_86 = true;
        let x_90;
        x_90 = false;
        let x_91;
        x_91 = null;
        let x_92;
        x_92 = x_89["next"]();
        if (RT.__truthy(RT["poet::not"](x_90))) {
          let x_93;
          x_93 = x_92;
          x_90 = true;
          let x_94;
          for (;;) {
            let x_95;
            x_95 = RT["poet::not"](x_93["done"]);
            if (RT.__truthy(x_95)) {
              ;
            } else {
              break;
            };
            let x_96;
            x_96 = false;
            let x_97;
            x_97 = null;
            let x_98;
            x_98 = x_93["value"];
            if (RT.__truthy(RT["poet::not"](x_96))) {
              let x_99;
              x_99 = x_98;
              x_96 = true;
              x_93 = x_89["next"]();
              let x_100;
              let x_101;
              x_101 = RT["poet::macroexpand"](x_99, RT["poet/compiler::host-make-lexical-env-from-module"](x_76, x_77));
              let x_102;
              x_102 = RT["poet/compiler/linearizer::linearize"](x_101);
              let x_103;
              x_103 = RT["poet/compiler/emitter::emit-string"](x_102);
              x_100 = x_81["push"](x_103);
              x_97 = x_85["push"](x_100);
            } else {
            };
            x_94 = x_97;
          };
          x_91 = x_85;
        } else {
        };
        x_87 = x_91;
      } else {
      };
      x_83 = x_87;
    } else {
    };
    let x_104;
    x_104 = RT["poet::str"]("return function(RT) {", x_81["join"](""), "}");
    let x_105;
    x_105 = RT["poet::new"](Function, x_104);
    let x_106;
    x_106 = x_105();
    return x_106(x_77);
  });
  RT.__def("poet/compiler::compile-module", function(x_107, x_108) {
    let x_109;
    x_109 = x_108["__retrieve_module"](x_107);
    x_108["__current_module"] = x_107;
    let x_110;
    x_110 = x_108["__load_poet_file"](x_107);
    let x_111;
    x_111 = RT["poet/reader::read-all"](x_110);
    let x_112;
    x_112 = RT["poet::first"](x_111);
    let x_113;
    x_113 = RT["poet::rest"](x_111);
    let x_114;
    x_114 = RT["poet/compiler::create-import-stubs-from-header"](x_112);
    let x_115;
    x_115 = RT["poet/compiler::compile-top-level"](x_113, x_107, x_114);
    return x_115;
  });
  RT.__def("poet/compiler::create-import-stubs-from-header", function(x_116) {
    let x_117;
    x_117 = [];
    let x_118;
    x_118 = RT["poet::first"](RT["poet::rest"](x_116));
    let x_119;
    x_119 = false;
    let x_120;
    x_120 = null;
    let x_121;
    x_121 = [];
    if (RT.__truthy(RT["poet::not"](x_119))) {
      let x_122;
      x_122 = x_121;
      x_119 = true;
      let x_123;
      x_123 = false;
      let x_124;
      x_124 = null;
      let x_125;
      x_125 = RT["poet::rest"](RT["poet::rest"](x_116))[Symbol["iterator"]]();
      if (RT.__truthy(RT["poet::not"](x_123))) {
        let x_126;
        x_126 = x_125;
        x_123 = true;
        let x_127;
        x_127 = false;
        let x_128;
        x_128 = null;
        let x_129;
        x_129 = x_126["next"]();
        if (RT.__truthy(RT["poet::not"](x_127))) {
          let x_130;
          x_130 = x_129;
          x_127 = true;
          let x_131;
          for (;;) {
            let x_132;
            x_132 = RT["poet::not"](x_130["done"]);
            if (RT.__truthy(x_132)) {
              ;
            } else {
              break;
            };
            let x_133;
            x_133 = false;
            let x_134;
            x_134 = null;
            let x_135;
            x_135 = x_130["value"];
            if (RT.__truthy(RT["poet::not"](x_133))) {
              let x_136;
              x_136 = x_135;
              x_133 = true;
              x_130 = x_126["next"]();
              let x_137;
              let x_138;
              x_138 = RT["poet::apply"](RT["poet::array"], x_136);
              if (RT.__truthy(RT["poet::="](x_138[0], RT["poet::keyword"]("use")))) {
                if (RT.__truthy(RT["poet::="](x_138[2], RT["poet::keyword"]("prefix")))) {
                  x_137 = x_117["push"](RT["poet::str"]("RT.__import('", x_118, "', '", x_138[1], "', '", x_138[3], "');\n"));
                } else {
                  x_137 = x_117["push"](RT["poet::str"]("RT.__import('", x_118, "', '", x_138[1], "', null);\n"));
                };
              } else {
                x_137 = null;
              };
              x_134 = x_122["push"](x_137);
            } else {
            };
            x_131 = x_134;
          };
          x_128 = x_122;
        } else {
        };
        x_124 = x_128;
      } else {
      };
      x_120 = x_124;
    } else {
    };
    x_117["push"](RT["poet::str"]("if (RT.__modules) { RT.__modules['", x_118, "'].ready = true; }\n"));
    return RT["poet::str"]("\n", x_117["join"](""));
  });
})(RT);
}