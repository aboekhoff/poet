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
  let x_30;
  x_30 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when-let"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("when-let"), [RT["poet::sym"]("?var-expr"), RT["poet::sym"]("?val-expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?val-expr")], RT["poet::list"](RT["poet::sym"]("when"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var-expr"), RT["poet::sym"]("tmp")], RT["poet::list"](RT["poet::sym"]("when-let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))))]);
  };
  RT["__defmacro"]("poet::when-let", x_30);
  RT.__def("poet::inc", function(x_31) {
    return (x_31 + 1);
  });
  RT.__def("poet::dec", function(x_32) {
    return (x_32 - 1);
  });
  let x_33;
  x_33 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inc!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("inc"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::inc!", x_33);
  let x_34;
  x_34 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("dec!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("dec"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::dec!", x_34);
  RT.__def("poet::*release-build*", false);
  let x_35;
  x_35 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("assert"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("*release-build*"), null, RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg"))))]);
  };
  RT["__defmacro"]("poet::assert!", x_35);
  let x_36;
  x_36 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for*"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for*", x_36);
  let x_37;
  x_37 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for", x_37);
  let x_38;
  x_38 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for!"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")))), null), RT["poet::list"](RT["poet::sym"]("for!"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for!"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for!"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for!", x_38);
  let x_39;
  x_39 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inspect-form"), RT["poet::sym"]("?form")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("quoted"), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?form")), RT["poet::sym"]("value"), RT["poet::sym"]("?form")], RT["poet::list"](RT["poet::sym"]("print"), "[inspect-form] "), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[92m"), RT["poet::list"](RT["poet::sym"]("pr"), RT["poet::sym"]("quoted")), RT["poet::list"](RT["poet::sym"]("println"), "\u001b[93m "), RT["poet::list"](RT["poet::sym"]("prn"), RT["poet::sym"]("value")), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[0m"), RT["poet::sym"]("value"))]);
  };
  RT["__defmacro"]("poet::inspect-form", x_39);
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
  let x_56;
  x_56 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("+")), 0, RT["poet::list"](RT["poet::sym"]("+"), RT["poet::sym"]("?a")), RT["poet::sym"]("?a"), RT["poet::list"](RT["poet::sym"]("+"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("$$binop"), "+", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("+"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("+"), RT["poet::list"](RT["poet::sym"]("$$binop"), "+", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::+", x_56);
  let x_57;
  x_57 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("*")), 1, RT["poet::list"](RT["poet::sym"]("*"), RT["poet::sym"]("?a")), RT["poet::sym"]("?a"), RT["poet::list"](RT["poet::sym"]("*"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("$$binop"), "*", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("*"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("*"), RT["poet::list"](RT["poet::sym"]("$$binop"), "*", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::*", x_57);
  let x_58;
  x_58 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-")), 0, RT["poet::list"](RT["poet::sym"]("-"), RT["poet::sym"]("?a")), RT["poet::list"](RT["poet::sym"]("$$binop"), "-", 0, RT["poet::sym"]("?a")), RT["poet::list"](RT["poet::sym"]("-"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("$$binop"), "-", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("-"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("-"), RT["poet::list"](RT["poet::sym"]("$$binop"), "-", RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::-", x_58);
  let x_59;
  x_59 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("/"), RT["poet::sym"]("?a"), RT["poet::sym"]("?b")), RT["poet::list"](RT["poet::sym"]("$$binop"), "/", RT["poet::sym"]("?a"), RT["poet::sym"]("?b"))]);
  };
  RT["__defmacro"]("poet::/", x_59);
  RT.__def("poet::+", RT["poet::jsfn"](["...args"], "\r\nreturn args.reduce((a, b) => a + b, 0);\r\n"["trim"]()));
  RT.__def("poet::-", RT["poet::jsfn"](["...args"], "\r\nif (args.length === 0) return 0;\r\nif (args.length === 1) return -args[0];\r\nreturn args.reduce((a, b) => a - b);\r\n"["trim"]()));
  RT.__def("poet::*", RT["poet::jsfn"](["...args"], "\r\nreturn args.reduce((a, b) => a * b, 1);\r\n"["trim"]()));
  RT.__def("poet::/", RT["poet::jsfn"](["...args"], "\r\nif (args.length === 0) return 1;\r\nif (args.length === 1) return 1 / args[0];\r\nreturn args.reduce((a, b) => a / b);\r\n"["trim"]()));
  RT.__def("poet::div", RT["poet::jsfn"](["a", "b"], "return Math.floor(a/b)"["trim"]()));
  RT.__def("poet::mod", RT["poet::jsfn"](["a", "b"], "return a - (b * Math.floor(a/b))"["trim"]()));
  RT.__def("poet::rem", RT["poet::jsfn"](["a", "b"], "return a % b;"["trim"]()));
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
  RT.__def("poet::array", function(...x_60) {
    return x_60;
  });
  RT.__def("poet::array?", function(x_61) {
    return RT["poet::instance?"](x_61, Array);
  });
  RT.__def("poet::string?", function(x_62) {
    return RT["poet::=="](RT["poet::typeof"](x_62), "string");
  });
  RT.__def("poet::number?", function(x_63) {
    return RT["poet::=="](RT["poet::typeof"](x_63), "number");
  });
  RT.__def("poet::bool?", function(x_64) {
    return RT["poet::=="](RT["poet::typeof"](x_64), "boolean");
  });
  RT.__def("poet::fn?", function(x_65) {
    return RT["poet::=="](RT["poet::typeof"](x_65), "function");
  });
  RT.__def("poet::nil?", function(x_66) {
    return RT["poet::=="](x_66, null);
  });
  RT.__def("poet::void?", function(x_67) {
    return RT["poet::=="](x_67, (void 0));
  });
  RT.__def("poet::true?", function(x_68) {
    return RT["poet::=="](x_68, true);
  });
  RT.__def("poet::false?", function(x_69) {
    return RT["poet::=="](x_69, false);
  });
  RT.__def("poet::ceil", Math["ceil"]);
  RT.__def("poet::floor", Math["floor"]);
  RT.__def("poet::round", Math["round"]);
  RT.__def("poet::sign", Math["sign"]);
  RT.__def("poet::abs", Math["abs"]);
  RT.__def("poet::pow", Math["pow"]);
  RT.__def("poet::sqrt", Math["sqrt"]);
  RT.__def("poet::cbrt", Math["cbrt"]);
  RT.__def("poet::cos", Math["cos"]);
  RT.__def("poet::sin", Math["sin"]);
  RT.__def("poet::tan", Math["tan"]);
  RT.__def("poet::atan2", Math["atan2"]);
  RT.__def("poet::pi", Math["PI"]);
  RT.__def("poet::tau", (RT["poet::pi"] * 2));
  RT.__def("poet::max", Math["max"]);
  RT.__def("poet::min", Math["min"]);
  RT.__def("poet::infinity", Infinity);
  RT.__def("poet::-infinity", (0 - Infinity));
  RT.__def("poet::sym", function(x_70) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_70)))) {
        throw RT["poet::new"](Error, "sym name must be a string");
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::sym"]))) {
      this["name"] = x_70;
      return RT["poet::this"];
    } else {
      return RT["poet::new"](RT["poet::sym"], x_70);
    };
  });
  RT.__def("poet::sym?", function(x_71) {
    return RT["poet::instance?"](x_71, RT["poet::sym"]);
  });
  RT.__def("poet::-keyword-interns", Object());
  RT.__def("poet::keyword", function(x_72) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_72)))) {
        throw RT["poet::new"](Error, "keyword name must be a string");
      };
    };
    if (RT.__truthy(RT["poet::in-object?"](x_72, RT["poet::-keyword-interns"]))) {
      return RT["poet::-keyword-interns"][x_72];
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::instance?"](this, RT["poet::keyword"])))) {
        return RT["poet::new"](RT["poet::keyword"], x_72);
      } else {
        if (RT.__truthy(true)) {
          RT["poet::-keyword-interns"][x_72] = this;
          this["name"] = x_72;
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
  RT.__def("poet::keyword?", function(x_73) {
    return RT["poet::instance?"](x_73, RT["poet::keyword"]);
  });
  RT.__def("poet::not-keyword?", function(x_74) {
    return RT["poet::not"](RT["poet::keyword?"](x_74));
  });
  RT.__def("poet::-record-symbol", Symbol("poet-record"));
  RT.__def("poet::-object-symbol", Symbol("poet-object"));
  RT.__def("poet::record", function(...x_75) {
    let x_76;
    x_76 = Object();
    x_76[RT["poet::-record-symbol"]] = true;
    let x_77;
    x_77 = 0;
    let x_78;
    for (;;) {
      let x_79;
      x_79 = RT["poet::<"](x_77, x_75["length"]);
      if (RT.__truthy(x_79)) {
        let x_80;
        x_80 = RT["poet::->name*"](x_75[x_77]);
        let x_81;
        x_81 = x_80;
        let x_82;
        x_82 = x_75[RT["poet::inc"](x_77)];
        let x_83;
        x_83 = x_82;
        x_77 = (x_77 + 2);
        x_76[x_81] = x_83;
        x_78 = x_76[x_81];
      } else {
        break;
      };
    };
    Object["freeze"](x_76);
    return x_76;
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
        let x_89;
        x_89 = RT["poet::->name*"](x_84[x_86]);
        let x_90;
        x_90 = x_89;
        let x_91;
        x_91 = x_84[RT["poet::inc"](x_86)];
        let x_92;
        x_92 = x_91;
        x_86 = (x_86 + 2);
        x_85[x_90] = x_92;
        x_87 = x_85[x_90];
      } else {
        break;
      };
    };
    return x_85;
  });
  RT.__def("poet::object?", function(x_93) {
    let x_94;
    x_94 = RT["poet::instance?"](x_93, Object);
    if (RT.__truthy(x_94)) {
      return RT["poet::in-object?"](RT["poet::-object-symbol"], x_93);
    } else {
      return x_94;
    };
  });
  RT.__def("poet::record?", function(x_95) {
    let x_96;
    x_96 = RT["poet::instance?"](x_95, Object);
    if (RT.__truthy(x_96)) {
      return RT["poet::in-object?"](RT["poet::-record-symbol"], x_95);
    } else {
      return x_96;
    };
  });
  RT.__def("poet::->array", function(x_97) {
    let x_98;
    x_98 = [];
    let x_99;
    x_99 = x_98;
    let x_100;
    x_100 = x_97[Symbol["iterator"]]();
    let x_101;
    x_101 = x_100;
    let x_102;
    x_102 = x_101["next"]();
    let x_103;
    x_103 = x_102;
    let x_104;
    for (;;) {
      let x_105;
      x_105 = RT["poet::not"](x_103["done"]);
      if (RT.__truthy(x_105)) {
        let x_106;
        x_106 = x_103["value"];
        let x_107;
        x_107 = x_106;
        x_103 = x_101["next"]();
        x_104 = x_99["push"](x_107);
      } else {
        break;
      };
    };
    return x_99;
  });
  RT.__def("poet::range", function(x_108, x_109, x_110) {
    let x_111;
    x_111 = arguments["length"];
    if (RT.__truthy(RT["poet::=="](x_111, 0))) {
      throw RT["poet::new"](Error, "range takes at least 1 argument but got 0");
    } else {
      if (RT.__truthy(RT["poet::=="](x_111, 1))) {
        return RT["poet::range*"](0, x_108, 1);
      } else {
        if (RT.__truthy(RT["poet::=="](x_111, 2))) {
          let x_112;
          if (RT.__truthy(RT["poet::<="](x_108, x_109))) {
            x_112 = 1;
          } else {
            x_112 = -1;
          };
          return RT["poet::range*"](x_108, x_109, x_112);
        } else {
          if (RT.__truthy(RT["poet::=="](x_111, 3))) {
            return RT["poet::range*"](x_108, x_109, x_110);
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
  RT.__def("poet::range*", function(x_113, x_114, x_115) {
    if (RT.__truthy(RT["poet::<="](x_113, x_114))) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::>"](x_115, 0)))) {
          throw RT["poet::new"](Error, "start is lower than end but called with step zero or negative step");
        };
      };
    } else {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::<"](x_115, 0)))) {
          throw RT["poet::new"](Error, "start is greater than end but called with positive or zero step");
        };
      };
    };
    let x_116;
    x_116 = Object();
    x_116[Symbol["iterator"]] = function() {
      let x_117;
      x_117 = x_113;
      let x_118;
      x_118 = function() {
        let x_119;
        if (RT.__truthy(RT["poet::>"](x_115, 0))) {
          x_119 = RT["poet::>="](x_117, x_114);
        } else {
          x_119 = RT["poet::<="](x_117, x_114);
        };
        if (RT.__truthy(x_119)) {
          return RT["poet::record"](RT["poet::keyword"]("value"), (void 0), RT["poet::keyword"]("done"), true);
        } else {
          let x_120;
          x_120 = x_117;
          x_117 = (x_117 + x_115);
          return RT["poet::record"](RT["poet::keyword"]("value"), x_120, RT["poet::keyword"]("done"), false);
        };
      };
      return RT["poet::record"](RT["poet::keyword"]("next"), x_118);
    };
    return x_116;
  });
  RT.__def("poet::->name*", function(x_121) {
    if (RT.__truthy(RT["poet::string?"](x_121))) {
      return x_121;
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_121))) {
        return x_121["name"];
      } else {
        if (RT.__truthy(true)) {
          throw RT["poet::new"](Error, "expected string or keyword but got ");
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet::->keyword", function(...x_122) {
    let x_123;
    x_123 = false;
    let x_124;
    x_124 = null;
    let x_125;
    x_125 = x_122;
    if (RT.__truthy(RT["poet::not"](x_123))) {
      if (RT.__truthy(RT["poet::instance?"](x_125, Array))) {
        if (RT.__truthy(RT["poet::=="](x_125["length"], 1))) {
          if (RT.__truthy(RT["poet::keyword?"](x_125[0]))) {
            let x_126;
            x_126 = x_125[0];
            x_123 = true;
            x_124 = x_126;
          };
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_123))) {
      if (RT.__truthy(RT["poet::instance?"](x_125, Array))) {
        if (RT.__truthy(RT["poet::=="](x_125["length"], 1))) {
          if (RT.__truthy(RT["poet::string?"](x_125[0]))) {
            let x_127;
            x_127 = x_125[0];
            x_123 = true;
            x_124 = RT["poet::keyword"](x_127);
          };
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_123))) {
      if (RT.__truthy(RT["poet::instance?"](x_125, Array))) {
        if (RT.__truthy(RT["poet::=="](x_125["length"], 1))) {
          if (RT.__truthy(RT["poet::sym?"](x_125[0]))) {
            let x_128;
            x_128 = x_125[0];
            x_123 = true;
            x_124 = RT["poet::keyword"](x_128["name"]);
          };
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_123))) {
      let x_129;
      x_129 = x_125;
      x_123 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_129, "` among\n", "[[x:keyword?]]\n[[x:string?]]\n[[x:sym?]]"));
    };
    return x_124;
  });
  RT.__def("poet::->name", (void 0));
  RT.__def("poet::empty?", (void 0));
  RT.__def("poet::dup", (void 0));
  RT.__def("poet::len", (void 0));
  RT.__def("poet::first", (void 0));
  RT.__def("poet::rest", (void 0));
  RT.__def("poet::stringify", (void 0));
  RT.__def("poet::=", (void 0));
  RT.__def("poet::not=", function(x_130, x_131) {
    return RT["poet::not"](RT["poet::="](x_130, x_131));
  });
  RT.__def("poet::List", function(x_132, x_133) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::number?"](x_132)))) {
        throw RT["poet::new"](Error, "size must be a number");
      };
    };
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      let x_134;
      let x_135;
      x_135 = RT["poet::nil?"](x_133);
      if (RT.__truthy(x_135)) {
        x_134 = x_135;
      } else {
        x_134 = RT["poet::instance?"](x_133, RT["poet::ListNode"]);
      };
      if (RT.__truthy(RT["poet::not"](x_134))) {
        throw RT["poet::new"](Error, "nodes must be #nil or ListNode");
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::List"]))) {
      this["size"] = x_132;
      this["nodes"] = x_133;
      return this;
    } else {
      return RT["poet::new"](RT["poet::List"], x_132, x_133);
    };
  });
  RT.__def("poet::ListNode", function(x_136, x_137) {
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::ListNode"]))) {
      this["head"] = x_136;
      this["tail"] = x_137;
      return this;
    } else {
      return RT["poet::new"](RT["poet::ListNode"], x_136, x_137);
    };
  });
  RT.__def("poet::cons", function(x_138, x_139) {
    return RT["poet::List"](RT["poet::inc"](x_139["size"]), RT["poet::ListNode"](x_138, x_139["nodes"]));
  });
  RT["poet::List"]["prototype"][Symbol["iterator"]] = function() {
    let x_140;
    x_140 = this["nodes"];
    let x_141;
    x_141 = function() {
      if (RT.__truthy(RT["poet::nil?"](x_140))) {
        return RT["poet::record"](RT["poet::keyword"]("done"), true);
      } else {
        let x_142;
        x_142 = x_140["head"];
        let x_143;
        x_143 = x_142;
        x_140 = x_140["tail"];
        return RT["poet::record"](RT["poet::keyword"]("value"), x_143, RT["poet::keyword"]("done"), false);
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("next"), x_141);
  };
  RT.__def("poet::array->list", function(x_144) {
    let x_145;
    x_145 = RT["poet::List"](0, null);
    let x_146;
    x_146 = RT["poet::dec"](x_144["length"]);
    let x_147;
    for (;;) {
      let x_148;
      x_148 = RT["poet::>="](x_146, 0);
      if (RT.__truthy(x_148)) {
        x_145 = RT["poet::cons"](x_144[x_146], x_145);
        x_146 = RT["poet::dec"](x_146);
        x_147 = x_146;
      } else {
        break;
      };
    };
    return x_145;
  });
  RT.__def("poet::list", function(...x_149) {
    return RT["poet::array->list"](x_149);
  });
  RT.__def("poet::list?", function(x_150) {
    return RT["poet::instance?"](x_150, RT["poet::List"]);
  });
  RT.__def("poet::array", function(...x_151) {
    return x_151;
  });
  RT.__def("poet::array?", function(x_152) {
    return Array["isArray"](x_152);
  });
  RT.__def("poet::str", function(...x_153) {
    let x_154;
    let x_155;
    x_155 = [];
    let x_156;
    x_156 = x_155;
    let x_157;
    x_157 = x_153[Symbol["iterator"]]();
    let x_158;
    x_158 = x_157;
    let x_159;
    x_159 = x_158["next"]();
    let x_160;
    x_160 = x_159;
    let x_161;
    for (;;) {
      let x_162;
      x_162 = RT["poet::not"](x_160["done"]);
      if (RT.__truthy(x_162)) {
        let x_163;
        x_163 = x_160["value"];
        let x_164;
        x_164 = x_163;
        x_160 = x_158["next"]();
        let x_165;
        if (RT.__truthy(RT["poet::string?"](x_164))) {
          x_165 = x_164;
        } else {
          x_165 = RT["poet::stringify"](x_164);
        };
        x_161 = x_156["push"](x_165);
      } else {
        break;
      };
    };
    x_154 = x_156;
    return x_154["join"]("");
  });
  RT.__def("poet::pr", function(...x_166) {
    let x_167;
    let x_168;
    x_168 = [];
    let x_169;
    x_169 = x_168;
    let x_170;
    x_170 = x_166[Symbol["iterator"]]();
    let x_171;
    x_171 = x_170;
    let x_172;
    x_172 = x_171["next"]();
    let x_173;
    x_173 = x_172;
    let x_174;
    for (;;) {
      let x_175;
      x_175 = RT["poet::not"](x_173["done"]);
      if (RT.__truthy(x_175)) {
        let x_176;
        x_176 = x_173["value"];
        let x_177;
        x_177 = x_176;
        x_173 = x_171["next"]();
        x_174 = x_169["push"](RT["poet::stringify"](x_177));
      } else {
        break;
      };
    };
    x_167 = x_169;
    return RT["poet::*out*"](x_167["join"](" "));
  });
  RT.__def("poet::prn", function(...x_178) {
    RT["poet::apply"](RT["poet::pr"], x_178);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::print", function(...x_179) {
    return RT["poet::*out*"](RT["poet::apply"](RT["poet::str"], x_179));
  });
  RT.__def("poet::println", function(...x_180) {
    RT["poet::apply"](RT["poet::print"], x_180);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::pr-str", function(...x_181) {
    let x_182;
    x_182 = function() {
      return RT["poet::apply"](RT["poet::pr"], x_181);
    };
    return RT["poet::with-out-string"](x_182);
  });
  RT.__def("poet::with-out-string", function(x_183) {
    let x_184;
    x_184 = RT["poet::*out*"];
    let x_185;
    x_185 = [];
    RT["poet::*out*"] = function(x_186) {
      return x_185["push"](x_186);
    };
    try {
      x_183();
    } catch (x_187) {
      throw x_187;
    } finally {
      RT["poet::*out*"] = x_184;
    };
    return x_185["join"]("");
  });
  RT.__def("poet::map", function(...x_188) {
    let x_189;
    x_189 = false;
    let x_190;
    x_190 = null;
    let x_191;
    x_191 = x_188;
    if (RT.__truthy(RT["poet::not"](x_189))) {
      if (RT.__truthy(RT["poet::instance?"](x_191, Array))) {
        if (RT.__truthy(RT["poet::=="](x_191["length"], 2))) {
          let x_192;
          x_192 = x_191[0];
          let x_193;
          x_193 = x_191[1];
          x_189 = true;
          let x_194;
          x_194 = [];
          let x_195;
          x_195 = x_194;
          let x_196;
          x_196 = x_193[Symbol["iterator"]]();
          let x_197;
          x_197 = x_196;
          let x_198;
          x_198 = x_197["next"]();
          let x_199;
          x_199 = x_198;
          let x_200;
          for (;;) {
            let x_201;
            x_201 = RT["poet::not"](x_199["done"]);
            if (RT.__truthy(x_201)) {
              let x_202;
              x_202 = x_199["value"];
              let x_203;
              x_203 = x_202;
              x_199 = x_197["next"]();
              x_200 = x_195["push"](x_192(x_203));
            } else {
              break;
            };
          };
          x_190 = x_195;
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_189))) {
      let x_204;
      x_204 = x_191;
      x_189 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_204, "` among\n", "[[f xs]]"));
    };
    return x_190;
  });
  RT.__def("poet::filter", function(...x_205) {
    let x_206;
    x_206 = false;
    let x_207;
    x_207 = null;
    let x_208;
    x_208 = x_205;
    if (RT.__truthy(RT["poet::not"](x_206))) {
      if (RT.__truthy(RT["poet::instance?"](x_208, Array))) {
        if (RT.__truthy(RT["poet::=="](x_208["length"], 2))) {
          let x_209;
          x_209 = x_208[0];
          let x_210;
          x_210 = x_208[1];
          let x_211;
          x_211 = [];
          let x_212;
          x_212 = x_211;
          x_206 = true;
          let x_213;
          x_213 = x_210[Symbol["iterator"]]();
          let x_214;
          x_214 = x_213;
          let x_215;
          x_215 = x_214["next"]();
          let x_216;
          x_216 = x_215;
          let x_217;
          for (;;) {
            let x_218;
            x_218 = RT["poet::not"](x_216["done"]);
            if (RT.__truthy(x_218)) {
              let x_219;
              x_219 = x_216["value"];
              let x_220;
              x_220 = x_219;
              x_216 = x_214["next"]();
              if (RT.__truthy(x_209(x_220))) {
                x_217 = x_212["push"](x_220);
              } else {
                x_217 = null;
              };
            } else {
              break;
            };
          };
          x_207 = x_212;
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_206))) {
      let x_221;
      x_221 = x_208;
      x_206 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_221, "` among\n", "[[f xs] :let [out []]]"));
    };
    return x_207;
  });
  RT.__def("poet::reduce", function(...x_222) {
    let x_223;
    x_223 = false;
    let x_224;
    x_224 = null;
    let x_225;
    x_225 = x_222;
    if (RT.__truthy(RT["poet::not"](x_223))) {
      if (RT.__truthy(RT["poet::instance?"](x_225, Array))) {
        if (RT.__truthy(RT["poet::=="](x_225["length"], 2))) {
          let x_226;
          x_226 = x_225[0];
          let x_227;
          x_227 = x_225[1];
          x_223 = true;
          if (RT.__truthy(RT["poet::empty?"](x_227))) {
            throw RT["poet::new"](Error, "reduce called with empty collection");
          } else {
            let x_228;
            x_228 = RT["poet::first"](x_227);
            let x_229;
            x_229 = x_228;
            let x_230;
            x_230 = RT["poet::rest"](x_227);
            let x_231;
            x_231 = x_230;
            x_224 = RT["poet::reduce"](x_226, x_229, x_231);
          };
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_223))) {
      if (RT.__truthy(RT["poet::instance?"](x_225, Array))) {
        if (RT.__truthy(RT["poet::=="](x_225["length"], 3))) {
          let x_232;
          x_232 = x_225[0];
          let x_233;
          x_233 = x_225[1];
          let x_234;
          x_234 = x_225[2];
          x_223 = true;
          let x_235;
          x_235 = x_234[Symbol["iterator"]]();
          let x_236;
          x_236 = x_235;
          let x_237;
          x_237 = x_236["next"]();
          let x_238;
          x_238 = x_237;
          let x_239;
          for (;;) {
            let x_240;
            x_240 = RT["poet::not"](x_238["done"]);
            if (RT.__truthy(x_240)) {
              let x_241;
              x_241 = x_238["value"];
              let x_242;
              x_242 = x_241;
              x_238 = x_236["next"]();
              x_233 = x_232(x_233, x_242);
              x_239 = x_233;
            } else {
              break;
            };
          };
          x_224 = x_233;
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_223))) {
      let x_243;
      x_243 = x_225;
      x_223 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_243, "` among\n", "[[f xs]]\n[[f acc xs]]"));
    };
    return x_224;
  });
  RT.__def("poet::interleave", function(x_244, x_245) {
    let x_246;
    x_246 = [];
    let x_247;
    x_247 = Math["max"](RT["poet::len"](x_244), RT["poet::len"](x_245));
    let x_248;
    x_248 = x_244[Symbol["iterator"]]();
    let x_249;
    x_249 = x_245[Symbol["iterator"]]();
    let x_250;
    x_250 = x_248["next"]()["value"];
    let x_251;
    x_251 = x_249["next"]()["value"];
    let x_252;
    x_252 = [];
    let x_253;
    x_253 = x_252;
    let x_254;
    x_254 = RT["poet::range"](0, x_247)[Symbol["iterator"]]();
    let x_255;
    x_255 = x_254;
    let x_256;
    x_256 = x_255["next"]();
    let x_257;
    x_257 = x_256;
    let x_258;
    for (;;) {
      let x_259;
      x_259 = RT["poet::not"](x_257["done"]);
      if (RT.__truthy(x_259)) {
        let x_260;
        x_260 = x_257["value"];
        let x_261;
        x_261 = x_260;
        x_257 = x_255["next"]();
        let x_262;
        x_246["push"](x_250);
        x_246["push"](x_251);
        x_250 = x_248["next"]()["value"];
        x_251 = x_249["next"]()["value"];
        x_262 = x_251;
        x_258 = x_253["push"](x_262);
      } else {
        break;
      };
    };
    return x_246;
  });
  RT.__def("poet::-get-meta-store", function(x_263) {
    if (RT.__truthy(RT["poet::string?"](x_263))) {
      return RT["poet::*metadata*"]["get"](x_263);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_263))) {
        return RT["poet::*metadata*"]["get"](x_263["name"]);
      } else {
        throw RT["poet::new"](Error, "meta store key must be a string or keyword");
      };
    };
  });
  RT.__def("poet::get-meta", function(x_264, x_265) {
    let x_266;
    x_266 = RT["poet::-get-meta-store"](x_264);
    if (RT.__truthy(x_266)) {
      return x_266["get"](x_265);
    } else {
      return null;
    };
  });
  RT.__def("poet::macroexpand", function(x_267, x_268) {
    let x_269;
    x_269 = RT["__current_module"];
    let x_270;
    let x_271;
    x_271 = x_268;
    if (RT.__truthy(x_271)) {
      x_270 = x_271;
    } else {
      x_270 = x_269;
    };
    RT["__set_current_module"](x_270);
    try {
      let x_272;
      x_272 = RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]);
      return RT["poet/expander::expand"](x_267, x_272);
    } catch (x_273) {
      throw x_273;
    } finally {
      RT["__set_current_module"](x_269);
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
  let x_274;
  x_274 = function() {
    let x_275;
    x_275 = function(x_276) {
      let x_277;
      x_277 = function(x_278, x_279, x_280) {
        let x_281;
        x_281 = false;
        let x_282;
        x_282 = null;
        let x_283;
        x_283 = RT["poet::->array"](x_278);
        if (RT.__truthy(RT["poet::not"](x_281))) {
          if (RT.__truthy(RT["poet::instance?"](x_283, Array))) {
            if (RT.__truthy(RT["poet::=="](x_283["length"], 5))) {
              let x_284;
              x_284 = x_283[0];
              let x_285;
              x_285 = x_283[1];
              let x_286;
              x_286 = x_283[2];
              let x_287;
              x_287 = x_283[3];
              let x_288;
              x_288 = x_283[4];
              x_281 = true;
              let x_289;
              x_289 = RT["poet/expander/env::resolve"](x_285, x_280);
              let x_290;
              x_290 = x_289;
              let x_291;
              let x_292;
              x_292 = [];
              let x_293;
              x_293 = x_292;
              let x_294;
              let x_295;
              let x_296;
              x_296 = x_287;
              if (RT.__truthy(x_296)) {
                x_295 = x_296;
              } else {
                x_295 = [];
              };
              x_294 = RT["poet::-select-doc-params"](x_295, x_288)[Symbol["iterator"]]();
              let x_297;
              x_297 = x_294;
              let x_298;
              x_298 = x_297["next"]();
              let x_299;
              x_299 = x_298;
              let x_300;
              for (;;) {
                let x_301;
                x_301 = RT["poet::not"](x_299["done"]);
                if (RT.__truthy(x_301)) {
                  let x_302;
                  x_302 = x_299["value"];
                  let x_303;
                  x_303 = x_302;
                  x_299 = x_297["next"]();
                  x_300 = x_293["push"](RT["poet::pr-str"](x_303));
                } else {
                  break;
                };
              };
              x_291 = x_293;
              let x_304;
              x_304 = x_291;
              x_282 = Array["prototype"]["concat"]["apply"]([], [[x_290["name"]], x_304, [x_286]])["join"]("\n");
            };
          };
        };
        if (RT.__truthy(RT["poet::not"](x_281))) {
          let x_305;
          x_305 = x_283;
          x_281 = true;
          throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_305, "` among\n", "[[_ name text params hint]]"));
        };
        return x_282;
      };
      return function(x_306, x_307) {
        let x_308;
        x_308 = RT["poet/expander/env::make-lexical-env-from-module"](x_276);
        let x_309;
        x_309 = RT["poet/expander/env::make-tag"](x_308);
        let x_310;
        x_310 = RT["poet/expander/env::apply-tag"](x_306, x_309);
        let x_311;
        x_311 = x_277(x_310, x_309, x_307);
        let x_312;
        x_312 = RT["poet/expander/env::apply-tag"](x_311, x_309);
        return x_312;
      };
    };
    return x_275("poet");
  };
  RT["__defmacro"]("poet::gen-doc-string", x_274);
  RT.__def("poet::-select-doc-params", function(x_313, x_314) {
    let x_315;
    x_315 = RT["poet::->array"](x_313);
    let x_316;
    x_316 = x_315;
    let x_317;
    x_317 = x_314;
    if (RT.__truthy(RT["poet::="](x_317, RT["poet::keyword"]("none")))) {
      return x_313;
    } else {
      if (RT.__truthy(RT["poet::="](x_317, RT["poet::keyword"]("every-other")))) {
        let x_318;
        x_318 = [];
        let x_319;
        x_319 = x_318;
        let x_320;
        x_320 = RT["poet::range"](0, RT["poet::len"](x_313), 2)[Symbol["iterator"]]();
        let x_321;
        x_321 = x_320;
        let x_322;
        x_322 = x_321["next"]();
        let x_323;
        x_323 = x_322;
        let x_324;
        for (;;) {
          let x_325;
          x_325 = RT["poet::not"](x_323["done"]);
          if (RT.__truthy(x_325)) {
            let x_326;
            x_326 = x_323["value"];
            let x_327;
            x_327 = x_326;
            x_323 = x_321["next"]();
            x_324 = x_319["push"](x_313[x_327]);
          } else {
            break;
          };
        };
        return x_319;
      } else {
        if (RT.__truthy(RT["poet::="](x_317, RT["poet::keyword"]("patterns")))) {
          throw RT["poet::new"](Error, "patterns not implemented yet");
        } else {
          throw RT["poet::new"](Error, RT["poet::str"]("fall-through on hint ", x_314));
        };
      };
    };
  });
  RT["__retrieve_module"] = function(x_328) {
    let x_329;
    x_329 = RT["__modules"][x_328];
    let x_330;
    let x_331;
    x_331 = RT["poet::not"](x_329);
    if (RT.__truthy(x_331)) {
      x_330 = x_331;
    } else {
      let x_332;
      x_332 = RT["poet::not"](x_329["loading"]);
      if (RT.__truthy(x_332)) {
        x_330 = RT["poet::not"](x_329["ready"]);
      } else {
        x_330 = x_332;
      };
    };
    if (RT.__truthy(x_330)) {
      RT["__load_module"](x_328);
    };
    return RT["__modules"][x_328];
  };
  let x_333;
  x_333 = RT["__import"];
  if (RT.__truthy(x_333)) {
    RT["__import"] = x_333;
  } else {
    RT["__import"] = function(x_334, x_335, x_336) {
      RT["__ensure_module"](x_334);
      return RT["__modules"][x_334]["imports"]["set"](x_335, RT["poet::record"](RT["poet::keyword"]("name"), x_335, RT["poet::keyword"]("prefix"), x_336));
    };
  };
  let x_337;
  x_337 = RT["__load_resource"];
  if (RT.__truthy(x_337)) {
    RT["__load_resource"] = x_337;
  } else {
    RT["__load_resource"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_resource");
    };
  };
  let x_338;
  x_338 = RT["__load_poet_file"];
  if (RT.__truthy(x_338)) {
    RT["__load_poet_file"] = x_338;
  } else {
    RT["__load_poet_file"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_poet_file");
    };
  };
  let x_339;
  x_339 = RT["__load_path"];
  if (RT.__truthy(x_339)) {
    RT["__load_path"] = x_339;
  } else {
    RT["__load_path"] = [];
  };
  RT["__add_load_path"] = function(x_340) {
    if (RT.__truthy(RT["poet::="](RT["__load_path"]["indexOf"](x_340), -1))) {
      return RT["__load_path"]["push"](x_340);
    } else {
      return null;
    };
  };
  RT["__set_current_module"] = function(x_341) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_341)))) {
        throw RT["poet::new"](Error, "__current_module must be a string");
      };
    };
    RT["__current_module"] = x_341;
    return RT["__current_module"];
  };
  RT["__load_module"] = function(x_342) {
    try {
      let x_343;
      x_343 = RT["__ensure_module"](x_342);
      x_343["loading"] = true;
      let x_344;
      x_344 = RT["__load_poet_file"](x_342);
      let x_345;
      x_345 = RT["poet/reader::make-reader"](x_344, RT["poet::str"](x_342, ".poet"));
      let x_346;
      x_346 = RT["poet/reader::read-form"](x_345);
      RT["__process_module_header"](x_346, x_342);
      RT["__set_current_module"](x_342);
      if (RT.__truthy(RT["__artifact_store"])) {
        RT["poet/compiler::load-cached-module"](RT["poet/reader::read-all*"](x_345), x_342, RT);
      } else {
        RT["poet/compiler::compile-and-eval"](RT["poet/reader::read-all*"](x_345), x_342, RT);
      };
      x_343["ready"] = true;
      return x_343["ready"];
    } catch (x_347) {
      throw x_347;
    } finally {
      RT["__modules"][x_342]["loading"] = false;
    };
  };
  RT["__process_module_header"] = function(x_348, x_349) {
    let x_350;
    x_350 = RT["poet::first"](RT["poet::rest"](x_348));
    if (RT.__truthy(RT["poet::not=="](x_349, x_350["name"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("expected ", x_349, ".poet to define ", x_349, " but found ", x_350));
    };
    let x_351;
    x_351 = RT["__ensure_module"](x_349);
    let x_352;
    x_352 = RT["poet::rest"](RT["poet::rest"](x_348));
    let x_353;
    x_353 = [];
    let x_354;
    x_354 = x_353;
    let x_355;
    x_355 = x_352[Symbol["iterator"]]();
    let x_356;
    x_356 = x_355;
    let x_357;
    x_357 = x_356["next"]();
    let x_358;
    x_358 = x_357;
    let x_359;
    for (;;) {
      let x_360;
      x_360 = RT["poet::not"](x_358["done"]);
      if (RT.__truthy(x_360)) {
        let x_361;
        x_361 = x_358["value"];
        let x_362;
        x_362 = x_361;
        x_358 = x_356["next"]();
        let x_363;
        let x_364;
        x_364 = RT["poet::apply"](RT["poet::object"], x_362);
        if (RT.__truthy(x_364["only"])) {
          let x_365;
          let x_366;
          x_366 = [];
          let x_367;
          x_367 = x_366;
          let x_368;
          x_368 = x_364["only"][Symbol["iterator"]]();
          let x_369;
          x_369 = x_368;
          let x_370;
          x_370 = x_369["next"]();
          let x_371;
          x_371 = x_370;
          let x_372;
          for (;;) {
            let x_373;
            x_373 = RT["poet::not"](x_371["done"]);
            if (RT.__truthy(x_373)) {
              let x_374;
              x_374 = x_371["value"];
              let x_375;
              x_375 = x_374;
              x_371 = x_369["next"]();
              x_372 = x_367["push"](x_375["name"]);
            } else {
              break;
            };
          };
          x_365 = x_367;
          x_364["only"] = RT["poet::new"](Set, x_365);
        };
        if (RT.__truthy(x_364["exclude"])) {
          let x_376;
          let x_377;
          x_377 = [];
          let x_378;
          x_378 = x_377;
          let x_379;
          x_379 = x_364["exclude"][Symbol["iterator"]]();
          let x_380;
          x_380 = x_379;
          let x_381;
          x_381 = x_380["next"]();
          let x_382;
          x_382 = x_381;
          let x_383;
          for (;;) {
            let x_384;
            x_384 = RT["poet::not"](x_382["done"]);
            if (RT.__truthy(x_384)) {
              let x_385;
              x_385 = x_382["value"];
              let x_386;
              x_386 = x_385;
              x_382 = x_380["next"]();
              x_383 = x_378["push"](x_386["name"]);
            } else {
              break;
            };
          };
          x_376 = x_378;
          x_364["exclude"] = RT["poet::new"](Set, x_376);
        };
        if (RT.__truthy(x_364["rename"])) {
          let x_387;
          x_387 = RT["poet::new"](Map);
          let x_388;
          x_388 = [];
          let x_389;
          x_389 = x_388;
          let x_390;
          x_390 = RT["poet::range"](0, RT["poet::len"](x_364["rename"]), 2)[Symbol["iterator"]]();
          let x_391;
          x_391 = x_390;
          let x_392;
          x_392 = x_391["next"]();
          let x_393;
          x_393 = x_392;
          let x_394;
          for (;;) {
            let x_395;
            x_395 = RT["poet::not"](x_393["done"]);
            if (RT.__truthy(x_395)) {
              let x_396;
              x_396 = x_393["value"];
              let x_397;
              x_397 = x_396;
              x_393 = x_391["next"]();
              x_394 = x_389["push"](x_387["set"](RT["poet::str"](x_364["rename"][x_397]), RT["poet::str"](x_364["rename"][(x_397 + 1)])));
            } else {
              break;
            };
          };
          x_364["rename"] = x_387;
        };
        x_364["name"] = x_364["use"]["name"];
        RT["__retrieve_module"](x_364["use"]["name"]);
        x_363 = x_351["imports"]["set"](x_364["use"]["name"], x_364);
        x_359 = x_354["push"](x_363);
      } else {
        break;
      };
    };
    return x_354;
  };
  RT["__bootstrapped"] = true;
})(RT);// begin poet/generic
(function init(RT) {
RT.__import('poet/generic', 'poet', null);
if (RT.__modules) { RT.__modules['poet/generic'].ready = true; }

  let x_1;
  x_1 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet/generic", [RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), (void 0))), RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name"), RT["poet::sym"]("?default-impl")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), RT["poet::sym"]("?default-impl")))]);
  };
  RT["__defmacro"]("poet::defgeneric", x_1);
  RT.__def("poet/generic::generic-default-symbol", Symbol("gfn-default"));
  RT.__def("poet/generic::generic-void-symbol", Symbol("gfn-void"));
  RT.__def("poet/generic::generic-nil-symbol", Symbol("gfn-nil"));
  RT.__def("poet/generic::generic-unique-symbol", Symbol("gfn-unique"));
  RT.__def("poet/generic::generic-alias-symbol", Symbol("gfn-alias"));
  RT.__def("poet/generic::make-generic-fn*", function(...x_2) {
    let x_3;
    x_3 = false;
    let x_4;
    x_4 = null;
    let x_5;
    x_5 = x_2;
    if (RT.__truthy(RT["poet::not"](x_3))) {
      if (RT.__truthy(RT["poet::instance?"](x_5, Array))) {
        if (RT.__truthy(RT["poet::=="](x_5["length"], 2))) {
          let x_6;
          x_6 = x_5[0];
          let x_7;
          x_7 = x_5[1];
          x_3 = true;
          x_4 = RT["poet/generic::make-generic-fn*"](x_6, x_7, null);
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_3))) {
      if (RT.__truthy(RT["poet::instance?"](x_5, Array))) {
        if (RT.__truthy(RT["poet::=="](x_5["length"], 3))) {
          let x_8;
          x_8 = x_5[0];
          let x_9;
          x_9 = x_5[1];
          let x_10;
          x_10 = x_5[2];
          x_3 = true;
          let x_11;
          x_11 = Symbol(x_8);
          let x_12;
          x_12 = function(...x_13) {
            let x_14;
            x_14 = x_13[x_9];
            let x_15;
            x_15 = x_12[RT["poet/generic::generic-default-symbol"]];
            let x_16;
            if (RT.__truthy(RT["poet::void?"](x_14))) {
              let x_17;
              x_17 = x_12[RT["poet/generic::generic-void-symbol"]];
              if (RT.__truthy(x_17)) {
                x_16 = x_17;
              } else {
                x_16 = x_15;
              };
            } else {
              if (RT.__truthy(RT["poet::nil?"](x_14))) {
                let x_18;
                x_18 = x_12[RT["poet/generic::generic-nil-symbol"]];
                if (RT.__truthy(x_18)) {
                  x_16 = x_18;
                } else {
                  x_16 = x_15;
                };
              } else {
                if (RT.__truthy(x_14["constructor"])) {
                  let x_19;
                  x_19 = x_14["constructor"][x_11];
                  if (RT.__truthy(x_19)) {
                    x_16 = x_19;
                  } else {
                    x_16 = x_15;
                  };
                } else {
                  x_16 = null;
                };
              };
            };
            if (RT.__truthy(RT["poet::not"](x_16))) {
              throw RT["poet::new"](Error, RT["poet::-str"]("no implementation found for generic function: ", x_8));
            };
            return RT["poet::apply"](x_16, x_13);
          };
          x_12[RT["poet/generic::generic-default-symbol"]] = x_10;
          x_12[RT["poet/generic::generic-unique-symbol"]] = x_11;
          x_4 = x_12;
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_3))) {
      let x_20;
      x_20 = x_5;
      x_3 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_20, "` among\n", "[[name index]]\n[[name index maybe-default]]"));
    };
    return x_4;
  });
  RT.__def("poet/generic::extend-generic", function(...x_21) {
    let x_22;
    x_22 = false;
    let x_23;
    x_23 = null;
    let x_24;
    x_24 = x_21;
    if (RT.__truthy(RT["poet::not"](x_22))) {
      if (RT.__truthy(RT["poet::instance?"](x_24, Array))) {
        if (RT.__truthy(RT["poet::>="](x_24["length"], 1))) {
          let x_25;
          x_25 = x_24[0];
          let x_26;
          x_26 = x_24["slice"](1);
          let x_27;
          x_27 = x_26;
          x_22 = true;
          let x_28;
          x_28 = 0;
          let x_29;
          for (;;) {
            let x_30;
            x_30 = RT["poet::<"](x_28, x_27["length"]);
            if (RT.__truthy(x_30)) {
              let x_31;
              x_31 = x_27[x_28];
              let x_32;
              x_32 = x_31;
              let x_33;
              x_33 = x_27[RT["poet::inc"](x_28)];
              let x_34;
              x_34 = x_33;
              x_28 = (x_28 + 2);
              x_29 = RT["poet/generic::extend-generic*"](x_25, x_32, x_34);
            } else {
              break;
            };
          };
          x_23 = x_25;
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_22))) {
      let x_35;
      x_35 = x_24;
      x_22 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_35, "` among\n", "[[gfn : clauses]]"));
    };
    return x_23;
  });
  RT.__def("poet/generic::extend-generic*", function(x_36, x_37, x_38) {
    if (RT.__truthy(RT["poet::void?"](x_37))) {
      x_36[RT["poet/generic::generic-void-symbol"]] = x_38;
    } else {
      if (RT.__truthy(RT["poet::nil?"](x_37))) {
        x_36[RT["poet/generic::generic-nil-symbol"]] = x_38;
      } else {
        if (RT.__truthy(RT["poet::in-object?"](RT["poet/generic::generic-alias-symbol"], x_37))) {
          RT["poet/generic::extend-generic-fn*"](x_36, x_37[RT["poet/generic::generic-alias-symbol"]], x_38);
        } else {
          x_37[x_36[RT["poet/generic::generic-unique-symbol"]]] = x_38;
        };
      };
    };
    return null;
  });
  RT.__def("poet/generic::set-generic-alias", function(x_39, x_40) {
    x_39[RT["poet/generic::generic-alias-symbol"]] = x_40;
    return x_39[RT["poet/generic::generic-alias-symbol"]];
  });
  RT.__def("poet/generic::set-generic-default!", function(x_41, x_42) {
    x_41[RT["poet/generic::generic-default-symbol"]] = x_42;
    return x_41[RT["poet/generic::generic-default-symbol"]];
  });
  RT["poet/generic::set-generic-alias"](RT["poet::list"], RT["poet::List"]);
  if (RT.__truthy(RT["poet::void?"](RT["poet::->name"]))) {
    RT["poet::->name"] = RT["poet/generic::make-generic-fn*"]("->name", 0);
    RT["poet::empty?"] = RT["poet/generic::make-generic-fn*"]("empty?", 0);
    RT["poet::dup"] = RT["poet/generic::make-generic-fn*"]("dup", 0);
    RT["poet::len"] = RT["poet/generic::make-generic-fn*"]("len", 0);
    RT["poet::first"] = RT["poet/generic::make-generic-fn*"]("first", 0);
    RT["poet::rest"] = RT["poet/generic::make-generic-fn*"]("rest", 0);
    let x_43;
    x_43 = function(x_44) {
      return JSON["stringify"](x_44);
    };
    RT["poet::stringify"] = RT["poet/generic::make-generic-fn*"]("stringify", 0, x_43);
    let x_45;
    x_45 = function(x_46, x_47, x_48) {
      return RT["poet::=="](x_46, x_47);
    };
    RT["poet::="] = RT["poet/generic::make-generic-fn*"]("=", 0, x_45);
    let x_49;
    x_49 = function(x_50) {
      return x_50["slice"]();
    };
    let x_51;
    x_51 = function(x_52) {
      return RT["poet::new"](Map, Array["from"](x_52));
    };
    let x_53;
    x_53 = function(x_54) {
      return RT["poet::new"](Set, Array["from"](x_54));
    };
    let x_55;
    x_55 = function(x_56) {
      return Object["assign"](Object(), x_56);
    };
    RT["poet/generic::extend-generic"](RT["poet::dup"], Array, x_49, Map, x_51, Set, x_53, Object, x_55);
    let x_57;
    x_57 = function(x_58) {
      return x_58;
    };
    let x_59;
    x_59 = function(x_60) {
      return x_60["name"];
    };
    let x_61;
    x_61 = function(x_62) {
      return x_62["name"];
    };
    RT["poet/generic::extend-generic"](RT["poet::->name"], String, x_57, RT["poet::sym"], x_59, RT["poet::keyword"], x_61);
    let x_63;
    x_63 = function(x_64) {
      return true;
    };
    let x_65;
    x_65 = function(x_66) {
      return true;
    };
    let x_67;
    x_67 = function(x_68) {
      return RT["poet::=="](x_68, "");
    };
    let x_69;
    x_69 = function(x_70) {
      return RT["poet::=="](x_70["length"], 0);
    };
    let x_71;
    x_71 = function(x_72) {
      return RT["poet::=="](x_72["size"], 0);
    };
    let x_73;
    x_73 = function(x_74) {
      return RT["poet::=="](x_74["size"], 0);
    };
    let x_75;
    x_75 = function(x_76) {
      return RT["poet::=="](x_76["size"], 0);
    };
    let x_77;
    x_77 = function(x_78) {
      return RT["poet::=="](Object["keys"](x_78)["length"], 0);
    };
    RT["poet/generic::extend-generic"](RT["poet::empty?"], null, x_63, (void 0), x_65, String, x_67, Array, x_69, RT["poet::List"], x_71, Map, x_73, Set, x_75, Object, x_77);
    let x_79;
    x_79 = function(x_80) {
      return x_80["length"];
    };
    let x_81;
    x_81 = function(x_82) {
      return x_82["length"];
    };
    let x_83;
    x_83 = function(x_84) {
      return x_84["size"];
    };
    let x_85;
    x_85 = function(x_86) {
      return x_86["size"];
    };
    let x_87;
    x_87 = function(x_88) {
      return x_88["size"];
    };
    let x_89;
    x_89 = function(x_90) {
      return Object["keys"](x_90)["length"];
    };
    RT["poet/generic::extend-generic"](RT["poet::len"], String, x_79, Array, x_81, RT["poet::List"], x_83, Map, x_85, Set, x_87, Object, x_89);
    let x_91;
    x_91 = function(x_92) {
      return x_92[0];
    };
    let x_93;
    x_93 = function(x_94) {
      return x_94[0];
    };
    let x_95;
    x_95 = function(x_96) {
      let x_97;
      x_97 = x_96["nodes"];
      if (RT.__truthy(x_97)) {
        return x_96["nodes"]["head"];
      } else {
        return x_97;
      };
    };
    RT["poet/generic::extend-generic"](RT["poet::first"], String, x_91, Array, x_93, RT["poet::List"], x_95);
    let x_98;
    x_98 = function(x_99) {
      return x_99["substring"](1);
    };
    let x_100;
    x_100 = function(x_101) {
      return x_101["slice"](1);
    };
    let x_102;
    x_102 = function(x_103) {
      if (RT.__truthy(RT["poet::="](0, x_103["size"]))) {
        return x_103;
      } else {
        return RT["poet::List"](RT["poet::dec"](x_103["size"]), x_103["nodes"]["tail"]);
      };
    };
    RT["poet/generic::extend-generic"](RT["poet::rest"], String, x_98, Array, x_100, RT["poet::List"], x_102);
    RT.__def("poet/generic::circular-stringify-token", "<circular>");
    RT.__def("poet/generic::-stringifier", function(x_104) {
      return function(x_105, x_106) {
        let x_107;
        x_107 = x_106;
        if (RT.__truthy(x_107)) {
          x_106 = x_107;
        } else {
          x_106 = RT["poet::new"](Set);
        };
        if (RT.__truthy(x_106["has"](x_105))) {
          return RT["poet/generic::circular-stringify-token"];
        } else {
          x_106["add"](x_105);
          let x_108;
          x_108 = x_104(x_105, x_106);
          x_106["delete"](x_105);
          return x_108;
        };
      };
    });
    let x_109;
    x_109 = function(x_110, x_111) {
      let x_112;
      let x_113;
      x_113 = [];
      let x_114;
      x_114 = x_113;
      let x_115;
      x_115 = Object["keys"](x_110)[Symbol["iterator"]]();
      let x_116;
      x_116 = x_115;
      let x_117;
      x_117 = x_116["next"]();
      let x_118;
      x_118 = x_117;
      let x_119;
      for (;;) {
        let x_120;
        x_120 = RT["poet::not"](x_118["done"]);
        if (RT.__truthy(x_120)) {
          let x_121;
          x_121 = x_118["value"];
          let x_122;
          x_122 = x_121;
          x_118 = x_116["next"]();
          x_119 = x_114["push"](RT["poet::-str"](":", x_122, " ", RT["poet::stringify"](x_110[x_122], x_111)));
        } else {
          break;
        };
      };
      x_112 = x_114;
      return RT["poet::-str"]("{", x_112["join"](" "), "}");
    };
    RT.__def("poet/generic::-stringify-object", RT["poet/generic::-stringifier"](x_109));
    let x_123;
    x_123 = function(x_124, x_125) {
      if (RT.__truthy(RT["poet::instance?"](x_124, Object))) {
        return RT["poet/generic::-stringify-object"](x_124, x_125);
      } else {
        return JSON["stringify"](x_124);
      };
    };
    RT["poet/generic::set-generic-default!"](RT["poet::stringify"], x_123);
    let x_126;
    x_126 = function(x_127, x_128) {
      return "#nil";
    };
    let x_129;
    x_129 = function(x_130, x_131) {
      return "#void";
    };
    let x_132;
    x_132 = function(x_133, x_134) {
      if (RT.__truthy(x_133)) {
        return "#t";
      } else {
        return "#f";
      };
    };
    let x_135;
    x_135 = function(x_136, x_137) {
      return x_136["toString"]();
    };
    let x_138;
    x_138 = function(x_139, x_140) {
      return RT["poet::str"]("#<js::Symbol ", x_139["toString"]());
    };
    let x_141;
    x_141 = function(x_142, x_143) {
      return x_142["name"];
    };
    let x_144;
    x_144 = function(x_145, x_146) {
      return RT["poet::str"](":", x_145["name"]);
    };
    let x_147;
    x_147 = function(x_148, x_149) {
      return JSON["stringify"](x_148);
    };
    let x_150;
    x_150 = function(x_151, x_152) {
      let x_153;
      let x_154;
      x_154 = [];
      let x_155;
      x_155 = x_154;
      let x_156;
      x_156 = x_151[Symbol["iterator"]]();
      let x_157;
      x_157 = x_156;
      let x_158;
      x_158 = x_157["next"]();
      let x_159;
      x_159 = x_158;
      let x_160;
      for (;;) {
        let x_161;
        x_161 = RT["poet::not"](x_159["done"]);
        if (RT.__truthy(x_161)) {
          let x_162;
          x_162 = x_159["value"];
          let x_163;
          x_163 = x_162;
          x_159 = x_157["next"]();
          x_160 = x_155["push"](RT["poet::stringify"](x_163, x_152));
        } else {
          break;
        };
      };
      x_153 = x_155;
      return RT["poet::-str"]("[", x_153["join"](" "), "]");
    };
    let x_164;
    x_164 = function(x_165, x_166) {
      let x_167;
      let x_168;
      x_168 = [];
      let x_169;
      x_169 = x_168;
      let x_170;
      x_170 = x_165[Symbol["iterator"]]();
      let x_171;
      x_171 = x_170;
      let x_172;
      x_172 = x_171["next"]();
      let x_173;
      x_173 = x_172;
      let x_174;
      for (;;) {
        let x_175;
        x_175 = RT["poet::not"](x_173["done"]);
        if (RT.__truthy(x_175)) {
          let x_176;
          x_176 = x_173["value"];
          let x_177;
          x_177 = x_176;
          x_173 = x_171["next"]();
          x_174 = x_169["push"](RT["poet::stringify"](x_177, x_166));
        } else {
          break;
        };
      };
      x_167 = x_169;
      return RT["poet::-str"]("(", x_167["join"](" "), ")");
    };
    let x_178;
    x_178 = function(x_179, x_180) {
      let x_181;
      let x_182;
      x_182 = [];
      let x_183;
      x_183 = x_182;
      let x_184;
      x_184 = x_179["entries"]()[Symbol["iterator"]]();
      let x_185;
      x_185 = x_184;
      let x_186;
      x_186 = x_185["next"]();
      let x_187;
      x_187 = x_186;
      let x_188;
      for (;;) {
        let x_189;
        x_189 = RT["poet::not"](x_187["done"]);
        if (RT.__truthy(x_189)) {
          let x_190;
          x_190 = x_187["value"];
          let x_191;
          x_191 = x_190;
          x_187 = x_185["next"]();
          x_188 = x_183["push"](RT["poet::stringify"](x_191, x_180));
        } else {
          break;
        };
      };
      x_181 = x_183;
      return RT["poet::-str"]("#<js::Map ", x_181["join"](" "), ">");
    };
    let x_192;
    x_192 = function(x_193, x_194) {
      let x_195;
      let x_196;
      x_196 = [];
      let x_197;
      x_197 = x_196;
      let x_198;
      x_198 = x_193["values"]()[Symbol["iterator"]]();
      let x_199;
      x_199 = x_198;
      let x_200;
      x_200 = x_199["next"]();
      let x_201;
      x_201 = x_200;
      let x_202;
      for (;;) {
        let x_203;
        x_203 = RT["poet::not"](x_201["done"]);
        if (RT.__truthy(x_203)) {
          let x_204;
          x_204 = x_201["value"];
          let x_205;
          x_205 = x_204;
          x_201 = x_199["next"]();
          x_202 = x_197["push"](RT["poet::stringify"](x_205, x_194));
        } else {
          break;
        };
      };
      x_195 = x_197;
      return RT["poet::-str"]("#<js::Set ", x_195["join"](" "), ">");
    };
    RT["poet/generic::extend-generic"](RT["poet::stringify"], null, x_126, (void 0), x_129, Boolean, x_132, Number, x_135, Symbol, x_138, RT["poet::sym"], x_141, RT["poet::keyword"], x_144, String, x_147, Array, RT["poet/generic::-stringifier"](x_150), RT["poet::List"], RT["poet/generic::-stringifier"](x_164), Map, RT["poet/generic::-stringifier"](x_178), Set, RT["poet/generic::-stringifier"](x_192));
    RT.__def("poet/generic::-has-pair?", function(x_206, x_207, x_208) {
      let x_209;
      x_209 = false;
      let x_210;
      x_210 = [];
      let x_211;
      x_211 = x_210;
      let x_212;
      x_212 = x_208[Symbol["iterator"]]();
      let x_213;
      x_213 = x_212;
      let x_214;
      x_214 = x_213["next"]();
      let x_215;
      x_215 = x_214;
      let x_216;
      for (;;) {
        let x_217;
        x_217 = RT["poet::not"](x_215["done"]);
        if (RT.__truthy(x_217)) {
          let x_218;
          x_218 = x_215["value"];
          let x_219;
          x_219 = x_218;
          x_215 = x_213["next"]();
          let x_220;
          let x_221;
          let x_222;
          x_222 = RT["poet::=="](x_219[0], x_206);
          if (RT.__truthy(x_222)) {
            x_221 = RT["poet::=="](x_219[1], x_207);
          } else {
            x_221 = x_222;
          };
          if (RT.__truthy(x_221)) {
            x_209 = true;
            x_220 = x_209;
          } else {
            x_220 = null;
          };
          x_216 = x_211["push"](x_220);
        } else {
          break;
        };
      };
      return x_209;
    });
    RT.__def("poet/generic::-iterable-compare", function(x_223, x_224, x_225) {
      let x_226;
      x_226 = x_225;
      if (RT.__truthy(x_226)) {
        x_225 = x_226;
      } else {
        x_225 = [];
      };
      x_225["push"]([x_223, x_224]);
      let x_227;
      x_227 = x_223[Symbol["iterator"]]();
      let x_228;
      x_228 = x_224[Symbol["iterator"]]();
      let x_229;
      x_229 = x_227["next"]();
      let x_230;
      x_230 = x_228["next"]();
      let x_231;
      x_231 = true;
      let x_232;
      for (;;) {
        let x_233;
        let x_234;
        x_234 = x_231;
        if (RT.__truthy(x_234)) {
          let x_235;
          x_235 = RT["poet::="](x_229["done"], false);
          if (RT.__truthy(x_235)) {
            x_233 = RT["poet::="](x_230["done"], false);
          } else {
            x_233 = x_235;
          };
        } else {
          x_233 = x_234;
        };
        if (RT.__truthy(x_233)) {
          x_231 = RT["poet::="](x_229["value"], x_230["value"], x_225);
          x_229 = x_227["next"]();
          x_230 = x_228["next"]();
          x_232 = x_225["pop"]();
        } else {
          break;
        };
      };
      let x_236;
      x_236 = x_231;
      if (RT.__truthy(x_236)) {
        let x_237;
        x_237 = RT["poet::="](x_229["done"], true);
        if (RT.__truthy(x_237)) {
          return RT["poet::="](x_230["done"], true);
        } else {
          return x_237;
        };
      } else {
        return x_236;
      };
    });
    let x_238;
    x_238 = function(x_239, x_240) {
      let x_241;
      x_241 = RT["poet::instance?"](x_240, RT["poet::sym"]);
      if (RT.__truthy(x_241)) {
        return RT["poet::=="](x_239["name"], x_240["name"]);
      } else {
        return x_241;
      };
    };
    let x_242;
    x_242 = function(x_243, x_244, x_245) {
      let x_246;
      x_246 = x_245;
      if (RT.__truthy(x_246)) {
        x_245 = x_246;
      } else {
        x_245 = [];
      };
      if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_244)))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::not="](x_243["length"], x_244["length"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/generic::-has-pair?"](x_243, x_244, x_245))) {
            return true;
          } else {
            return RT["poet/generic::-iterable-compare"](x_243, x_244, x_245);
          };
        };
      };
    };
    let x_247;
    x_247 = function(x_248, x_249, x_250) {
      let x_251;
      x_251 = x_250;
      if (RT.__truthy(x_251)) {
        x_250 = x_251;
      } else {
        x_250 = [];
      };
      if (RT.__truthy(RT["poet::not"](RT["poet::list?"](x_249)))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::not="](x_248["size"], x_249["size"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/generic::-has-pair?"](x_248, x_249, x_250))) {
            return true;
          } else {
            return RT["poet/generic::-iterable-compare"](x_248, x_249, x_250);
          };
        };
      };
    };
    RT["poet/generic::extend-generic"](RT["poet::="], RT["poet::sym"], x_238, Array, x_242, RT["poet::List"], x_247);
  };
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
              x_11 = RT["poet/reader::peek-char"](x_4);
              let x_12;
              x_12 = x_11;
              if (RT.__truthy(RT["poet::="](x_12, "/"))) {
                RT["poet/reader::get-char"](x_4);
                x_8 = x_6["push"]("/");
              } else {
                x_8 = x_6["push"]("\\");
              };
            } else {
              x_8 = x_6["push"](x_10);
            };
          };
        };
      } else {
        break;
      };
    };
    return RT["poet::list"](RT["poet::sym"]("js::RegExp"), x_6["join"](""));
  });
  RT.__def("poet/reader::apply-log-macro", function(x_13) {
    let x_14;
    x_14 = RT["poet/reader::read-form"](x_13);
    return RT["poet::list"](RT["poet::sym"]("poet::inspect-form"), x_14);
  });
  let x_15;
  x_15 = function() {
    return true;
  };
  let x_16;
  x_16 = function() {
    return false;
  };
  let x_17;
  x_17 = function() {
    return null;
  };
  let x_18;
  x_18 = function() {
    return (void 0);
  };
  let x_19;
  x_19 = function(x_20) {
    return RT["poet/reader::-read-doc-macro"](x_20);
  };
  let x_21;
  x_21 = function(x_22) {
    RT["poet/reader::unget-char"](x_22);
    return RT["poet/reader::read-regex"](x_22);
  };
  let x_23;
  x_23 = function(x_24) {
    RT["poet/reader::unget-char"](x_24);
    return RT["poet/reader::read-object"](x_24);
  };
  RT.__def("poet/reader::reader-macros", RT["poet::record"]("t", x_15, "f", x_16, "nil", x_17, "void", x_18, "doc", x_19, "p", RT["poet/reader::apply-log-macro"], "/", x_21, "{", x_23));
  RT.__def("poet/reader::-read-doc-macro", function(x_25) {
    let x_26;
    x_26 = RT["poet/reader::read-form"](x_25);
    let x_27;
    x_27 = x_26;
    let x_28;
    x_28 = RT["poet/reader::read-form"](x_25);
    let x_29;
    x_29 = x_28;
    let x_30;
    x_30 = [RT["poet::sym"]("doc"), RT["poet::sym"]("form")];
    let x_31;
    x_31 = x_30;
    let x_32;
    x_32 = [x_27, x_29];
    let x_33;
    x_33 = x_32;
    RT["poet::print"]("[inspect-form] ");
    RT["poet::print"]("\u001b[92m");
    RT["poet::pr"](x_31);
    RT["poet::println"]("\u001b[93m ");
    RT["poet::prn"](x_33);
    RT["poet::print"]("\u001b[0m");
    return RT["poet::list"](RT["poet::sym"]("poet::set-meta!"), "doc", x_29, x_27["trim"]());
  });
  RT.__def("poet/reader::-build-macro-trie", function() {
    let x_34;
    x_34 = RT["poet::object"]();
    let x_35;
    x_35 = [];
    let x_36;
    x_36 = x_35;
    let x_37;
    x_37 = Object["keys"](RT["poet/reader::reader-macros"])[Symbol["iterator"]]();
    let x_38;
    x_38 = x_37;
    let x_39;
    x_39 = x_38["next"]();
    let x_40;
    x_40 = x_39;
    let x_41;
    for (;;) {
      let x_42;
      x_42 = RT["poet::not"](x_40["done"]);
      if (RT.__truthy(x_42)) {
        let x_43;
        x_43 = x_40["value"];
        let x_44;
        x_44 = x_43;
        x_40 = x_38["next"]();
        let x_45;
        let x_46;
        x_46 = x_34;
        let x_47;
        x_47 = [];
        let x_48;
        x_48 = x_47;
        let x_49;
        x_49 = x_44[Symbol["iterator"]]();
        let x_50;
        x_50 = x_49;
        let x_51;
        x_51 = x_50["next"]();
        let x_52;
        x_52 = x_51;
        let x_53;
        for (;;) {
          let x_54;
          x_54 = RT["poet::not"](x_52["done"]);
          if (RT.__truthy(x_54)) {
            let x_55;
            x_55 = x_52["value"];
            let x_56;
            x_56 = x_55;
            x_52 = x_50["next"]();
            let x_57;
            let x_58;
            x_58 = x_46[x_56];
            if (RT.__truthy(x_58)) {
              x_46[x_56] = x_58;
            } else {
              x_46[x_56] = RT["poet::object"]();
            };
            x_46 = x_46[x_56];
            x_57 = x_46;
            x_53 = x_48["push"](x_57);
          } else {
            break;
          };
        };
        x_46["key"] = x_44;
        x_45 = x_46["key"];
        x_41 = x_36["push"](x_45);
      } else {
        break;
      };
    };
    return x_34;
  });
  RT.__def("poet/reader::-macro-trie", RT["poet/reader::-build-macro-trie"](RT["poet/reader::reader-macros"]));
  RT.__def("poet/reader::peek-char", function(x_59) {
    return x_59["input"][x_59["offset"]];
  });
  RT.__def("poet/reader::unget-char", function(x_60) {
    x_60["offset"] = RT["poet::dec"](x_60["offset"]);
    return x_60["offset"];
  });
  RT.__def("poet/reader::get-char", function(x_61) {
    let x_62;
    x_62 = RT["poet/reader::peek-char"](x_61);
    let x_63;
    x_63 = x_62;
    x_61["offset"] = RT["poet::inc"](x_61["offset"]);
    RT["poet/reader::update-position"](x_61, x_63);
    return x_63;
  });
  RT.__def("poet/reader::update-position", function(x_64, x_65) {
    if (RT.__truthy(RT["poet::="](x_65, "\n"))) {
      x_64["position"]["line"] = RT["poet::inc"](x_64["position"]["line"]);
      x_64["position"]["column"] = 0;
      return x_64["position"]["column"];
    } else {
      x_64["position"]["column"] = RT["poet::inc"](x_64["position"]["column"]);
      return x_64["position"]["column"];
    };
  });
  RT.__def("poet/reader::whitespace?", function(x_66) {
    return RT["poet/reader::whitespace-regex"]["test"](x_66);
  });
  RT.__def("poet/reader::comment-start?", function(x_67) {
    return RT["poet::="](x_67, ";");
  });
  RT.__def("poet/reader::newline?", function(x_68) {
    return RT["poet::="](x_68, "\n");
  });
  RT.__def("poet/reader::eof?", function(x_69) {
    return RT["poet::>="](x_69["offset"], x_69["input"]["length"]);
  });
  RT.__def("poet/reader::skip-comment", function(x_70) {
    RT["poet/reader::get-char"](x_70);
    let x_71;
    for (;;) {
      let x_72;
      let x_73;
      let x_74;
      x_74 = RT["poet/reader::eof?"](x_70);
      if (RT.__truthy(x_74)) {
        x_73 = x_74;
      } else {
        x_73 = RT["poet/reader::newline?"](RT["poet/reader::peek-char"](x_70));
      };
      x_72 = RT["poet::not"](x_73);
      if (RT.__truthy(x_72)) {
        x_71 = RT["poet/reader::get-char"](x_70);
      } else {
        break;
      };
    };
    return x_71;
  });
  RT.__def("poet/reader::skip-whitespace", function(x_75) {
    let x_76;
    x_76 = true;
    let x_77;
    for (;;) {
      if (RT.__truthy(x_76)) {
        let x_78;
        x_78 = RT["poet/reader::peek-char"](x_75);
        let x_79;
        x_79 = x_78;
        if (RT.__truthy(RT["poet/reader::whitespace?"](x_79))) {
          x_77 = RT["poet/reader::get-char"](x_75);
        } else {
          if (RT.__truthy(RT["poet/reader::comment-start?"](x_79))) {
            x_77 = RT["poet/reader::skip-comment"](x_75);
          } else {
            x_76 = false;
            x_77 = x_76;
          };
        };
      } else {
        break;
      };
    };
    return x_77;
  });
  RT.__def("poet/reader::mismatched-delimiter-error", function(x_80, x_81) {
    throw RT["poet::new"](Error, RT["poet::str"]("mismatched delimiter ", x_80, " at: ", x_81));
  });
  RT.__def("poet/reader::unclosed-delimiter-error", function(x_82, x_83) {
    throw RT["poet::new"](Error, RT["poet::str"]("unclosed ", x_82, " starting at: ", x_83));
  });
  RT.__def("poet/reader::read-all", function(x_84, x_85) {
    let x_86;
    x_86 = RT["poet/reader::make-reader"](x_84, x_85);
    return RT["poet/reader::read-all*"](x_86);
  });
  RT.__def("poet/reader::read-all*", function(x_87) {
    let x_88;
    x_88 = [];
    RT["poet/reader::skip-whitespace"](x_87);
    let x_89;
    for (;;) {
      let x_90;
      x_90 = RT["poet::not"](RT["poet/reader::eof?"](x_87));
      if (RT.__truthy(x_90)) {
        x_88["push"](RT["poet/reader::read-form"](x_87));
        x_89 = RT["poet/reader::skip-whitespace"](x_87);
      } else {
        break;
      };
    };
    return x_88;
  });
  RT.__def("poet/reader::read-form", function(x_91) {
    let x_92;
    x_92 = RT["poet::dup"](x_91["position"]);
    let x_93;
    x_93 = x_92;
    let x_94;
    x_94 = RT["poet/reader::read-form*"](x_91);
    let x_95;
    x_95 = x_94;
    let x_96;
    let x_97;
    x_97 = RT["poet::list?"](x_95);
    if (RT.__truthy(x_97)) {
      x_96 = x_97;
    } else {
      let x_98;
      x_98 = RT["poet::sym?"](x_95);
      if (RT.__truthy(x_98)) {
        x_96 = x_98;
      } else {
        x_96 = RT["poet::array?"](x_95);
      };
    };
    if (RT.__truthy(x_96)) {
      RT["poet::set-meta!"](RT["poet::keyword"]("poet/reader::source"), x_95, x_93);
    };
    return x_95;
  });
  RT.__def("poet/reader::read-form*", function(x_99) {
    RT["poet/reader::skip-whitespace"](x_99);
    let x_100;
    x_100 = RT["poet::dup"](x_99["position"]);
    let x_101;
    x_101 = x_100;
    let x_102;
    x_102 = RT["poet/reader::peek-char"](x_99);
    if (RT.__truthy(RT["poet::="](x_102, (void 0)))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_102, "#"))) {
        return RT["poet/reader::read-macro"](x_99);
      } else {
        if (RT.__truthy(RT["poet::="](x_102, "\""))) {
          return RT["poet/reader::read-string"](x_99);
        } else {
          if (RT.__truthy(RT["poet::="](x_102, "("))) {
            return RT["poet/reader::read-list"](x_99);
          } else {
            if (RT.__truthy(RT["poet::="](x_102, "["))) {
              return RT["poet/reader::read-array"](x_99);
            } else {
              if (RT.__truthy(RT["poet::="](x_102, "{"))) {
                return RT["poet/reader::read-record"](x_99);
              } else {
                if (RT.__truthy(RT["poet::="](x_102, "'"))) {
                  return RT["poet/reader::read-quote"](x_99);
                } else {
                  if (RT.__truthy(RT["poet::="](x_102, "`"))) {
                    return RT["poet/reader::read-quasiquote"](x_99);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_102, ","))) {
                      return RT["poet/reader::read-unquote"](x_99);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_102, ")"))) {
                        return RT["poet/reader::mismatched-delimiter-error"](")", x_101);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_102, "]"))) {
                          return RT["poet/reader::mismatched-delimiter-error"]("]", x_101);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_102, "}"))) {
                            return RT["poet/reader::mismatched-delimiter-error"]("}", x_101);
                          } else {
                            return RT["poet/reader::read-atom"](x_99);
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
  RT.__def("poet/reader::read-macro", function(x_103) {
    let x_104;
    x_104 = RT["poet::dup"](x_103["position"]);
    RT["poet/reader::get-char"](x_103);
    let x_105;
    x_105 = "";
    let x_106;
    x_106 = RT["poet/reader::-macro-trie"];
    let x_107;
    x_107 = true;
    let x_108;
    for (;;) {
      if (RT.__truthy(x_107)) {
        let x_109;
        x_109 = RT["poet/reader::peek-char"](x_103);
        if (RT.__truthy(x_106[x_109])) {
          RT["poet/reader::get-char"](x_103);
          x_105 = RT["poet::str"](x_105, x_109);
          x_106 = x_106[x_109];
          x_108 = x_106;
        } else {
          x_107 = false;
          x_108 = x_107;
        };
      } else {
        break;
      };
    };
    if (RT.__truthy(RT["poet::not"](x_106["key"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_105, " ", x_104));
    };
    let x_110;
    x_110 = RT["poet/reader::reader-macros"][x_105];
    if (RT.__truthy(RT["poet::not"](x_110))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_105, " ", x_104));
    };
    return x_110(x_103);
  });
  RT.__def("poet/reader::escape-string-char", function(x_111, x_112) {
    let x_113;
    x_113 = x_111;
    if (RT.__truthy(RT["poet::="](x_113, "\\"))) {
      return "\\";
    } else {
      if (RT.__truthy(RT["poet::="](x_113, "\""))) {
        return "\"";
      } else {
        if (RT.__truthy(RT["poet::="](x_113, "f"))) {
          return "\f";
        } else {
          if (RT.__truthy(RT["poet::="](x_113, "t"))) {
            return "\t";
          } else {
            if (RT.__truthy(RT["poet::="](x_113, "n"))) {
              return "\n";
            } else {
              if (RT.__truthy(RT["poet::="](x_113, "r"))) {
                return "\r";
              } else {
                if (RT.__truthy(RT["poet::="](x_113, "b"))) {
                  return "\b";
                } else {
                  if (RT.__truthy(RT["poet::="](x_113, "x"))) {
                    let x_114;
                    x_114 = RT["poet/reader::get-char"](x_112);
                    let x_115;
                    x_115 = x_114;
                    let x_116;
                    x_116 = RT["poet/reader::get-char"](x_112);
                    let x_117;
                    x_117 = x_116;
                    let x_118;
                    x_118 = [x_115, x_117]["join"]("");
                    let x_119;
                    x_119 = x_118;
                    let x_120;
                    x_120 = parseInt(x_119, 16);
                    let x_121;
                    x_121 = x_120;
                    return String["fromCharCode"](x_121);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_113, "u"))) {
                      let x_122;
                      x_122 = RT["poet/reader::get-char"](x_112);
                      let x_123;
                      x_123 = x_122;
                      let x_124;
                      x_124 = RT["poet/reader::get-char"](x_112);
                      let x_125;
                      x_125 = x_124;
                      let x_126;
                      x_126 = RT["poet/reader::get-char"](x_112);
                      let x_127;
                      x_127 = x_126;
                      let x_128;
                      x_128 = RT["poet/reader::get-char"](x_112);
                      let x_129;
                      x_129 = x_128;
                      let x_130;
                      x_130 = [x_123, x_125, x_127, x_129]["join"]("");
                      let x_131;
                      x_131 = x_130;
                      let x_132;
                      x_132 = parseInt(x_131, 16);
                      let x_133;
                      x_133 = x_132;
                      return null;
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("unrecognized escape char ", x_111));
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
  RT.__def("poet/reader::read-string", function(x_134) {
    let x_135;
    x_135 = RT["poet::dup"](x_134["position"]);
    let x_136;
    x_136 = [];
    RT["poet/reader::get-char"](x_134);
    let x_137;
    for (;;) {
      let x_138;
      let x_139;
      let x_140;
      x_140 = RT["poet/reader::eof?"](x_134);
      if (RT.__truthy(x_140)) {
        x_139 = x_140;
      } else {
        x_139 = RT["poet::="](RT["poet/reader::peek-char"](x_134), "\"");
      };
      x_138 = RT["poet::not"](x_139);
      if (RT.__truthy(x_138)) {
        let x_141;
        x_141 = RT["poet/reader::get-char"](x_134);
        if (RT.__truthy(RT["poet::not="](x_141, "\\"))) {
          x_137 = x_136["push"](x_141);
        } else {
          x_137 = x_136["push"](RT["poet/reader::escape-string-char"](RT["poet/reader::get-char"](x_134), x_134));
        };
      } else {
        break;
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](RT["poet/reader::peek-char"](x_134), "\"")))) {
      throw RT["poet::new"](Error, RT["poet::str"]("unclosed string literal at ", x_135));
    };
    RT["poet/reader::get-char"](x_134);
    return x_136["join"]("");
  });
  RT.__def("poet/reader::read-list", function(x_142) {
    return RT["poet::apply"](RT["poet::list"], RT["poet/reader::read-sequence"](x_142, "(", ")"));
  });
  RT.__def("poet/reader::read-array", function(x_143) {
    return RT["poet/reader::read-sequence"](x_143, "[", "]");
  });
  RT.__def("poet/reader::read-record", function(x_144) {
    let x_145;
    x_145 = RT["poet/reader::read-sequence"](x_144, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::record")], x_145]));
  });
  RT.__def("poet/reader::read-object", function(x_146) {
    let x_147;
    x_147 = RT["poet/reader::read-sequence"](x_146, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::object")], x_147]));
  });
  RT.__def("poet/reader::read-sequence", function(x_148, x_149, x_150) {
    let x_151;
    x_151 = RT["poet::dup"](x_148["position"]);
    let x_152;
    x_152 = [];
    RT["poet/reader::get-char"](x_148);
    RT["poet/reader::skip-whitespace"](x_148);
    let x_153;
    for (;;) {
      let x_154;
      let x_155;
      let x_156;
      x_156 = RT["poet/reader::eof?"](x_148);
      if (RT.__truthy(x_156)) {
        x_155 = x_156;
      } else {
        x_155 = RT["poet::="](x_150, RT["poet/reader::peek-char"](x_148));
      };
      x_154 = RT["poet::not"](x_155);
      if (RT.__truthy(x_154)) {
        x_152["push"](RT["poet/reader::read-form"](x_148));
        x_153 = RT["poet/reader::skip-whitespace"](x_148);
      } else {
        break;
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_150, RT["poet/reader::peek-char"](x_148))))) {
      RT["poet/reader::unclosed-delimiter-error"](x_149, x_151);
    };
    RT["poet/reader::get-char"](x_148);
    return x_152;
  });
  RT.__def("poet/reader::read-quote", function(x_157) {
    RT["poet/reader::get-char"](x_157);
    return RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet/reader::read-form"](x_157));
  });
  RT.__def("poet/reader::read-quasiquote", function(x_158) {
    RT["poet/reader::get-char"](x_158);
    return RT["poet::list"](RT["poet::sym"]("poet::quasiquote"), RT["poet/reader::read-form"](x_158));
  });
  RT.__def("poet/reader::read-unquote", function(x_159) {
    RT["poet/reader::get-char"](x_159);
    if (RT.__truthy(RT["poet::="](RT["poet/reader::peek-char"](x_159), "@"))) {
      RT["poet/reader::get-char"](x_159);
      return RT["poet::list"](RT["poet::sym"]("poet::unquote-splicing"), RT["poet/reader::read-form"](x_159));
    } else {
      return RT["poet::list"](RT["poet::sym"]("poet::unquote"), RT["poet/reader::read-form"](x_159));
    };
  });
  RT.__def("poet/reader::read-atom", function(x_160) {
    let x_161;
    x_161 = [];
    let x_162;
    for (;;) {
      let x_163;
      let x_164;
      let x_165;
      x_165 = RT["poet/reader::eof?"](x_160);
      if (RT.__truthy(x_165)) {
        x_164 = x_165;
      } else {
        x_164 = RT["poet/reader::terminal?"](RT["poet/reader::peek-char"](x_160));
      };
      x_163 = RT["poet::not"](x_164);
      if (RT.__truthy(x_163)) {
        x_162 = x_161["push"](RT["poet/reader::get-char"](x_160));
      } else {
        break;
      };
    };
    return RT["poet/reader::parse-atom"](x_161["join"](""));
  });
  RT.__def("poet/reader::parse-atom", function(x_166) {
    if (RT.__truthy(RT["poet/reader::float-regex"]["test"](x_166))) {
      return parseFloat(x_166);
    } else {
      if (RT.__truthy(RT["poet/reader::int-regex"]["test"](x_166))) {
        return parseInt(x_166, 10);
      } else {
        if (RT.__truthy(x_166["startsWith"](":"))) {
          return RT["poet::keyword"](x_166["slice"](1));
        } else {
          return RT["poet::sym"](x_166);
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
    };
    let x_9;
    x_9 = RT["poet/expander::expand*"](x_3, x_4);
    if (RT.__truthy(x_5)) {
      RT["poet::set-meta!"](RT["poet::keyword"]("poet/reader::source"), x_9, x_5);
    };
    return x_9;
  });
  RT.__def("poet/expander::expand*", function(x_10, x_11) {
    if (RT.__truthy(RT["poet::list?"](x_10))) {
      return RT["poet/expander::expand-list"](x_10, x_11);
    } else {
      if (RT.__truthy(RT["poet::array?"](x_10))) {
        let x_12;
        x_12 = [];
        let x_13;
        x_13 = x_12;
        let x_14;
        x_14 = x_10[Symbol["iterator"]]();
        let x_15;
        x_15 = x_14;
        let x_16;
        x_16 = x_15["next"]();
        let x_17;
        x_17 = x_16;
        let x_18;
        for (;;) {
          let x_19;
          x_19 = RT["poet::not"](x_17["done"]);
          if (RT.__truthy(x_19)) {
            let x_20;
            x_20 = x_17["value"];
            let x_21;
            x_21 = x_20;
            x_17 = x_15["next"]();
            x_18 = x_13["push"](RT["poet/expander::expand"](x_21, x_11));
          } else {
            break;
          };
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
  RT.__def("poet/expander::expand-symbol", function(x_22, x_23) {
    let x_24;
    x_24 = x_22["name"]["split"](".");
    if (RT.__truthy(RT["poet::="](x_24["length"], 1))) {
      return RT["poet/expander/env::resolve"](x_22, x_23);
    } else {
      let x_25;
      x_25 = function(x_26) {
        return RT["poet::="](x_26, "");
      };
      if (RT.__truthy(x_24["some"](x_25))) {
        return RT["poet/expander/env::resolve"](x_22, x_23);
      } else {
        let x_27;
        x_27 = x_24[0];
        let x_28;
        x_28 = x_27;
        let x_29;
        x_29 = x_24["slice"](1);
        let x_30;
        x_30 = x_29;
        let x_31;
        x_31 = RT["poet::sym"](x_28);
        let x_32;
        x_32 = x_31;
        let x_33;
        x_33 = RT["poet/expander/env::get-tags"](x_22);
        let x_34;
        x_34 = x_33;
        let x_35;
        x_35 = RT["poet/expander/env::set-tags"](x_32, x_34);
        let x_36;
        x_36 = x_35;
        let x_37;
        x_37 = RT["poet/expander/env::resolve"](x_32, x_23);
        let x_38;
        x_38 = x_37;
        let x_39;
        x_39 = x_38;
        let x_40;
        x_40 = x_39;
        let x_41;
        x_41 = [];
        let x_42;
        x_42 = x_41;
        let x_43;
        x_43 = x_30[Symbol["iterator"]]();
        let x_44;
        x_44 = x_43;
        let x_45;
        x_45 = x_44["next"]();
        let x_46;
        x_46 = x_45;
        let x_47;
        for (;;) {
          let x_48;
          x_48 = RT["poet::not"](x_46["done"]);
          if (RT.__truthy(x_48)) {
            let x_49;
            x_49 = x_46["value"];
            let x_50;
            x_50 = x_49;
            x_46 = x_44["next"]();
            let x_51;
            let x_52;
            x_52 = parseInt(x_50, 10);
            let x_53;
            x_53 = x_52;
            let x_54;
            if (RT.__truthy(isNaN(x_53))) {
              x_54 = x_50;
            } else {
              x_54 = x_53;
            };
            let x_55;
            x_55 = x_54;
            x_40 = RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), x_40, x_55);
            x_51 = x_40;
            x_47 = x_42["push"](x_51);
          } else {
            break;
          };
        };
        return x_40;
      };
    };
  });
  RT.__def("poet/expander::macro?", function(x_56, x_57) {
    let x_58;
    x_58 = RT["poet::sym?"](x_56);
    if (RT.__truthy(x_58)) {
      return RT["__macros"][RT["poet/expander/env::resolve"](x_56, x_57)["name"]];
    } else {
      return x_58;
    };
  });
  RT.__def("poet/expander::front-dotted?", function(x_59) {
    let x_60;
    x_60 = RT["poet::sym?"](x_59);
    if (RT.__truthy(x_60)) {
      let x_61;
      x_61 = RT["poet::>"](x_59["name"]["length"], 1);
      if (RT.__truthy(x_61)) {
        let x_62;
        x_62 = RT["poet::="](x_59["name"][0], ".");
        if (RT.__truthy(x_62)) {
          let x_63;
          x_63 = RT["poet::not="](x_59["name"][1], ".");
          if (RT.__truthy(x_63)) {
            return RT["poet::="](2, x_59["name"]["split"](".")["length"]);
          } else {
            return x_63;
          };
        } else {
          return x_62;
        };
      } else {
        return x_61;
      };
    } else {
      return x_60;
    };
  });
  RT.__def("poet/expander::expand-front-dotted-list", function(x_64, x_65) {
    let x_66;
    x_66 = RT["poet::apply"](RT["poet::array"], x_64);
    let x_67;
    x_67 = x_66[0]["name"]["substring"](1);
    let x_68;
    let x_69;
    x_69 = [];
    let x_70;
    x_70 = x_69;
    let x_71;
    x_71 = x_66["slice"](1)[Symbol["iterator"]]();
    let x_72;
    x_72 = x_71;
    let x_73;
    x_73 = x_72["next"]();
    let x_74;
    x_74 = x_73;
    let x_75;
    for (;;) {
      let x_76;
      x_76 = RT["poet::not"](x_74["done"]);
      if (RT.__truthy(x_76)) {
        let x_77;
        x_77 = x_74["value"];
        let x_78;
        x_78 = x_77;
        x_74 = x_72["next"]();
        x_75 = x_70["push"](RT["poet/expander::expand"](x_78, x_65));
      } else {
        break;
      };
    };
    x_68 = x_70;
    let x_79;
    x_79 = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("poet::$$invoke"), x_68[0], x_67, x_68["slice"](1));
    return x_79;
  });
  RT.__def("poet/expander::expand-list", function(x_80, x_81) {
    if (RT.__truthy(RT["poet/expander::front-dotted?"](RT["poet::first"](x_80)))) {
      return RT["poet/expander::expand-front-dotted-list"](x_80, x_81);
    } else {
      return RT["poet/expander::expand-list*"](x_80, x_81);
    };
  });
  RT.__def("poet/expander::expand-list*", function(x_82, x_83) {
    let x_84;
    x_84 = RT["poet/expander::expand"](RT["poet::first"](x_82), x_83);
    let x_85;
    x_85 = RT["poet::rest"](x_82);
    if (RT.__truthy(RT["poet/expander::front-dotted?"](x_84))) {
      return RT["poet/expander::expand-front-dotted-list"](RT["poet::apply"](RT["poet::list"], x_84, x_85), x_83);
    } else {
      if (RT.__truthy(RT["poet/expander::macro?"](x_84, x_83))) {
        return RT["poet/expander::expand-macro"](x_84, x_82, x_83);
      } else {
        if (RT.__truthy(RT["poet/expander::special?"](x_84, x_83))) {
          return RT["poet/expander::expand-special"](x_84, x_85, x_83);
        } else {
          let x_86;
          let x_87;
          x_87 = [];
          let x_88;
          x_88 = x_87;
          let x_89;
          x_89 = x_85[Symbol["iterator"]]();
          let x_90;
          x_90 = x_89;
          let x_91;
          x_91 = x_90["next"]();
          let x_92;
          x_92 = x_91;
          let x_93;
          for (;;) {
            let x_94;
            x_94 = RT["poet::not"](x_92["done"]);
            if (RT.__truthy(x_94)) {
              let x_95;
              x_95 = x_92["value"];
              let x_96;
              x_96 = x_95;
              x_92 = x_90["next"]();
              x_93 = x_88["push"](RT["poet/expander::expand"](x_96, x_83));
            } else {
              break;
            };
          };
          x_86 = x_88;
          return RT["poet::apply"](RT["poet::list"], x_84, x_86);
        };
      };
    };
  });
  RT.__def("poet/expander::expand-macro", function(x_97, x_98, x_99) {
    if (RT.__truthy(RT["poet/expander::*log-macro-expansions*"])) {
      let x_100;
      x_100 = RT["poet::sym"]("form");
      let x_101;
      x_101 = x_100;
      let x_102;
      x_102 = x_98;
      let x_103;
      x_103 = x_102;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_101);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_103);
      RT["poet::print"]("\u001b[0m");
    };
    let x_104;
    x_104 = RT["__macros"][x_97["name"]]["getValue"]();
    let x_105;
    x_105 = x_104(x_98, x_99);
    if (RT.__truthy(RT["poet/expander::*log-macro-expansion*"])) {
      let x_106;
      x_106 = RT["poet::sym"]("transformed");
      let x_107;
      x_107 = x_106;
      let x_108;
      x_108 = x_105;
      let x_109;
      x_109 = x_108;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_107);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_109);
      RT["poet::print"]("\u001b[0m");
    };
    return RT["poet/expander::expand"](x_105, x_99);
  });
  RT.__def("poet/expander::expand-special", function(x_110, x_111, x_112) {
    let x_113;
    x_113 = RT["poet::apply"](RT["poet::array"], x_111);
    let x_114;
    x_114 = x_110;
    if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$do")))) {
      return RT["poet::apply"](RT["poet::list"], x_110, RT["poet/expander::expand-body"](x_113, x_112));
    } else {
      if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$def")))) {
        return RT["poet/expander::expand-def"](x_110, x_113, x_112);
      } else {
        if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$fn")))) {
          return RT["poet/expander::expand-fn"](x_110, x_113, x_112);
        } else {
          if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$let")))) {
            return RT["poet/expander::expand-let"](x_110, x_113, x_112);
          } else {
            if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$defsyntax")))) {
              return RT["poet/expander::expand-defsyntax"](x_110, x_113, x_112);
            } else {
              if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$defmacro")))) {
                return RT["poet/expander::expand-defmacro"](x_110, x_113, x_112);
              } else {
                if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$set!")))) {
                  let x_115;
                  x_115 = RT["poet/expander::expand"](x_113[0], x_112);
                  let x_116;
                  x_116 = x_115;
                  let x_117;
                  let x_118;
                  x_118 = RT["poet::list?"](x_116);
                  if (RT.__truthy(x_118)) {
                    x_117 = RT["poet::="](RT["poet::first"](x_116), RT["poet::sym"]("poet::$$get-property"));
                  } else {
                    x_117 = x_118;
                  };
                  if (RT.__truthy(x_117)) {
                    let x_119;
                    x_119 = RT["poet::apply"](RT["poet::array"], x_116);
                    let x_120;
                    x_120 = x_119;
                    return RT["poet::list"](RT["poet::sym"]("poet::$$set-property!"), x_120[1], x_120[2], RT["poet/expander::expand"](x_113[1], x_112));
                  } else {
                    return RT["poet::list"](x_110, RT["poet/expander::expand"](x_113[0], x_112), RT["poet/expander::expand"](x_113[1], x_112));
                  };
                } else {
                  if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet::list"](x_110, RT["poet/expander::expand"](x_113[0], x_112), RT["poet/expander::expand"](x_113[1], x_112), RT["poet/expander::expand"](x_113[2], x_112));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$while")))) {
                      let x_121;
                      let x_122;
                      x_122 = [];
                      let x_123;
                      x_123 = x_122;
                      let x_124;
                      x_124 = x_113[Symbol["iterator"]]();
                      let x_125;
                      x_125 = x_124;
                      let x_126;
                      x_126 = x_125["next"]();
                      let x_127;
                      x_127 = x_126;
                      let x_128;
                      for (;;) {
                        let x_129;
                        x_129 = RT["poet::not"](x_127["done"]);
                        if (RT.__truthy(x_129)) {
                          let x_130;
                          x_130 = x_127["value"];
                          let x_131;
                          x_131 = x_130;
                          x_127 = x_125["next"]();
                          x_128 = x_123["push"](RT["poet/expander::expand"](x_131, x_112));
                        } else {
                          break;
                        };
                      };
                      x_121 = x_123;
                      return RT["poet::apply"](RT["poet::list"], x_110, x_121);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$invoke")))) {
                        let x_132;
                        let x_133;
                        let x_134;
                        x_134 = [];
                        let x_135;
                        x_135 = x_134;
                        let x_136;
                        x_136 = x_113[Symbol["iterator"]]();
                        let x_137;
                        x_137 = x_136;
                        let x_138;
                        x_138 = x_137["next"]();
                        let x_139;
                        x_139 = x_138;
                        let x_140;
                        for (;;) {
                          let x_141;
                          x_141 = RT["poet::not"](x_139["done"]);
                          if (RT.__truthy(x_141)) {
                            let x_142;
                            x_142 = x_139["value"];
                            let x_143;
                            x_143 = x_142;
                            x_139 = x_137["next"]();
                            x_140 = x_135["push"](RT["poet/expander::expand"](x_143, x_112));
                          } else {
                            break;
                          };
                        };
                        x_133 = x_135;
                        x_132 = RT["poet::apply"](RT["poet::list"], x_110, x_133);
                        let x_144;
                        x_144 = x_132;
                        return x_144;
                      } else {
                        if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$get-property")))) {
                          let x_145;
                          let x_146;
                          x_146 = [];
                          let x_147;
                          x_147 = x_146;
                          let x_148;
                          x_148 = x_113[Symbol["iterator"]]();
                          let x_149;
                          x_149 = x_148;
                          let x_150;
                          x_150 = x_149["next"]();
                          let x_151;
                          x_151 = x_150;
                          let x_152;
                          for (;;) {
                            let x_153;
                            x_153 = RT["poet::not"](x_151["done"]);
                            if (RT.__truthy(x_153)) {
                              let x_154;
                              x_154 = x_151["value"];
                              let x_155;
                              x_155 = x_154;
                              x_151 = x_149["next"]();
                              x_152 = x_147["push"](RT["poet/expander::expand"](x_155, x_112));
                            } else {
                              break;
                            };
                          };
                          x_145 = x_147;
                          return RT["poet::apply"](RT["poet::list"], x_110, x_145);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$set-property!")))) {
                            let x_156;
                            let x_157;
                            x_157 = [];
                            let x_158;
                            x_158 = x_157;
                            let x_159;
                            x_159 = x_113[Symbol["iterator"]]();
                            let x_160;
                            x_160 = x_159;
                            let x_161;
                            x_161 = x_160["next"]();
                            let x_162;
                            x_162 = x_161;
                            let x_163;
                            for (;;) {
                              let x_164;
                              x_164 = RT["poet::not"](x_162["done"]);
                              if (RT.__truthy(x_164)) {
                                let x_165;
                                x_165 = x_162["value"];
                                let x_166;
                                x_166 = x_165;
                                x_162 = x_160["next"]();
                                x_163 = x_158["push"](RT["poet/expander::expand"](x_166, x_112));
                              } else {
                                break;
                              };
                            };
                            x_156 = x_158;
                            return RT["poet::apply"](RT["poet::list"], x_110, x_156);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$throw")))) {
                              let x_167;
                              let x_168;
                              x_168 = [];
                              let x_169;
                              x_169 = x_168;
                              let x_170;
                              x_170 = x_113[Symbol["iterator"]]();
                              let x_171;
                              x_171 = x_170;
                              let x_172;
                              x_172 = x_171["next"]();
                              let x_173;
                              x_173 = x_172;
                              let x_174;
                              for (;;) {
                                let x_175;
                                x_175 = RT["poet::not"](x_173["done"]);
                                if (RT.__truthy(x_175)) {
                                  let x_176;
                                  x_176 = x_173["value"];
                                  let x_177;
                                  x_177 = x_176;
                                  x_173 = x_171["next"]();
                                  x_174 = x_169["push"](RT["poet/expander::expand"](x_177, x_112));
                                } else {
                                  break;
                                };
                              };
                              x_167 = x_169;
                              return RT["poet::apply"](RT["poet::list"], x_110, x_167);
                            } else {
                              if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$try")))) {
                                return RT["poet/expander::expand-try"](x_110, x_113, x_112);
                              } else {
                                if (RT.__truthy(RT["poet::="](x_114, RT["poet::sym"]("poet::$$quote")))) {
                                  return RT["poet::list"](x_110, x_113[0]);
                                } else {
                                  throw RT["poet::new"](Error, RT["poet::str"]("fallthrough on special form ", x_110));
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
  RT.__def("poet/expander::expand-body", function(x_178, x_179) {
    let x_180;
    x_180 = [];
    let x_181;
    x_181 = x_180;
    let x_182;
    x_182 = x_178[Symbol["iterator"]]();
    let x_183;
    x_183 = x_182;
    let x_184;
    x_184 = x_183["next"]();
    let x_185;
    x_185 = x_184;
    let x_186;
    for (;;) {
      let x_187;
      x_187 = RT["poet::not"](x_185["done"]);
      if (RT.__truthy(x_187)) {
        let x_188;
        x_188 = x_185["value"];
        let x_189;
        x_189 = x_188;
        x_185 = x_183["next"]();
        x_186 = x_181["push"](RT["poet/expander::expand"](x_189, x_179));
      } else {
        break;
      };
    };
    return x_181;
  });
  RT.__def("poet/expander::expand-object", function(x_190, x_191) {
    let x_192;
    x_192 = Object["keys"](x_190);
    let x_193;
    let x_194;
    x_194 = [];
    let x_195;
    x_195 = x_194;
    let x_196;
    x_196 = Object["values"](x_190)[Symbol["iterator"]]();
    let x_197;
    x_197 = x_196;
    let x_198;
    x_198 = x_197["next"]();
    let x_199;
    x_199 = x_198;
    let x_200;
    for (;;) {
      let x_201;
      x_201 = RT["poet::not"](x_199["done"]);
      if (RT.__truthy(x_201)) {
        let x_202;
        x_202 = x_199["value"];
        let x_203;
        x_203 = x_202;
        x_199 = x_197["next"]();
        x_200 = x_195["push"](RT["poet/expander::expand"](x_203, x_191));
      } else {
        break;
      };
    };
    x_193 = x_195;
    return RT["poet::apply"](RT["poet::object"], RT["poet::interleave"](x_192, x_193));
  });
  RT.__def("poet/expander::expand-record", function(x_204, x_205) {
    let x_206;
    x_206 = Object["keys"](x_204);
    let x_207;
    let x_208;
    x_208 = [];
    let x_209;
    x_209 = x_208;
    let x_210;
    x_210 = Object["values"](x_204)[Symbol["iterator"]]();
    let x_211;
    x_211 = x_210;
    let x_212;
    x_212 = x_211["next"]();
    let x_213;
    x_213 = x_212;
    let x_214;
    for (;;) {
      let x_215;
      x_215 = RT["poet::not"](x_213["done"]);
      if (RT.__truthy(x_215)) {
        let x_216;
        x_216 = x_213["value"];
        let x_217;
        x_217 = x_216;
        x_213 = x_211["next"]();
        x_214 = x_209["push"](RT["poet/expander::expand"](x_217, x_205));
      } else {
        break;
      };
    };
    x_207 = x_209;
    RT["poet::interleave"](x_206, x_207);
    return RT["poet::apply"](RT["poet::record"], RT["poet::interleave"](x_206, x_207));
  });
  RT.__def("poet/expander::expand-def", function(x_218, x_219, x_220) {
    let x_221;
    x_221 = RT["poet/expander/env::bind"](x_219[0], x_220);
    let x_222;
    x_222 = RT["poet::list"](x_218, x_221, RT["poet/expander::expand"](x_219[1], x_220));
    return x_222;
  });
  RT.__def("poet/expander::expand-fn", function(x_223, x_224, x_225) {
    let x_226;
    x_226 = RT["poet/expander/env::extend"](x_225);
    let x_227;
    x_227 = x_224[0];
    let x_228;
    x_228 = x_224[1];
    let x_229;
    let x_230;
    x_230 = [];
    let x_231;
    x_231 = x_230;
    let x_232;
    x_232 = x_227[Symbol["iterator"]]();
    let x_233;
    x_233 = x_232;
    let x_234;
    x_234 = x_233["next"]();
    let x_235;
    x_235 = x_234;
    let x_236;
    for (;;) {
      let x_237;
      x_237 = RT["poet::not"](x_235["done"]);
      if (RT.__truthy(x_237)) {
        let x_238;
        x_238 = x_235["value"];
        let x_239;
        x_239 = x_238;
        x_235 = x_233["next"]();
        x_236 = x_231["push"](RT["poet/expander/env::bind"](x_239, x_226));
      } else {
        break;
      };
    };
    x_229 = x_231;
    let x_240;
    if (RT.__truthy(x_228)) {
      x_240 = RT["poet/expander/env::bind"](x_228, x_226);
    } else {
      x_240 = null;
    };
    return RT["poet::apply"](RT["poet::list"], x_223, x_229, x_240, RT["poet/expander::expand-body"](x_224["slice"](2), x_226));
  });
  RT.__def("poet/expander::expand-let", function(x_241, x_242, x_243) {
    let x_244;
    x_244 = RT["poet/expander/env::extend"](x_243);
    let x_245;
    x_245 = x_242[0][0];
    let x_246;
    x_246 = RT["poet/expander::expand"](x_242[0][1], x_243);
    let x_247;
    x_247 = RT["poet/expander/env::bind"](x_245, x_244);
    return RT["poet::apply"](RT["poet::list"], x_241, [x_247, x_246], RT["poet/expander::expand-body"](x_242["slice"](1), x_244));
  });
  RT.__def("poet/expander::expand-defsyntax", function(x_248, x_249, x_250) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_250)))) {
      throw RT["poet::new"](Error, "defsyntax is only allowed at top level");
    };
    let x_251;
    x_251 = RT["poet/expander/env::resolve"](x_249[0], x_250);
    let x_252;
    x_252 = x_249["slice"](1);
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_251["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet::list"](RT["poet::sym"]("poet/expander/syntax::make-syntax-rules-macro"), x_250["name"], RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_252))));
  });
  RT.__def("poet/expander::expand-defmacro", function(x_253, x_254, x_255) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_255)))) {
      throw RT["poet::new"](Error, "defmacro is only allowed at top level");
    };
    let x_256;
    x_256 = RT["poet/expander/env::resolve"](x_254[0], x_255);
    let x_257;
    x_257 = x_254[1];
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$get-property")], [RT["poet::sym"]("js::RT")], ["__defmacro"]]))], [x_256["name"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$fn")], [Array["prototype"]["concat"]["apply"]([], [])], [null], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet/expander::expand"](x_257, x_255)], [x_255["name"]]]))]]))]]));
  });
  RT.__def("poet/expander::expand-try", function(x_258, x_259, x_260) {
    let x_261;
    x_261 = RT["poet/expander/env::extend"](x_260);
    if (RT.__truthy(x_259[1])) {
      RT["poet/expander/env::bind"](x_259[1], x_261);
    };
    return RT["poet::list"](x_258, RT["poet/expander::expand"](x_259[0], x_260), x_259[1], RT["poet/expander::expand"](x_259[2], x_261), RT["poet/expander::expand"](x_259[3], x_260));
  });
})(RT);// begin poet/expander/env
(function init(RT) {
RT.__import('poet/expander/env', 'poet', null);
if (RT.__modules) { RT.__modules['poet/expander/env'].ready = true; }

  RT.__def("poet/expander/env::next-tag-id", 1);
  RT.__def("poet/expander/env::uids", RT["poet::new"](Map));
  RT.__def("poet/expander/env::tag-metadata", RT["poet::new"](Map));
  RT.__def("poet/expander/env::env-cache", RT["poet::new"](Map));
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
        x_9 = [];
        let x_10;
        x_10 = x_9;
        let x_11;
        x_11 = x_6[Symbol["iterator"]]();
        let x_12;
        x_12 = x_11;
        let x_13;
        x_13 = x_12["next"]();
        let x_14;
        x_14 = x_13;
        let x_15;
        for (;;) {
          let x_16;
          x_16 = RT["poet::not"](x_14["done"]);
          if (RT.__truthy(x_16)) {
            let x_17;
            x_17 = x_14["value"];
            let x_18;
            x_18 = x_17;
            x_14 = x_12["next"]();
            x_15 = x_10["push"](RT["poet/expander/env::apply-tag"](x_18, x_7));
          } else {
            break;
          };
        };
        x_8 = x_10;
        return RT["poet::apply"](RT["poet::list"], x_8);
      } else {
        if (RT.__truthy(RT["poet::array?"](x_6))) {
          let x_19;
          x_19 = [];
          let x_20;
          x_20 = x_19;
          let x_21;
          x_21 = x_6[Symbol["iterator"]]();
          let x_22;
          x_22 = x_21;
          let x_23;
          x_23 = x_22["next"]();
          let x_24;
          x_24 = x_23;
          let x_25;
          for (;;) {
            let x_26;
            x_26 = RT["poet::not"](x_24["done"]);
            if (RT.__truthy(x_26)) {
              let x_27;
              x_27 = x_24["value"];
              let x_28;
              x_28 = x_27;
              x_24 = x_22["next"]();
              x_25 = x_20["push"](RT["poet/expander/env::apply-tag"](x_28, x_7));
            } else {
              break;
            };
          };
          return x_20;
        } else {
          return x_6;
        };
      };
    };
  });
  RT.__def("poet/expander/env::apply-tag*", function(x_29, x_30) {
    let x_31;
    x_31 = RT["poet/expander/env::get-tags"](x_29);
    let x_32;
    x_32 = x_31["slice"]();
    let x_33;
    x_33 = x_31[RT["poet::dec"](x_31["length"])];
    let x_34;
    x_34 = RT["poet::sym"](x_29["name"]);
    if (RT.__truthy(RT["poet::="](x_30, x_33))) {
      x_32["pop"]();
    } else {
      x_32["push"](x_30);
    };
    RT["poet/expander/env::set-tags"](x_34, x_32);
    return x_34;
  });
  RT.__def("poet/expander/env::top-level?", function(x_35) {
    return RT["poet::="](x_35["parent"], null);
  });
  RT.__def("poet/expander/env::bind", function(x_36, x_37) {
    let x_38;
    x_38 = RT["poet/expander/env::reify"](x_36);
    let x_39;
    if (RT.__truthy(RT["poet/expander/env::top-level?"](x_37))) {
      x_39 = RT["poet/expander/env::qualify"](x_38, x_37);
    } else {
      x_39 = x_38;
    };
    x_37["bindings"]["set"](x_38["name"], x_39);
    return x_39;
  });
  RT.__def("poet/expander/env::qualified?", function(x_40) {
    let x_41;
    x_41 = x_40["name"]["split"]("::");
    return RT["poet::>"](x_41["length"], 1);
  });
  RT.__def("poet/expander/env::qualify", function(x_42, x_43) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_42))) {
      return x_42;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_43["name"], "::", x_42["name"]));
    };
  });
  RT.__def("poet/expander/env::clear-all!", function() {
    RT["poet/expander/env::tag-metadata"]["clear"]();
    RT["poet/expander/env::uids"]["clear"]();
    return RT["poet/expander/env::env-cache"]["clear"]();
  });
  RT.__def("poet/expander/env::get-tags", function(x_44) {
    let x_45;
    x_45 = RT["poet/expander/env::tag-metadata"]["get"](x_44);
    if (RT.__truthy(x_45)) {
      return x_45;
    } else {
      return [];
    };
  });
  RT.__def("poet/expander/env::set-tags", function(x_46, x_47) {
    return RT["poet/expander/env::tag-metadata"]["set"](x_46, x_47);
  });
  RT.__def("poet/expander/env::with-tags", function(x_48, x_49) {
    let x_50;
    x_50 = RT["poet::sym"](x_48["name"]);
    RT["poet/expander/env::set-tag-metadata"](x_50, x_49);
    return x_48;
  });
  RT.__def("poet/expander/env::make-tag", function(x_51) {
    let x_52;
    RT["poet/expander/env::next-tag-id"] = RT["poet::inc"](RT["poet/expander/env::next-tag-id"]);
    x_52 = RT["poet/expander/env::next-tag-id"];
    return RT["poet/expander/env::lexical-tag"](x_51, x_52);
  });
  RT.__def("poet/expander/env::tags-to-uid", function(x_53) {
    if (RT.__truthy(RT["poet::="](0, x_53["length"]))) {
      return "";
    } else {
      return RT["poet/expander/env::tags-to-uid*"](x_53);
    };
  });
  RT.__def("poet/expander/env::tags-to-uid*", function(x_54) {
    let x_55;
    let x_56;
    x_56 = function(x_57) {
      return x_57["id"];
    };
    x_55 = x_54["map"](x_56)["join"](".");
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::uids"]["has"](x_55)))) {
      RT["poet/expander/env::uids"]["set"](x_55, RT["poet::str"]("__g", RT["poet/expander/env::uids"]["size"]["toString"](16)));
    };
    return RT["poet/expander/env::uids"]["get"](x_55);
  });
  RT.__def("poet/expander/env::reify", function(x_58) {
    return RT["poet/expander/env::reify*"](x_58, RT["poet/expander/env::get-tags"](x_58));
  });
  RT.__def("poet/expander/env::reify*", function(x_59, x_60) {
    if (RT.__truthy(RT["poet::="](0, x_60["length"]))) {
      return x_59;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_59["name"], RT["poet/expander/env::tags-to-uid"](x_60)));
    };
  });
  RT.__def("poet/expander/env::make-lexical-env", function(x_61) {
    return RT["poet/expander/env::lexical-env"](x_61, RT["poet::new"](Map), null);
  });
  RT.__def("poet/expander/env::extend", function(x_62) {
    return RT["poet/expander/env::lexical-env"](x_62["name"], RT["poet::new"](Map), x_62);
  });
  RT.__def("poet/expander/env::make-lexical-env-from-module", function(...x_63) {
    let x_64;
    x_64 = false;
    let x_65;
    x_65 = null;
    let x_66;
    x_66 = x_63;
    if (RT.__truthy(RT["poet::not"](x_64))) {
      if (RT.__truthy(RT["poet::instance?"](x_66, Array))) {
        if (RT.__truthy(RT["poet::=="](x_66["length"], 1))) {
          let x_67;
          x_67 = x_66[0];
          x_64 = true;
          if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::env-cache"]["has"](x_67)))) {
            RT["poet/expander/env::env-cache"]["set"](x_67, RT["poet/expander/env::make-lexical-env-from-module*"](x_67));
          };
          x_65 = RT["poet/expander/env::env-cache"]["get"](x_67);
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_64))) {
      let x_68;
      x_68 = x_66;
      x_64 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_68, "` among\n", "[[module-name]]"));
    };
    return x_65;
  });
  RT.__def("poet/expander/env::make-lexical-env-from-module*", function(x_69) {
    let x_70;
    x_70 = RT["__retrieve_module"](x_69);
    let x_71;
    x_71 = RT["poet/expander/env::make-lexical-env"](x_69);
    let x_72;
    x_72 = [];
    let x_73;
    x_73 = x_72;
    let x_74;
    x_74 = x_70["imports"]["values"]()[Symbol["iterator"]]();
    let x_75;
    x_75 = x_74;
    let x_76;
    x_76 = x_75["next"]();
    let x_77;
    x_77 = x_76;
    let x_78;
    for (;;) {
      let x_79;
      x_79 = RT["poet::not"](x_77["done"]);
      if (RT.__truthy(x_79)) {
        let x_80;
        x_80 = x_77["value"];
        let x_81;
        x_81 = x_80;
        x_77 = x_75["next"]();
        let x_82;
        let x_83;
        if (RT.__truthy(x_81["prefix"])) {
          x_83 = RT["poet::str"](x_81["prefix"], "/");
        } else {
          x_83 = "";
        };
        let x_84;
        x_84 = RT["__retrieve_module"](x_81["name"]);
        let x_85;
        x_85 = [];
        let x_86;
        x_86 = x_85;
        let x_87;
        x_87 = x_84["definitions"][Symbol["iterator"]]();
        let x_88;
        x_88 = x_87;
        let x_89;
        x_89 = x_88["next"]();
        let x_90;
        x_90 = x_89;
        let x_91;
        for (;;) {
          let x_92;
          x_92 = RT["poet::not"](x_90["done"]);
          if (RT.__truthy(x_92)) {
            let x_93;
            x_93 = x_90["value"];
            let x_94;
            x_94 = x_93;
            x_90 = x_88["next"]();
            let x_95;
            let x_96;
            x_96 = x_94;
            let x_97;
            x_97 = false;
            let x_98;
            let x_99;
            x_99 = x_81["only"];
            if (RT.__truthy(x_99)) {
              x_98 = RT["poet::not"](x_81["only"]["has"](x_94));
            } else {
              x_98 = x_99;
            };
            if (RT.__truthy(x_98)) {
              x_97 = true;
            };
            let x_100;
            let x_101;
            x_101 = x_81["exclude"];
            if (RT.__truthy(x_101)) {
              x_100 = x_81["exclude"]["has"](x_94);
            } else {
              x_100 = x_101;
            };
            if (RT.__truthy(x_100)) {
              x_97 = true;
            };
            let x_102;
            let x_103;
            x_103 = x_81["rename"];
            if (RT.__truthy(x_103)) {
              x_102 = x_81["rename"]["has"](x_94);
            } else {
              x_102 = x_103;
            };
            if (RT.__truthy(x_102)) {
              x_96 = x_81["rename"]["get"](x_94);
            };
            if (RT.__truthy(RT["poet::not"](x_97))) {
              let x_104;
              x_104 = RT["poet::sym"](RT["poet::str"](x_84["name"], "::", x_94));
              let x_105;
              x_105 = RT["poet::str"](x_83, x_96);
              x_95 = x_71["bindings"]["set"](x_105, x_104);
            } else {
              x_95 = null;
            };
            x_91 = x_86["push"](x_95);
          } else {
            break;
          };
        };
        x_82 = x_86;
        x_78 = x_73["push"](x_82);
      } else {
        break;
      };
    };
    let x_106;
    x_106 = [];
    let x_107;
    x_107 = x_106;
    let x_108;
    x_108 = x_70["definitions"][Symbol["iterator"]]();
    let x_109;
    x_109 = x_108;
    let x_110;
    x_110 = x_109["next"]();
    let x_111;
    x_111 = x_110;
    let x_112;
    for (;;) {
      let x_113;
      x_113 = RT["poet::not"](x_111["done"]);
      if (RT.__truthy(x_113)) {
        let x_114;
        x_114 = x_111["value"];
        let x_115;
        x_115 = x_114;
        x_111 = x_109["next"]();
        let x_116;
        let x_117;
        x_117 = RT["poet::sym"](RT["poet::str"](x_69, "::", x_115));
        x_116 = x_71["bindings"]["set"](x_115, x_117);
        x_112 = x_107["push"](x_116);
      } else {
        break;
      };
    };
    return x_71;
  });
  RT.__def("poet/expander/env::get-binding", function(x_118, x_119) {
    if (RT.__truthy(x_119["bindings"]["has"](x_118))) {
      return x_119["bindings"]["get"](x_118);
    } else {
      if (RT.__truthy(x_119["parent"])) {
        return RT["poet/expander/env::get-binding"](x_118, x_119["parent"]);
      } else {
        return null;
      };
    };
  });
  RT.__def("poet/expander/env::resolve", function(x_120, x_121) {
    if (RT.__truthy(RT["poet::void?"](x_121))) {
      throw RT["poet::new"](Error, "resolve called with void env");
    };
    return RT["poet/expander/env::resolve*"](x_120, RT["poet/expander/env::get-tags"](x_120), x_121);
  });
  RT.__def("poet/expander/env::resolve*", function(x_122, x_123, x_124) {
    let x_125;
    x_125 = RT["poet/expander/env::reify*"](x_122, x_123);
    let x_126;
    x_126 = x_125;
    let x_127;
    x_127 = RT["poet/expander/env::get-binding"](x_126["name"], x_124);
    let x_128;
    x_128 = x_127;
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_122))) {
      return x_122;
    } else {
      if (RT.__truthy(x_128)) {
        return x_128;
      } else {
        if (RT.__truthy(RT["poet::>"](x_123["length"], 0))) {
          let x_129;
          x_129 = RT["poet::dup"](x_123);
          let x_130;
          x_130 = x_129;
          let x_131;
          x_131 = x_130["pop"]();
          let x_132;
          x_132 = x_131;
          return RT["poet/expander/env::resolve*"](x_122, x_130, x_132["env"]);
        } else {
          return RT["poet/expander/env::qualify"](x_122, x_124);
        };
      };
    };
  });
})(RT);// begin poet/expander/syntax
(function init(RT) {
RT.__import('poet/expander/syntax', 'poet', null);
RT.__import('poet/expander/syntax', 'poet/expander/env', null);
if (RT.__modules) { RT.__modules['poet/expander/syntax'].ready = true; }

  RT.__def("poet/expander/syntax::parse-var", function(x_1) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_1))) {
      throw RT["poet::new"](Error, "cannot use qualified name as pattern variable");
    };
    let x_2;
    x_2 = x_1["name"]["split"](":");
    if (RT.__truthy(RT["poet::>"](x_2["length"], 2))) {
      throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_1, ". pattern variables must contain at most one colon"));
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
    x_11 = [];
    let x_12;
    x_12 = x_11;
    let x_13;
    x_13 = x_8["keys"]()[Symbol["iterator"]]();
    let x_14;
    x_14 = x_13;
    let x_15;
    x_15 = x_14["next"]();
    let x_16;
    x_16 = x_15;
    let x_17;
    for (;;) {
      let x_18;
      x_18 = RT["poet::not"](x_16["done"]);
      if (RT.__truthy(x_18)) {
        let x_19;
        x_19 = x_16["value"];
        let x_20;
        x_20 = x_19;
        x_16 = x_14["next"]();
        let x_21;
        if (RT.__truthy(RT["poet::not"](x_9["has"](x_20)))) {
          x_21 = x_10["add"](x_20);
        } else {
          x_21 = null;
        };
        x_17 = x_12["push"](x_21);
      } else {
        break;
      };
    };
    return x_10;
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-macro", function(x_22, x_23) {
    let x_24;
    x_24 = RT["poet/expander/env::make-lexical-env-from-module"](x_22);
    let x_25;
    x_25 = RT["poet/expander/syntax::make-syntax-rules-transformer"](x_23, x_24);
    return function(x_26, x_27) {
      let x_28;
      x_28 = RT["poet/expander/env::make-lexical-env-from-module"](x_22);
      let x_29;
      x_29 = RT["poet/expander/env::make-tag"](x_28);
      let x_30;
      x_30 = RT["poet/expander/env::apply-tag"](x_26, x_29);
      let x_31;
      x_31 = x_25(x_30, RT["poet/expander/syntax::env"]);
      let x_32;
      x_32 = RT["poet/expander/env::apply-tag"](x_31, x_29);
      return x_32;
    };
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer", function(x_33, x_34) {
    let x_35;
    x_35 = [];
    let x_36;
    x_36 = [];
    let x_37;
    x_37 = [];
    let x_38;
    x_38 = x_37;
    let x_39;
    x_39 = RT["poet::range"](0, x_33["length"], 2)[Symbol["iterator"]]();
    let x_40;
    x_40 = x_39;
    let x_41;
    x_41 = x_40["next"]();
    let x_42;
    x_42 = x_41;
    let x_43;
    for (;;) {
      let x_44;
      x_44 = RT["poet::not"](x_42["done"]);
      if (RT.__truthy(x_44)) {
        let x_45;
        x_45 = x_42["value"];
        let x_46;
        x_46 = x_45;
        x_42 = x_40["next"]();
        let x_47;
        x_35["push"](x_33[x_46]);
        x_47 = x_36["push"](x_33[RT["poet::inc"](x_46)]);
        x_43 = x_38["push"](x_47);
      } else {
        break;
      };
    };
    return RT["poet/expander/syntax::make-syntax-rules-transformer*"](x_35, x_36, x_34);
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer*", function(x_48, x_49, x_50) {
    let x_51;
    let x_52;
    x_52 = [];
    let x_53;
    x_53 = x_52;
    let x_54;
    x_54 = x_48[Symbol["iterator"]]();
    let x_55;
    x_55 = x_54;
    let x_56;
    x_56 = x_55["next"]();
    let x_57;
    x_57 = x_56;
    let x_58;
    for (;;) {
      let x_59;
      x_59 = RT["poet::not"](x_57["done"]);
      if (RT.__truthy(x_59)) {
        let x_60;
        x_60 = x_57["value"];
        let x_61;
        x_61 = x_60;
        x_57 = x_55["next"]();
        x_58 = x_53["push"](RT["poet/expander/syntax::compile-top-level-pattern"](x_61, x_50));
      } else {
        break;
      };
    };
    x_51 = x_53;
    let x_62;
    let x_63;
    x_63 = [];
    let x_64;
    x_64 = x_63;
    let x_65;
    x_65 = RT["poet::range"](x_51["length"])[Symbol["iterator"]]();
    let x_66;
    x_66 = x_65;
    let x_67;
    x_67 = x_66["next"]();
    let x_68;
    x_68 = x_67;
    let x_69;
    for (;;) {
      let x_70;
      x_70 = RT["poet::not"](x_68["done"]);
      if (RT.__truthy(x_70)) {
        let x_71;
        x_71 = x_68["value"];
        let x_72;
        x_72 = x_71;
        x_68 = x_66["next"]();
        let x_73;
        let x_74;
        x_74 = x_51[x_72];
        let x_75;
        x_75 = x_74;
        let x_76;
        x_76 = x_49[x_72];
        let x_77;
        x_77 = x_76;
        x_73 = RT["poet/expander/syntax::compile-template"](x_77, x_75[1], RT["poet::new"](Set), 0);
        x_69 = x_64["push"](x_73);
      } else {
        break;
      };
    };
    x_62 = x_64;
    let x_78;
    x_78 = function(x_79, x_80, x_81) {
      if (RT.__truthy(RT["poet::>="](x_81, x_51["length"]))) {
        let x_82;
        let x_83;
        x_83 = [];
        let x_84;
        x_84 = x_83;
        let x_85;
        x_85 = x_51[Symbol["iterator"]]();
        let x_86;
        x_86 = x_85;
        let x_87;
        x_87 = x_86["next"]();
        let x_88;
        x_88 = x_87;
        let x_89;
        for (;;) {
          let x_90;
          x_90 = RT["poet::not"](x_88["done"]);
          if (RT.__truthy(x_90)) {
            let x_91;
            x_91 = x_88["value"];
            let x_92;
            x_92 = x_91;
            x_88 = x_86["next"]();
            x_89 = x_84["push"](x_92[0]);
          } else {
            break;
          };
        };
        x_82 = x_84;
        throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input ", RT["poet::pr-str"](x_79), " among ", x_82));
      };
      x_80["clear"]();
      if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_51[x_81][0], RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_79)), x_80, 0))) {
        return RT["poet/expander/syntax::hydrate-template"](x_62[x_81], x_80, 0, x_50);
      } else {
        return x_78(x_79, x_80, RT["poet::inc"](x_81));
      };
    };
    return function(x_93) {
      return x_78(x_93, RT["poet::new"](Map), 0);
    };
  });
  RT.__def("poet/expander/syntax::compile-top-level-pattern", function(x_94, x_95) {
    let x_96;
    x_96 = RT["poet::new"](Map);
    let x_97;
    x_97 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_94)), x_96, 0, x_95);
    return [x_97, x_96];
  });
  RT.__def("poet/expander/syntax::compile-pattern", function(x_98, x_99, x_100, x_101) {
    if (RT.__truthy(RT["poet::list?"](x_98))) {
      let x_102;
      x_102 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], x_98), x_99, x_100, x_101);
      return [RT["poet::keyword"]("list"), x_102];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_98))) {
        let x_103;
        x_103 = RT["poet/expander/syntax::compile-seq-pattern"](x_98, x_99, x_100, x_101);
        return [RT["poet::keyword"]("array"), x_103];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_98))) {
          let x_104;
          x_104 = RT["poet/expander/syntax::parse-var"](x_98);
          let x_105;
          x_105 = x_104;
          let x_106;
          x_106 = x_105[0];
          let x_107;
          x_107 = x_106;
          let x_108;
          x_108 = x_105[1];
          let x_109;
          x_109 = x_108;
          if (RT.__truthy(x_99["has"](x_107))) {
            throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern: ", x_98["name"], " occurs more than once."));
          };
          x_99["set"](x_107, x_100);
          if (RT.__truthy(x_109)) {
            let x_110;
            x_110 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_109), x_101);
            let x_111;
            x_111 = x_110;
            if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::qualified?"](x_111)))) {
              throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve predicate ", RT["poet/expander/syntax::resolved"]));
            };
            let x_112;
            x_112 = x_111["name"];
            let x_113;
            x_113 = [RT["poet::keyword"]("var"), x_107];
            return [RT["poet::keyword"]("query"), x_112, x_113];
          } else {
            return [RT["poet::keyword"]("var"), x_107];
          };
        } else {
          return [RT["poet::keyword"]("lit"), x_98];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-pattern", function(x_114, x_115, x_116, x_117) {
    let x_118;
    x_118 = [];
    let x_119;
    x_119 = 0;
    let x_120;
    for (;;) {
      let x_121;
      x_121 = RT["poet::<"](x_119, x_114["length"]);
      if (RT.__truthy(x_121)) {
        let x_122;
        x_122 = x_114[x_119];
        let x_123;
        x_123 = x_114[RT["poet::inc"](x_119)];
        x_119 = RT["poet::inc"](x_119);
        if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_123))) {
          let x_124;
          x_124 = RT["poet/expander/syntax::make-set-of-current-bindings"](x_115);
          let x_125;
          x_125 = x_124;
          let x_126;
          x_126 = RT["poet/expander/syntax::compile-pattern"](x_122, x_115, RT["poet::inc"](x_116), x_117);
          let x_127;
          x_127 = x_126;
          let x_128;
          x_128 = RT["poet/expander/syntax::get-free-bindings"](x_115, x_125);
          let x_129;
          x_129 = x_128;
          x_119 = RT["poet::inc"](x_119);
          x_120 = x_118["push"]([RT["poet::keyword"]("many"), x_127, x_129]);
        } else {
          x_120 = x_118["push"](RT["poet/expander/syntax::compile-pattern"](x_122, x_115, x_116, x_117));
        };
      } else {
        break;
      };
    };
    return [RT["poet::keyword"]("seq"), x_118];
  });
  RT.__def("poet/expander/syntax::try-pattern", function(x_130, x_131, x_132, x_133) {
    let x_134;
    x_134 = x_130[0];
    let x_135;
    x_135 = x_134;
    if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("query")))) {
      let x_136;
      x_136 = RT[x_130[1]];
      let x_137;
      x_137 = x_136;
      if (RT.__truthy(x_137(x_131))) {
        return RT["poet/expander/syntax::try-pattern"](x_130[2], x_131, x_132, x_133);
      } else {
        return null;
      };
    } else {
      if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("lit")))) {
        return RT["poet::="](x_131, x_130[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("var")))) {
          if (RT.__truthy(RT["poet::="](x_133, 0))) {
            return x_132["set"](x_130[1], RT["poet::record"](RT["poet::keyword"]("value"), x_131));
          } else {
            if (RT.__truthy(RT["poet::not"](x_132["has"](x_130[1])))) {
              x_132["set"](x_130[1], []);
            };
            return x_132["get"](x_130[1])["push"](RT["poet::record"](RT["poet::keyword"]("value"), x_131));
          };
        } else {
          if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("list")))) {
            let x_138;
            x_138 = RT["poet::list?"](x_131);
            if (RT.__truthy(x_138)) {
              return RT["poet/expander/syntax::try-pattern"](x_130[1], RT["poet::apply"](RT["poet::array"], x_131), x_132, x_133);
            } else {
              return x_138;
            };
          } else {
            if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("array")))) {
              let x_139;
              x_139 = RT["poet::array?"](x_131);
              if (RT.__truthy(x_139)) {
                return RT["poet/expander/syntax::try-pattern"](x_130[1], x_131, x_132, x_133);
              } else {
                return x_139;
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_135, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::try-seq-pattern"](x_130[1], x_131, x_132, x_133, 0, 0);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fall through in try-pattern on ", x_130));
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-seq-pattern", function(x_140, x_141, x_142, x_143, x_144, x_145) {
    if (RT.__truthy(RT["poet::="](x_144, x_140["length"]))) {
      return RT["poet::="](x_145, x_141["length"]);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("many"), x_140[x_144][0]))) {
        let x_146;
        x_146 = RT["poet/expander/syntax::try-many-pattern"](x_140[x_144], x_141, x_142, x_143, x_144, x_145);
        return RT["poet/expander/syntax::try-seq-pattern"](x_140, x_141, x_142, x_143, RT["poet::inc"](x_144), x_146);
      } else {
        if (RT.__truthy(RT["poet::>="](x_145, x_141["length"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_140[x_144], x_141[x_145], x_142, x_143))) {
            return RT["poet/expander/syntax::try-seq-pattern"](x_140, x_141, x_142, x_143, RT["poet::inc"](x_144), RT["poet::inc"](x_145));
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-many-pattern", function(x_147, x_148, x_149, x_150, x_151, x_152) {
    let x_153;
    x_153 = x_147[1];
    let x_154;
    x_154 = x_147[2];
    let x_155;
    x_155 = [];
    let x_156;
    x_156 = x_155;
    let x_157;
    x_157 = x_154[Symbol["iterator"]]();
    let x_158;
    x_158 = x_157;
    let x_159;
    x_159 = x_158["next"]();
    let x_160;
    x_160 = x_159;
    let x_161;
    for (;;) {
      let x_162;
      x_162 = RT["poet::not"](x_160["done"]);
      if (RT.__truthy(x_162)) {
        let x_163;
        x_163 = x_160["value"];
        let x_164;
        x_164 = x_163;
        x_160 = x_158["next"]();
        x_161 = x_156["push"](x_149["set"](x_164, []));
      } else {
        break;
      };
    };
    return RT["poet/expander/syntax::try-many-pattern*"](x_153, x_148, x_149, x_150, x_151, x_152);
  });
  RT.__def("poet/expander/syntax::try-many-pattern*", function(x_165, x_166, x_167, x_168, x_169, x_170) {
    let x_171;
    let x_172;
    x_172 = RT["poet::<"](x_170, x_166["length"]);
    if (RT.__truthy(x_172)) {
      x_171 = RT["poet/expander/syntax::try-pattern"](x_165, x_166[x_170], x_167, RT["poet::inc"](x_168));
    } else {
      x_171 = x_172;
    };
    if (RT.__truthy(x_171)) {
      return RT["poet/expander/syntax::try-many-pattern*"](x_165, x_166, x_167, x_168, x_169, RT["poet::inc"](x_170));
    } else {
      return x_170;
    };
  });
  RT.__def("poet/expander/syntax::hydrate-template", function(x_173, x_174, x_175, x_176) {
    let x_177;
    x_177 = x_173[0];
    if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("var")))) {
      let x_178;
      x_178 = x_174["get"](x_173[1]);
      let x_179;
      x_179 = x_178;
      if (RT.__truthy(RT["poet::array?"](x_179))) {
        return x_179[x_175]["value"];
      } else {
        return x_179["value"];
      };
    } else {
      if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("sym")))) {
        return RT["poet::sym"](x_173[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("lit")))) {
          return x_173[1];
        } else {
          if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("list")))) {
            return RT["poet::apply"](RT["poet::list"], RT["poet/expander/syntax::hydrate-template"](x_173[1], x_174, x_175, x_176));
          } else {
            if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("array")))) {
              return RT["poet/expander/syntax::hydrate-template"](x_173[1], x_174, x_175, x_176);
            } else {
              if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::hydrate-seq-template"](x_173[1], x_174, x_175, x_176);
              } else {
                if (RT.__truthy(RT["poet::="](x_177, RT["poet::keyword"]("modify")))) {
                  let x_180;
                  x_180 = RT["poet/expander/syntax::hydrate-template"](x_173[2], x_174, x_175, x_176);
                  let x_181;
                  x_181 = x_180;
                  let x_182;
                  x_182 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_173[1]), x_176);
                  let x_183;
                  x_183 = x_182;
                  let x_184;
                  x_184 = RT[x_183["name"]];
                  let x_185;
                  x_185 = x_184;
                  return x_185(x_181);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("no opcode matched in hydrate-template: ", x_173[0]));
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::hydrate-seq-template", function(x_186, x_187, x_188, x_189) {
    let x_190;
    x_190 = [];
    let x_191;
    x_191 = [];
    let x_192;
    x_192 = x_191;
    let x_193;
    x_193 = x_186[Symbol["iterator"]]();
    let x_194;
    x_194 = x_193;
    let x_195;
    x_195 = x_194["next"]();
    let x_196;
    x_196 = x_195;
    let x_197;
    for (;;) {
      let x_198;
      x_198 = RT["poet::not"](x_196["done"]);
      if (RT.__truthy(x_198)) {
        let x_199;
        x_199 = x_196["value"];
        let x_200;
        x_200 = x_199;
        x_196 = x_194["next"]();
        let x_201;
        if (RT.__truthy(RT["poet::="](x_200[0], RT["poet::keyword"]("many")))) {
          let x_202;
          x_202 = RT["poet/expander/syntax::validate-bindings"](x_200[2], x_187);
          let x_203;
          x_203 = x_202;
          let x_204;
          x_204 = [];
          let x_205;
          x_205 = x_204;
          let x_206;
          x_206 = RT["poet::range"](x_203)[Symbol["iterator"]]();
          let x_207;
          x_207 = x_206;
          let x_208;
          x_208 = x_207["next"]();
          let x_209;
          x_209 = x_208;
          let x_210;
          for (;;) {
            let x_211;
            x_211 = RT["poet::not"](x_209["done"]);
            if (RT.__truthy(x_211)) {
              let x_212;
              x_212 = x_209["value"];
              let x_213;
              x_213 = x_212;
              x_209 = x_207["next"]();
              x_210 = x_205["push"](x_190["push"](RT["poet/expander/syntax::hydrate-template"](x_200[1], x_187, x_213, x_189)));
            } else {
              break;
            };
          };
          x_201 = x_205;
        } else {
          x_201 = x_190["push"](RT["poet/expander/syntax::hydrate-template"](x_200, x_187, x_188, x_189));
        };
        x_197 = x_192["push"](x_201);
      } else {
        break;
      };
    };
    return x_190;
  });
  RT.__def("poet/expander/syntax::compile-template", function(x_214, x_215, x_216, x_217) {
    if (RT.__truthy(RT["poet::list?"](x_214))) {
      let x_218;
      x_218 = RT["poet/expander/syntax::compile-seq-template"](RT["poet::apply"](RT["poet::array"], x_214), x_215, x_216, x_217);
      return [RT["poet::keyword"]("list"), x_218];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_214))) {
        let x_219;
        x_219 = RT["poet/expander/syntax::compile-seq-template"](x_214, x_215, x_216, x_217);
        return [RT["poet::keyword"]("array"), x_219];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_214))) {
          return RT["poet/expander/syntax::compile-sym-template"](x_214, x_215, x_216, x_217);
        } else {
          return [RT["poet::keyword"]("lit"), x_214];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::parse-template-var", function(x_220) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_220))) {
      let x_221;
      x_221 = x_220["name"];
      return [x_221, null];
    } else {
      let x_222;
      x_222 = x_220["name"]["split"](":");
      if (RT.__truthy(RT["poet::>"](x_222["length"], 2))) {
        throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_220, ". pattern variables must contain at most one colon"));
      } else {
        let x_223;
        x_223 = x_222[0];
        let x_224;
        let x_225;
        x_225 = x_222[1];
        if (RT.__truthy(x_225)) {
          x_224 = x_225;
        } else {
          x_224 = null;
        };
        return [x_223, x_224];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-sym-template", function(x_226, x_227, x_228, x_229) {
    let x_230;
    x_230 = RT["poet/expander/syntax::parse-template-var"](x_226);
    let x_231;
    x_231 = x_230[0];
    let x_232;
    x_232 = x_230[1];
    let x_233;
    x_233 = x_227["has"](x_231);
    let x_234;
    let x_235;
    x_235 = x_232;
    if (RT.__truthy(x_235)) {
      x_234 = RT["poet::not"](x_233);
    } else {
      x_234 = x_235;
    };
    if (RT.__truthy(x_234)) {
      throw RT["poet::new"](Error, RT["poet::str"]("modifiers can only be used on bound variables but ", x_231, " in ", x_226, " is unbound"));
    };
    if (RT.__truthy(x_233)) {
      x_228["add"](x_231);
    };
    if (RT.__truthy(x_232)) {
      let x_236;
      x_236 = [RT["poet::keyword"]("var"), x_231];
      return [RT["poet::keyword"]("modify"), x_232, x_236];
    } else {
      if (RT.__truthy(x_233)) {
        return [RT["poet::keyword"]("var"), x_231];
      } else {
        return [RT["poet::keyword"]("sym"), x_231];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-template", function(x_237, x_238, x_239, x_240) {
    let x_241;
    x_241 = [];
    let x_242;
    x_242 = 0;
    let x_243;
    for (;;) {
      let x_244;
      x_244 = RT["poet::<"](x_242, x_237["length"]);
      if (RT.__truthy(x_244)) {
        let x_245;
        x_245 = x_237[x_242];
        let x_246;
        x_246 = x_237[RT["poet::inc"](x_242)];
        x_242 = RT["poet::inc"](x_242);
        if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_246))) {
          let x_247;
          x_247 = RT["poet::new"](Set);
          let x_248;
          x_248 = RT["poet/expander/syntax::compile-template"](x_245, x_238, x_247, RT["poet::inc"](x_240));
          x_241["push"]([RT["poet::keyword"]("many"), x_248, x_247]);
          x_242 = RT["poet::inc"](x_242);
          x_243 = x_242;
        } else {
          x_243 = x_241["push"](RT["poet/expander/syntax::compile-template"](x_245, x_238, x_239, RT["poet::inc"](x_240)));
        };
      } else {
        break;
      };
    };
    return [RT["poet::keyword"]("seq"), x_241];
  });
  RT.__def("poet/expander/syntax::validate-bindings", function(x_249, x_250) {
    let x_251;
    x_251 = false;
    let x_252;
    x_252 = -1;
    let x_253;
    x_253 = [];
    let x_254;
    x_254 = x_253;
    let x_255;
    x_255 = x_249[Symbol["iterator"]]();
    let x_256;
    x_256 = x_255;
    let x_257;
    x_257 = x_256["next"]();
    let x_258;
    x_258 = x_257;
    let x_259;
    for (;;) {
      let x_260;
      x_260 = RT["poet::not"](x_258["done"]);
      if (RT.__truthy(x_260)) {
        let x_261;
        x_261 = x_258["value"];
        let x_262;
        x_262 = x_261;
        x_258 = x_256["next"]();
        let x_263;
        let x_264;
        x_264 = x_250["get"](x_262);
        if (RT.__truthy(RT["poet::array?"](x_264))) {
          if (RT.__truthy(RT["poet::not"](x_251))) {
            x_251 = true;
            x_252 = x_264["length"];
            x_263 = x_252;
          } else {
            if (RT.__truthy(RT["poet::not="](x_264["length"], x_252))) {
              throw RT["poet::new"](Error, "invalid binding");
            } else {
              x_263 = null;
            };
          };
        } else {
          x_263 = null;
        };
        x_259 = x_254["push"](x_263);
      } else {
        break;
      };
    };
    return x_252;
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
    return RT["poet::="](x_4[(RT["poet::len"](x_4) - 2)], RT["poet::keyword"](""));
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
    x_16 = [];
    let x_17;
    x_17 = x_14[Symbol["iterator"]]();
    let x_18;
    x_18 = x_17["next"]();
    let x_19;
    for (;;) {
      let x_20;
      x_20 = RT["poet::not"](x_18["done"]);
      if (RT.__truthy(x_20)) {
        let x_21;
        x_21 = x_18["value"];
        x_18 = x_17["next"]();
        let x_22;
        let x_23;
        let x_24;
        x_24 = RT["poet::="](x_21["type"], RT["poet::keyword"]("bind"));
        if (RT.__truthy(x_24)) {
          x_23 = x_24;
        } else {
          let x_25;
          x_25 = RT["poet::="](x_21["type"], RT["poet::keyword"]("bind-slice"));
          if (RT.__truthy(x_25)) {
            x_23 = x_25;
          } else {
            x_23 = RT["poet::="](x_21["type"], RT["poet::keyword"]("let"));
          };
        };
        if (RT.__truthy(RT["poet::not"](x_23))) {
          x_15 = true;
          x_22 = x_15;
        } else {
          x_22 = null;
        };
        x_19 = x_16["push"](x_22);
      } else {
        break;
      };
    };
    return x_15;
  });
  RT.__def("poet/match::irrefutable?", function(x_26) {
    return RT["poet::not"](RT["poet/match::refutable?"](x_26));
  });
  RT.__def("poet/match::any?", function(x_27, x_28) {
    let x_29;
    x_29 = false;
    let x_30;
    x_30 = x_28[Symbol["iterator"]]();
    let x_31;
    x_31 = x_30["next"]();
    let x_32;
    for (;;) {
      let x_33;
      let x_34;
      x_34 = RT["poet::not"](x_29);
      if (RT.__truthy(x_34)) {
        x_33 = RT["poet::not"](x_31["done"]);
      } else {
        x_33 = x_34;
      };
      if (RT.__truthy(x_33)) {
        if (RT.__truthy(x_27(x_31["value"]))) {
          x_29 = true;
        };
        x_31 = x_30["next"]();
        x_32 = x_31;
      } else {
        break;
      };
    };
    return x_29;
  });
  RT.__def("poet/match::target-var", RT["poet::sym"]("target"));
  RT.__def("poet/match::success-var", RT["poet::sym"]("success"));
  RT.__def("poet/match::result-var", RT["poet::sym"]("result"));
  RT.__def("poet/match::wrap-success", function(x_35) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("do")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::success-var"]], [true]]))], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::result-var"]], [x_35]]))]]));
  });
  RT.__def("poet/match::wrap-clause", function(x_36) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when-not")], [RT["poet/match::success-var"]], [x_36]]));
  });
  RT.__def("poet/match::wrap-clauses", function(x_37, x_38) {
    let x_39;
    let x_40;
    x_40 = [];
    let x_41;
    x_41 = x_38[Symbol["iterator"]]();
    let x_42;
    x_42 = x_41["next"]();
    let x_43;
    for (;;) {
      let x_44;
      x_44 = RT["poet::not"](x_42["done"]);
      if (RT.__truthy(x_44)) {
        let x_45;
        x_45 = x_42["value"];
        x_42 = x_41["next"]();
        x_43 = x_40["push"](RT["poet/match::wrap-clause"](x_45));
      } else {
        break;
      };
    };
    x_39 = x_40;
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[RT["poet/match::success-var"]], [false], [RT["poet/match::result-var"]], [null], [RT["poet/match::target-var"]], [x_37]])], x_39, [RT["poet/match::result-var"]]]));
  });
  RT.__def("poet/match::lit?", function(x_46) {
    let x_47;
    x_47 = RT["poet::keyword?"](x_46);
    if (RT.__truthy(x_47)) {
      return x_47;
    } else {
      let x_48;
      x_48 = RT["poet::string?"](x_46);
      if (RT.__truthy(x_48)) {
        return x_48;
      } else {
        let x_49;
        x_49 = RT["poet::number?"](x_46);
        if (RT.__truthy(x_49)) {
          return x_49;
        } else {
          let x_50;
          x_50 = RT["poet::bool?"](x_46);
          if (RT.__truthy(x_50)) {
            return x_50;
          } else {
            let x_51;
            x_51 = RT["poet::nil?"](x_46);
            if (RT.__truthy(x_51)) {
              return x_51;
            } else {
              return RT["poet::void?"](x_46);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::quote?", function(x_52) {
    let x_53;
    x_53 = RT["poet::list?"](x_52);
    if (RT.__truthy(x_53)) {
      return RT["poet::="](RT["poet::first"](x_52), RT["poet::sym"]("poet::$$quote"));
    } else {
      return x_53;
    };
  });
  RT.__def("poet/match::compile-pattern", function(x_54, x_55, x_56, x_57) {
    if (RT.__truthy(RT["poet/match::quote?"](x_54))) {
      let x_58;
      x_58 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check="), RT["poet::keyword"]("value"), x_54, RT["poet::keyword"]("target"), x_57, RT["poet::keyword"]("path"), x_55);
      return [x_58];
    } else {
      if (RT.__truthy(RT["poet/match::lit?"](x_54))) {
        let x_59;
        x_59 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check="), RT["poet::keyword"]("value"), x_54, RT["poet::keyword"]("target"), x_57, RT["poet::keyword"]("path"), x_55);
        return [x_59];
      } else {
        if (RT.__truthy(RT["poet/match::predicated-sym?"](x_54))) {
          let x_60;
          x_60 = RT["poet/match::split-predicated-sym"](x_54, x_56);
          return RT["poet/match::acat"]([RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("predicate"), RT["poet::keyword"]("sym"), x_60[1], RT["poet::keyword"]("target"), x_57, RT["poet::keyword"]("path"), x_55)], RT["poet/match::compile-pattern"](x_60[0], x_55, x_56, x_57));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_54))) {
            let x_61;
            x_61 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), x_54, RT["poet::keyword"]("target"), x_57, RT["poet::keyword"]("path"), x_55);
            return [x_61];
          } else {
            if (RT.__truthy(RT["poet/match::variadic-array?"](x_54))) {
              return RT["poet/match::compile-variadic-array"](x_54, x_55, x_56, x_57);
            } else {
              if (RT.__truthy(RT["poet::array?"](x_54))) {
                return RT["poet/match::compile-fixed-length-array"](x_54, x_55, x_56, x_57);
              } else {
                if (RT.__truthy(RT["poet::list?"](x_54))) {
                  return RT["poet/match::compile-list-pattern"](x_54, x_55, x_56, x_57);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in compile-pattern on ", x_54));
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-list-pattern", function(x_62, x_63, x_64, x_65) {
    if (RT.__truthy(RT["poet::sym?"](RT["poet::first"](x_62)))) {
      return RT["poet/match::compile-constructor-pattern"](x_62, x_63, x_64, x_65);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("props"), RT["poet::first"](x_62)))) {
        return RT["poet/match::compile-props-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_62)), x_63, x_64, x_65);
      } else {
        throw RT["poet::new"](Error, RT["poet::str"]("unrecognized match operator ", RT["poet::first"](x_62)));
      };
    };
  });
  RT.__def("poet/match::compile-props-pattern", function(x_66, x_67, x_68, x_69) {
    let x_70;
    x_70 = 0;
    let x_71;
    x_71 = [];
    let x_72;
    for (;;) {
      let x_73;
      x_73 = RT["poet::<"](x_70, RT["poet::len"](x_66));
      if (RT.__truthy(x_73)) {
        let x_74;
        x_74 = x_66[x_70];
        let x_75;
        x_75 = x_66[RT["poet::inc"](x_70)];
        if (RT.__truthy(RT["poet::sym?"](x_74))) {
          x_71["push"](RT["poet/match::compile-pattern"](x_74, Array["prototype"]["concat"]["apply"]([], [x_67, [x_74["name"]]]), x_68, x_69));
          x_70 = RT["poet::inc"](x_70);
          x_72 = x_70;
        } else {
          if (RT.__truthy(RT["poet::keyword?"](x_74))) {
            x_71["push"](RT["poet/match::compile-pattern"](x_75, Array["prototype"]["concat"]["apply"]([], [x_67, [x_74["name"]]]), x_68, x_69));
            x_70 = (x_70 + 2);
            x_72 = x_70;
          } else {
            if (RT.__truthy(RT["poet::string?"](x_74))) {
              x_71["push"](RT["poet/match::compile-pattern"](x_75, Array["prototype"]["concat"]["apply"]([], [x_67, [x_74]]), x_68, x_69));
              x_70 = (x_70 + 2);
              x_72 = x_70;
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("invalid :props arguments ", x_66));
            };
          };
        };
      } else {
        break;
      };
    };
    return RT["poet::apply"](RT["poet/match::acat"], x_71);
  });
  RT.__def("poet/match::compile-variadic-array", function(x_76, x_77, x_78, x_79) {
    let x_80;
    x_80 = RT["poet::len"](x_76);
    let x_81;
    x_81 = (x_80 - 2);
    let x_82;
    x_82 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_79, RT["poet::keyword"]("path"), x_77);
    let x_83;
    x_83 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check>="), RT["poet::keyword"]("value"), x_81, RT["poet::keyword"]("target"), x_79, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_77, [RT["poet::keyword"]("length")]]));
    let x_84;
    let x_85;
    x_85 = [];
    let x_86;
    x_86 = RT["poet::range"](x_81)[Symbol["iterator"]]();
    let x_87;
    x_87 = x_86["next"]();
    let x_88;
    for (;;) {
      let x_89;
      x_89 = RT["poet::not"](x_87["done"]);
      if (RT.__truthy(x_89)) {
        let x_90;
        x_90 = x_87["value"];
        x_87 = x_86["next"]();
        x_88 = x_85["push"](RT["poet/match::compile-pattern"](x_76[x_90], Array["prototype"]["concat"]["apply"]([], [x_77, [x_90]]), x_78, x_79));
      } else {
        break;
      };
    };
    x_84 = x_85;
    let x_91;
    x_91 = RT["poet/match::-gensym"]("slice");
    let x_92;
    let x_93;
    x_93 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind-slice"), RT["poet::keyword"]("sym"), x_91, RT["poet::keyword"]("index"), x_81, RT["poet::keyword"]("target"), x_79, RT["poet::keyword"]("path"), x_77);
    x_92 = [x_93];
    let x_94;
    x_94 = RT["poet/match::compile-pattern"](x_76[RT["poet::dec"](x_80)], [], x_78, x_91);
    let x_95;
    x_95 = Array["prototype"]["concat"]["apply"]([], [x_84, [x_92], x_94]);
    return Array["prototype"]["concat"]["apply"]([], [[x_82], [x_83], RT["poet::apply"](RT["poet/match::acat"], x_95)]);
  });
  RT.__def("poet/match::compile-fixed-length-array", function(x_96, x_97, x_98, x_99) {
    let x_100;
    x_100 = RT["poet::len"](x_96);
    let x_101;
    x_101 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_99, RT["poet::keyword"]("path"), x_97);
    let x_102;
    x_102 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check=="), RT["poet::keyword"]("value"), x_100, RT["poet::keyword"]("target"), x_99, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_97, [RT["poet::keyword"]("length")]]));
    let x_103;
    let x_104;
    x_104 = [];
    let x_105;
    x_105 = RT["poet::range"](x_100)[Symbol["iterator"]]();
    let x_106;
    x_106 = x_105["next"]();
    let x_107;
    for (;;) {
      let x_108;
      x_108 = RT["poet::not"](x_106["done"]);
      if (RT.__truthy(x_108)) {
        let x_109;
        x_109 = x_106["value"];
        x_106 = x_105["next"]();
        x_107 = x_104["push"](RT["poet/match::compile-pattern"](x_96[x_109], Array["prototype"]["concat"]["apply"]([], [x_97, [x_109]]), x_98, x_99));
      } else {
        break;
      };
    };
    x_103 = x_104;
    return Array["prototype"]["concat"]["apply"]([], [[x_101], [x_102], RT["poet::apply"](RT["poet/match::acat"], x_103)]);
  });
  RT.__def("poet/match::project", function(x_110, x_111) {
    if (RT.__truthy(RT["poet::empty?"](x_111))) {
      return x_110;
    } else {
      let x_112;
      let x_113;
      x_113 = [];
      let x_114;
      x_114 = x_111[Symbol["iterator"]]();
      let x_115;
      x_115 = x_114["next"]();
      let x_116;
      for (;;) {
        let x_117;
        x_117 = RT["poet::not"](x_115["done"]);
        if (RT.__truthy(x_117)) {
          let x_118;
          x_118 = x_115["value"];
          x_115 = x_114["next"]();
          let x_119;
          if (RT.__truthy(RT["poet::keyword?"](x_118))) {
            x_119 = x_118["name"];
          } else {
            x_119 = x_118;
          };
          x_116 = x_113["push"](x_119);
        } else {
          break;
        };
      };
      x_112 = x_113;
      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("..")], [x_110], x_112]));
    };
  });
  RT.__def("poet/match::make-failure-clause", function(x_120) {
    let x_121;
    let x_122;
    x_122 = function(x_123) {
      return RT["poet::pr-str"](x_123);
    };
    x_121 = x_120["map"](x_122)["join"]("\n");
    let x_124;
    x_124 = RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("panic!")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("str")], ["no patterns matched input `"], [RT["poet::sym"]("wildcard")], ["` among\n"], [x_121]]))]]));
    return RT["poet::record"](RT["poet::keyword"]("pattern"), [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), RT["poet::sym"]("wildcard"), RT["poet::keyword"]("target"), RT["poet/match::target-var"], RT["poet::keyword"]("path"), [])], RT["poet::keyword"]("success"), x_124);
  });
  RT.__def("poet/match::collect-clause", function(x_125, x_126, x_127, x_128) {
    let x_129;
    x_129 = RT["poet/match::compile-pattern"](x_126[x_128], [], x_127, x_125);
    let x_130;
    let x_131;
    x_131 = x_126[x_128];
    x_130 = [x_131];
    let x_132;
    x_132 = RT["poet::object"](RT["poet::keyword"]("pattern"), x_129, RT["poet::keyword"]("success"), null);
    x_128 = RT["poet::inc"](x_128);
    let x_133;
    x_133 = false;
    let x_134;
    for (;;) {
      let x_135;
      x_135 = RT["poet::not"](x_133);
      if (RT.__truthy(x_135)) {
        let x_136;
        x_136 = x_126[x_128];
        let x_137;
        x_137 = x_126[RT["poet::inc"](x_128)];
        x_128 = (x_128 + 2);
        let x_138;
        x_138 = x_136;
        if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("=")))) {
          x_133 = true;
          x_132["success"] = x_137;
        } else {
          if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("do")))) {
            x_133 = true;
            x_132["success"] = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("do"), x_126["slice"](RT["poet::dec"](x_128)));
            x_128 = RT["poet::len"](x_126);
          } else {
            if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("when")))) {
              x_132["pattern"] = RT["poet/match::acat"](x_132["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("when"), RT["poet::keyword"]("expr"), x_137)]);
            } else {
              if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("let")))) {
                x_132["pattern"] = RT["poet/match::acat"](x_132["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("let"), RT["poet::keyword"]("expr"), x_137)]);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("invalid match delimiter ", x_136));
              };
            };
          };
        };
        if (RT.__truthy(RT["poet::not"](x_133))) {
          x_130["push"](x_136);
          x_134 = x_130["push"](x_137);
        } else {
          x_134 = null;
        };
      } else {
        break;
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("clause"), x_132, RT["poet::keyword"]("idx"), x_128, RT["poet::keyword"]("tokens"), x_130);
  });
  RT.__def("poet/match::collect-clauses", function(x_139, x_140, x_141) {
    let x_142;
    x_142 = 0;
    let x_143;
    x_143 = [];
    let x_144;
    x_144 = [];
    let x_145;
    for (;;) {
      let x_146;
      x_146 = RT["poet::<"](x_142, RT["poet::len"](x_140));
      if (RT.__truthy(x_146)) {
        let x_147;
        x_147 = RT["poet/match::collect-clause"](x_139, x_140, x_141, x_142);
        x_143["push"](x_147["clause"]);
        x_144["push"](x_147["tokens"]);
        x_142 = x_147["idx"];
        x_145 = x_142;
      } else {
        break;
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("clauses"), x_143, RT["poet::keyword"]("tokens"), x_144);
  });
  let x_148;
  x_148 = function() {
    let x_149;
    x_149 = function(x_150) {
      let x_151;
      x_151 = function(x_152, x_153, x_154) {
        let x_155;
        x_155 = RT["poet::rest"](x_152);
        let x_156;
        x_156 = RT["poet/match::collect-clauses"](RT["poet/match::target-var"], x_155, x_153);
        let x_157;
        x_157 = x_156["clauses"];
        let x_158;
        x_158 = x_156["tokens"];
        return x_158;
      };
      return function(x_159, x_160) {
        let x_161;
        x_161 = RT["poet/expander/env::make-lexical-env-from-module"](x_150);
        let x_162;
        x_162 = RT["poet/expander/env::make-tag"](x_161);
        let x_163;
        x_163 = RT["poet/expander/env::apply-tag"](x_159, x_162);
        let x_164;
        x_164 = x_151(x_163, x_162, x_160);
        let x_165;
        x_165 = RT["poet/expander/env::apply-tag"](x_164, x_162);
        return x_165;
      };
    };
    return x_149("poet/match");
  };
  RT["__defmacro"]("poet/match::matchfn", x_148);
  let x_166;
  x_166 = function() {
    let x_167;
    x_167 = function(x_168) {
      let x_169;
      x_169 = function(x_170, x_171, x_172) {
        let x_173;
        x_173 = RT["poet::first"](RT["poet::rest"](x_170));
        let x_174;
        x_174 = RT["poet::apply"](RT["poet::array"], RT["poet::rest"](RT["poet::rest"](x_170)));
        let x_175;
        x_175 = RT["poet/match::collect-clauses"](RT["poet/match::target-var"], x_174, x_171);
        let x_176;
        x_176 = x_175["clauses"];
        let x_177;
        x_177 = x_175["tokens"];
        let x_178;
        let x_179;
        let x_180;
        x_180 = [];
        let x_181;
        x_181 = x_176[Symbol["iterator"]]();
        let x_182;
        x_182 = x_181["next"]();
        let x_183;
        for (;;) {
          let x_184;
          x_184 = RT["poet::not"](x_182["done"]);
          if (RT.__truthy(x_184)) {
            let x_185;
            x_185 = x_182["value"];
            x_182 = x_181["next"]();
            x_183 = x_180["push"](x_185["pattern"]);
          } else {
            break;
          };
        };
        x_179 = x_180;
        x_178 = RT["poet/match::any?"](RT["poet/match::irrefutable?"], x_179);
        if (RT.__truthy(RT["poet::not"](x_178))) {
          x_176["push"](RT["poet/match::make-failure-clause"](x_177));
        };
        let x_186;
        let x_187;
        x_187 = x_178;
        if (RT.__truthy(x_187)) {
          x_186 = RT["poet::=="](1, x_176["length"]);
        } else {
          x_186 = x_187;
        };
        if (RT.__truthy(x_186)) {
          return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[RT["poet/match::target-var"]], [x_173]])], [RT["poet/match::nodes->syntax"](x_176[0]["pattern"], x_176[0]["success"])]]));
        } else {
          let x_188;
          let x_189;
          x_189 = [];
          let x_190;
          x_190 = x_176[Symbol["iterator"]]();
          let x_191;
          x_191 = x_190["next"]();
          let x_192;
          for (;;) {
            let x_193;
            x_193 = RT["poet::not"](x_191["done"]);
            if (RT.__truthy(x_193)) {
              let x_194;
              x_194 = x_191["value"];
              x_191 = x_190["next"]();
              x_192 = x_189["push"](RT["poet/match::nodes->syntax"](x_194["pattern"], RT["poet/match::wrap-success"](x_194["success"])));
            } else {
              break;
            };
          };
          x_188 = x_189;
          return RT["poet/match::wrap-clauses"](x_173, x_188);
        };
      };
      return function(x_195, x_196) {
        let x_197;
        x_197 = RT["poet/expander/env::make-lexical-env-from-module"](x_168);
        let x_198;
        x_198 = RT["poet/expander/env::make-tag"](x_197);
        let x_199;
        x_199 = RT["poet/expander/env::apply-tag"](x_195, x_198);
        let x_200;
        x_200 = x_169(x_199, x_198, x_196);
        let x_201;
        x_201 = RT["poet/expander/env::apply-tag"](x_200, x_198);
        return x_201;
      };
    };
    return x_167("poet/match");
  };
  RT["__defmacro"]("poet/match::match", x_166);
  RT.__def("poet/match::nodes->syntax", function(x_202, x_203) {
    if (RT.__truthy(RT["poet::empty?"](x_202))) {
      return x_203;
    } else {
      let x_204;
      x_204 = RT["poet::first"](x_202);
      let x_205;
      x_205 = RT["poet/match::nodes->syntax"](RT["poet::rest"](x_202), x_203);
      let x_206;
      x_206 = x_204["type"];
      if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("bind")))) {
        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_204["sym"]], [RT["poet/match::project"](x_204["target"], x_204["path"])]])], [x_205]]));
      } else {
        if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("bind-slice")))) {
          return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_204["sym"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](".slice")], [RT["poet/match::project"](x_204["target"], x_204["path"])], [x_204["index"]]]))]])], [x_205]]));
        } else {
          if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("check==")))) {
            return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("==")], [RT["poet/match::project"](x_204["target"], x_204["path"])], [x_204["value"]]]))], [x_205]]));
          } else {
            if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("check=")))) {
              return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("=")], [RT["poet/match::project"](x_204["target"], x_204["path"])], [x_204["value"]]]))], [x_205]]));
            } else {
              if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("check>=")))) {
                return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](">=")], [RT["poet/match::project"](x_204["target"], x_204["path"])], [x_204["value"]]]))], [x_205]]));
              } else {
                if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("check-type")))) {
                  return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("instance?")], [RT["poet/match::project"](x_204["target"], x_204["path"])], [x_204["value"]]]))], [x_205]]));
                } else {
                  if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("predicate")))) {
                    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[x_204["sym"]], [RT["poet/match::project"](x_204["target"], x_204["path"])]]))], [x_205]]));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("when")))) {
                      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [x_204["expr"]], [x_205]]));
                    } else {
                      if (RT.__truthy(RT["poet::="](x_206, RT["poet::keyword"]("let")))) {
                        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [x_204["expr"]], [x_205]]));
                      } else {
                        throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in nodes->syntax on node ", x_204));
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
    x_3 = RT["poet::str"]("x_", RT["poet/compiler/linearizer::next-gensym-id"]);
    let x_4;
    x_4 = x_3;
    RT["poet/compiler/linearizer::next-gensym-id"] = RT["poet::inc"](RT["poet/compiler/linearizer::next-gensym-id"]);
    return x_4;
  });
  RT.__def("poet/compiler/linearizer::reset-gensyms", function() {
    RT["poet/compiler/linearizer::next-gensym-id"] = 1;
    return RT["poet/compiler/linearizer::next-gensym-id"];
  });
  RT.__def("poet/compiler/linearizer::gen-local", function(x_5) {
    let x_6;
    x_6 = RT["poet/compiler/linearizer::gensym"]();
    x_5["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_6]]);
    return [RT["poet::keyword"]("local"), x_6];
  });
  RT.__def("poet/compiler/linearizer::top-level?", function(x_7) {
    return RT["poet::nil?"](x_7["parent"]);
  });
  RT.__def("poet/compiler/linearizer::make-env", function() {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), null);
  });
  RT.__def("poet/compiler/linearizer::extend-env", function(x_8) {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), x_8);
  });
  RT.__def("poet/compiler/linearizer::bind-local", function(x_9, x_10, x_11, x_12) {
    let x_13;
    x_13 = RT["poet/compiler/linearizer::gensym"]();
    x_11["bindings"]["set"](x_9["name"], x_13);
    if (RT.__truthy(x_12)) {
      x_10["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_13]]);
    };
    return [RT["poet::keyword"]("local"), x_13];
  });
  RT.__def("poet/compiler/linearizer::resolve", function(x_14, x_15) {
    if (RT.__truthy(x_14["name"]["includes"]("::"))) {
      let x_16;
      x_16 = x_14["name"];
      return [RT["poet::keyword"]("global"), x_16];
    } else {
      if (RT.__truthy(RT["poet::not"](x_15))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve symbol: ", x_14));
      } else {
        if (RT.__truthy(x_15["bindings"]["has"](x_14["name"]))) {
          let x_17;
          x_17 = x_15["bindings"]["get"](x_14["name"]);
          return [RT["poet::keyword"]("local"), x_17];
        } else {
          return RT["poet/compiler/linearizer::resolve"](x_14, x_15["parent"]);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::make-var-tracer", function(x_18) {
    return function(x_19) {
      return [RT["poet::keyword"]("set"), x_18, x_19];
    };
  });
  RT.__def("poet/compiler/linearizer::make-def-tracer", function(x_20) {
    return function(x_21) {
      return [RT["poet::keyword"]("def"), x_20, x_21];
    };
  });
  RT.__def("poet/compiler/linearizer::make-prop-tracer", function(x_22, x_23) {
    return function(x_24) {
      let x_25;
      x_25 = [RT["poet::keyword"]("prop"), x_22, x_23];
      return [RT["poet::keyword"]("set"), x_25, x_24];
    };
  });
  RT.__def("poet/compiler/linearizer::return-tracer", function(x_26) {
    return [RT["poet::keyword"]("return"), x_26];
  });
  RT.__def("poet/compiler/linearizer::throw-tracer", function(x_27) {
    return [RT["poet::keyword"]("throw"), x_27];
  });
  RT.__def("poet/compiler/linearizer::nop-tracer", function(x_28) {
    return x_28;
  });
  RT.__def("poet/compiler/linearizer::has-side-effects?", function(x_29) {
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_29)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("break"), x_29[0]))) {
        return true;
      } else {
        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("loop"), x_29[0]))) {
          return true;
        } else {
          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("def"), x_29[0]))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_29[0]))) {
              return true;
            } else {
              if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("return"), x_29[0]))) {
                return true;
              } else {
                if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set"), x_29[0]))) {
                  return true;
                } else {
                  if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set-prop"), x_29[0]))) {
                    return true;
                  } else {
                    if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("call"), x_29[0]))) {
                      return true;
                    } else {
                      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("try"), x_29[0]))) {
                        return true;
                      } else {
                        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_29[0]))) {
                          return true;
                        } else {
                          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("while"), x_29[0]))) {
                            return true;
                          } else {
                            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("if"), x_29[0]))) {
                              return true;
                            } else {
                              if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("binop"), x_29[0]))) {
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
    };
  });
  RT.__def("poet/compiler/linearizer::write!", function(x_30, x_31) {
    if (RT.__truthy(RT["poet/compiler/linearizer::has-side-effects?"](x_31))) {
      return x_30["push"](x_31);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/linearizer::lit?", function(x_32) {
    let x_33;
    x_33 = RT["poet::keyword?"](x_32);
    if (RT.__truthy(x_33)) {
      return x_33;
    } else {
      let x_34;
      x_34 = RT["poet::string?"](x_32);
      if (RT.__truthy(x_34)) {
        return x_34;
      } else {
        let x_35;
        x_35 = RT["poet::number?"](x_32);
        if (RT.__truthy(x_35)) {
          return x_35;
        } else {
          let x_36;
          x_36 = RT["poet::bool?"](x_32);
          if (RT.__truthy(x_36)) {
            return x_36;
          } else {
            let x_37;
            x_37 = RT["poet::nil?"](x_32);
            if (RT.__truthy(x_37)) {
              return x_37;
            } else {
              return RT["poet::void?"](x_32);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize", function(x_38) {
    let x_39;
    x_39 = [];
    RT["poet/compiler/linearizer::linearize*"](x_38, x_39, RT["poet/compiler/linearizer::nop-tracer"], RT["poet/compiler/linearizer::make-env"]());
    return x_39;
  });
  RT.__def("poet/compiler/linearizer::linearize*", function(x_40, x_41, x_42, x_43) {
    if (RT.__truthy(RT["poet::array?"](x_40))) {
      return RT["poet/compiler/linearizer::linearize-array"](x_40, x_41, x_42, x_43);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_40))) {
        return RT["poet/compiler/linearizer::linearize-list"](x_40, x_41, x_42, x_43);
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_40))) {
          return RT["poet/compiler/linearizer::linearize-sym"](x_40, x_41, x_42, x_43);
        } else {
          return RT["poet/compiler/linearizer::linearize-literal"](x_40, x_41, x_42, x_43);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr", function(x_44, x_45, x_46) {
    if (RT.__truthy(RT["poet::sym?"](x_44))) {
      return RT["poet/compiler/linearizer::resolve"](x_44, x_46);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_44))) {
        let x_47;
        x_47 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_48;
        let x_49;
        let x_50;
        x_50 = x_44["name"];
        x_49 = [RT["poet::keyword"]("lit"), x_50];
        x_48 = [x_49];
        return [RT["poet::keyword"]("call"), x_47, x_48];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_44))) {
          return [RT["poet::keyword"]("lit"), x_44];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_44))) {
            let x_51;
            let x_52;
            x_52 = function(x_53) {
              return RT["poet/compiler/linearizer::linearize-expr"](x_53, x_45, x_46);
            };
            x_51 = x_44["map"](x_52);
            return [RT["poet::keyword"]("array"), x_51];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_44))) {
              return RT["poet/compiler/linearizer::linearize-expr-list"](x_44, x_45, x_46);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in linearize-expr on ", x_44));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-exprs", function(x_54, x_55, x_56) {
    let x_57;
    x_57 = [];
    let x_58;
    x_58 = x_57;
    let x_59;
    x_59 = x_54[Symbol["iterator"]]();
    let x_60;
    x_60 = x_59;
    let x_61;
    x_61 = x_60["next"]();
    let x_62;
    x_62 = x_61;
    let x_63;
    for (;;) {
      let x_64;
      x_64 = RT["poet::not"](x_62["done"]);
      if (RT.__truthy(x_64)) {
        let x_65;
        x_65 = x_62["value"];
        let x_66;
        x_66 = x_65;
        x_62 = x_60["next"]();
        x_63 = x_58["push"](RT["poet/compiler/linearizer::linearize-expr"](x_66, x_55, x_56));
      } else {
        break;
      };
    };
    return x_58;
  });
  RT.__def("poet/compiler/linearizer::linearize-quote-expr", function(x_67, x_68, x_69) {
    if (RT.__truthy(RT["poet::sym?"](x_67))) {
      let x_70;
      x_70 = [RT["poet::keyword"]("global"), "poet::sym"];
      let x_71;
      let x_72;
      let x_73;
      x_73 = x_67["name"];
      x_72 = [RT["poet::keyword"]("lit"), x_73];
      x_71 = [x_72];
      return [RT["poet::keyword"]("call"), x_70, x_71];
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_67))) {
        let x_74;
        x_74 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_75;
        let x_76;
        let x_77;
        x_77 = x_67["name"];
        x_76 = [RT["poet::keyword"]("lit"), x_77];
        x_75 = [x_76];
        return [RT["poet::keyword"]("call"), x_74, x_75];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_67))) {
          return [RT["poet::keyword"]("lit"), x_67];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_67))) {
            let x_78;
            let x_79;
            x_79 = [];
            let x_80;
            x_80 = x_79;
            let x_81;
            x_81 = x_67[Symbol["iterator"]]();
            let x_82;
            x_82 = x_81;
            let x_83;
            x_83 = x_82["next"]();
            let x_84;
            x_84 = x_83;
            let x_85;
            for (;;) {
              let x_86;
              x_86 = RT["poet::not"](x_84["done"]);
              if (RT.__truthy(x_86)) {
                let x_87;
                x_87 = x_84["value"];
                let x_88;
                x_88 = x_87;
                x_84 = x_82["next"]();
                x_85 = x_80["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_88, x_68, x_69));
              } else {
                break;
              };
            };
            x_78 = x_80;
            return [RT["poet::keyword"]("array"), x_78];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_67))) {
              let x_89;
              x_89 = [RT["poet::keyword"]("global"), "poet::list"];
              let x_90;
              let x_91;
              x_91 = [];
              let x_92;
              x_92 = x_91;
              let x_93;
              x_93 = x_67[Symbol["iterator"]]();
              let x_94;
              x_94 = x_93;
              let x_95;
              x_95 = x_94["next"]();
              let x_96;
              x_96 = x_95;
              let x_97;
              for (;;) {
                let x_98;
                x_98 = RT["poet::not"](x_96["done"]);
                if (RT.__truthy(x_98)) {
                  let x_99;
                  x_99 = x_96["value"];
                  let x_100;
                  x_100 = x_99;
                  x_96 = x_94["next"]();
                  x_97 = x_92["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_100, x_68, x_69));
                } else {
                  break;
                };
              };
              x_90 = x_92;
              return [RT["poet::keyword"]("call"), x_89, x_90];
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("unquotable form: ", x_67));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr-list", function(x_101, x_102, x_103) {
    let x_104;
    x_104 = RT["poet::apply"](RT["poet::array"], x_101);
    let x_105;
    x_105 = x_104[0];
    if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$throw")))) {
      return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
    } else {
      if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$let")))) {
        return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
      } else {
        if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$set!")))) {
          return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
        } else {
          if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$def")))) {
            return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
          } else {
            if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$do")))) {
              return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
            } else {
              if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$set-property!")))) {
                return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
              } else {
                if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$fn")))) {
                  return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
                } else {
                  if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$while")))) {
                      return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$quote")))) {
                        return RT["poet/compiler/linearizer::linearize-quote-expr"](x_104[1], x_102, x_103);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$try")))) {
                          return RT["poet/compiler/linearizer::linearize-name"](x_101, x_102, x_103);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$binop")))) {
                            let x_106;
                            x_106 = x_104[1];
                            let x_107;
                            x_107 = RT["poet/compiler/linearizer::linearize-expr"](x_104[2], x_102, x_103);
                            let x_108;
                            x_108 = RT["poet/compiler/linearizer::linearize-expr"](x_104[3], x_102, x_103);
                            return [RT["poet::keyword"]("binop"), x_106, x_107, x_108];
                          } else {
                            if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$get-property")))) {
                              let x_109;
                              let x_110;
                              x_110 = function(x_111) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_111, x_102, x_103);
                              };
                              x_109 = x_104["slice"](1)["map"](x_110);
                              let x_112;
                              x_112 = x_109;
                              let x_113;
                              x_113 = x_112[0];
                              let x_114;
                              x_114 = x_112[1];
                              return [RT["poet::keyword"]("prop"), x_113, x_114];
                            } else {
                              if (RT.__truthy(RT["poet::="](x_105, RT["poet::sym"]("poet::$$invoke")))) {
                                let x_115;
                                let x_116;
                                x_116 = function(x_117) {
                                  return RT["poet/compiler/linearizer::linearize-expr"](x_117, x_102, x_103);
                                };
                                x_115 = x_104["slice"](1)["map"](x_116);
                                let x_118;
                                x_118 = x_115;
                                let x_119;
                                let x_120;
                                x_120 = x_118[0];
                                let x_121;
                                x_121 = x_118[1];
                                x_119 = [RT["poet::keyword"]("prop"), x_120, x_121];
                                let x_122;
                                x_122 = x_118["slice"](2);
                                return [RT["poet::keyword"]("call"), x_119, x_122];
                              } else {
                                let x_123;
                                let x_124;
                                x_124 = function(x_125) {
                                  return RT["poet/compiler/linearizer::linearize-expr"](x_125, x_102, x_103);
                                };
                                x_123 = x_104["map"](x_124);
                                let x_126;
                                x_126 = x_123;
                                let x_127;
                                x_127 = x_126[0];
                                let x_128;
                                x_128 = x_126["slice"](1);
                                return [RT["poet::keyword"]("call"), x_127, x_128];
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
  RT.__def("poet/compiler/linearizer::linearize-name", function(x_129, x_130, x_131) {
    if (RT.__truthy(RT["poet::sym?"](x_129))) {
      return RT["poet/compiler/linearizer::resolve"](x_129, x_131);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_129))) {
        let x_132;
        x_132 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_133;
        let x_134;
        let x_135;
        x_135 = x_129["name"];
        x_134 = [RT["poet::keyword"]("lit"), x_135];
        x_133 = [x_134];
        return [RT["poet::keyword"]("call"), x_132, x_133];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_129))) {
          return [RT["poet::keyword"]("lit"), x_129];
        } else {
          let x_136;
          x_136 = RT["poet/compiler/linearizer::gen-local"](x_130);
          let x_137;
          x_137 = x_136;
          let x_138;
          x_138 = RT["poet/compiler/linearizer::make-var-tracer"](x_137);
          let x_139;
          x_139 = x_138;
          RT["poet/compiler/linearizer::linearize*"](x_129, x_130, x_139, x_131);
          return x_137;
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-names", function(x_140, x_141, x_142) {
    let x_143;
    x_143 = [];
    let x_144;
    x_144 = x_143;
    let x_145;
    x_145 = x_140[Symbol["iterator"]]();
    let x_146;
    x_146 = x_145;
    let x_147;
    x_147 = x_146["next"]();
    let x_148;
    x_148 = x_147;
    let x_149;
    for (;;) {
      let x_150;
      x_150 = RT["poet::not"](x_148["done"]);
      if (RT.__truthy(x_150)) {
        let x_151;
        x_151 = x_148["value"];
        let x_152;
        x_152 = x_151;
        x_148 = x_146["next"]();
        x_149 = x_144["push"](RT["poet/compiler/linearizer::linearize-name"](x_152, x_141, x_142));
      } else {
        break;
      };
    };
    return x_144;
  });
  RT.__def("poet/compiler/linearizer::linearize-literal", function(x_153, x_154, x_155, x_156) {
    if (RT.__truthy(RT["poet::keyword?"](x_153))) {
      return RT["poet/compiler/linearizer::write!"](x_154, x_155([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_153["name"]]]]));
    } else {
      return RT["poet/compiler/linearizer::write!"](x_154, x_155([RT["poet::keyword"]("lit"), x_153]));
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-array", function(x_157, x_158, x_159, x_160) {
    return RT["poet/compiler/linearizer::write!"](x_158, x_159([RT["poet::keyword"]("array"), RT["poet/compiler/linearizer::linearize-names"](x_157, x_158, x_160)]));
  });
  RT.__def("poet/compiler/linearizer::linearize-sym", function(x_161, x_162, x_163, x_164) {
    return RT["poet/compiler/linearizer::write!"](x_162, x_163(RT["poet/compiler/linearizer::resolve"](x_161, x_164)));
  });
  RT.__def("poet/compiler/linearizer::linearize-list", function(x_165, x_166, x_167, x_168) {
    let x_169;
    x_169 = RT["poet::apply"](RT["poet::array"], x_165);
    let x_170;
    x_170 = x_169[0];
    if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$let")))) {
      return RT["poet/compiler/linearizer::linearize-let"](x_169, x_166, x_167, x_168);
    } else {
      if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$set!")))) {
        return RT["poet/compiler/linearizer::linearize-set"](x_169, x_166, x_167, x_168);
      } else {
        if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$def")))) {
          return RT["poet/compiler/linearizer::linearize-def"](x_169, x_166, x_167, x_168);
        } else {
          if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$do")))) {
            return RT["poet/compiler/linearizer::linearize-body"](x_169["slice"](1), x_166, x_167, x_168);
          } else {
            if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$set-property!")))) {
              return RT["poet/compiler/linearizer::linearize-set-property"](x_169, x_166, x_167, x_168);
            } else {
              if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$invoke")))) {
                return RT["poet/compiler/linearizer::linearize-invoke"](x_169, x_166, x_167, x_168);
              } else {
                if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$get-property")))) {
                  return RT["poet/compiler/linearizer::linearize-get-property"](x_169, x_166, x_167, x_168);
                } else {
                  if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$fn")))) {
                    return RT["poet/compiler/linearizer::linearize-fn"](x_169, x_166, x_167, x_168);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$if")))) {
                      return RT["poet/compiler/linearizer::linearize-if"](x_169, x_166, x_167, x_168);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$while")))) {
                        return RT["poet/compiler/linearizer::linearize-while"](x_169, x_166, x_167, x_168);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$quote")))) {
                          return RT["poet/compiler/linearizer::linearize-quote"](x_169, x_166, x_167, x_168);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$try")))) {
                            return RT["poet/compiler/linearizer::linearize-try"](x_169, x_166, x_167, x_168);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$binop")))) {
                              return RT["poet/compiler/linearizer::linearize-binop"](x_169, x_166, x_167, x_168);
                            } else {
                              if (RT.__truthy(RT["poet::="](x_170, RT["poet::sym"]("poet::$$throw")))) {
                                return RT["poet/compiler/linearizer::linearize-throw"](x_169, x_166, x_167, x_168);
                              } else {
                                return RT["poet/compiler/linearizer::linearize-call"](x_169, x_166, x_167, x_168);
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
  RT.__def("poet/compiler/linearizer::linearize-throw", function(x_171, x_172, x_173, x_174) {
    let x_175;
    x_175 = RT["poet/compiler/linearizer::linearize-expr"](x_171[1], x_172, x_174);
    return RT["poet/compiler/linearizer::write!"](x_172, [RT["poet::keyword"]("throw"), x_175]);
  });
  RT.__def("poet/compiler/linearizer::linearize-set", function(x_176, x_177, x_178, x_179) {
    let x_180;
    x_180 = x_176[1];
    let x_181;
    x_181 = x_176[2];
    RT["poet/compiler/linearizer::linearize*"](x_181, x_177, RT["poet/compiler/linearizer::make-var-tracer"](RT["poet/compiler/linearizer::resolve"](x_180, x_179)), x_179);
    return RT["poet/compiler/linearizer::linearize*"](x_180, x_177, x_178, x_179);
  });
  RT.__def("poet/compiler/linearizer::linearize-let", function(x_182, x_183, x_184, x_185) {
    let x_186;
    x_186 = RT["poet/compiler/linearizer::extend-env"](x_185);
    let x_187;
    x_187 = x_182[1][0];
    let x_188;
    x_188 = x_182[1][1];
    let x_189;
    x_189 = x_182["slice"](2);
    let x_190;
    x_190 = RT["poet/compiler/linearizer::bind-local"](x_187, x_183, x_186, true);
    RT["poet/compiler/linearizer::linearize*"](x_188, x_183, RT["poet/compiler/linearizer::make-var-tracer"](x_190), x_185);
    return RT["poet/compiler/linearizer::linearize-body"](x_189, x_183, x_184, x_186);
  });
  RT.__def("poet/compiler/linearizer::linearize-binop", function(...x_191) {
    let x_192;
    x_192 = false;
    let x_193;
    x_193 = null;
    let x_194;
    x_194 = x_191;
    if (RT.__truthy(RT["poet::not"](x_192))) {
      if (RT.__truthy(RT["poet::instance?"](x_194, Array))) {
        if (RT.__truthy(RT["poet::=="](x_194["length"], 4))) {
          if (RT.__truthy(RT["poet::instance?"](x_194[0], Array))) {
            if (RT.__truthy(RT["poet::=="](x_194[0]["length"], 4))) {
              let x_195;
              x_195 = x_194[0][0];
              let x_196;
              x_196 = x_194[0][1];
              let x_197;
              x_197 = x_194[0][2];
              let x_198;
              x_198 = x_194[0][3];
              let x_199;
              x_199 = x_194[1];
              let x_200;
              x_200 = x_194[2];
              let x_201;
              x_201 = x_194[3];
              let x_202;
              x_202 = RT["poet/compiler/linearizer::linearize-expr"](x_197, x_199, x_201);
              let x_203;
              x_203 = x_202;
              let x_204;
              x_204 = RT["poet/compiler/linearizer::linearize-expr"](x_198, x_199, x_201);
              let x_205;
              x_205 = x_204;
              x_192 = true;
              x_193 = RT["poet/compiler/linearizer::write!"](x_199, x_200([RT["poet::keyword"]("binop"), x_196, x_203, x_205]));
            };
          };
        };
      };
    };
    if (RT.__truthy(RT["poet::not"](x_192))) {
      let x_206;
      x_206 = x_194;
      x_192 = true;
      throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_206, "` among\n", "[[[_ op a b] block tracer env] :let [a* (linearize-expr a block env) b* (linearize-expr b block env)]]"));
    };
    return x_193;
  });
  RT.__def("poet/compiler/linearizer::linearize-body", function(x_207, x_208, x_209, x_210) {
    let x_211;
    x_211 = function(x_212, x_213) {
      let x_214;
      if (RT.__truthy(RT["poet::="](x_213, RT["poet::dec"](x_207["length"])))) {
        x_214 = x_209;
      } else {
        x_214 = RT["poet/compiler/linearizer::nop-tracer"];
      };
      return RT["poet/compiler/linearizer::linearize*"](x_212, x_208, x_214, x_210);
    };
    return x_207["forEach"](x_211);
  });
  RT.__def("poet/compiler/linearizer::linearize-set-property", function(x_215, x_216, x_217, x_218) {
    let x_219;
    x_219 = RT["poet/compiler/linearizer::linearize-expr"](x_215[1], x_216, x_218);
    let x_220;
    x_220 = RT["poet/compiler/linearizer::linearize-expr"](x_215[2], x_216, x_218);
    RT["poet/compiler/linearizer::linearize*"](x_215[3], x_216, RT["poet/compiler/linearizer::make-prop-tracer"](x_219, x_220), x_218);
    return RT["poet/compiler/linearizer::write!"](x_216, x_217([RT["poet::keyword"]("prop"), x_219, x_220]));
  });
  RT.__def("poet/compiler/linearizer::linearize-get-property", function(x_221, x_222, x_223, x_224) {
    let x_225;
    x_225 = RT["poet/compiler/linearizer::linearize-expr"](x_221[1], x_222, x_224);
    let x_226;
    x_226 = RT["poet/compiler/linearizer::linearize-expr"](x_221[2], x_222, x_224);
    return RT["poet/compiler/linearizer::write!"](x_222, x_223([RT["poet::keyword"]("prop"), x_225, x_226]));
  });
  RT.__def("poet/compiler/linearizer::linearize-if", function(x_227, x_228, x_229, x_230) {
    let x_231;
    x_231 = x_227[1];
    let x_232;
    x_232 = x_227[2];
    let x_233;
    x_233 = x_227[3];
    let x_234;
    x_234 = RT["poet/compiler/linearizer::linearize-expr"](x_231, x_228, x_230);
    let x_235;
    x_235 = [];
    let x_236;
    x_236 = [];
    RT["poet/compiler/linearizer::linearize*"](x_232, x_235, x_229, x_230);
    RT["poet/compiler/linearizer::linearize*"](x_233, x_236, x_229, x_230);
    return RT["poet/compiler/linearizer::write!"](x_228, [RT["poet::keyword"]("if"), x_234, x_235, x_236]);
  });
  RT.__def("poet/compiler/linearizer::linearize-fn", function(x_237, x_238, x_239, x_240) {
    let x_241;
    x_241 = RT["poet/compiler/linearizer::extend-env"](x_240);
    let x_242;
    x_242 = x_237[1];
    let x_243;
    x_243 = x_237[2];
    let x_244;
    x_244 = x_237["slice"](3);
    let x_245;
    x_245 = [];
    let x_246;
    let x_247;
    x_247 = function(x_248) {
      return RT["poet/compiler/linearizer::bind-local"](x_248, null, x_241, false);
    };
    x_246 = x_242["map"](x_247);
    let x_249;
    if (RT.__truthy(x_243)) {
      x_249 = RT["poet/compiler/linearizer::bind-local"](x_243, null, x_241, false);
    } else {
      x_249 = null;
    };
    RT["poet/compiler/linearizer::linearize-body"](x_244, x_245, RT["poet/compiler/linearizer::return-tracer"], x_241);
    return RT["poet/compiler/linearizer::write!"](x_238, x_239([RT["poet::keyword"]("fn"), x_246, x_249, x_245]));
  });
  RT.__def("poet/compiler/linearizer::linearize-while", function(x_250, x_251, x_252, x_253) {
    let x_254;
    x_254 = RT["poet/compiler/linearizer::gen-local"](x_251);
    let x_255;
    x_255 = [];
    let x_256;
    x_256 = [];
    let x_257;
    x_257 = x_250[1];
    let x_258;
    x_258 = x_250["slice"](2);
    let x_259;
    x_259 = RT["poet/compiler/linearizer::linearize-name"](x_257, x_255, x_253);
    RT["poet/compiler/linearizer::linearize-body"](x_258, x_256, RT["poet/compiler/linearizer::make-var-tracer"](x_254), x_253);
    let x_260;
    x_260 = x_255["concat"]([[RT["poet::keyword"]("if"), x_259, x_256, [[RT["poet::keyword"]("break")]]]]);
    let x_261;
    x_261 = [RT["poet::keyword"]("loop"), x_260];
    RT["poet/compiler/linearizer::write!"](x_251, x_261);
    return RT["poet/compiler/linearizer::write!"](x_251, x_252(x_254));
  });
  RT.__def("poet/compiler/linearizer::linearize-call", function(x_262, x_263, x_264, x_265) {
    let x_266;
    x_266 = RT["poet/compiler/linearizer::linearize-exprs"](x_262, x_263, x_265);
    let x_267;
    let x_268;
    x_268 = x_266[0];
    let x_269;
    x_269 = x_266["slice"](1);
    x_267 = [RT["poet::keyword"]("call"), x_268, x_269];
    return RT["poet/compiler/linearizer::write!"](x_263, x_264(x_267));
  });
  RT.__def("poet/compiler/linearizer::linearize-invoke", function(x_270, x_271, x_272, x_273) {
    let x_274;
    x_274 = RT["poet/compiler/linearizer::linearize-exprs"](x_270["slice"](1), x_271, x_273);
    let x_275;
    let x_276;
    let x_277;
    x_277 = x_274[0];
    let x_278;
    x_278 = x_274[1];
    x_276 = [RT["poet::keyword"]("prop"), x_277, x_278];
    let x_279;
    x_279 = x_274["slice"](2);
    x_275 = [RT["poet::keyword"]("call"), x_276, x_279];
    return RT["poet/compiler/linearizer::write!"](x_271, x_272(x_275));
  });
  RT.__def("poet/compiler/linearizer::linearize-def", function(x_280, x_281, x_282, x_283) {
    let x_284;
    x_284 = x_280[1];
    let x_285;
    x_285 = x_280[2];
    let x_286;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_283))) {
      let x_287;
      x_287 = x_284["name"];
      x_286 = [RT["poet::keyword"]("global"), x_287];
    } else {
      x_286 = RT["poet/compiler/linearizer::bind-local"](x_284, x_281, x_283, true);
    };
    let x_288;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_283))) {
      x_288 = RT["poet/compiler/linearizer::make-def-tracer"](x_286);
    } else {
      x_288 = RT["poet/compiler/linearizer::make-var-tracer"](x_286);
    };
    RT["poet/compiler/linearizer::linearize*"](x_285, x_281, x_288, x_283);
    return RT["poet/compiler/linearizer::write!"](x_281, x_282(x_286));
  });
  RT.__def("poet/compiler/linearizer::linearize-quote", function(x_289, x_290, x_291, x_292) {
    if (RT.__truthy(RT["poet::array?"](x_289[1]))) {
      let x_293;
      let x_294;
      x_294 = [];
      let x_295;
      x_295 = x_294;
      let x_296;
      x_296 = x_289[1][Symbol["iterator"]]();
      let x_297;
      x_297 = x_296;
      let x_298;
      x_298 = x_297["next"]();
      let x_299;
      x_299 = x_298;
      let x_300;
      for (;;) {
        let x_301;
        x_301 = RT["poet::not"](x_299["done"]);
        if (RT.__truthy(x_301)) {
          let x_302;
          x_302 = x_299["value"];
          let x_303;
          x_303 = x_302;
          x_299 = x_297["next"]();
          x_300 = x_295["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_303), x_290, x_292));
        } else {
          break;
        };
      };
      x_293 = x_295;
      let x_304;
      x_304 = x_293;
      return RT["poet/compiler/linearizer::write!"](x_290, x_291([RT["poet::keyword"]("array"), x_304]));
    } else {
      if (RT.__truthy(RT["poet::list?"](x_289[1]))) {
        let x_305;
        let x_306;
        x_306 = [];
        let x_307;
        x_307 = x_306;
        let x_308;
        x_308 = x_289[1][Symbol["iterator"]]();
        let x_309;
        x_309 = x_308;
        let x_310;
        x_310 = x_309["next"]();
        let x_311;
        x_311 = x_310;
        let x_312;
        for (;;) {
          let x_313;
          x_313 = RT["poet::not"](x_311["done"]);
          if (RT.__truthy(x_313)) {
            let x_314;
            x_314 = x_311["value"];
            let x_315;
            x_315 = x_314;
            x_311 = x_309["next"]();
            x_312 = x_307["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_315), x_290, x_292));
          } else {
            break;
          };
        };
        x_305 = x_307;
        let x_316;
        x_316 = x_305;
        return RT["poet/compiler/linearizer::write!"](x_290, x_291([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::list"], x_316]));
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_289[1]))) {
          return RT["poet/compiler/linearizer::write!"](x_290, x_291([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_289[1]["name"]]]]));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_289[1]))) {
            return RT["poet/compiler/linearizer::write!"](x_290, x_291([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::sym"], [[RT["poet::keyword"]("lit"), x_289[1]["name"]]]]));
          } else {
            return RT["poet/compiler/linearizer::linearize*"](x_289[1], x_290, x_291, x_292);
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-try", function(x_317, x_318, x_319, x_320) {
    let x_321;
    x_321 = x_317[1];
    let x_322;
    x_322 = x_317[2];
    let x_323;
    x_323 = x_317[3];
    let x_324;
    x_324 = x_317[4];
    let x_325;
    x_325 = [];
    let x_326;
    x_326 = [];
    let x_327;
    x_327 = [];
    let x_328;
    x_328 = null;
    RT["poet/compiler/linearizer::linearize*"](x_321, x_325, x_319, x_320);
    if (RT.__truthy(x_322)) {
      let x_329;
      x_329 = RT["poet/compiler/linearizer::extend-env"](x_320);
      x_328 = RT["poet/compiler/linearizer::bind-local"](x_322, null, x_329, false);
      RT["poet/compiler/linearizer::linearize*"](x_323, x_326, x_319, x_329);
    };
    if (RT.__truthy(x_324)) {
      RT["poet/compiler/linearizer::linearize*"](x_324, x_327, RT["poet/compiler/linearizer::nop-tracer"], x_320);
    };
    return RT["poet/compiler/linearizer::write!"](x_318, [RT["poet::keyword"]("try"), x_325, x_328, x_326, x_327]);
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
    x_3 = [];
    let x_4;
    x_4 = x_3;
    let x_5;
    x_5 = RT["poet::range"]((RT["poet/compiler/emitter::*indention*"] * RT["poet/compiler/emitter::*tab-size*"]))[Symbol["iterator"]]();
    let x_6;
    x_6 = x_5;
    let x_7;
    x_7 = x_6["next"]();
    let x_8;
    x_8 = x_7;
    let x_9;
    for (;;) {
      let x_10;
      x_10 = RT["poet::not"](x_8["done"]);
      if (RT.__truthy(x_10)) {
        let x_11;
        x_11 = x_8["value"];
        let x_12;
        x_12 = x_11;
        x_8 = x_6["next"]();
        x_9 = x_4["push"](RT["poet::print"](" "));
      } else {
        break;
      };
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
  RT.__def("poet/compiler/emitter::emit-block", function(x_13, x_14) {
    RT["poet/compiler/emitter::start-block"]();
    if (RT.__truthy(x_14)) {
      RT["poet::print"](x_14);
    };
    let x_15;
    x_15 = function(x_16) {
      RT["poet::println"]();
      RT["poet/compiler/emitter::tab"]();
      RT["poet/compiler/emitter::emit"](x_16);
      return RT["poet::print"](";");
    };
    x_13["forEach"](x_15);
    return RT["poet/compiler/emitter::end-block"]();
  });
  RT.__def("poet/compiler/emitter::emit-params", function(x_17) {
    let x_18;
    x_18 = function(x_19, x_20) {
      RT["poet/compiler/emitter::emit"](x_19);
      if (RT.__truthy(RT["poet::<"](x_20, RT["poet::dec"](x_17["length"])))) {
        return RT["poet::print"](", ");
      } else {
        return null;
      };
    };
    return x_17["forEach"](x_18);
  });
  RT.__def("poet/compiler/emitter::emit-try", function(x_21) {
    let x_22;
    x_22 = x_21[1];
    let x_23;
    x_23 = x_21[2];
    let x_24;
    x_24 = x_21[3];
    let x_25;
    x_25 = x_21[4];
    RT["poet::print"]("try ");
    RT["poet/compiler/emitter::emit-block"](x_22);
    if (RT.__truthy(x_23)) {
      RT["poet::print"](" catch (");
      RT["poet/compiler/emitter::emit"](x_23);
      RT["poet::print"](") ");
    };
    RT["poet/compiler/emitter::emit-block"](x_24);
    if (RT.__truthy(RT["poet::>"](x_25["length"], 0))) {
      RT["poet::print"](" finally ");
      return RT["poet/compiler/emitter::emit-block"](x_25);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/emitter::emit", function(x_26) {
    let x_27;
    x_27 = x_26[0];
    if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("nop")))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("try")))) {
        return RT["poet/compiler/emitter::emit-try"](x_26);
      } else {
        if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("let")))) {
          RT["poet::print"]("let ");
          return RT["poet/compiler/emitter::emit"](x_26[1]);
        } else {
          if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("local")))) {
            return RT["poet::print"](x_26[1]);
          } else {
            if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("global")))) {
              if (RT.__truthy(x_26[1]["startsWith"]("js::"))) {
                return RT["poet::print"](x_26[1]["substring"](4));
              } else {
                return RT["poet::print"](RT["poet::str"]("RT[\"", x_26[1], "\"]"));
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("throw")))) {
                RT["poet::print"]("throw ");
                return RT["poet/compiler/emitter::emit"](x_26[1]);
              } else {
                if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("return")))) {
                  RT["poet::print"]("return ");
                  return RT["poet/compiler/emitter::emit"](x_26[1]);
                } else {
                  if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("binop")))) {
                    RT["poet::print"]("(");
                    RT["poet/compiler/emitter::emit"](x_26[2]);
                    RT["poet::print"](" ");
                    RT["poet::print"](x_26[1]);
                    RT["poet::print"](" ");
                    RT["poet/compiler/emitter::emit"](x_26[3]);
                    return RT["poet::print"](")");
                  } else {
                    if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("lit")))) {
                      if (RT.__truthy(RT["poet::="](x_26[1], null))) {
                        return RT["poet::print"]("null");
                      } else {
                        if (RT.__truthy(RT["poet::="](x_26[1], (void 0)))) {
                          return RT["poet::print"]("(void 0)");
                        } else {
                          if (RT.__truthy(RT["poet::="](x_26[1], true))) {
                            return RT["poet::print"]("true");
                          } else {
                            if (RT.__truthy(RT["poet::="](x_26[1], false))) {
                              return RT["poet::print"]("false");
                            } else {
                              return RT["poet::pr"](x_26[1]);
                            };
                          };
                        };
                      };
                    } else {
                      if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("array")))) {
                        RT["poet::print"]("[");
                        RT["poet/compiler/emitter::emit-params"](x_26[1]);
                        return RT["poet::print"]("]");
                      } else {
                        if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("fn")))) {
                          RT["poet::print"]("function(");
                          RT["poet/compiler/emitter::emit-params"](x_26[1]);
                          let x_28;
                          let x_29;
                          x_29 = RT["poet::>"](x_26[1]["length"], 0);
                          if (RT.__truthy(x_29)) {
                            x_28 = x_26[2];
                          } else {
                            x_28 = x_29;
                          };
                          if (RT.__truthy(x_28)) {
                            RT["poet::print"](", ");
                          };
                          if (RT.__truthy(x_26[2])) {
                            RT["poet::print"]("...");
                            RT["poet/compiler/emitter::emit"](x_26[2]);
                          };
                          RT["poet::print"](") ");
                          return RT["poet/compiler/emitter::emit-block"](x_26[3]);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("call")))) {
                            RT["poet/compiler/emitter::emit"](x_26[1]);
                            RT["poet::print"]("(");
                            RT["poet/compiler/emitter::emit-params"](x_26[2]);
                            return RT["poet::print"](")");
                          } else {
                            if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("if")))) {
                              RT["poet::print"]("if (RT.__truthy(");
                              RT["poet/compiler/emitter::emit"](x_26[1]);
                              RT["poet::print"](")) ");
                              RT["poet/compiler/emitter::emit-block"](x_26[2]);
                              if (RT.__truthy(RT["poet::>"](RT["poet::len"](x_26[3]), 0))) {
                                RT["poet::print"](" else ");
                                return RT["poet/compiler/emitter::emit-block"](x_26[3]);
                              } else {
                                return null;
                              };
                            } else {
                              if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("break")))) {
                                return RT["poet::print"]("break");
                              } else {
                                if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("loop")))) {
                                  RT["poet::print"]("for (;;) ");
                                  return RT["poet/compiler/emitter::emit-block"](x_26[1]);
                                } else {
                                  if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("def")))) {
                                    RT["poet::print"]("RT.__def(");
                                    RT["poet::pr"](x_26[1][1]);
                                    RT["poet::print"](", ");
                                    RT["poet/compiler/emitter::emit"](x_26[2]);
                                    return RT["poet::print"](")");
                                  } else {
                                    if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("defmacro")))) {
                                      RT["poet::print"]("RT.__defmacro(");
                                      RT["poet::pr"](x_26[1][1]);
                                      RT["poet::print"](", ");
                                      RT["poet/compiler/emitter::emit"](x_26[2]);
                                      return RT["poet::print"](")");
                                    } else {
                                      if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("set")))) {
                                        RT["poet/compiler/emitter::emit"](x_26[1]);
                                        RT["poet::print"](" = ");
                                        return RT["poet/compiler/emitter::emit"](x_26[2]);
                                      } else {
                                        if (RT.__truthy(RT["poet::="](x_27, RT["poet::keyword"]("prop")))) {
                                          RT["poet/compiler/emitter::emit"](x_26[1]);
                                          RT["poet::print"]("[");
                                          RT["poet/compiler/emitter::emit"](x_26[2]);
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
    };
  });
})(RT);// begin poet/compiler
(function init(RT) {
RT.__import('poet/compiler', 'poet', null);
RT.__import('poet/compiler', 'poet/reader', 'r');
RT.__import('poet/compiler', 'poet/compiler/linearizer', 'l');
RT.__import('poet/compiler', 'poet/compiler/emitter', 'e');
if (RT.__modules) { RT.__modules['poet/compiler'].ready = true; }

  RT.__def("poet/compiler::STRICT", "'use strict';\n");
  RT.__def("poet/compiler::*last-source-position*", null);
  RT.__def("poet/compiler::macroexpand*", function(x_1, x_2) {
    return RT["poet/expander::expand"](x_1, RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]));
  });
  RT.__def("poet/compiler::compile-top-level", function(x_3, x_4, x_5) {
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_6;
    x_6 = [];
    let x_7;
    x_7 = [];
    let x_8;
    x_8 = x_7;
    let x_9;
    x_9 = x_3[Symbol["iterator"]]();
    let x_10;
    x_10 = x_9;
    let x_11;
    x_11 = x_10["next"]();
    let x_12;
    x_12 = x_11;
    let x_13;
    for (;;) {
      let x_14;
      x_14 = RT["poet::not"](x_12["done"]);
      if (RT.__truthy(x_14)) {
        let x_15;
        x_15 = x_12["value"];
        let x_16;
        x_16 = x_15;
        x_12 = x_10["next"]();
        let x_17;
        let x_18;
        x_18 = RT["poet/compiler::macroexpand*"](x_16, x_4);
        let x_19;
        x_19 = RT["poet/compiler/linearizer::linearize"](x_18);
        let x_20;
        x_20 = [];
        let x_21;
        x_21 = x_20;
        let x_22;
        x_22 = x_19[Symbol["iterator"]]();
        let x_23;
        x_23 = x_22;
        let x_24;
        x_24 = x_23["next"]();
        let x_25;
        x_25 = x_24;
        let x_26;
        for (;;) {
          let x_27;
          x_27 = RT["poet::not"](x_25["done"]);
          if (RT.__truthy(x_27)) {
            let x_28;
            x_28 = x_25["value"];
            let x_29;
            x_29 = x_28;
            x_25 = x_23["next"]();
            x_26 = x_21["push"](x_6["push"](x_29));
          } else {
            break;
          };
        };
        x_17 = x_21;
        x_13 = x_8["push"](x_17);
      } else {
        break;
      };
    };
    let x_30;
    let x_31;
    x_31 = function() {
      return RT["poet/compiler/emitter::emit-block"](x_6, x_5);
    };
    x_30 = RT["poet::with-out-string"](x_31);
    let x_32;
    x_32 = RT["poet::str"]("function init(RT) ", x_30);
    return x_32;
  });
  RT.__def("poet/compiler::eval-top-level", function(x_33, x_34) {
    let x_35;
    x_35 = RT["poet::new"](Function, RT["poet::str"](RT["poet/compiler::STRICT"], "return ", x_33));
    let x_36;
    x_36 = x_35();
    return x_36(x_34);
  });
  RT.__def("poet/compiler::compile-and-eval", function(x_37, x_38, x_39) {
    let x_40;
    x_40 = [];
    let x_41;
    x_41 = [];
    let x_42;
    x_42 = x_41;
    let x_43;
    x_43 = x_37[Symbol["iterator"]]();
    let x_44;
    x_44 = x_43;
    let x_45;
    x_45 = x_44["next"]();
    let x_46;
    x_46 = x_45;
    let x_47;
    for (;;) {
      let x_48;
      x_48 = RT["poet::not"](x_46["done"]);
      if (RT.__truthy(x_48)) {
        let x_49;
        x_49 = x_46["value"];
        let x_50;
        x_50 = x_49;
        x_46 = x_44["next"]();
        let x_51;
        let x_52;
        x_52 = RT["poet::get-meta"](RT["poet::keyword"]("poet/reader::source"), x_50);
        try {
          let x_53;
          x_53 = RT["poet/compiler::compile-top-level"]([x_50], x_38);
          x_40["push"](x_53);
          x_51 = RT["poet/compiler::eval-top-level"](x_53, x_39);
        } catch (x_54) {
          RT["poet::print"]("error on form ");
          RT["poet::pr"](x_50);
          RT["poet::print"](" at ");
          RT["poet::prn"](x_52);
          throw x_54;
        };
        x_47 = x_42["push"](x_51);
      } else {
        break;
      };
    };
    return x_40;
  });
  RT.__def("poet/compiler::load-cached-module", function(x_55, x_56, x_57) {
    let x_58;
    x_58 = x_57["__artifact_store"]["get"](x_56);
    if (RT.__truthy(x_58)) {
      return RT["poet/compiler::eval-top-level"](RT["poet::str"]("function init(RT) {", x_58, "}"), x_57);
    } else {
      return x_57["__artifact_store"]["put"](x_56, RT["poet/compiler::pieces->artifact"](RT["poet/compiler::compile-and-eval"](x_55, x_56, x_57)));
    };
  });
  RT.__def("poet/compiler::pieces->artifact", function(x_59) {
    let x_60;
    x_60 = [];
    let x_61;
    x_61 = [];
    let x_62;
    x_62 = x_61;
    let x_63;
    x_63 = x_59[Symbol["iterator"]]();
    let x_64;
    x_64 = x_63;
    let x_65;
    x_65 = x_64["next"]();
    let x_66;
    x_66 = x_65;
    let x_67;
    for (;;) {
      let x_68;
      x_68 = RT["poet::not"](x_66["done"]);
      if (RT.__truthy(x_68)) {
        let x_69;
        x_69 = x_66["value"];
        let x_70;
        x_70 = x_69;
        x_66 = x_64["next"]();
        x_67 = x_62["push"](x_60["push"](RT["poet::str"]("(", x_70, ")(RT);\n")));
      } else {
        break;
      };
    };
    return x_60["join"]("");
  });
  RT.__def("poet/compiler::compile-and-eval-module", function(x_71, x_72) {
    let x_73;
    x_73 = RT["poet/compiler::get-or-load-module"](x_71);
    let x_74;
    x_74 = RT["poet/compiler::*load-resource*"](RT["poet::str"](x_71, ".poet"));
    let x_75;
    x_75 = RT["poet/reader::read-all"](x_74, x_71);
    let x_76;
    x_76 = [];
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_77;
    x_77 = [];
    let x_78;
    x_78 = x_77;
    let x_79;
    x_79 = RT["poet::rest"](x_75)[Symbol["iterator"]]();
    let x_80;
    x_80 = x_79;
    let x_81;
    x_81 = x_80["next"]();
    let x_82;
    x_82 = x_81;
    let x_83;
    for (;;) {
      let x_84;
      x_84 = RT["poet::not"](x_82["done"]);
      if (RT.__truthy(x_84)) {
        let x_85;
        x_85 = x_82["value"];
        let x_86;
        x_86 = x_85;
        x_82 = x_80["next"]();
        let x_87;
        let x_88;
        x_88 = RT["poet::macroexpand"](x_86, RT["poet/compiler::host-make-lexical-env-from-module"](x_71));
        let x_89;
        x_89 = RT["poet/compiler/linearizer::linearize"](x_88);
        let x_90;
        x_90 = RT["poet/compiler/emitter::emit-string"](x_89);
        x_87 = x_76["push"](x_90);
        x_83 = x_78["push"](x_87);
      } else {
        break;
      };
    };
    let x_91;
    x_91 = RT["poet::str"]("return function(RT) {", x_76["join"](""), "}");
    let x_92;
    x_92 = RT["poet::new"](Function, x_91);
    let x_93;
    x_93 = x_92();
    return x_93(x_72);
  });
  RT.__def("poet/compiler::compile-module", function(x_94, x_95) {
    let x_96;
    x_96 = x_95["__retrieve_module"](x_94);
    x_95["__current_module"] = x_94;
    let x_97;
    x_97 = x_95["__load_poet_file"](x_94);
    let x_98;
    x_98 = RT["poet/reader::read-all"](x_97);
    let x_99;
    x_99 = RT["poet::first"](x_98);
    let x_100;
    x_100 = RT["poet::rest"](x_98);
    let x_101;
    x_101 = RT["poet/compiler::create-import-stubs-from-header"](x_99);
    let x_102;
    x_102 = RT["poet/compiler::compile-top-level"](x_100, x_94, x_101);
    return x_102;
  });
  RT.__def("poet/compiler::create-import-stubs-from-header", function(x_103) {
    let x_104;
    x_104 = [];
    let x_105;
    x_105 = RT["poet::first"](RT["poet::rest"](x_103));
    let x_106;
    x_106 = [];
    let x_107;
    x_107 = x_106;
    let x_108;
    x_108 = RT["poet::rest"](RT["poet::rest"](x_103))[Symbol["iterator"]]();
    let x_109;
    x_109 = x_108;
    let x_110;
    x_110 = x_109["next"]();
    let x_111;
    x_111 = x_110;
    let x_112;
    for (;;) {
      let x_113;
      x_113 = RT["poet::not"](x_111["done"]);
      if (RT.__truthy(x_113)) {
        let x_114;
        x_114 = x_111["value"];
        let x_115;
        x_115 = x_114;
        x_111 = x_109["next"]();
        let x_116;
        let x_117;
        x_117 = RT["poet::apply"](RT["poet::array"], x_115);
        if (RT.__truthy(RT["poet::="](x_117[0], RT["poet::keyword"]("use")))) {
          if (RT.__truthy(RT["poet::="](x_117[2], RT["poet::keyword"]("prefix")))) {
            x_116 = x_104["push"](RT["poet::str"]("RT.__import('", x_105, "', '", x_117[1], "', '", x_117[3], "');\n"));
          } else {
            x_116 = x_104["push"](RT["poet::str"]("RT.__import('", x_105, "', '", x_117[1], "', null);\n"));
          };
        } else {
          x_116 = null;
        };
        x_112 = x_107["push"](x_116);
      } else {
        break;
      };
    };
    x_104["push"](RT["poet::str"]("if (RT.__modules) { RT.__modules['", x_105, "'].ready = true; }\n"));
    return RT["poet::str"]("\n", x_104["join"](""));
  });
})(RT);
}