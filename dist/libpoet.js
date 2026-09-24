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
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("let"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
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
      x_76 = RT["poet::->name*"](x_71[x_73]);
      let x_77;
      x_77 = x_71[RT["poet::inc"](x_73)];
      x_73 = RT["poet::+"](x_73, 2);
      x_72[x_76] = x_77;
      x_74 = x_72[x_76];
    };
    Object["freeze"](x_72);
    return x_72;
  });
  RT.__def("poet::object", function(...x_78) {
    let x_79;
    x_79 = Object();
    x_79[RT["poet::-object-symbol"]] = true;
    let x_80;
    x_80 = 0;
    let x_81;
    for (;;) {
      let x_82;
      x_82 = RT["poet::<"](x_80, x_78["length"]);
      if (RT.__truthy(x_82)) {
        ;
      } else {
        break;
      };
      let x_83;
      x_83 = RT["poet::->name*"](x_78[x_80]);
      let x_84;
      x_84 = x_78[RT["poet::inc"](x_80)];
      x_80 = RT["poet::+"](x_80, 2);
      x_79[x_83] = x_84;
      x_81 = x_79[x_83];
    };
    return x_79;
  });
  RT.__def("poet::object?", function(x_85) {
    let x_86;
    x_86 = RT["poet::instance?"](x_85, Object);
    if (RT.__truthy(x_86)) {
      return RT["poet::in-object?"](RT["poet::-object-symbol"], x_85);
    } else {
      return x_86;
    };
  });
  RT.__def("poet::record?", function(x_87) {
    let x_88;
    x_88 = RT["poet::instance?"](x_87, Object);
    if (RT.__truthy(x_88)) {
      return RT["poet::in-object?"](RT["poet::-record-symbol"], x_87);
    } else {
      return x_88;
    };
  });
  RT.__def("poet::->array", function(x_89) {
    let x_90;
    x_90 = [];
    let x_91;
    x_91 = x_89[Symbol["iterator"]]();
    let x_92;
    x_92 = x_91["next"]();
    let x_93;
    for (;;) {
      let x_94;
      x_94 = RT["poet::not"](x_92["done"]);
      if (RT.__truthy(x_94)) {
        ;
      } else {
        break;
      };
      let x_95;
      x_95 = x_92["value"];
      x_92 = x_91["next"]();
      x_93 = x_90["push"](x_95);
    };
    return x_90;
  });
  RT.__def("poet::range", function(x_96, x_97, x_98) {
    let x_99;
    x_99 = arguments["length"];
    if (RT.__truthy(RT["poet::=="](x_99, 0))) {
      throw RT["poet::new"](Error, "range takes at least 1 argument but got 0");
    } else {
      if (RT.__truthy(RT["poet::=="](x_99, 1))) {
        return RT["poet::range*"](0, x_96, 1);
      } else {
        if (RT.__truthy(RT["poet::=="](x_99, 2))) {
          let x_100;
          if (RT.__truthy(RT["poet::<="](x_96, x_97))) {
            x_100 = 1;
          } else {
            x_100 = -1;
          };
          return RT["poet::range*"](x_96, x_97, x_100);
        } else {
          if (RT.__truthy(RT["poet::=="](x_99, 3))) {
            return RT["poet::range*"](x_96, x_97, x_98);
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
  RT.__def("poet::range*", function(x_101, x_102, x_103) {
    if (RT.__truthy(RT["poet::<="](x_101, x_102))) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::>"](x_103, 0)))) {
          throw RT["poet::new"](Error, "start is lower than end but called with step zero or negative step");
        } else {
        };
      };
    } else {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::<"](x_103, 0)))) {
          throw RT["poet::new"](Error, "start is greater than end but called with positive or zero step");
        } else {
        };
      };
    };
    let x_104;
    x_104 = Object();
    x_104[Symbol["iterator"]] = function() {
      let x_105;
      x_105 = x_101;
      let x_106;
      x_106 = function() {
        let x_107;
        if (RT.__truthy(RT["poet::>"](x_103, 0))) {
          x_107 = RT["poet::>="](x_105, x_102);
        } else {
          x_107 = RT["poet::<="](x_105, x_102);
        };
        if (RT.__truthy(x_107)) {
          return RT["poet::record"](RT["poet::keyword"]("value"), (void 0), RT["poet::keyword"]("done"), true);
        } else {
          let x_108;
          x_108 = x_105;
          x_105 = RT["poet::+"](x_105, x_103);
          return RT["poet::record"](RT["poet::keyword"]("value"), x_108, RT["poet::keyword"]("done"), false);
        };
      };
      return RT["poet::record"](RT["poet::keyword"]("next"), x_106);
    };
    return x_104;
  });
  RT.__def("poet::->name*", function(x_109) {
    if (RT.__truthy(RT["poet::string?"](x_109))) {
      return x_109;
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_109))) {
        return x_109["name"];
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
  RT.__def("poet::make-generic-fn*", function(x_110, x_111) {
    let x_112;
    x_112 = Symbol(x_110);
    let x_113;
    x_113 = function(x_114, ...x_115) {
      let x_116;
      x_116 = x_113[RT["poet::generic-default-symbol"]];
      let x_117;
      if (RT.__truthy(RT["poet::void?"](x_114))) {
        let x_118;
        x_118 = x_113[RT["poet::generic-void-symbol"]];
        if (RT.__truthy(x_118)) {
          x_117 = x_118;
        } else {
          x_117 = x_116;
        };
      } else {
        if (RT.__truthy(RT["poet::nil?"](x_114))) {
          let x_119;
          x_119 = x_113[RT["poet::generic-nil-symbol"]];
          if (RT.__truthy(x_119)) {
            x_117 = x_119;
          } else {
            x_117 = x_116;
          };
        } else {
          if (RT.__truthy(x_114["constructor"])) {
            let x_120;
            x_120 = x_114["constructor"][x_112];
            if (RT.__truthy(x_120)) {
              x_117 = x_120;
            } else {
              x_117 = x_116;
            };
          } else {
            x_117 = null;
          };
        };
      };
      if (RT.__truthy(RT["poet::not"](x_117))) {
        throw RT["poet::new"](Error, RT["poet::-str"]("no implementation found for generic function: ", x_110));
      } else {
      };
      return RT["poet::apply"](x_117, x_114, x_115);
    };
    x_113[RT["poet::generic-default-symbol"]] = x_111;
    x_113[RT["poet::generic-unique-symbol"]] = x_112;
    return x_113;
  });
  RT.__def("poet::extend-generic-fn*", function(x_121, x_122, x_123) {
    if (RT.__truthy(RT["poet::void?"](x_122))) {
      x_121[RT["poet::generic-void-symbol"]] = x_123;
    } else {
      if (RT.__truthy(RT["poet::nil?"](x_122))) {
        x_121[RT["poet::generic-nil-symbol"]] = x_123;
      } else {
        if (RT.__truthy(RT["poet::in-object?"](RT["poet::generic-alias-symbol"], x_122))) {
          RT["poet::extend-generic-fn*"](x_121, x_122[RT["poet::generic-alias-symbol"]], x_123);
        } else {
          x_122[x_121[RT["poet::generic-unique-symbol"]]] = x_123;
        };
      };
    };
    return null;
  });
  RT.__def("poet::set-generic-alias", function(x_124, x_125) {
    x_124[RT["poet::generic-alias-symbol"]] = x_125;
    return x_124[RT["poet::generic-alias-symbol"]];
  });
  RT.__def("poet::set-generic-default!", function(x_126, x_127) {
    x_126[RT["poet::generic-default-symbol"]] = x_127;
    return x_126[RT["poet::generic-default-symbol"]];
  });
  RT.__def("poet::->name", RT["poet::make-generic-fn*"](RT["poet::sym"]("->name")["name"], (void 0)));
  RT.__def("poet::empty?", RT["poet::make-generic-fn*"](RT["poet::sym"]("empty?")["name"], (void 0)));
  RT.__def("poet::dup", RT["poet::make-generic-fn*"](RT["poet::sym"]("dup")["name"], (void 0)));
  RT.__def("poet::len", RT["poet::make-generic-fn*"](RT["poet::sym"]("len")["name"], (void 0)));
  RT.__def("poet::first", RT["poet::make-generic-fn*"](RT["poet::sym"]("first")["name"], (void 0)));
  RT.__def("poet::rest", RT["poet::make-generic-fn*"](RT["poet::sym"]("rest")["name"], (void 0)));
  let x_128;
  x_128 = function(x_129) {
    return JSON["stringify"](x_129);
  };
  RT.__def("poet::stringify", RT["poet::make-generic-fn*"](RT["poet::sym"]("stringify")["name"], x_128));
  let x_130;
  x_130 = function(x_131, x_132, x_133) {
    return RT["poet::=="](x_131, x_132);
  };
  RT.__def("poet::=", RT["poet::make-generic-fn*"](RT["poet::sym"]("=")["name"], x_130));
  RT.__def("poet::not=", function(x_134, x_135) {
    return RT["poet::not"](RT["poet::="](x_134, x_135));
  });
  RT.__def("poet::List", function(x_136, x_137) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::number?"](x_136)))) {
        throw RT["poet::new"](Error, "size must be a number");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      let x_138;
      let x_139;
      x_139 = RT["poet::nil?"](x_137);
      if (RT.__truthy(x_139)) {
        x_138 = x_139;
      } else {
        x_138 = RT["poet::instance?"](x_137, RT["poet::ListNode"]);
      };
      if (RT.__truthy(RT["poet::not"](x_138))) {
        throw RT["poet::new"](Error, "nodes must be #nil or ListNode");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::List"]))) {
      this["size"] = x_136;
      this["nodes"] = x_137;
      return this;
    } else {
      return RT["poet::new"](RT["poet::List"], x_136, x_137);
    };
  });
  RT.__def("poet::ListNode", function(x_140, x_141) {
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::ListNode"]))) {
      this["head"] = x_140;
      this["tail"] = x_141;
      return this;
    } else {
      return RT["poet::new"](RT["poet::ListNode"], x_140, x_141);
    };
  });
  RT.__def("poet::cons", function(x_142, x_143) {
    return RT["poet::List"](RT["poet::inc"](x_143["size"]), RT["poet::ListNode"](x_142, x_143["nodes"]));
  });
  RT["poet::List"]["prototype"][Symbol["iterator"]] = function() {
    let x_144;
    x_144 = this["nodes"];
    let x_145;
    x_145 = function() {
      if (RT.__truthy(RT["poet::nil?"](x_144))) {
        return RT["poet::record"](RT["poet::keyword"]("done"), true);
      } else {
        let x_146;
        x_146 = x_144["head"];
        x_144 = x_144["tail"];
        return RT["poet::record"](RT["poet::keyword"]("value"), x_146, RT["poet::keyword"]("done"), false);
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("next"), x_145);
  };
  RT.__def("poet::array->list", function(x_147) {
    let x_148;
    x_148 = RT["poet::List"](0, null);
    let x_149;
    x_149 = RT["poet::dec"](x_147["length"]);
    let x_150;
    for (;;) {
      let x_151;
      x_151 = RT["poet::>="](x_149, 0);
      if (RT.__truthy(x_151)) {
        ;
      } else {
        break;
      };
      x_148 = RT["poet::cons"](x_147[x_149], x_148);
      x_149 = RT["poet::dec"](x_149);
      x_150 = x_149;
    };
    return x_148;
  });
  RT.__def("poet::list", function(...x_152) {
    return RT["poet::array->list"](x_152);
  });
  RT.__def("poet::list?", function(x_153) {
    return RT["poet::instance?"](x_153, RT["poet::List"]);
  });
  RT["poet::set-generic-alias"](RT["poet::list"], RT["poet::List"]);
  RT.__def("poet::array", function(...x_154) {
    return x_154;
  });
  RT.__def("poet::array?", function(x_155) {
    return Array["isArray"](x_155);
  });
  let x_156;
  x_156 = function(x_157) {
    return x_157["slice"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Array, x_156);
  let x_158;
  x_158 = function(x_159) {
    return RT["poet::new"](Map, Array["from"](x_159));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Map, x_158);
  let x_160;
  x_160 = function(x_161) {
    return RT["poet::new"](Set, Array["from"](x_161));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Set, x_160);
  let x_162;
  x_162 = function(x_163) {
    return Object["assign"](Object(), x_163);
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Object, x_162);
  let x_164;
  x_164 = function(x_165) {
    return x_165;
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], String, x_164);
  let x_166;
  x_166 = function(x_167) {
    return x_167["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::sym"], x_166);
  let x_168;
  x_168 = function(x_169) {
    return x_169["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::keyword"], x_168);
  let x_170;
  x_170 = function(x_171) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], null, x_170);
  let x_172;
  x_172 = function(x_173) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], (void 0), x_172);
  let x_174;
  x_174 = function(x_175) {
    return RT["poet::=="](x_175, "");
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], String, x_174);
  let x_176;
  x_176 = function(x_177) {
    return RT["poet::=="](x_177["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Array, x_176);
  let x_178;
  x_178 = function(x_179) {
    return RT["poet::=="](x_179["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], RT["poet::List"], x_178);
  let x_180;
  x_180 = function(x_181) {
    return RT["poet::=="](x_181["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Map, x_180);
  let x_182;
  x_182 = function(x_183) {
    return RT["poet::=="](x_183["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Set, x_182);
  let x_184;
  x_184 = function(x_185) {
    return RT["poet::=="](Object["keys"](x_185)["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Object, x_184);
  let x_186;
  x_186 = function(x_187) {
    return x_187["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], String, x_186);
  let x_188;
  x_188 = function(x_189) {
    return x_189["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Array, x_188);
  let x_190;
  x_190 = function(x_191) {
    return x_191["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], RT["poet::List"], x_190);
  let x_192;
  x_192 = function(x_193) {
    return x_193["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Map, x_192);
  let x_194;
  x_194 = function(x_195) {
    return x_195["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Set, x_194);
  let x_196;
  x_196 = function(x_197) {
    return Object["keys"](x_197)["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Object, x_196);
  let x_198;
  x_198 = function(x_199) {
    return x_199[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], String, x_198);
  let x_200;
  x_200 = function(x_201) {
    return x_201[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], Array, x_200);
  let x_202;
  x_202 = function(x_203) {
    let x_204;
    x_204 = x_203["nodes"];
    if (RT.__truthy(x_204)) {
      return x_203["nodes"]["head"];
    } else {
      return x_204;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], RT["poet::List"], x_202);
  let x_205;
  x_205 = function(x_206) {
    return x_206["substring"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], String, x_205);
  let x_207;
  x_207 = function(x_208) {
    return x_208["slice"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], Array, x_207);
  let x_209;
  x_209 = function(x_210) {
    if (RT.__truthy(RT["poet::="](0, x_210["size"]))) {
      return x_210;
    } else {
      return RT["poet::List"](RT["poet::dec"](x_210["size"]), x_210["nodes"]["tail"]);
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], RT["poet::List"], x_209);
  RT.__def("poet::circular-stringify-token", "<circular>");
  RT.__def("poet::-stringifier", function(x_211) {
    return function(x_212, x_213) {
      let x_214;
      x_214 = x_213;
      if (RT.__truthy(x_214)) {
        x_213 = x_214;
      } else {
        x_213 = RT["poet::new"](Set);
      };
      if (RT.__truthy(x_213["has"](x_212))) {
        return RT["poet::circular-stringify-token"];
      } else {
        x_213["add"](x_212);
        let x_215;
        x_215 = x_211(x_212, x_213);
        x_213["delete"](x_212);
        return x_215;
      };
    };
  });
  let x_216;
  x_216 = function(x_217, x_218) {
    let x_219;
    let x_220;
    x_220 = [];
    let x_221;
    x_221 = Object["keys"](x_217)[Symbol["iterator"]]();
    let x_222;
    x_222 = x_221["next"]();
    let x_223;
    for (;;) {
      let x_224;
      x_224 = RT["poet::not"](x_222["done"]);
      if (RT.__truthy(x_224)) {
        ;
      } else {
        break;
      };
      let x_225;
      x_225 = x_222["value"];
      x_222 = x_221["next"]();
      x_223 = x_220["push"](RT["poet::-str"](":", x_225, " ", RT["poet::stringify"](x_217[x_225], x_218)));
    };
    x_219 = x_220;
    return RT["poet::-str"]("{", x_219["join"](" "), "}");
  };
  RT.__def("poet::-stringify-object", RT["poet::-stringifier"](x_216));
  let x_226;
  x_226 = function(x_227, x_228) {
    if (RT.__truthy(RT["poet::instance?"](x_227, Object))) {
      return RT["poet::-stringify-object"](x_227, x_228);
    } else {
      return JSON["stringify"](x_227);
    };
  };
  RT["poet::set-generic-default!"](RT["poet::stringify"], x_226);
  let x_229;
  x_229 = function(x_230, x_231) {
    return "#nil";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], null, x_229);
  let x_232;
  x_232 = function(x_233, x_234) {
    return "#void";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], (void 0), x_232);
  let x_235;
  x_235 = function(x_236, x_237) {
    if (RT.__truthy(x_236)) {
      return "#t";
    } else {
      return "#f";
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Boolean, x_235);
  let x_238;
  x_238 = function(x_239, x_240) {
    return x_239["toString"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Number, x_238);
  let x_241;
  x_241 = function(x_242, x_243) {
    return RT["poet::str"]("#<js::Symbol ", x_242["toString"]());
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Symbol, x_241);
  let x_244;
  x_244 = function(x_245, x_246) {
    return x_245["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::sym"], x_244);
  let x_247;
  x_247 = function(x_248, x_249) {
    return RT["poet::str"](":", x_248["name"]);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::keyword"], x_247);
  let x_250;
  x_250 = function(x_251, x_252) {
    return JSON["stringify"](x_251);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], String, x_250);
  let x_253;
  x_253 = function(x_254, x_255) {
    let x_256;
    let x_257;
    x_257 = [];
    let x_258;
    x_258 = x_254[Symbol["iterator"]]();
    let x_259;
    x_259 = x_258["next"]();
    let x_260;
    for (;;) {
      let x_261;
      x_261 = RT["poet::not"](x_259["done"]);
      if (RT.__truthy(x_261)) {
        ;
      } else {
        break;
      };
      let x_262;
      x_262 = x_259["value"];
      x_259 = x_258["next"]();
      x_260 = x_257["push"](RT["poet::stringify"](x_262, x_255));
    };
    x_256 = x_257;
    return RT["poet::-str"]("[", x_256["join"](" "), "]");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Array, RT["poet::-stringifier"](x_253));
  let x_263;
  x_263 = function(x_264, x_265) {
    let x_266;
    let x_267;
    x_267 = [];
    let x_268;
    x_268 = x_264[Symbol["iterator"]]();
    let x_269;
    x_269 = x_268["next"]();
    let x_270;
    for (;;) {
      let x_271;
      x_271 = RT["poet::not"](x_269["done"]);
      if (RT.__truthy(x_271)) {
        ;
      } else {
        break;
      };
      let x_272;
      x_272 = x_269["value"];
      x_269 = x_268["next"]();
      x_270 = x_267["push"](RT["poet::stringify"](x_272, x_265));
    };
    x_266 = x_267;
    return RT["poet::-str"]("(", x_266["join"](" "), ")");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::List"], RT["poet::-stringifier"](x_263));
  let x_273;
  x_273 = function(x_274, x_275) {
    let x_276;
    let x_277;
    x_277 = [];
    let x_278;
    x_278 = x_274["entries"]()[Symbol["iterator"]]();
    let x_279;
    x_279 = x_278["next"]();
    let x_280;
    for (;;) {
      let x_281;
      x_281 = RT["poet::not"](x_279["done"]);
      if (RT.__truthy(x_281)) {
        ;
      } else {
        break;
      };
      let x_282;
      x_282 = x_279["value"];
      x_279 = x_278["next"]();
      x_280 = x_277["push"](RT["poet::stringify"](x_282, x_275));
    };
    x_276 = x_277;
    return RT["poet::-str"]("#<js::Map ", x_276["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Map, RT["poet::-stringifier"](x_273));
  let x_283;
  x_283 = function(x_284, x_285) {
    let x_286;
    let x_287;
    x_287 = [];
    let x_288;
    x_288 = x_284["values"]()[Symbol["iterator"]]();
    let x_289;
    x_289 = x_288["next"]();
    let x_290;
    for (;;) {
      let x_291;
      x_291 = RT["poet::not"](x_289["done"]);
      if (RT.__truthy(x_291)) {
        ;
      } else {
        break;
      };
      let x_292;
      x_292 = x_289["value"];
      x_289 = x_288["next"]();
      x_290 = x_287["push"](RT["poet::stringify"](x_292, x_285));
    };
    x_286 = x_287;
    return RT["poet::-str"]("#<js::Set ", x_286["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Set, RT["poet::-stringifier"](x_283));
  RT.__def("poet::str", function(...x_293) {
    let x_294;
    let x_295;
    x_295 = [];
    let x_296;
    x_296 = x_293[Symbol["iterator"]]();
    let x_297;
    x_297 = x_296["next"]();
    let x_298;
    for (;;) {
      let x_299;
      x_299 = RT["poet::not"](x_297["done"]);
      if (RT.__truthy(x_299)) {
        ;
      } else {
        break;
      };
      let x_300;
      x_300 = x_297["value"];
      x_297 = x_296["next"]();
      let x_301;
      if (RT.__truthy(RT["poet::string?"](x_300))) {
        x_301 = x_300;
      } else {
        x_301 = RT["poet::stringify"](x_300);
      };
      x_298 = x_295["push"](x_301);
    };
    x_294 = x_295;
    return x_294["join"]("");
  });
  RT.__def("poet::pr", function(...x_302) {
    let x_303;
    let x_304;
    x_304 = [];
    let x_305;
    x_305 = x_302[Symbol["iterator"]]();
    let x_306;
    x_306 = x_305["next"]();
    let x_307;
    for (;;) {
      let x_308;
      x_308 = RT["poet::not"](x_306["done"]);
      if (RT.__truthy(x_308)) {
        ;
      } else {
        break;
      };
      let x_309;
      x_309 = x_306["value"];
      x_306 = x_305["next"]();
      x_307 = x_304["push"](RT["poet::stringify"](x_309));
    };
    x_303 = x_304;
    return RT["poet::*out*"](x_303["join"](" "));
  });
  RT.__def("poet::prn", function(...x_310) {
    RT["poet::apply"](RT["poet::pr"], x_310);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::print", function(...x_311) {
    return RT["poet::*out*"](RT["poet::apply"](RT["poet::str"], x_311));
  });
  RT.__def("poet::println", function(...x_312) {
    RT["poet::apply"](RT["poet::print"], x_312);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::pr-str", function(...x_313) {
    let x_314;
    x_314 = function() {
      return RT["poet::apply"](RT["poet::pr"], x_313);
    };
    return RT["poet::with-out-string"](x_314);
  });
  RT.__def("poet::with-out-string", function(x_315) {
    let x_316;
    x_316 = RT["poet::*out*"];
    let x_317;
    x_317 = [];
    RT["poet::*out*"] = function(x_318) {
      return x_317["push"](x_318);
    };
    try {
      x_315();
    } catch (x_319) {
      throw x_319;
    } finally {
      RT["poet::*out*"] = x_316;
    };
    return x_317["join"]("");
  });
  RT.__def("poet::-has-pair?", function(x_320, x_321, x_322) {
    let x_323;
    x_323 = false;
    let x_324;
    x_324 = [];
    let x_325;
    x_325 = x_322[Symbol["iterator"]]();
    let x_326;
    x_326 = x_325["next"]();
    let x_327;
    for (;;) {
      let x_328;
      x_328 = RT["poet::not"](x_326["done"]);
      if (RT.__truthy(x_328)) {
        ;
      } else {
        break;
      };
      let x_329;
      x_329 = x_326["value"];
      x_326 = x_325["next"]();
      let x_330;
      let x_331;
      let x_332;
      x_332 = RT["poet::=="](x_329[0], x_320);
      if (RT.__truthy(x_332)) {
        x_331 = RT["poet::=="](x_329[1], x_321);
      } else {
        x_331 = x_332;
      };
      if (RT.__truthy(x_331)) {
        x_323 = true;
        x_330 = x_323;
      } else {
        x_330 = null;
      };
      x_327 = x_324["push"](x_330);
    };
    return x_323;
  });
  RT.__def("poet::-iterable-compare", function(x_333, x_334, x_335) {
    let x_336;
    x_336 = x_335;
    if (RT.__truthy(x_336)) {
      x_335 = x_336;
    } else {
      x_335 = [];
    };
    x_335["push"]([x_333, x_334]);
    let x_337;
    x_337 = x_333[Symbol["iterator"]]();
    let x_338;
    x_338 = x_334[Symbol["iterator"]]();
    let x_339;
    x_339 = x_337["next"]();
    let x_340;
    x_340 = x_338["next"]();
    let x_341;
    x_341 = true;
    let x_342;
    for (;;) {
      let x_343;
      let x_344;
      x_344 = x_341;
      if (RT.__truthy(x_344)) {
        let x_345;
        x_345 = RT["poet::="](x_339["done"], false);
        if (RT.__truthy(x_345)) {
          x_343 = RT["poet::="](x_340["done"], false);
        } else {
          x_343 = x_345;
        };
      } else {
        x_343 = x_344;
      };
      if (RT.__truthy(x_343)) {
        ;
      } else {
        break;
      };
      x_341 = RT["poet::="](x_339["value"], x_340["value"], x_335);
      x_339 = x_337["next"]();
      x_340 = x_338["next"]();
      x_342 = x_335["pop"]();
    };
    let x_346;
    x_346 = x_341;
    if (RT.__truthy(x_346)) {
      let x_347;
      x_347 = RT["poet::="](x_339["done"], true);
      if (RT.__truthy(x_347)) {
        return RT["poet::="](x_340["done"], true);
      } else {
        return x_347;
      };
    } else {
      return x_346;
    };
  });
  let x_348;
  x_348 = function(x_349, x_350) {
    let x_351;
    x_351 = RT["poet::instance?"](x_350, RT["poet::sym"]);
    if (RT.__truthy(x_351)) {
      return RT["poet::=="](x_349["name"], x_350["name"]);
    } else {
      return x_351;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::sym"], x_348);
  let x_352;
  x_352 = function(x_353, x_354, x_355) {
    let x_356;
    x_356 = x_355;
    if (RT.__truthy(x_356)) {
      x_355 = x_356;
    } else {
      x_355 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_354)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_353["length"], x_354["length"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_353, x_354, x_355))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_353, x_354, x_355);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], Array, x_352);
  let x_357;
  x_357 = function(x_358, x_359, x_360) {
    let x_361;
    x_361 = x_360;
    if (RT.__truthy(x_361)) {
      x_360 = x_361;
    } else {
      x_360 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::list?"](x_359)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_358["size"], x_359["size"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_358, x_359, x_360))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_358, x_359, x_360);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::List"], x_357);
  RT.__def("poet::interleave", function(x_362, x_363) {
    let x_364;
    x_364 = [];
    let x_365;
    x_365 = Math["max"](RT["poet::len"](x_362), RT["poet::len"](x_363));
    let x_366;
    x_366 = x_362[Symbol["iterator"]]();
    let x_367;
    x_367 = x_363[Symbol["iterator"]]();
    let x_368;
    x_368 = x_366["next"]()["value"];
    let x_369;
    x_369 = x_367["next"]()["value"];
    let x_370;
    x_370 = [];
    let x_371;
    x_371 = RT["poet::range"](0, x_365)[Symbol["iterator"]]();
    let x_372;
    x_372 = x_371["next"]();
    let x_373;
    for (;;) {
      let x_374;
      x_374 = RT["poet::not"](x_372["done"]);
      if (RT.__truthy(x_374)) {
        ;
      } else {
        break;
      };
      let x_375;
      x_375 = x_372["value"];
      x_372 = x_371["next"]();
      let x_376;
      x_364["push"](x_368);
      x_364["push"](x_369);
      x_368 = x_366["next"]()["value"];
      x_369 = x_367["next"]()["value"];
      x_376 = x_369;
      x_373 = x_370["push"](x_376);
    };
    return x_364;
  });
  RT.__def("poet::-get-meta-store", function(x_377) {
    if (RT.__truthy(RT["poet::string?"](x_377))) {
      return RT["poet::*metadata*"]["get"](x_377);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_377))) {
        return RT["poet::*metadata*"]["get"](x_377["name"]);
      } else {
        throw RT["poet::new"](Error, "meta store key must be a string or keyword");
      };
    };
  });
  RT.__def("poet::get-meta", function(x_378, x_379) {
    let x_380;
    x_380 = RT["poet::-get-meta-store"](x_378);
    if (RT.__truthy(x_380)) {
      return x_380["get"](x_379);
    } else {
      return null;
    };
  });
  RT.__def("poet::macroexpand", function(x_381, x_382) {
    let x_383;
    x_383 = RT["__current_module"];
    let x_384;
    let x_385;
    x_385 = x_382;
    if (RT.__truthy(x_385)) {
      x_384 = x_385;
    } else {
      x_384 = x_383;
    };
    RT["__set_current_module"](x_384);
    try {
      let x_386;
      x_386 = RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]);
      return RT["poet/expander::expand"](x_381, x_386);
    } catch (x_387) {
      throw x_387;
    } finally {
      RT["__set_current_module"](x_383);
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
  let x_388;
  x_388 = function() {
    let x_389;
    x_389 = function(x_390) {
      let x_391;
      x_391 = function(x_392, x_393, x_394) {
        let x_395;
        x_395 = false;
        let x_396;
        x_396 = null;
        let x_397;
        x_397 = RT["poet::->array"](x_392);
        if (RT.__truthy(RT["poet::not"](x_395))) {
          if (RT.__truthy(RT["poet::instance?"](x_397, Array))) {
            if (RT.__truthy(RT["poet::="](x_397["length"], 5))) {
              let x_398;
              x_398 = x_397[0];
              let x_399;
              x_399 = x_397[1];
              let x_400;
              x_400 = x_397[2];
              let x_401;
              x_401 = x_397[3];
              let x_402;
              x_402 = x_397[4];
              x_395 = true;
              let x_403;
              x_403 = RT["poet/expander/env::resolve"](x_399, x_394);
              let x_404;
              let x_405;
              x_405 = [];
              let x_406;
              let x_407;
              let x_408;
              x_408 = x_401;
              if (RT.__truthy(x_408)) {
                x_407 = x_408;
              } else {
                x_407 = [];
              };
              x_406 = RT["poet::-select-doc-params"](x_407, x_402)[Symbol["iterator"]]();
              let x_409;
              x_409 = x_406["next"]();
              let x_410;
              for (;;) {
                let x_411;
                x_411 = RT["poet::not"](x_409["done"]);
                if (RT.__truthy(x_411)) {
                  ;
                } else {
                  break;
                };
                let x_412;
                x_412 = x_409["value"];
                x_409 = x_406["next"]();
                x_410 = x_405["push"](RT["poet::pr-str"](x_412));
              };
              x_404 = x_405;
              x_396 = Array["prototype"]["concat"]["apply"]([], [[x_403["name"]], x_404, [x_400]])["join"]("\n");
            } else {
            };
          } else {
          };
        } else {
        };
        if (RT.__truthy(RT["poet::not"](x_395))) {
          let x_413;
          x_413 = x_397;
          x_395 = true;
          throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input `", x_413, "` among\n", "[[_ name text params hint]]"));
        } else {
        };
        return x_396;
      };
      return function(x_414, x_415) {
        let x_416;
        x_416 = RT["poet/expander/env::make-lexical-env-from-module"](x_390);
        let x_417;
        x_417 = RT["poet/expander/env::make-tag"](x_416);
        let x_418;
        x_418 = RT["poet/expander/env::apply-tag"](x_414, x_417);
        let x_419;
        x_419 = x_391(x_418, x_417, x_415);
        let x_420;
        x_420 = RT["poet/expander/env::apply-tag"](x_419, x_417);
        return x_420;
      };
    };
    return x_389("poet");
  };
  RT["__defmacro"]("poet::gen-doc-string", x_388);
  RT.__def("poet::-select-doc-params", function(x_421, x_422) {
    let x_423;
    x_423 = RT["poet::->array"](x_421);
    let x_424;
    x_424 = x_422;
    if (RT.__truthy(RT["poet::="](x_424, RT["poet::keyword"]("none")))) {
      return x_421;
    } else {
      if (RT.__truthy(RT["poet::="](x_424, RT["poet::keyword"]("every-other")))) {
        let x_425;
        x_425 = [];
        let x_426;
        x_426 = RT["poet::range"](0, RT["poet::len"](x_421), 2)[Symbol["iterator"]]();
        let x_427;
        x_427 = x_426["next"]();
        let x_428;
        for (;;) {
          let x_429;
          x_429 = RT["poet::not"](x_427["done"]);
          if (RT.__truthy(x_429)) {
            ;
          } else {
            break;
          };
          let x_430;
          x_430 = x_427["value"];
          x_427 = x_426["next"]();
          x_428 = x_425["push"](x_421[x_430]);
        };
        return x_425;
      } else {
        if (RT.__truthy(RT["poet::="](x_424, RT["poet::keyword"]("patterns")))) {
          throw RT["poet::new"](Error, "patterns not implemented yet");
        } else {
          throw RT["poet::new"](Error, RT["poet::str"]("fall-through on hint ", x_422));
        };
      };
    };
  });
  RT["__retrieve_module"] = function(x_431) {
    let x_432;
    x_432 = RT["__modules"][x_431];
    let x_433;
    let x_434;
    x_434 = RT["poet::not"](x_432);
    if (RT.__truthy(x_434)) {
      x_433 = x_434;
    } else {
      let x_435;
      x_435 = RT["poet::not"](x_432["loading"]);
      if (RT.__truthy(x_435)) {
        x_433 = RT["poet::not"](x_432["ready"]);
      } else {
        x_433 = x_435;
      };
    };
    if (RT.__truthy(x_433)) {
      RT["__load_module"](x_431);
    } else {
    };
    return RT["__modules"][x_431];
  };
  let x_436;
  x_436 = RT["__import"];
  if (RT.__truthy(x_436)) {
    RT["__import"] = x_436;
  } else {
    RT["__import"] = function(x_437, x_438, x_439) {
      RT["__ensure_module"](x_437);
      return RT["__modules"][x_437]["imports"]["set"](x_438, RT["poet::record"](RT["poet::keyword"]("name"), x_438, RT["poet::keyword"]("prefix"), x_439));
    };
  };
  let x_440;
  x_440 = RT["__load_resource"];
  if (RT.__truthy(x_440)) {
    RT["__load_resource"] = x_440;
  } else {
    RT["__load_resource"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_resource");
    };
  };
  let x_441;
  x_441 = RT["__load_poet_file"];
  if (RT.__truthy(x_441)) {
    RT["__load_poet_file"] = x_441;
  } else {
    RT["__load_poet_file"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_poet_file");
    };
  };
  let x_442;
  x_442 = RT["__load_path"];
  if (RT.__truthy(x_442)) {
    RT["__load_path"] = x_442;
  } else {
    RT["__load_path"] = [];
  };
  RT["__add_load_path"] = function(x_443) {
    if (RT.__truthy(RT["poet::="](RT["__load_path"]["indexOf"](x_443), -1))) {
      return RT["__load_path"]["push"](x_443);
    } else {
      return null;
    };
  };
  RT["__set_current_module"] = function(x_444) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_444)))) {
        throw RT["poet::new"](Error, "__current_module must be a string");
      } else {
      };
    };
    RT["__current_module"] = x_444;
    return RT["__current_module"];
  };
  RT["__load_module"] = function(x_445) {
    try {
      let x_446;
      x_446 = RT["__ensure_module"](x_445);
      x_446["loading"] = true;
      let x_447;
      x_447 = RT["__load_poet_file"](x_445);
      let x_448;
      x_448 = RT["poet/reader::make-reader"](x_447, RT["poet::str"](x_445, ".poet"));
      let x_449;
      x_449 = RT["poet/reader::read-form"](x_448);
      RT["__process_module_header"](x_449, x_445);
      RT["__set_current_module"](x_445);
      RT["poet/compiler::compile-and-eval"](RT["poet/reader::read-all*"](x_448), x_445, RT);
      x_446["ready"] = true;
      return x_446["ready"];
    } catch (x_450) {
      throw x_450;
    } finally {
      RT["__modules"][x_445]["loading"] = false;
    };
  };
  RT["__process_module_header"] = function(x_451, x_452) {
    let x_453;
    x_453 = RT["poet::first"](RT["poet::rest"](x_451));
    if (RT.__truthy(RT["poet::not="](x_452, x_453["name"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("expected ", x_452, ".poet to define ", x_452, " but found ", x_453));
    } else {
    };
    let x_454;
    x_454 = RT["__ensure_module"](x_452);
    let x_455;
    x_455 = RT["poet::rest"](RT["poet::rest"](x_451));
    let x_456;
    x_456 = [];
    let x_457;
    x_457 = x_455[Symbol["iterator"]]();
    let x_458;
    x_458 = x_457["next"]();
    let x_459;
    for (;;) {
      let x_460;
      x_460 = RT["poet::not"](x_458["done"]);
      if (RT.__truthy(x_460)) {
        ;
      } else {
        break;
      };
      let x_461;
      x_461 = x_458["value"];
      x_458 = x_457["next"]();
      let x_462;
      let x_463;
      x_463 = RT["poet::apply"](RT["poet::object"], x_461);
      x_463["name"] = x_463["use"]["name"];
      RT["__retrieve_module"](x_463["use"]["name"]);
      x_462 = x_454["imports"]["set"](x_463["use"]["name"], x_463);
      x_459 = x_456["push"](x_462);
    };
    return x_456;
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
            x_11 = RT["poet/reader::peek-char"](x_4);
            if (RT.__truthy(RT["poet::="](x_11, "/"))) {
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
    };
    return RT["poet::list"](RT["poet::sym"]("js::RegExp"), x_6["join"](""));
  });
  RT.__def("poet/reader::apply-log-macro", function(x_12) {
    let x_13;
    x_13 = RT["poet/reader::read-form"](x_12);
    return RT["poet::list"](RT["poet::sym"]("poet::inspect-form"), x_13);
  });
  let x_14;
  x_14 = function() {
    return true;
  };
  let x_15;
  x_15 = function() {
    return false;
  };
  let x_16;
  x_16 = function() {
    return null;
  };
  let x_17;
  x_17 = function() {
    return (void 0);
  };
  let x_18;
  x_18 = function(x_19) {
    return RT["poet/reader::-read-doc-macro"](x_19);
  };
  let x_20;
  x_20 = function(x_21) {
    RT["poet/reader::unget-char"](x_21);
    return RT["poet/reader::read-regex"](x_21);
  };
  let x_22;
  x_22 = function(x_23) {
    RT["poet/reader::unget-char"](x_23);
    return RT["poet/reader::read-object"](x_23);
  };
  RT.__def("poet/reader::reader-macros", RT["poet::record"]("t", x_14, "f", x_15, "nil", x_16, "void", x_17, "doc", x_18, "p", RT["poet/reader::apply-log-macro"], "/", x_20, "{", x_22));
  RT.__def("poet/reader::-read-doc-macro", function(x_24) {
    let x_25;
    x_25 = RT["poet/reader::read-form"](x_24);
    let x_26;
    x_26 = RT["poet/reader::read-form"](x_24);
    let x_27;
    x_27 = [RT["poet::sym"]("doc"), RT["poet::sym"]("form")];
    let x_28;
    x_28 = [x_25, x_26];
    RT["poet::print"]("[inspect-form] ");
    RT["poet::print"]("\u001b[92m");
    RT["poet::pr"](x_27);
    RT["poet::println"]("\u001b[93m ");
    RT["poet::prn"](x_28);
    RT["poet::print"]("\u001b[0m");
    return RT["poet::list"](RT["poet::sym"]("poet::set-meta!"), "doc", x_26, x_25["trim"]());
  });
  RT.__def("poet/reader::-build-macro-trie", function() {
    let x_29;
    x_29 = RT["poet::object"]();
    let x_30;
    x_30 = [];
    let x_31;
    x_31 = Object["keys"](RT["poet/reader::reader-macros"])[Symbol["iterator"]]();
    let x_32;
    x_32 = x_31["next"]();
    let x_33;
    for (;;) {
      let x_34;
      x_34 = RT["poet::not"](x_32["done"]);
      if (RT.__truthy(x_34)) {
        ;
      } else {
        break;
      };
      let x_35;
      x_35 = x_32["value"];
      x_32 = x_31["next"]();
      let x_36;
      let x_37;
      x_37 = x_29;
      let x_38;
      x_38 = [];
      let x_39;
      x_39 = x_35[Symbol["iterator"]]();
      let x_40;
      x_40 = x_39["next"]();
      let x_41;
      for (;;) {
        let x_42;
        x_42 = RT["poet::not"](x_40["done"]);
        if (RT.__truthy(x_42)) {
          ;
        } else {
          break;
        };
        let x_43;
        x_43 = x_40["value"];
        x_40 = x_39["next"]();
        let x_44;
        let x_45;
        x_45 = x_37[x_43];
        if (RT.__truthy(x_45)) {
          x_37[x_43] = x_45;
        } else {
          x_37[x_43] = RT["poet::object"]();
        };
        x_37 = x_37[x_43];
        x_44 = x_37;
        x_41 = x_38["push"](x_44);
      };
      x_37["key"] = x_35;
      x_36 = x_37["key"];
      x_33 = x_30["push"](x_36);
    };
    return x_29;
  });
  RT.__def("poet/reader::-macro-trie", RT["poet/reader::-build-macro-trie"](RT["poet/reader::reader-macros"]));
  RT.__def("poet/reader::peek-char", function(x_46) {
    return x_46["input"][x_46["offset"]];
  });
  RT.__def("poet/reader::unget-char", function(x_47) {
    x_47["offset"] = RT["poet::dec"](x_47["offset"]);
    return x_47["offset"];
  });
  RT.__def("poet/reader::get-char", function(x_48) {
    let x_49;
    x_49 = RT["poet/reader::peek-char"](x_48);
    x_48["offset"] = RT["poet::inc"](x_48["offset"]);
    RT["poet/reader::update-position"](x_48, x_49);
    return x_49;
  });
  RT.__def("poet/reader::update-position", function(x_50, x_51) {
    if (RT.__truthy(RT["poet::="](x_51, "\n"))) {
      x_50["position"]["line"] = RT["poet::inc"](x_50["position"]["line"]);
      x_50["position"]["column"] = 0;
      return x_50["position"]["column"];
    } else {
      x_50["position"]["column"] = RT["poet::inc"](x_50["position"]["column"]);
      return x_50["position"]["column"];
    };
  });
  RT.__def("poet/reader::whitespace?", function(x_52) {
    return RT["poet/reader::whitespace-regex"]["test"](x_52);
  });
  RT.__def("poet/reader::comment-start?", function(x_53) {
    return RT["poet::="](x_53, ";");
  });
  RT.__def("poet/reader::newline?", function(x_54) {
    return RT["poet::="](x_54, "\n");
  });
  RT.__def("poet/reader::eof?", function(x_55) {
    return RT["poet::>="](x_55["offset"], x_55["input"]["length"]);
  });
  RT.__def("poet/reader::skip-comment", function(x_56) {
    RT["poet/reader::get-char"](x_56);
    let x_57;
    for (;;) {
      let x_58;
      let x_59;
      let x_60;
      x_60 = RT["poet/reader::eof?"](x_56);
      if (RT.__truthy(x_60)) {
        x_59 = x_60;
      } else {
        x_59 = RT["poet/reader::newline?"](RT["poet/reader::peek-char"](x_56));
      };
      x_58 = RT["poet::not"](x_59);
      if (RT.__truthy(x_58)) {
        ;
      } else {
        break;
      };
      x_57 = RT["poet/reader::get-char"](x_56);
    };
    return x_57;
  });
  RT.__def("poet/reader::skip-whitespace", function(x_61) {
    let x_62;
    x_62 = true;
    let x_63;
    for (;;) {
      if (RT.__truthy(x_62)) {
        ;
      } else {
        break;
      };
      let x_64;
      x_64 = RT["poet/reader::peek-char"](x_61);
      if (RT.__truthy(RT["poet/reader::whitespace?"](x_64))) {
        x_63 = RT["poet/reader::get-char"](x_61);
      } else {
        if (RT.__truthy(RT["poet/reader::comment-start?"](x_64))) {
          x_63 = RT["poet/reader::skip-comment"](x_61);
        } else {
          x_62 = false;
          x_63 = x_62;
        };
      };
    };
    return x_63;
  });
  RT.__def("poet/reader::mismatched-delimiter-error", function(x_65, x_66) {
    throw RT["poet::new"](Error, RT["poet::str"]("mismatched delimiter ", x_65, " at: ", x_66));
  });
  RT.__def("poet/reader::unclosed-delimiter-error", function(x_67, x_68) {
    throw RT["poet::new"](Error, RT["poet::str"]("unclosed ", x_67, " starting at: ", x_68));
  });
  RT.__def("poet/reader::read-all", function(x_69, x_70) {
    let x_71;
    x_71 = RT["poet/reader::make-reader"](x_69, x_70);
    return RT["poet/reader::read-all*"](x_71);
  });
  RT.__def("poet/reader::read-all*", function(x_72) {
    let x_73;
    x_73 = [];
    RT["poet/reader::skip-whitespace"](x_72);
    let x_74;
    for (;;) {
      let x_75;
      x_75 = RT["poet::not"](RT["poet/reader::eof?"](x_72));
      if (RT.__truthy(x_75)) {
        ;
      } else {
        break;
      };
      x_73["push"](RT["poet/reader::read-form"](x_72));
      x_74 = RT["poet/reader::skip-whitespace"](x_72);
    };
    return x_73;
  });
  RT.__def("poet/reader::read-form", function(x_76) {
    let x_77;
    x_77 = RT["poet::dup"](x_76["position"]);
    let x_78;
    x_78 = RT["poet/reader::read-form*"](x_76);
    let x_79;
    let x_80;
    x_80 = RT["poet::list?"](x_78);
    if (RT.__truthy(x_80)) {
      x_79 = x_80;
    } else {
      let x_81;
      x_81 = RT["poet::sym?"](x_78);
      if (RT.__truthy(x_81)) {
        x_79 = x_81;
      } else {
        x_79 = RT["poet::array?"](x_78);
      };
    };
    if (RT.__truthy(x_79)) {
      RT["poet::set-meta!"](RT["poet::keyword"]("poet/reader::source"), x_78, x_77);
    } else {
    };
    return x_78;
  });
  RT.__def("poet/reader::read-form*", function(x_82) {
    RT["poet/reader::skip-whitespace"](x_82);
    let x_83;
    x_83 = RT["poet::dup"](x_82["position"]);
    let x_84;
    x_84 = RT["poet/reader::peek-char"](x_82);
    if (RT.__truthy(RT["poet::="](x_84, (void 0)))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_84, "#"))) {
        return RT["poet/reader::read-macro"](x_82);
      } else {
        if (RT.__truthy(RT["poet::="](x_84, "\""))) {
          return RT["poet/reader::read-string"](x_82);
        } else {
          if (RT.__truthy(RT["poet::="](x_84, "("))) {
            return RT["poet/reader::read-list"](x_82);
          } else {
            if (RT.__truthy(RT["poet::="](x_84, "["))) {
              return RT["poet/reader::read-array"](x_82);
            } else {
              if (RT.__truthy(RT["poet::="](x_84, "{"))) {
                return RT["poet/reader::read-record"](x_82);
              } else {
                if (RT.__truthy(RT["poet::="](x_84, "'"))) {
                  return RT["poet/reader::read-quote"](x_82);
                } else {
                  if (RT.__truthy(RT["poet::="](x_84, "`"))) {
                    return RT["poet/reader::read-quasiquote"](x_82);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_84, ","))) {
                      return RT["poet/reader::read-unquote"](x_82);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_84, ")"))) {
                        return RT["poet/reader::mismatched-delimiter-error"](")", x_83);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_84, "]"))) {
                          return RT["poet/reader::mismatched-delimiter-error"]("]", x_83);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_84, "}"))) {
                            return RT["poet/reader::mismatched-delimiter-error"]("}", x_83);
                          } else {
                            return RT["poet/reader::read-atom"](x_82);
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
  RT.__def("poet/reader::read-macro", function(x_85) {
    let x_86;
    x_86 = RT["poet::dup"](x_85["position"]);
    RT["poet/reader::get-char"](x_85);
    let x_87;
    x_87 = "";
    let x_88;
    x_88 = RT["poet/reader::-macro-trie"];
    let x_89;
    x_89 = true;
    let x_90;
    for (;;) {
      if (RT.__truthy(x_89)) {
        ;
      } else {
        break;
      };
      let x_91;
      x_91 = RT["poet/reader::peek-char"](x_85);
      if (RT.__truthy(x_88[x_91])) {
        RT["poet/reader::get-char"](x_85);
        x_87 = RT["poet::str"](x_87, x_91);
        x_88 = x_88[x_91];
        x_90 = x_88;
      } else {
        x_89 = false;
        x_90 = x_89;
      };
    };
    if (RT.__truthy(RT["poet::not"](x_88["key"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_87, " ", x_86));
    } else {
    };
    let x_92;
    x_92 = RT["poet/reader::reader-macros"][x_87];
    if (RT.__truthy(RT["poet::not"](x_92))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_87, " ", x_86));
    } else {
    };
    return x_92(x_85);
  });
  RT.__def("poet/reader::escape-string-char", function(x_93, x_94) {
    let x_95;
    x_95 = x_93;
    if (RT.__truthy(RT["poet::="](x_95, "\\"))) {
      return "\\";
    } else {
      if (RT.__truthy(RT["poet::="](x_95, "\""))) {
        return "\"";
      } else {
        if (RT.__truthy(RT["poet::="](x_95, "f"))) {
          return "\f";
        } else {
          if (RT.__truthy(RT["poet::="](x_95, "t"))) {
            return "\t";
          } else {
            if (RT.__truthy(RT["poet::="](x_95, "n"))) {
              return "\n";
            } else {
              if (RT.__truthy(RT["poet::="](x_95, "r"))) {
                return "\r";
              } else {
                if (RT.__truthy(RT["poet::="](x_95, "b"))) {
                  return "\b";
                } else {
                  if (RT.__truthy(RT["poet::="](x_95, "x"))) {
                    let x_96;
                    x_96 = RT["poet/reader::get-char"](x_94);
                    let x_97;
                    x_97 = RT["poet/reader::get-char"](x_94);
                    let x_98;
                    x_98 = [x_96, x_97]["join"]("");
                    let x_99;
                    x_99 = parseInt(x_98, 16);
                    return String["fromCharCode"](x_99);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_95, "u"))) {
                      let x_100;
                      x_100 = RT["poet/reader::get-char"](x_94);
                      let x_101;
                      x_101 = RT["poet/reader::get-char"](x_94);
                      let x_102;
                      x_102 = RT["poet/reader::get-char"](x_94);
                      let x_103;
                      x_103 = RT["poet/reader::get-char"](x_94);
                      let x_104;
                      x_104 = [x_100, x_101, x_102, x_103]["join"]("");
                      let x_105;
                      x_105 = parseInt(x_104, 16);
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("unrecognized escape char ", x_93));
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
  RT.__def("poet/reader::read-string", function(x_106) {
    let x_107;
    x_107 = RT["poet::dup"](x_106["position"]);
    let x_108;
    x_108 = [];
    RT["poet/reader::get-char"](x_106);
    let x_109;
    for (;;) {
      let x_110;
      let x_111;
      let x_112;
      x_112 = RT["poet/reader::eof?"](x_106);
      if (RT.__truthy(x_112)) {
        x_111 = x_112;
      } else {
        x_111 = RT["poet::="](RT["poet/reader::peek-char"](x_106), "\"");
      };
      x_110 = RT["poet::not"](x_111);
      if (RT.__truthy(x_110)) {
        ;
      } else {
        break;
      };
      let x_113;
      x_113 = RT["poet/reader::get-char"](x_106);
      if (RT.__truthy(RT["poet::not="](x_113, "\\"))) {
        x_109 = x_108["push"](x_113);
      } else {
        x_109 = x_108["push"](RT["poet/reader::escape-string-char"](RT["poet/reader::get-char"](x_106), x_106));
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](RT["poet/reader::peek-char"](x_106), "\"")))) {
      throw RT["poet::new"](Error, RT["poet::str"]("unclosed string literal at ", x_107));
    } else {
    };
    RT["poet/reader::get-char"](x_106);
    return x_108["join"]("");
  });
  RT.__def("poet/reader::read-list", function(x_114) {
    return RT["poet::apply"](RT["poet::list"], RT["poet/reader::read-sequence"](x_114, "(", ")"));
  });
  RT.__def("poet/reader::read-array", function(x_115) {
    return RT["poet/reader::read-sequence"](x_115, "[", "]");
  });
  RT.__def("poet/reader::read-record", function(x_116) {
    let x_117;
    x_117 = RT["poet/reader::read-sequence"](x_116, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::record")], x_117]));
  });
  RT.__def("poet/reader::read-object", function(x_118) {
    let x_119;
    x_119 = RT["poet/reader::read-sequence"](x_118, "{", "}");
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::object")], x_119]));
  });
  RT.__def("poet/reader::read-sequence", function(x_120, x_121, x_122) {
    let x_123;
    x_123 = RT["poet::dup"](x_120["position"]);
    let x_124;
    x_124 = [];
    RT["poet/reader::get-char"](x_120);
    RT["poet/reader::skip-whitespace"](x_120);
    let x_125;
    for (;;) {
      let x_126;
      let x_127;
      let x_128;
      x_128 = RT["poet/reader::eof?"](x_120);
      if (RT.__truthy(x_128)) {
        x_127 = x_128;
      } else {
        x_127 = RT["poet::="](x_122, RT["poet/reader::peek-char"](x_120));
      };
      x_126 = RT["poet::not"](x_127);
      if (RT.__truthy(x_126)) {
        ;
      } else {
        break;
      };
      x_124["push"](RT["poet/reader::read-form"](x_120));
      x_125 = RT["poet/reader::skip-whitespace"](x_120);
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_122, RT["poet/reader::peek-char"](x_120))))) {
      RT["poet/reader::unclosed-delimiter-error"](x_121, x_123);
    } else {
    };
    RT["poet/reader::get-char"](x_120);
    return x_124;
  });
  RT.__def("poet/reader::read-quote", function(x_129) {
    RT["poet/reader::get-char"](x_129);
    return RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet/reader::read-form"](x_129));
  });
  RT.__def("poet/reader::read-quasiquote", function(x_130) {
    RT["poet/reader::get-char"](x_130);
    return RT["poet::list"](RT["poet::sym"]("poet::quasiquote"), RT["poet/reader::read-form"](x_130));
  });
  RT.__def("poet/reader::read-unquote", function(x_131) {
    RT["poet/reader::get-char"](x_131);
    if (RT.__truthy(RT["poet::="](RT["poet/reader::peek-char"](x_131), "@"))) {
      RT["poet/reader::get-char"](x_131);
      return RT["poet::list"](RT["poet::sym"]("poet::unquote-splicing"), RT["poet/reader::read-form"](x_131));
    } else {
      return RT["poet::list"](RT["poet::sym"]("poet::unquote"), RT["poet/reader::read-form"](x_131));
    };
  });
  RT.__def("poet/reader::read-atom", function(x_132) {
    let x_133;
    x_133 = [];
    let x_134;
    for (;;) {
      let x_135;
      let x_136;
      let x_137;
      x_137 = RT["poet/reader::eof?"](x_132);
      if (RT.__truthy(x_137)) {
        x_136 = x_137;
      } else {
        x_136 = RT["poet/reader::terminal?"](RT["poet/reader::peek-char"](x_132));
      };
      x_135 = RT["poet::not"](x_136);
      if (RT.__truthy(x_135)) {
        ;
      } else {
        break;
      };
      x_134 = x_133["push"](RT["poet/reader::get-char"](x_132));
    };
    return RT["poet/reader::parse-atom"](x_133["join"](""));
  });
  RT.__def("poet/reader::parse-atom", function(x_138) {
    if (RT.__truthy(RT["poet/reader::float-regex"]["test"](x_138))) {
      return parseFloat(x_138);
    } else {
      if (RT.__truthy(RT["poet/reader::int-regex"]["test"](x_138))) {
        return parseInt(x_138, 10);
      } else {
        if (RT.__truthy(x_138["startsWith"](":"))) {
          return RT["poet::keyword"](x_138["slice"](1));
        } else {
          return RT["poet::sym"](x_138);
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
        x_12 = [];
        let x_13;
        x_13 = x_10[Symbol["iterator"]]();
        let x_14;
        x_14 = x_13["next"]();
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
          x_17 = x_14["value"];
          x_14 = x_13["next"]();
          x_15 = x_12["push"](RT["poet/expander::expand"](x_17, x_11));
        };
        return x_12;
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_10))) {
          return RT["poet/expander::expand-symbol"](x_10, x_11);
        } else {
          return x_10;
        };
      };
    };
  });
  RT.__def("poet/expander::expand-symbol", function(x_18, x_19) {
    let x_20;
    x_20 = x_18["name"]["split"](".");
    if (RT.__truthy(RT["poet::="](x_20["length"], 1))) {
      return RT["poet/expander/env::resolve"](x_18, x_19);
    } else {
      let x_21;
      x_21 = function(x_22) {
        return RT["poet::="](x_22, "");
      };
      if (RT.__truthy(x_20["some"](x_21))) {
        return RT["poet/expander/env::resolve"](x_18, x_19);
      } else {
        let x_23;
        x_23 = x_20[0];
        let x_24;
        x_24 = x_20["slice"](1);
        let x_25;
        x_25 = RT["poet::sym"](x_23);
        let x_26;
        x_26 = RT["poet/expander/env::get-tags"](x_18);
        let x_27;
        x_27 = RT["poet/expander/env::set-tags"](x_25, x_26);
        let x_28;
        x_28 = RT["poet/expander/env::resolve"](x_25, x_19);
        let x_29;
        x_29 = x_28;
        let x_30;
        x_30 = [];
        let x_31;
        x_31 = x_24[Symbol["iterator"]]();
        let x_32;
        x_32 = x_31["next"]();
        let x_33;
        for (;;) {
          let x_34;
          x_34 = RT["poet::not"](x_32["done"]);
          if (RT.__truthy(x_34)) {
            ;
          } else {
            break;
          };
          let x_35;
          x_35 = x_32["value"];
          x_32 = x_31["next"]();
          let x_36;
          let x_37;
          x_37 = parseInt(x_35, 10);
          let x_38;
          if (RT.__truthy(isNaN(x_37))) {
            x_38 = x_35;
          } else {
            x_38 = x_37;
          };
          x_29 = RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), x_29, x_38);
          x_36 = x_29;
          x_33 = x_30["push"](x_36);
        };
        return x_29;
      };
    };
  });
  RT.__def("poet/expander::macro?", function(x_39, x_40) {
    let x_41;
    x_41 = RT["poet::sym?"](x_39);
    if (RT.__truthy(x_41)) {
      return RT["__macros"][RT["poet/expander/env::resolve"](x_39, x_40)["name"]];
    } else {
      return x_41;
    };
  });
  RT.__def("poet/expander::front-dotted?", function(x_42) {
    let x_43;
    x_43 = RT["poet::sym?"](x_42);
    if (RT.__truthy(x_43)) {
      let x_44;
      x_44 = RT["poet::>"](x_42["name"]["length"], 1);
      if (RT.__truthy(x_44)) {
        let x_45;
        x_45 = RT["poet::="](x_42["name"][0], ".");
        if (RT.__truthy(x_45)) {
          let x_46;
          x_46 = RT["poet::not="](x_42["name"][1], ".");
          if (RT.__truthy(x_46)) {
            return RT["poet::="](2, x_42["name"]["split"](".")["length"]);
          } else {
            return x_46;
          };
        } else {
          return x_45;
        };
      } else {
        return x_44;
      };
    } else {
      return x_43;
    };
  });
  RT.__def("poet/expander::expand-front-dotted-list", function(x_47, x_48) {
    let x_49;
    x_49 = RT["poet::apply"](RT["poet::array"], x_47);
    let x_50;
    x_50 = x_49[0]["name"]["substring"](1);
    let x_51;
    let x_52;
    x_52 = [];
    let x_53;
    x_53 = x_49["slice"](1)[Symbol["iterator"]]();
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
      x_55 = x_52["push"](RT["poet/expander::expand"](x_57, x_48));
    };
    x_51 = x_52;
    let x_58;
    x_58 = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("poet::$$invoke"), x_51[0], x_50, x_51["slice"](1));
    return x_58;
  });
  RT.__def("poet/expander::expand-list", function(x_59, x_60) {
    if (RT.__truthy(RT["poet/expander::front-dotted?"](RT["poet::first"](x_59)))) {
      return RT["poet/expander::expand-front-dotted-list"](x_59, x_60);
    } else {
      return RT["poet/expander::expand-list*"](x_59, x_60);
    };
  });
  RT.__def("poet/expander::expand-list*", function(x_61, x_62) {
    let x_63;
    x_63 = RT["poet/expander::expand"](RT["poet::first"](x_61), x_62);
    let x_64;
    x_64 = RT["poet::rest"](x_61);
    if (RT.__truthy(RT["poet/expander::front-dotted?"](x_63))) {
      return RT["poet/expander::expand-front-dotted-list"](RT["poet::apply"](RT["poet::list"], x_63, x_64), x_62);
    } else {
      if (RT.__truthy(RT["poet/expander::macro?"](x_63, x_62))) {
        return RT["poet/expander::expand-macro"](x_63, x_61, x_62);
      } else {
        if (RT.__truthy(RT["poet/expander::special?"](x_63, x_62))) {
          return RT["poet/expander::expand-special"](x_63, x_64, x_62);
        } else {
          let x_65;
          let x_66;
          x_66 = [];
          let x_67;
          x_67 = x_64[Symbol["iterator"]]();
          let x_68;
          x_68 = x_67["next"]();
          let x_69;
          for (;;) {
            let x_70;
            x_70 = RT["poet::not"](x_68["done"]);
            if (RT.__truthy(x_70)) {
              ;
            } else {
              break;
            };
            let x_71;
            x_71 = x_68["value"];
            x_68 = x_67["next"]();
            x_69 = x_66["push"](RT["poet/expander::expand"](x_71, x_62));
          };
          x_65 = x_66;
          return RT["poet::apply"](RT["poet::list"], x_63, x_65);
        };
      };
    };
  });
  RT.__def("poet/expander::expand-macro", function(x_72, x_73, x_74) {
    if (RT.__truthy(RT["poet/expander::*log-macro-expansions*"])) {
      let x_75;
      x_75 = RT["poet::sym"]("form");
      let x_76;
      x_76 = x_73;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_75);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_76);
      RT["poet::print"]("\u001b[0m");
    } else {
    };
    let x_77;
    x_77 = RT["__macros"][x_72["name"]]["getValue"]();
    let x_78;
    x_78 = x_77(x_73, x_74);
    if (RT.__truthy(RT["poet/expander::*log-macro-expansion*"])) {
      let x_79;
      x_79 = RT["poet::sym"]("transformed");
      let x_80;
      x_80 = x_78;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_79);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_80);
      RT["poet::print"]("\u001b[0m");
    } else {
    };
    return RT["poet/expander::expand"](x_78, x_74);
  });
  RT.__def("poet/expander::expand-special", function(x_81, x_82, x_83) {
    let x_84;
    x_84 = RT["poet::apply"](RT["poet::array"], x_82);
    let x_85;
    x_85 = x_81;
    if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$do")))) {
      return RT["poet::apply"](RT["poet::list"], x_81, RT["poet/expander::expand-body"](x_84, x_83));
    } else {
      if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$def")))) {
        return RT["poet/expander::expand-def"](x_81, x_84, x_83);
      } else {
        if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$fn")))) {
          return RT["poet/expander::expand-fn"](x_81, x_84, x_83);
        } else {
          if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$let")))) {
            return RT["poet/expander::expand-let"](x_81, x_84, x_83);
          } else {
            if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$defsyntax")))) {
              return RT["poet/expander::expand-defsyntax"](x_81, x_84, x_83);
            } else {
              if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$defmacro")))) {
                return RT["poet/expander::expand-defmacro"](x_81, x_84, x_83);
              } else {
                if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$set!")))) {
                  let x_86;
                  x_86 = RT["poet/expander::expand"](x_84[0], x_83);
                  let x_87;
                  let x_88;
                  x_88 = RT["poet::list?"](x_86);
                  if (RT.__truthy(x_88)) {
                    x_87 = RT["poet::="](RT["poet::first"](x_86), RT["poet::sym"]("poet::$$get-property"));
                  } else {
                    x_87 = x_88;
                  };
                  if (RT.__truthy(x_87)) {
                    let x_89;
                    x_89 = RT["poet::apply"](RT["poet::array"], x_86);
                    return RT["poet::list"](RT["poet::sym"]("poet::$$set-property!"), x_89[1], x_89[2], RT["poet/expander::expand"](x_84[1], x_83));
                  } else {
                    return RT["poet::list"](x_81, RT["poet/expander::expand"](x_84[0], x_83), RT["poet/expander::expand"](x_84[1], x_83));
                  };
                } else {
                  if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet::list"](x_81, RT["poet/expander::expand"](x_84[0], x_83), RT["poet/expander::expand"](x_84[1], x_83), RT["poet/expander::expand"](x_84[2], x_83));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$while")))) {
                      let x_90;
                      let x_91;
                      x_91 = [];
                      let x_92;
                      x_92 = x_84[Symbol["iterator"]]();
                      let x_93;
                      x_93 = x_92["next"]();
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
                        x_96 = x_93["value"];
                        x_93 = x_92["next"]();
                        x_94 = x_91["push"](RT["poet/expander::expand"](x_96, x_83));
                      };
                      x_90 = x_91;
                      return RT["poet::apply"](RT["poet::list"], x_81, x_90);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$invoke")))) {
                        let x_97;
                        let x_98;
                        let x_99;
                        x_99 = [];
                        let x_100;
                        x_100 = x_84[Symbol["iterator"]]();
                        let x_101;
                        x_101 = x_100["next"]();
                        let x_102;
                        for (;;) {
                          let x_103;
                          x_103 = RT["poet::not"](x_101["done"]);
                          if (RT.__truthy(x_103)) {
                            ;
                          } else {
                            break;
                          };
                          let x_104;
                          x_104 = x_101["value"];
                          x_101 = x_100["next"]();
                          x_102 = x_99["push"](RT["poet/expander::expand"](x_104, x_83));
                        };
                        x_98 = x_99;
                        x_97 = RT["poet::apply"](RT["poet::list"], x_81, x_98);
                        return x_97;
                      } else {
                        if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$get-property")))) {
                          let x_105;
                          let x_106;
                          x_106 = [];
                          let x_107;
                          x_107 = x_84[Symbol["iterator"]]();
                          let x_108;
                          x_108 = x_107["next"]();
                          let x_109;
                          for (;;) {
                            let x_110;
                            x_110 = RT["poet::not"](x_108["done"]);
                            if (RT.__truthy(x_110)) {
                              ;
                            } else {
                              break;
                            };
                            let x_111;
                            x_111 = x_108["value"];
                            x_108 = x_107["next"]();
                            x_109 = x_106["push"](RT["poet/expander::expand"](x_111, x_83));
                          };
                          x_105 = x_106;
                          return RT["poet::apply"](RT["poet::list"], x_81, x_105);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$set-property!")))) {
                            let x_112;
                            let x_113;
                            x_113 = [];
                            let x_114;
                            x_114 = x_84[Symbol["iterator"]]();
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
                              x_116 = x_113["push"](RT["poet/expander::expand"](x_118, x_83));
                            };
                            x_112 = x_113;
                            return RT["poet::apply"](RT["poet::list"], x_81, x_112);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$throw")))) {
                              let x_119;
                              let x_120;
                              x_120 = [];
                              let x_121;
                              x_121 = x_84[Symbol["iterator"]]();
                              let x_122;
                              x_122 = x_121["next"]();
                              let x_123;
                              for (;;) {
                                let x_124;
                                x_124 = RT["poet::not"](x_122["done"]);
                                if (RT.__truthy(x_124)) {
                                  ;
                                } else {
                                  break;
                                };
                                let x_125;
                                x_125 = x_122["value"];
                                x_122 = x_121["next"]();
                                x_123 = x_120["push"](RT["poet/expander::expand"](x_125, x_83));
                              };
                              x_119 = x_120;
                              return RT["poet::apply"](RT["poet::list"], x_81, x_119);
                            } else {
                              if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$try")))) {
                                return RT["poet/expander::expand-try"](x_81, x_84, x_83);
                              } else {
                                if (RT.__truthy(RT["poet::="](x_85, RT["poet::sym"]("poet::$$quote")))) {
                                  return RT["poet::list"](x_81, x_84[0]);
                                } else {
                                  throw RT["poet::new"](Error, RT["poet::str"]("fallthrough on special form ", x_81));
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
  RT.__def("poet/expander::expand-body", function(x_126, x_127) {
    let x_128;
    x_128 = [];
    let x_129;
    x_129 = x_126[Symbol["iterator"]]();
    let x_130;
    x_130 = x_129["next"]();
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
      x_133 = x_130["value"];
      x_130 = x_129["next"]();
      x_131 = x_128["push"](RT["poet/expander::expand"](x_133, x_127));
    };
    return x_128;
  });
  RT.__def("poet/expander::expand-object", function(x_134, x_135) {
    let x_136;
    x_136 = Object["keys"](x_134);
    let x_137;
    let x_138;
    x_138 = [];
    let x_139;
    x_139 = Object["values"](x_134)[Symbol["iterator"]]();
    let x_140;
    x_140 = x_139["next"]();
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
      x_143 = x_140["value"];
      x_140 = x_139["next"]();
      x_141 = x_138["push"](RT["poet/expander::expand"](x_143, x_135));
    };
    x_137 = x_138;
    return RT["poet::apply"](RT["poet::object"], RT["poet::interleave"](x_136, x_137));
  });
  RT.__def("poet/expander::expand-record", function(x_144, x_145) {
    let x_146;
    x_146 = Object["keys"](x_144);
    let x_147;
    let x_148;
    x_148 = [];
    let x_149;
    x_149 = Object["values"](x_144)[Symbol["iterator"]]();
    let x_150;
    x_150 = x_149["next"]();
    let x_151;
    for (;;) {
      let x_152;
      x_152 = RT["poet::not"](x_150["done"]);
      if (RT.__truthy(x_152)) {
        ;
      } else {
        break;
      };
      let x_153;
      x_153 = x_150["value"];
      x_150 = x_149["next"]();
      x_151 = x_148["push"](RT["poet/expander::expand"](x_153, x_145));
    };
    x_147 = x_148;
    RT["poet::interleave"](x_146, x_147);
    return RT["poet::apply"](RT["poet::record"], RT["poet::interleave"](x_146, x_147));
  });
  RT.__def("poet/expander::expand-def", function(x_154, x_155, x_156) {
    let x_157;
    x_157 = RT["poet/expander/env::bind"](x_155[0], x_156);
    let x_158;
    x_158 = RT["poet::list"](x_154, x_157, RT["poet/expander::expand"](x_155[1], x_156));
    return x_158;
  });
  RT.__def("poet/expander::expand-fn", function(x_159, x_160, x_161) {
    let x_162;
    x_162 = RT["poet/expander/env::extend"](x_161);
    let x_163;
    x_163 = x_160[0];
    let x_164;
    x_164 = x_160[1];
    let x_165;
    let x_166;
    x_166 = [];
    let x_167;
    x_167 = x_163[Symbol["iterator"]]();
    let x_168;
    x_168 = x_167["next"]();
    let x_169;
    for (;;) {
      let x_170;
      x_170 = RT["poet::not"](x_168["done"]);
      if (RT.__truthy(x_170)) {
        ;
      } else {
        break;
      };
      let x_171;
      x_171 = x_168["value"];
      x_168 = x_167["next"]();
      x_169 = x_166["push"](RT["poet/expander/env::bind"](x_171, x_162));
    };
    x_165 = x_166;
    let x_172;
    if (RT.__truthy(x_164)) {
      x_172 = RT["poet/expander/env::bind"](x_164, x_162);
    } else {
      x_172 = null;
    };
    return RT["poet::apply"](RT["poet::list"], x_159, x_165, x_172, RT["poet/expander::expand-body"](x_160["slice"](2), x_162));
  });
  RT.__def("poet/expander::expand-let", function(x_173, x_174, x_175) {
    let x_176;
    x_176 = RT["poet/expander/env::extend"](x_175);
    let x_177;
    x_177 = x_174[0][0];
    let x_178;
    x_178 = RT["poet/expander::expand"](x_174[0][1], x_175);
    let x_179;
    x_179 = RT["poet/expander/env::bind"](x_177, x_176);
    return RT["poet::apply"](RT["poet::list"], x_173, [x_179, x_178], RT["poet/expander::expand-body"](x_174["slice"](1), x_176));
  });
  RT.__def("poet/expander::expand-defsyntax", function(x_180, x_181, x_182) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_182)))) {
      throw RT["poet::new"](Error, "defsyntax is only allowed at top level");
    } else {
    };
    let x_183;
    x_183 = RT["poet/expander/env::resolve"](x_181[0], x_182);
    let x_184;
    x_184 = x_181["slice"](1);
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_183["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet::list"](RT["poet::sym"]("poet/expander/syntax::make-syntax-rules-macro"), x_182["name"], RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_184))));
  });
  RT.__def("poet/expander::expand-defmacro", function(x_185, x_186, x_187) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_187)))) {
      throw RT["poet::new"](Error, "defmacro is only allowed at top level");
    } else {
    };
    let x_188;
    x_188 = RT["poet/expander/env::resolve"](x_186[0], x_187);
    let x_189;
    x_189 = x_186[1];
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$get-property")], [RT["poet::sym"]("js::RT")], ["__defmacro"]]))], [x_188["name"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$fn")], [Array["prototype"]["concat"]["apply"]([], [])], [null], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet/expander::expand"](x_189, x_187)], [x_187["name"]]]))]]))]]));
  });
  RT.__def("poet/expander::expand-try", function(x_190, x_191, x_192) {
    let x_193;
    x_193 = RT["poet/expander/env::extend"](x_192);
    if (RT.__truthy(x_191[1])) {
      RT["poet/expander/env::bind"](x_191[1], x_193);
    } else {
    };
    return RT["poet::list"](x_190, RT["poet/expander::expand"](x_191[0], x_192), x_191[1], RT["poet/expander::expand"](x_191[2], x_193), RT["poet/expander::expand"](x_191[3], x_192));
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
        x_9 = [];
        let x_10;
        x_10 = x_6[Symbol["iterator"]]();
        let x_11;
        x_11 = x_10["next"]();
        let x_12;
        for (;;) {
          let x_13;
          x_13 = RT["poet::not"](x_11["done"]);
          if (RT.__truthy(x_13)) {
            ;
          } else {
            break;
          };
          let x_14;
          x_14 = x_11["value"];
          x_11 = x_10["next"]();
          x_12 = x_9["push"](RT["poet/expander/env::apply-tag"](x_14, x_7));
        };
        x_8 = x_9;
        return RT["poet::apply"](RT["poet::list"], x_8);
      } else {
        if (RT.__truthy(RT["poet::array?"](x_6))) {
          let x_15;
          x_15 = [];
          let x_16;
          x_16 = x_6[Symbol["iterator"]]();
          let x_17;
          x_17 = x_16["next"]();
          let x_18;
          for (;;) {
            let x_19;
            x_19 = RT["poet::not"](x_17["done"]);
            if (RT.__truthy(x_19)) {
              ;
            } else {
              break;
            };
            let x_20;
            x_20 = x_17["value"];
            x_17 = x_16["next"]();
            x_18 = x_15["push"](RT["poet/expander/env::apply-tag"](x_20, x_7));
          };
          return x_15;
        } else {
          return x_6;
        };
      };
    };
  });
  RT.__def("poet/expander/env::apply-tag*", function(x_21, x_22) {
    let x_23;
    x_23 = RT["poet/expander/env::get-tags"](x_21);
    let x_24;
    x_24 = x_23["slice"]();
    let x_25;
    x_25 = x_23[RT["poet::dec"](x_23["length"])];
    let x_26;
    x_26 = RT["poet::sym"](x_21["name"]);
    if (RT.__truthy(RT["poet::="](x_22, x_25))) {
      x_24["pop"]();
    } else {
      x_24["push"](x_22);
    };
    RT["poet/expander/env::set-tags"](x_26, x_24);
    return x_26;
  });
  RT.__def("poet/expander/env::top-level?", function(x_27) {
    return RT["poet::="](x_27["parent"], null);
  });
  RT.__def("poet/expander/env::bind", function(x_28, x_29) {
    let x_30;
    x_30 = RT["poet/expander/env::reify"](x_28);
    let x_31;
    if (RT.__truthy(RT["poet/expander/env::top-level?"](x_29))) {
      x_31 = RT["poet/expander/env::qualify"](x_30, x_29);
    } else {
      x_31 = x_30;
    };
    x_29["bindings"]["set"](x_30["name"], x_31);
    return x_31;
  });
  RT.__def("poet/expander/env::qualified?", function(x_32) {
    let x_33;
    x_33 = x_32["name"]["split"]("::");
    return RT["poet::>"](x_33["length"], 1);
  });
  RT.__def("poet/expander/env::qualify", function(x_34, x_35) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_34))) {
      return x_34;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_35["name"], "::", x_34["name"]));
    };
  });
  RT.__def("poet/expander/env::clear-tag-metadata", function() {
    return RT["poet/expander/env::tag-metadata"]["clear"]();
  });
  RT.__def("poet/expander/env::get-tags", function(x_36) {
    let x_37;
    x_37 = RT["poet/expander/env::tag-metadata"]["get"](x_36);
    if (RT.__truthy(x_37)) {
      return x_37;
    } else {
      return [];
    };
  });
  RT.__def("poet/expander/env::set-tags", function(x_38, x_39) {
    return RT["poet/expander/env::tag-metadata"]["set"](x_38, x_39);
  });
  RT.__def("poet/expander/env::with-tags", function(x_40, x_41) {
    let x_42;
    x_42 = RT["poet::sym"](x_40["name"]);
    RT["poet/expander/env::set-tag-metadata"](x_42, x_41);
    return x_40;
  });
  RT.__def("poet/expander/env::make-tag", function(x_43) {
    let x_44;
    RT["poet/expander/env::next-tag-id"] = RT["poet::inc"](RT["poet/expander/env::next-tag-id"]);
    x_44 = RT["poet/expander/env::next-tag-id"];
    return RT["poet/expander/env::lexical-tag"](x_43, x_44);
  });
  RT.__def("poet/expander/env::tags-to-uid", function(x_45) {
    if (RT.__truthy(RT["poet::="](0, x_45["length"]))) {
      return "";
    } else {
      return RT["poet/expander/env::tags-to-uid*"](x_45);
    };
  });
  RT.__def("poet/expander/env::tags-to-uid*", function(x_46) {
    let x_47;
    let x_48;
    x_48 = function(x_49) {
      return x_49["id"];
    };
    x_47 = x_46["map"](x_48)["join"](".");
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::uids"]["has"](x_47)))) {
      RT["poet/expander/env::uids"]["set"](x_47, RT["poet::str"]("__g", RT["poet/expander/env::uids"]["size"]["toString"](16)));
    } else {
    };
    return RT["poet/expander/env::uids"]["get"](x_47);
  });
  RT.__def("poet/expander/env::reify", function(x_50) {
    return RT["poet/expander/env::reify*"](x_50, RT["poet/expander/env::get-tags"](x_50));
  });
  RT.__def("poet/expander/env::reify*", function(x_51, x_52) {
    if (RT.__truthy(RT["poet::="](0, x_52["length"]))) {
      return x_51;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_51["name"], RT["poet/expander/env::tags-to-uid"](x_52)));
    };
  });
  RT.__def("poet/expander/env::make-lexical-env", function(x_53) {
    return RT["poet/expander/env::lexical-env"](x_53, RT["poet::new"](Map), null);
  });
  RT.__def("poet/expander/env::extend", function(x_54) {
    return RT["poet/expander/env::lexical-env"](x_54["name"], RT["poet::new"](Map), x_54);
  });
  RT.__def("poet/expander/env::make-lexical-env-from-module", function(x_55) {
    let x_56;
    x_56 = RT["__retrieve_module"](x_55);
    let x_57;
    x_57 = RT["poet/expander/env::make-lexical-env"](x_55);
    let x_58;
    x_58 = [];
    let x_59;
    x_59 = x_56["imports"]["values"]()[Symbol["iterator"]]();
    let x_60;
    x_60 = x_59["next"]();
    let x_61;
    for (;;) {
      let x_62;
      x_62 = RT["poet::not"](x_60["done"]);
      if (RT.__truthy(x_62)) {
        ;
      } else {
        break;
      };
      let x_63;
      x_63 = x_60["value"];
      x_60 = x_59["next"]();
      let x_64;
      let x_65;
      if (RT.__truthy(x_63["prefix"])) {
        x_65 = RT["poet::str"](x_63["prefix"], "/");
      } else {
        x_65 = "";
      };
      let x_66;
      x_66 = RT["__retrieve_module"](x_63["name"]);
      let x_67;
      x_67 = [];
      let x_68;
      x_68 = x_66["definitions"][Symbol["iterator"]]();
      let x_69;
      x_69 = x_68["next"]();
      let x_70;
      for (;;) {
        let x_71;
        x_71 = RT["poet::not"](x_69["done"]);
        if (RT.__truthy(x_71)) {
          ;
        } else {
          break;
        };
        let x_72;
        x_72 = x_69["value"];
        x_69 = x_68["next"]();
        let x_73;
        let x_74;
        x_74 = RT["poet::sym"](RT["poet::str"](x_66["name"], "::", x_72));
        let x_75;
        x_75 = RT["poet::str"](x_65, x_72);
        x_73 = x_57["bindings"]["set"](x_75, x_74);
        x_70 = x_67["push"](x_73);
      };
      x_64 = x_67;
      x_61 = x_58["push"](x_64);
    };
    let x_76;
    x_76 = [];
    let x_77;
    x_77 = x_56["definitions"][Symbol["iterator"]]();
    let x_78;
    x_78 = x_77["next"]();
    let x_79;
    for (;;) {
      let x_80;
      x_80 = RT["poet::not"](x_78["done"]);
      if (RT.__truthy(x_80)) {
        ;
      } else {
        break;
      };
      let x_81;
      x_81 = x_78["value"];
      x_78 = x_77["next"]();
      let x_82;
      let x_83;
      x_83 = RT["poet::sym"](RT["poet::str"](x_55, "::", x_81));
      x_82 = x_57["bindings"]["set"](x_81, x_83);
      x_79 = x_76["push"](x_82);
    };
    return x_57;
  });
  RT.__def("poet/expander/env::get-binding", function(x_84, x_85) {
    if (RT.__truthy(x_85["bindings"]["has"](x_84))) {
      return x_85["bindings"]["get"](x_84);
    } else {
      if (RT.__truthy(x_85["parent"])) {
        return RT["poet/expander/env::get-binding"](x_84, x_85["parent"]);
      } else {
        return null;
      };
    };
  });
  RT.__def("poet/expander/env::resolve", function(x_86, x_87) {
    if (RT.__truthy(RT["poet::void?"](x_87))) {
      throw RT["poet::new"](Error, "resolve called with void env");
    } else {
    };
    return RT["poet/expander/env::resolve*"](x_86, RT["poet/expander/env::get-tags"](x_86), x_87);
  });
  RT.__def("poet/expander/env::resolve*", function(x_88, x_89, x_90) {
    let x_91;
    x_91 = RT["poet/expander/env::reify*"](x_88, x_89);
    let x_92;
    x_92 = RT["poet/expander/env::get-binding"](x_91["name"], x_90);
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_88))) {
      return x_88;
    } else {
      if (RT.__truthy(x_92)) {
        return x_92;
      } else {
        if (RT.__truthy(RT["poet::>"](x_89["length"], 0))) {
          let x_93;
          x_93 = RT["poet::dup"](x_89);
          let x_94;
          x_94 = x_93["pop"]();
          return RT["poet/expander/env::resolve*"](x_88, x_93, x_94["env"]);
        } else {
          return RT["poet/expander/env::qualify"](x_88, x_90);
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
    x_11 = [];
    let x_12;
    x_12 = x_8["keys"]()[Symbol["iterator"]]();
    let x_13;
    x_13 = x_12["next"]();
    let x_14;
    for (;;) {
      let x_15;
      x_15 = RT["poet::not"](x_13["done"]);
      if (RT.__truthy(x_15)) {
        ;
      } else {
        break;
      };
      let x_16;
      x_16 = x_13["value"];
      x_13 = x_12["next"]();
      let x_17;
      if (RT.__truthy(RT["poet::not"](x_9["has"](x_16)))) {
        x_17 = x_10["add"](x_16);
      } else {
        x_17 = null;
      };
      x_14 = x_11["push"](x_17);
    };
    return x_10;
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-macro", function(x_18, x_19) {
    let x_20;
    x_20 = RT["poet/expander/env::make-lexical-env-from-module"](x_18, RT);
    let x_21;
    x_21 = RT["poet/expander/syntax::make-syntax-rules-transformer"](x_19, x_20);
    return function(x_22, x_23) {
      let x_24;
      x_24 = RT["poet/expander/env::make-lexical-env-from-module"](x_18, RT);
      let x_25;
      x_25 = RT["poet/expander/env::make-tag"](x_24);
      let x_26;
      x_26 = RT["poet/expander/env::apply-tag"](x_22, x_25);
      let x_27;
      x_27 = x_21(x_26, RT["poet/expander/syntax::env"]);
      let x_28;
      x_28 = RT["poet/expander/env::apply-tag"](x_27, x_25);
      return x_28;
    };
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer", function(x_29, x_30) {
    let x_31;
    x_31 = [];
    let x_32;
    x_32 = [];
    let x_33;
    x_33 = [];
    let x_34;
    x_34 = RT["poet::range"](0, x_29["length"], 2)[Symbol["iterator"]]();
    let x_35;
    x_35 = x_34["next"]();
    let x_36;
    for (;;) {
      let x_37;
      x_37 = RT["poet::not"](x_35["done"]);
      if (RT.__truthy(x_37)) {
        ;
      } else {
        break;
      };
      let x_38;
      x_38 = x_35["value"];
      x_35 = x_34["next"]();
      let x_39;
      x_31["push"](x_29[x_38]);
      x_39 = x_32["push"](x_29[RT["poet::inc"](x_38)]);
      x_36 = x_33["push"](x_39);
    };
    return RT["poet/expander/syntax::make-syntax-rules-transformer*"](x_31, x_32, x_30);
  });
  RT.__def("poet/expander/syntax::make-syntax-rules-transformer*", function(x_40, x_41, x_42) {
    let x_43;
    let x_44;
    x_44 = [];
    let x_45;
    x_45 = x_40[Symbol["iterator"]]();
    let x_46;
    x_46 = x_45["next"]();
    let x_47;
    for (;;) {
      let x_48;
      x_48 = RT["poet::not"](x_46["done"]);
      if (RT.__truthy(x_48)) {
        ;
      } else {
        break;
      };
      let x_49;
      x_49 = x_46["value"];
      x_46 = x_45["next"]();
      x_47 = x_44["push"](RT["poet/expander/syntax::compile-top-level-pattern"](x_49, x_42));
    };
    x_43 = x_44;
    let x_50;
    let x_51;
    x_51 = [];
    let x_52;
    x_52 = RT["poet::range"](x_43["length"])[Symbol["iterator"]]();
    let x_53;
    x_53 = x_52["next"]();
    let x_54;
    for (;;) {
      let x_55;
      x_55 = RT["poet::not"](x_53["done"]);
      if (RT.__truthy(x_55)) {
        ;
      } else {
        break;
      };
      let x_56;
      x_56 = x_53["value"];
      x_53 = x_52["next"]();
      let x_57;
      let x_58;
      x_58 = x_43[x_56];
      let x_59;
      x_59 = x_41[x_56];
      x_57 = RT["poet/expander/syntax::compile-template"](x_59, x_58[1], RT["poet::new"](Set), 0);
      x_54 = x_51["push"](x_57);
    };
    x_50 = x_51;
    let x_60;
    x_60 = function(x_61, x_62, x_63) {
      if (RT.__truthy(RT["poet::>="](x_63, x_43["length"]))) {
        let x_64;
        let x_65;
        x_65 = [];
        let x_66;
        x_66 = x_43[Symbol["iterator"]]();
        let x_67;
        x_67 = x_66["next"]();
        let x_68;
        for (;;) {
          let x_69;
          x_69 = RT["poet::not"](x_67["done"]);
          if (RT.__truthy(x_69)) {
            ;
          } else {
            break;
          };
          let x_70;
          x_70 = x_67["value"];
          x_67 = x_66["next"]();
          x_68 = x_65["push"](x_70[0]);
        };
        x_64 = x_65;
        throw RT["poet::new"](Error, RT["poet::str"]("no patterns matched input ", RT["poet::pr-str"](x_61), " among ", x_64));
      } else {
      };
      x_62["clear"]();
      if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_43[x_63][0], RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_61)), x_62, 0))) {
        return RT["poet/expander/syntax::hydrate-template"](x_50[x_63], x_62, 0, x_42);
      } else {
        return x_60(x_61, x_62, RT["poet::inc"](x_63));
      };
    };
    return function(x_71) {
      return x_60(x_71, RT["poet::new"](Map), 0);
    };
  });
  RT.__def("poet/expander/syntax::compile-top-level-pattern", function(x_72, x_73) {
    let x_74;
    x_74 = RT["poet::new"](Map);
    let x_75;
    x_75 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_72)), x_74, 0, x_73);
    return [x_75, x_74];
  });
  RT.__def("poet/expander/syntax::compile-pattern", function(x_76, x_77, x_78, x_79) {
    if (RT.__truthy(RT["poet::list?"](x_76))) {
      let x_80;
      x_80 = RT["poet/expander/syntax::compile-seq-pattern"](RT["poet::apply"](RT["poet::array"], x_76), x_77, x_78, x_79);
      return [RT["poet::keyword"]("list"), x_80];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_76))) {
        let x_81;
        x_81 = RT["poet/expander/syntax::compile-seq-pattern"](x_76, x_77, x_78, x_79);
        return [RT["poet::keyword"]("array"), x_81];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_76))) {
          let x_82;
          x_82 = RT["poet/expander/syntax::parse-var"](x_76);
          let x_83;
          x_83 = x_82[0];
          let x_84;
          x_84 = x_82[1];
          if (RT.__truthy(x_77["has"](x_83))) {
            throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern: ", x_76["name"], " occurs more than once."));
          } else {
          };
          x_77["set"](x_83, x_78);
          if (RT.__truthy(x_84)) {
            let x_85;
            x_85 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_84), x_79);
            if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::qualified?"](x_85)))) {
              throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve predicate ", RT["poet/expander/syntax::resolved"]));
            } else {
            };
            let x_86;
            x_86 = x_85["name"];
            let x_87;
            x_87 = [RT["poet::keyword"]("var"), x_83];
            return [RT["poet::keyword"]("query"), x_86, x_87];
          } else {
            return [RT["poet::keyword"]("var"), x_83];
          };
        } else {
          return [RT["poet::keyword"]("lit"), x_76];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-pattern", function(x_88, x_89, x_90, x_91) {
    let x_92;
    x_92 = [];
    let x_93;
    x_93 = 0;
    let x_94;
    for (;;) {
      let x_95;
      x_95 = RT["poet::<"](x_93, x_88["length"]);
      if (RT.__truthy(x_95)) {
        ;
      } else {
        break;
      };
      let x_96;
      x_96 = x_88[x_93];
      let x_97;
      x_97 = x_88[RT["poet::inc"](x_93)];
      x_93 = RT["poet::inc"](x_93);
      if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_97))) {
        let x_98;
        x_98 = RT["poet/expander/syntax::make-set-of-current-bindings"](x_89);
        let x_99;
        x_99 = RT["poet/expander/syntax::compile-pattern"](x_96, x_89, RT["poet::inc"](x_90), x_91);
        let x_100;
        x_100 = RT["poet/expander/syntax::get-free-bindings"](x_89, x_98);
        x_93 = RT["poet::inc"](x_93);
        x_94 = x_92["push"]([RT["poet::keyword"]("many"), x_99, x_100]);
      } else {
        x_94 = x_92["push"](RT["poet/expander/syntax::compile-pattern"](x_96, x_89, x_90, x_91));
      };
    };
    return [RT["poet::keyword"]("seq"), x_92];
  });
  RT.__def("poet/expander/syntax::try-pattern", function(x_101, x_102, x_103, x_104) {
    let x_105;
    x_105 = x_101[0];
    let x_106;
    x_106 = x_105;
    if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("query")))) {
      let x_107;
      x_107 = RT[x_101[1]];
      if (RT.__truthy(x_107(x_102))) {
        return RT["poet/expander/syntax::try-pattern"](x_101[2], x_102, x_103, x_104);
      } else {
        return null;
      };
    } else {
      if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("lit")))) {
        return RT["poet::="](x_102, x_101[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("var")))) {
          if (RT.__truthy(RT["poet::="](x_104, 0))) {
            return x_103["set"](x_101[1], RT["poet::record"](RT["poet::keyword"]("value"), x_102));
          } else {
            if (RT.__truthy(RT["poet::not"](x_103["has"](x_101[1])))) {
              x_103["set"](x_101[1], []);
            } else {
            };
            return x_103["get"](x_101[1])["push"](RT["poet::record"](RT["poet::keyword"]("value"), x_102));
          };
        } else {
          if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("list")))) {
            let x_108;
            x_108 = RT["poet::list?"](x_102);
            if (RT.__truthy(x_108)) {
              return RT["poet/expander/syntax::try-pattern"](x_101[1], RT["poet::apply"](RT["poet::array"], x_102), x_103, x_104);
            } else {
              return x_108;
            };
          } else {
            if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("array")))) {
              let x_109;
              x_109 = RT["poet::array?"](x_102);
              if (RT.__truthy(x_109)) {
                return RT["poet/expander/syntax::try-pattern"](x_101[1], x_102, x_103, x_104);
              } else {
                return x_109;
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::try-seq-pattern"](x_101[1], x_102, x_103, x_104, 0, 0);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fall through in try-pattern on ", x_101));
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-seq-pattern", function(x_110, x_111, x_112, x_113, x_114, x_115) {
    if (RT.__truthy(RT["poet::="](x_114, x_110["length"]))) {
      return RT["poet::="](x_115, x_111["length"]);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("many"), x_110[x_114][0]))) {
        let x_116;
        x_116 = RT["poet/expander/syntax::try-many-pattern"](x_110[x_114], x_111, x_112, x_113, x_114, x_115);
        return RT["poet/expander/syntax::try-seq-pattern"](x_110, x_111, x_112, x_113, RT["poet::inc"](x_114), x_116);
      } else {
        if (RT.__truthy(RT["poet::>="](x_115, x_111["length"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_110[x_114], x_111[x_115], x_112, x_113))) {
            return RT["poet/expander/syntax::try-seq-pattern"](x_110, x_111, x_112, x_113, RT["poet::inc"](x_114), RT["poet::inc"](x_115));
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-many-pattern", function(x_117, x_118, x_119, x_120, x_121, x_122) {
    let x_123;
    x_123 = x_117[1];
    let x_124;
    x_124 = x_117[2];
    let x_125;
    x_125 = [];
    let x_126;
    x_126 = x_124[Symbol["iterator"]]();
    let x_127;
    x_127 = x_126["next"]();
    let x_128;
    for (;;) {
      let x_129;
      x_129 = RT["poet::not"](x_127["done"]);
      if (RT.__truthy(x_129)) {
        ;
      } else {
        break;
      };
      let x_130;
      x_130 = x_127["value"];
      x_127 = x_126["next"]();
      x_128 = x_125["push"](x_119["set"](x_130, []));
    };
    return RT["poet/expander/syntax::try-many-pattern*"](x_123, x_118, x_119, x_120, x_121, x_122);
  });
  RT.__def("poet/expander/syntax::try-many-pattern*", function(x_131, x_132, x_133, x_134, x_135, x_136) {
    let x_137;
    let x_138;
    x_138 = RT["poet::<"](x_136, x_132["length"]);
    if (RT.__truthy(x_138)) {
      x_137 = RT["poet/expander/syntax::try-pattern"](x_131, x_132[x_136], x_133, RT["poet::inc"](x_134));
    } else {
      x_137 = x_138;
    };
    if (RT.__truthy(x_137)) {
      return RT["poet/expander/syntax::try-many-pattern*"](x_131, x_132, x_133, x_134, x_135, RT["poet::inc"](x_136));
    } else {
      return x_136;
    };
  });
  RT.__def("poet/expander/syntax::hydrate-template", function(x_139, x_140, x_141, x_142) {
    let x_143;
    x_143 = x_139[0];
    if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("var")))) {
      let x_144;
      x_144 = x_140["get"](x_139[1]);
      if (RT.__truthy(RT["poet::array?"](x_144))) {
        return x_144[x_141]["value"];
      } else {
        return x_144["value"];
      };
    } else {
      if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("sym")))) {
        return RT["poet::sym"](x_139[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("lit")))) {
          return x_139[1];
        } else {
          if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("list")))) {
            return RT["poet::apply"](RT["poet::list"], RT["poet/expander/syntax::hydrate-template"](x_139[1], x_140, x_141, x_142));
          } else {
            if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("array")))) {
              return RT["poet/expander/syntax::hydrate-template"](x_139[1], x_140, x_141, x_142);
            } else {
              if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::hydrate-seq-template"](x_139[1], x_140, x_141, x_142);
              } else {
                if (RT.__truthy(RT["poet::="](x_143, RT["poet::keyword"]("modify")))) {
                  let x_145;
                  x_145 = RT["poet/expander/syntax::hydrate-template"](x_139[2], x_140, x_141, x_142);
                  let x_146;
                  x_146 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_139[1]), x_142);
                  let x_147;
                  x_147 = RT[x_146["name"]];
                  return x_147(x_145);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("no opcode matched in hydrate-template: ", x_139[0]));
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::hydrate-seq-template", function(x_148, x_149, x_150, x_151) {
    let x_152;
    x_152 = [];
    let x_153;
    x_153 = [];
    let x_154;
    x_154 = x_148[Symbol["iterator"]]();
    let x_155;
    x_155 = x_154["next"]();
    let x_156;
    for (;;) {
      let x_157;
      x_157 = RT["poet::not"](x_155["done"]);
      if (RT.__truthy(x_157)) {
        ;
      } else {
        break;
      };
      let x_158;
      x_158 = x_155["value"];
      x_155 = x_154["next"]();
      let x_159;
      if (RT.__truthy(RT["poet::="](x_158[0], RT["poet::keyword"]("many")))) {
        let x_160;
        x_160 = RT["poet/expander/syntax::validate-bindings"](x_158[2], x_149);
        let x_161;
        x_161 = [];
        let x_162;
        x_162 = RT["poet::range"](x_160)[Symbol["iterator"]]();
        let x_163;
        x_163 = x_162["next"]();
        let x_164;
        for (;;) {
          let x_165;
          x_165 = RT["poet::not"](x_163["done"]);
          if (RT.__truthy(x_165)) {
            ;
          } else {
            break;
          };
          let x_166;
          x_166 = x_163["value"];
          x_163 = x_162["next"]();
          x_164 = x_161["push"](x_152["push"](RT["poet/expander/syntax::hydrate-template"](x_158[1], x_149, x_166, x_151)));
        };
        x_159 = x_161;
      } else {
        x_159 = x_152["push"](RT["poet/expander/syntax::hydrate-template"](x_158, x_149, x_150, x_151));
      };
      x_156 = x_153["push"](x_159);
    };
    return x_152;
  });
  RT.__def("poet/expander/syntax::compile-template", function(x_167, x_168, x_169, x_170) {
    if (RT.__truthy(RT["poet::list?"](x_167))) {
      let x_171;
      x_171 = RT["poet/expander/syntax::compile-seq-template"](RT["poet::apply"](RT["poet::array"], x_167), x_168, x_169, x_170);
      return [RT["poet::keyword"]("list"), x_171];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_167))) {
        let x_172;
        x_172 = RT["poet/expander/syntax::compile-seq-template"](x_167, x_168, x_169, x_170);
        return [RT["poet::keyword"]("array"), x_172];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_167))) {
          return RT["poet/expander/syntax::compile-sym-template"](x_167, x_168, x_169, x_170);
        } else {
          return [RT["poet::keyword"]("lit"), x_167];
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::parse-template-var", function(x_173) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_173))) {
      let x_174;
      x_174 = x_173["name"];
      return [x_174, null];
    } else {
      let x_175;
      x_175 = x_173["name"]["split"](":");
      if (RT.__truthy(RT["poet::>"](x_175["length"], 2))) {
        throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_173, ". pattern variables must contain at most one colon"));
      } else {
        let x_176;
        x_176 = x_175[0];
        let x_177;
        let x_178;
        x_178 = x_175[1];
        if (RT.__truthy(x_178)) {
          x_177 = x_178;
        } else {
          x_177 = null;
        };
        return [x_176, x_177];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-sym-template", function(x_179, x_180, x_181, x_182) {
    let x_183;
    x_183 = RT["poet/expander/syntax::parse-template-var"](x_179);
    let x_184;
    x_184 = x_183[0];
    let x_185;
    x_185 = x_183[1];
    let x_186;
    x_186 = x_180["has"](x_184);
    let x_187;
    let x_188;
    x_188 = x_185;
    if (RT.__truthy(x_188)) {
      x_187 = RT["poet::not"](x_186);
    } else {
      x_187 = x_188;
    };
    if (RT.__truthy(x_187)) {
      throw RT["poet::new"](Error, RT["poet::str"]("modifiers can only be used on bound variables but ", x_184, " in ", x_179, " is unbound"));
    } else {
    };
    if (RT.__truthy(x_186)) {
      x_181["add"](x_184);
    } else {
    };
    if (RT.__truthy(x_185)) {
      let x_189;
      x_189 = [RT["poet::keyword"]("var"), x_184];
      return [RT["poet::keyword"]("modify"), x_185, x_189];
    } else {
      if (RT.__truthy(x_186)) {
        return [RT["poet::keyword"]("var"), x_184];
      } else {
        return [RT["poet::keyword"]("sym"), x_184];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-template", function(x_190, x_191, x_192, x_193) {
    let x_194;
    x_194 = [];
    let x_195;
    x_195 = 0;
    let x_196;
    for (;;) {
      let x_197;
      x_197 = RT["poet::<"](x_195, x_190["length"]);
      if (RT.__truthy(x_197)) {
        ;
      } else {
        break;
      };
      let x_198;
      x_198 = x_190[x_195];
      let x_199;
      x_199 = x_190[RT["poet::inc"](x_195)];
      x_195 = RT["poet::inc"](x_195);
      if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_199))) {
        let x_200;
        x_200 = RT["poet::new"](Set);
        let x_201;
        x_201 = RT["poet/expander/syntax::compile-template"](x_198, x_191, x_200, RT["poet::inc"](x_193));
        x_194["push"]([RT["poet::keyword"]("many"), x_201, x_200]);
        x_195 = RT["poet::inc"](x_195);
        x_196 = x_195;
      } else {
        x_196 = x_194["push"](RT["poet/expander/syntax::compile-template"](x_198, x_191, x_192, RT["poet::inc"](x_193)));
      };
    };
    return [RT["poet::keyword"]("seq"), x_194];
  });
  RT.__def("poet/expander/syntax::validate-bindings", function(x_202, x_203) {
    let x_204;
    x_204 = false;
    let x_205;
    x_205 = -1;
    let x_206;
    x_206 = [];
    let x_207;
    x_207 = x_202[Symbol["iterator"]]();
    let x_208;
    x_208 = x_207["next"]();
    let x_209;
    for (;;) {
      let x_210;
      x_210 = RT["poet::not"](x_208["done"]);
      if (RT.__truthy(x_210)) {
        ;
      } else {
        break;
      };
      let x_211;
      x_211 = x_208["value"];
      x_208 = x_207["next"]();
      let x_212;
      let x_213;
      x_213 = x_203["get"](x_211);
      if (RT.__truthy(RT["poet::array?"](x_213))) {
        if (RT.__truthy(RT["poet::not"](x_204))) {
          x_204 = true;
          x_205 = x_213["length"];
          x_212 = x_205;
        } else {
          if (RT.__truthy(RT["poet::not="](x_213["length"], x_205))) {
            throw RT["poet::new"](Error, "invalid binding");
          } else {
            x_212 = null;
          };
        };
      } else {
        x_212 = null;
      };
      x_209 = x_206["push"](x_212);
    };
    return x_205;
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
  RT.__def("poet/match::target-var", RT["poet::sym"]("target"));
  RT.__def("poet/match::success-var", RT["poet::sym"]("success"));
  RT.__def("poet/match::result-var", RT["poet::sym"]("result"));
  RT.__def("poet/match::wrap-success", function(x_14) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("do")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::success-var"]], [true]]))], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::result-var"]], [x_14]]))]]));
  });
  RT.__def("poet/match::wrap-clause", function(x_15) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when-not")], [RT["poet/match::success-var"]], [x_15]]));
  });
  RT.__def("poet/match::wrap-clauses", function(x_16, x_17) {
    let x_18;
    let x_19;
    x_19 = [];
    let x_20;
    x_20 = x_17[Symbol["iterator"]]();
    let x_21;
    x_21 = x_20["next"]();
    let x_22;
    for (;;) {
      let x_23;
      x_23 = RT["poet::not"](x_21["done"]);
      if (RT.__truthy(x_23)) {
        ;
      } else {
        break;
      };
      let x_24;
      x_24 = x_21["value"];
      x_21 = x_20["next"]();
      x_22 = x_19["push"](RT["poet/match::wrap-clause"](x_24));
    };
    x_18 = x_19;
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[RT["poet/match::success-var"]], [false], [RT["poet/match::result-var"]], [null], [RT["poet/match::target-var"]], [x_16]])], x_18, [RT["poet/match::result-var"]]]));
  });
  RT.__def("poet/match::lit?", function(x_25) {
    let x_26;
    x_26 = RT["poet::keyword?"](x_25);
    if (RT.__truthy(x_26)) {
      return x_26;
    } else {
      let x_27;
      x_27 = RT["poet::string?"](x_25);
      if (RT.__truthy(x_27)) {
        return x_27;
      } else {
        let x_28;
        x_28 = RT["poet::number?"](x_25);
        if (RT.__truthy(x_28)) {
          return x_28;
        } else {
          let x_29;
          x_29 = RT["poet::bool?"](x_25);
          if (RT.__truthy(x_29)) {
            return x_29;
          } else {
            let x_30;
            x_30 = RT["poet::nil?"](x_25);
            if (RT.__truthy(x_30)) {
              return x_30;
            } else {
              return RT["poet::void?"](x_25);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-pattern", function(x_31, x_32, x_33, x_34) {
    if (RT.__truthy(RT["poet/match::lit?"](x_31))) {
      let x_35;
      x_35 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check="), RT["poet::keyword"]("value"), x_31, RT["poet::keyword"]("target"), x_34, RT["poet::keyword"]("path"), x_32);
      return [x_35];
    } else {
      if (RT.__truthy(RT["poet/match::predicated-sym?"](x_31))) {
        let x_36;
        x_36 = RT["poet/match::split-predicated-sym"](x_31, x_33);
        return RT["poet/match::acat"]([RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("predicate"), RT["poet::keyword"]("sym"), x_36[1], RT["poet::keyword"]("target"), x_34, RT["poet::keyword"]("path"), x_32)], RT["poet/match::compile-pattern"](x_36[0], x_32, x_33, x_34));
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_31))) {
          let x_37;
          x_37 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), x_31, RT["poet::keyword"]("target"), x_34, RT["poet::keyword"]("path"), x_32);
          return [x_37];
        } else {
          if (RT.__truthy(RT["poet/match::variadic-array?"](x_31))) {
            return RT["poet/match::compile-variadic-array"](x_31, x_32, x_33, x_34);
          } else {
            if (RT.__truthy(RT["poet::array?"](x_31))) {
              return RT["poet/match::compile-fixed-length-array"](x_31, x_32, x_33, x_34);
            } else {
              if (RT.__truthy(RT["poet::list?"](x_31))) {
                return RT["poet/match::compile-list-pattern"](x_31, x_32, x_33, x_34);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in compile-pattern on ", x_31));
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-list-pattern", function(x_38, x_39, x_40, x_41) {
    if (RT.__truthy(RT["poet::sym?"](RT["poet::first"](x_38)))) {
      return RT["poet/match::compile-constructor-pattern"](x_38, x_39, x_40, x_41);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("props"), RT["poet::first"](x_38)))) {
        return RT["poet/match::compile-props-pattern"](RT["poet::apply"](RT["poet::array"], RT["poet::rest"](x_38)), x_39, x_40, x_41);
      } else {
        throw RT["poet::new"](Error, RT["poet::str"]("unrecognized match operator ", RT["poet::first"](x_38)));
      };
    };
  });
  RT.__def("poet/match::compile-props-pattern", function(x_42, x_43, x_44, x_45) {
    let x_46;
    x_46 = 0;
    let x_47;
    x_47 = [];
    let x_48;
    for (;;) {
      let x_49;
      x_49 = RT["poet::<"](x_46, RT["poet::len"](x_42));
      if (RT.__truthy(x_49)) {
        ;
      } else {
        break;
      };
      let x_50;
      x_50 = x_42[x_46];
      let x_51;
      x_51 = x_42[RT["poet::inc"](x_46)];
      if (RT.__truthy(RT["poet::sym?"](x_50))) {
        x_47["push"](RT["poet/match::compile-pattern"](x_50, Array["prototype"]["concat"]["apply"]([], [x_43, [x_50["name"]]]), x_44, x_45));
        x_46 = RT["poet::inc"](x_46);
        x_48 = x_46;
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_50))) {
          x_47["push"](RT["poet/match::compile-pattern"](x_51, Array["prototype"]["concat"]["apply"]([], [x_43, [x_50["name"]]]), x_44, x_45));
          x_46 = RT["poet::+"](x_46, 2);
          x_48 = x_46;
        } else {
          if (RT.__truthy(RT["poet::string?"](x_50))) {
            x_47["push"](RT["poet/match::compile-pattern"](x_51, Array["prototype"]["concat"]["apply"]([], [x_43, [x_50]]), x_44, x_45));
            x_46 = RT["poet::+"](x_46, 2);
            x_48 = x_46;
          } else {
            throw RT["poet::new"](Error, RT["poet::str"]("invalid :props arguments ", x_42));
          };
        };
      };
    };
    return RT["poet::apply"](RT["poet/match::acat"], x_47);
  });
  RT.__def("poet/match::compile-variadic-array", function(x_52, x_53, x_54, x_55) {
    let x_56;
    x_56 = RT["poet::len"](x_52);
    let x_57;
    x_57 = RT["poet::-"](x_56, 2);
    let x_58;
    x_58 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_55, RT["poet::keyword"]("path"), x_53);
    let x_59;
    x_59 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check>="), RT["poet::keyword"]("value"), x_57, RT["poet::keyword"]("target"), x_55, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_53, [RT["poet::keyword"]("length")]]));
    let x_60;
    let x_61;
    x_61 = [];
    let x_62;
    x_62 = RT["poet::range"](x_57)[Symbol["iterator"]]();
    let x_63;
    x_63 = x_62["next"]();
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
      x_66 = x_63["value"];
      x_63 = x_62["next"]();
      x_64 = x_61["push"](RT["poet/match::compile-pattern"](x_52[x_66], Array["prototype"]["concat"]["apply"]([], [x_53, [x_66]]), x_54, x_55));
    };
    x_60 = x_61;
    let x_67;
    x_67 = RT["poet/match::-gensym"]("slice");
    let x_68;
    let x_69;
    x_69 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind-slice"), RT["poet::keyword"]("sym"), x_67, RT["poet::keyword"]("index"), x_57, RT["poet::keyword"]("target"), x_55, RT["poet::keyword"]("path"), x_53);
    x_68 = [x_69];
    let x_70;
    x_70 = RT["poet/match::compile-pattern"](x_52[RT["poet::dec"](x_56)], [], x_54, x_67);
    let x_71;
    x_71 = Array["prototype"]["concat"]["apply"]([], [x_60, [x_68], x_70]);
    return Array["prototype"]["concat"]["apply"]([], [[x_58], [x_59], RT["poet::apply"](RT["poet/match::acat"], x_71)]);
  });
  RT.__def("poet/match::compile-fixed-length-array", function(x_72, x_73, x_74, x_75) {
    let x_76;
    x_76 = RT["poet::len"](x_72);
    let x_77;
    x_77 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check-type"), RT["poet::keyword"]("value"), RT["poet::sym"]("js::Array"), RT["poet::keyword"]("target"), x_75, RT["poet::keyword"]("path"), x_73);
    let x_78;
    x_78 = RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("check="), RT["poet::keyword"]("value"), x_76, RT["poet::keyword"]("target"), x_75, RT["poet::keyword"]("path"), Array["prototype"]["concat"]["apply"]([], [x_73, [RT["poet::keyword"]("length")]]));
    let x_79;
    let x_80;
    x_80 = [];
    let x_81;
    x_81 = RT["poet::range"](x_76)[Symbol["iterator"]]();
    let x_82;
    x_82 = x_81["next"]();
    let x_83;
    for (;;) {
      let x_84;
      x_84 = RT["poet::not"](x_82["done"]);
      if (RT.__truthy(x_84)) {
        ;
      } else {
        break;
      };
      let x_85;
      x_85 = x_82["value"];
      x_82 = x_81["next"]();
      x_83 = x_80["push"](RT["poet/match::compile-pattern"](x_72[x_85], Array["prototype"]["concat"]["apply"]([], [x_73, [x_85]]), x_74, x_75));
    };
    x_79 = x_80;
    return Array["prototype"]["concat"]["apply"]([], [[x_77], [x_78], RT["poet::apply"](RT["poet/match::acat"], x_79)]);
  });
  RT.__def("poet/match::project", function(x_86, x_87) {
    if (RT.__truthy(RT["poet::empty?"](x_87))) {
      return x_86;
    } else {
      let x_88;
      let x_89;
      x_89 = [];
      let x_90;
      x_90 = x_87[Symbol["iterator"]]();
      let x_91;
      x_91 = x_90["next"]();
      let x_92;
      for (;;) {
        let x_93;
        x_93 = RT["poet::not"](x_91["done"]);
        if (RT.__truthy(x_93)) {
          ;
        } else {
          break;
        };
        let x_94;
        x_94 = x_91["value"];
        x_91 = x_90["next"]();
        let x_95;
        if (RT.__truthy(RT["poet::keyword?"](x_94))) {
          x_95 = x_94["name"];
        } else {
          x_95 = x_94;
        };
        x_92 = x_89["push"](x_95);
      };
      x_88 = x_89;
      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("..")], [x_86], x_88]));
    };
  });
  RT.__def("poet/match::make-failure-clause", function(x_96) {
    let x_97;
    let x_98;
    x_98 = function(x_99) {
      return RT["poet::pr-str"](x_99);
    };
    x_97 = x_96["map"](x_98)["join"]("\n");
    let x_100;
    x_100 = RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("panic!")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("str")], ["no patterns matched input `"], [RT["poet::sym"]("wildcard")], ["` among\n"], [x_97]]))]]));
    return RT["poet::record"](RT["poet::keyword"]("pattern"), [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("bind"), RT["poet::keyword"]("sym"), RT["poet::sym"]("wildcard"), RT["poet::keyword"]("target"), RT["poet/match::target-var"], RT["poet::keyword"]("path"), [])], RT["poet::keyword"]("success"), x_100);
  });
  RT.__def("poet/match::collect-clause", function(x_101, x_102, x_103, x_104) {
    let x_105;
    x_105 = RT["poet/match::compile-pattern"](x_102[x_104], [], x_103, x_101);
    let x_106;
    let x_107;
    x_107 = x_102[x_104];
    x_106 = [x_107];
    let x_108;
    x_108 = RT["poet::object"](RT["poet::keyword"]("pattern"), x_105, RT["poet::keyword"]("success"), null);
    x_104 = RT["poet::inc"](x_104);
    let x_109;
    x_109 = false;
    let x_110;
    for (;;) {
      let x_111;
      x_111 = RT["poet::not"](x_109);
      if (RT.__truthy(x_111)) {
        ;
      } else {
        break;
      };
      let x_112;
      x_112 = x_102[x_104];
      let x_113;
      x_113 = x_102[RT["poet::inc"](x_104)];
      x_104 = RT["poet::+"](x_104, 2);
      let x_114;
      x_114 = x_112;
      if (RT.__truthy(RT["poet::="](x_114, RT["poet::keyword"]("=")))) {
        x_109 = true;
        x_108["success"] = x_113;
      } else {
        if (RT.__truthy(RT["poet::="](x_114, RT["poet::keyword"]("do")))) {
          x_109 = true;
          x_108["success"] = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("do"), x_102["slice"](RT["poet::dec"](x_104)));
          x_104 = RT["poet::len"](x_102);
        } else {
          if (RT.__truthy(RT["poet::="](x_114, RT["poet::keyword"]("when")))) {
            x_108["pattern"] = RT["poet/match::acat"](x_108["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("when"), RT["poet::keyword"]("expr"), x_113)]);
          } else {
            if (RT.__truthy(RT["poet::="](x_114, RT["poet::keyword"]("let")))) {
              x_108["pattern"] = RT["poet/match::acat"](x_108["pattern"], [RT["poet::record"](RT["poet::keyword"]("type"), RT["poet::keyword"]("let"), RT["poet::keyword"]("expr"), x_113)]);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("invalid match delimiter ", x_112));
            };
          };
        };
      };
      if (RT.__truthy(RT["poet::not"](x_109))) {
        x_106["push"](x_112);
        x_110 = x_106["push"](x_113);
      } else {
        x_110 = null;
      };
    };
    return RT["poet::record"](RT["poet::keyword"]("clause"), x_108, RT["poet::keyword"]("idx"), x_104, RT["poet::keyword"]("tokens"), x_106);
  });
  RT.__def("poet/match::collect-clauses", function(x_115, x_116, x_117) {
    let x_118;
    x_118 = 0;
    let x_119;
    x_119 = [];
    let x_120;
    x_120 = [];
    let x_121;
    for (;;) {
      let x_122;
      x_122 = RT["poet::<"](x_118, RT["poet::len"](x_116));
      if (RT.__truthy(x_122)) {
        ;
      } else {
        break;
      };
      let x_123;
      x_123 = RT["poet/match::collect-clause"](x_115, x_116, x_117, x_118);
      x_119["push"](x_123["clause"]);
      x_120["push"](x_123["tokens"]);
      x_118 = x_123["idx"];
      x_121 = x_118;
    };
    return RT["poet::record"](RT["poet::keyword"]("clauses"), x_119, RT["poet::keyword"]("tokens"), x_120);
  });
  let x_124;
  x_124 = function() {
    let x_125;
    x_125 = function(x_126) {
      let x_127;
      x_127 = function(x_128, x_129, x_130) {
        let x_131;
        x_131 = RT["poet::first"](RT["poet::rest"](x_128));
        let x_132;
        x_132 = RT["poet::apply"](RT["poet::array"], RT["poet::rest"](RT["poet::rest"](x_128)));
        let x_133;
        x_133 = RT["poet/match::collect-clauses"](RT["poet/match::target-var"], x_132, x_129);
        let x_134;
        x_134 = x_133["clauses"];
        let x_135;
        x_135 = x_133["tokens"];
        let x_136;
        x_136 = RT["poet::sym"]("clauses");
        let x_137;
        x_137 = x_134;
        RT["poet::print"]("[inspect-form] ");
        RT["poet::print"]("\u001b[92m");
        RT["poet::pr"](x_136);
        RT["poet::println"]("\u001b[93m ");
        RT["poet::prn"](x_137);
        RT["poet::print"]("\u001b[0m");
        let x_138;
        x_138 = RT["poet/match::make-failure-clause"](x_135);
        let x_139;
        x_139 = RT["poet::sym"]("failure-clause");
        let x_140;
        x_140 = x_138;
        RT["poet::print"]("[inspect-form] ");
        RT["poet::print"]("\u001b[92m");
        RT["poet::pr"](x_139);
        RT["poet::println"]("\u001b[93m ");
        RT["poet::prn"](x_140);
        RT["poet::print"]("\u001b[0m");
        x_134["push"](x_138);
        let x_141;
        let x_142;
        x_142 = [];
        let x_143;
        x_143 = x_134[Symbol["iterator"]]();
        let x_144;
        x_144 = x_143["next"]();
        let x_145;
        for (;;) {
          let x_146;
          x_146 = RT["poet::not"](x_144["done"]);
          if (RT.__truthy(x_146)) {
            ;
          } else {
            break;
          };
          let x_147;
          x_147 = x_144["value"];
          x_144 = x_143["next"]();
          x_145 = x_142["push"](RT["poet/match::nodes->syntax"](x_147["pattern"], RT["poet/match::wrap-success"](x_147["success"])));
        };
        x_141 = x_142;
        return RT["poet/match::wrap-clauses"](x_131, x_141);
      };
      return function(x_148, x_149) {
        let x_150;
        x_150 = RT["poet/expander/env::make-lexical-env-from-module"](x_126);
        let x_151;
        x_151 = RT["poet/expander/env::make-tag"](x_150);
        let x_152;
        x_152 = RT["poet/expander/env::apply-tag"](x_148, x_151);
        let x_153;
        x_153 = x_127(x_152, x_151, x_149);
        let x_154;
        x_154 = RT["poet/expander/env::apply-tag"](x_153, x_151);
        return x_154;
      };
    };
    return x_125("poet/match");
  };
  RT["__defmacro"]("poet/match::match", x_124);
  RT.__def("poet/match::nodes->syntax", function(x_155, x_156) {
    if (RT.__truthy(RT["poet::empty?"](x_155))) {
      return x_156;
    } else {
      let x_157;
      x_157 = RT["poet::first"](x_155);
      let x_158;
      x_158 = RT["poet/match::nodes->syntax"](RT["poet::rest"](x_155), x_156);
      let x_159;
      x_159 = x_157["type"];
      if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("bind")))) {
        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_157["sym"]], [RT["poet/match::project"](x_157["target"], x_157["path"])]])], [x_158]]));
      } else {
        if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("bind-slice")))) {
          return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let*")], [Array["prototype"]["concat"]["apply"]([], [[x_157["sym"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](".slice")], [RT["poet/match::project"](x_157["target"], x_157["path"])], [x_157["index"]]]))]])], [x_158]]));
        } else {
          if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("check=")))) {
            return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("=")], [RT["poet/match::project"](x_157["target"], x_157["path"])], [x_157["value"]]]))], [x_158]]));
          } else {
            if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("check>=")))) {
              return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](">=")], [RT["poet/match::project"](x_157["target"], x_157["path"])], [x_157["value"]]]))], [x_158]]));
            } else {
              if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("check-type")))) {
                return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("instance?")], [RT["poet/match::project"](x_157["target"], x_157["path"])], [x_157["value"]]]))], [x_158]]));
              } else {
                if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("predicate")))) {
                  return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[x_157["sym"]], [RT["poet/match::project"](x_157["target"], x_157["path"])]]))], [x_158]]));
                } else {
                  if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("when")))) {
                    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [x_157["expr"]], [x_158]]));
                  } else {
                    if (RT.__truthy(RT["poet::="](x_159, RT["poet::keyword"]("let")))) {
                      return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [x_157["expr"]], [x_158]]));
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in nodes->syntax on node ", x_157));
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
    RT["poet/compiler/linearizer::next-gensym-id"] = RT["poet::inc"](RT["poet/compiler/linearizer::next-gensym-id"]);
    return x_3;
  });
  RT.__def("poet/compiler/linearizer::reset-gensyms", function() {
    RT["poet/compiler/linearizer::next-gensym-id"] = 1;
    return RT["poet/compiler/linearizer::next-gensym-id"];
  });
  RT.__def("poet/compiler/linearizer::gen-local", function(x_4) {
    let x_5;
    x_5 = RT["poet/compiler/linearizer::gensym"]();
    x_4["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_5]]);
    return [RT["poet::keyword"]("local"), x_5];
  });
  RT.__def("poet/compiler/linearizer::top-level?", function(x_6) {
    return RT["poet::nil?"](x_6["parent"]);
  });
  RT.__def("poet/compiler/linearizer::make-env", function() {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), null);
  });
  RT.__def("poet/compiler/linearizer::extend-env", function(x_7) {
    return RT["poet/compiler/linearizer::local-env"](RT["poet::new"](Map), x_7);
  });
  RT.__def("poet/compiler/linearizer::bind-local", function(x_8, x_9, x_10, x_11) {
    let x_12;
    x_12 = RT["poet/compiler/linearizer::gensym"]();
    x_10["bindings"]["set"](x_8["name"], x_12);
    if (RT.__truthy(x_11)) {
      x_9["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_12]]);
    } else {
    };
    return [RT["poet::keyword"]("local"), x_12];
  });
  RT.__def("poet/compiler/linearizer::resolve", function(x_13, x_14) {
    if (RT.__truthy(x_13["name"]["includes"]("::"))) {
      let x_15;
      x_15 = x_13["name"];
      return [RT["poet::keyword"]("global"), x_15];
    } else {
      if (RT.__truthy(RT["poet::not"](x_14))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve symbol: ", x_13));
      } else {
        if (RT.__truthy(x_14["bindings"]["has"](x_13["name"]))) {
          let x_16;
          x_16 = x_14["bindings"]["get"](x_13["name"]);
          return [RT["poet::keyword"]("local"), x_16];
        } else {
          return RT["poet/compiler/linearizer::resolve"](x_13, x_14["parent"]);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::make-var-tracer", function(x_17) {
    return function(x_18) {
      return [RT["poet::keyword"]("set"), x_17, x_18];
    };
  });
  RT.__def("poet/compiler/linearizer::make-def-tracer", function(x_19) {
    return function(x_20) {
      return [RT["poet::keyword"]("def"), x_19, x_20];
    };
  });
  RT.__def("poet/compiler/linearizer::make-prop-tracer", function(x_21, x_22) {
    return function(x_23) {
      let x_24;
      x_24 = [RT["poet::keyword"]("prop"), x_21, x_22];
      return [RT["poet::keyword"]("set"), x_24, x_23];
    };
  });
  RT.__def("poet/compiler/linearizer::return-tracer", function(x_25) {
    return [RT["poet::keyword"]("return"), x_25];
  });
  RT.__def("poet/compiler/linearizer::throw-tracer", function(x_26) {
    return [RT["poet::keyword"]("throw"), x_26];
  });
  RT.__def("poet/compiler/linearizer::nop-tracer", function(x_27) {
    return x_27;
  });
  RT.__def("poet/compiler/linearizer::has-side-effects?", function(x_28) {
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_28)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("break"), x_28[0]))) {
        return true;
      } else {
        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("loop"), x_28[0]))) {
          return true;
        } else {
          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("def"), x_28[0]))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_28[0]))) {
              return true;
            } else {
              if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("return"), x_28[0]))) {
                return true;
              } else {
                if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set"), x_28[0]))) {
                  return true;
                } else {
                  if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set-prop"), x_28[0]))) {
                    return true;
                  } else {
                    if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("call"), x_28[0]))) {
                      return true;
                    } else {
                      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("try"), x_28[0]))) {
                        return true;
                      } else {
                        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_28[0]))) {
                          return true;
                        } else {
                          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("while"), x_28[0]))) {
                            return true;
                          } else {
                            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("if"), x_28[0]))) {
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
  RT.__def("poet/compiler/linearizer::write!", function(x_29, x_30) {
    if (RT.__truthy(RT["poet/compiler/linearizer::has-side-effects?"](x_30))) {
      return x_29["push"](x_30);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/linearizer::lit?", function(x_31) {
    let x_32;
    x_32 = RT["poet::keyword?"](x_31);
    if (RT.__truthy(x_32)) {
      return x_32;
    } else {
      let x_33;
      x_33 = RT["poet::string?"](x_31);
      if (RT.__truthy(x_33)) {
        return x_33;
      } else {
        let x_34;
        x_34 = RT["poet::number?"](x_31);
        if (RT.__truthy(x_34)) {
          return x_34;
        } else {
          let x_35;
          x_35 = RT["poet::bool?"](x_31);
          if (RT.__truthy(x_35)) {
            return x_35;
          } else {
            let x_36;
            x_36 = RT["poet::nil?"](x_31);
            if (RT.__truthy(x_36)) {
              return x_36;
            } else {
              return RT["poet::void?"](x_31);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize", function(x_37) {
    let x_38;
    x_38 = [];
    RT["poet/compiler/linearizer::linearize*"](x_37, x_38, RT["poet/compiler/linearizer::nop-tracer"], RT["poet/compiler/linearizer::make-env"]());
    return x_38;
  });
  RT.__def("poet/compiler/linearizer::linearize*", function(x_39, x_40, x_41, x_42) {
    if (RT.__truthy(RT["poet::array?"](x_39))) {
      return RT["poet/compiler/linearizer::linearize-array"](x_39, x_40, x_41, x_42);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_39))) {
        return RT["poet/compiler/linearizer::linearize-list"](x_39, x_40, x_41, x_42);
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_39))) {
          return RT["poet/compiler/linearizer::linearize-sym"](x_39, x_40, x_41, x_42);
        } else {
          return RT["poet/compiler/linearizer::linearize-literal"](x_39, x_40, x_41, x_42);
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr", function(x_43, x_44, x_45) {
    if (RT.__truthy(RT["poet::sym?"](x_43))) {
      return RT["poet/compiler/linearizer::resolve"](x_43, x_45);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_43))) {
        let x_46;
        x_46 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_47;
        let x_48;
        let x_49;
        x_49 = x_43["name"];
        x_48 = [RT["poet::keyword"]("lit"), x_49];
        x_47 = [x_48];
        return [RT["poet::keyword"]("call"), x_46, x_47];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_43))) {
          return [RT["poet::keyword"]("lit"), x_43];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_43))) {
            let x_50;
            let x_51;
            x_51 = function(x_52) {
              return RT["poet/compiler/linearizer::linearize-expr"](x_52, x_44, x_45);
            };
            x_50 = x_43["map"](x_51);
            return [RT["poet::keyword"]("array"), x_50];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_43))) {
              return RT["poet/compiler/linearizer::linearize-expr-list"](x_43, x_44, x_45);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in linearize-expr on ", x_43));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-exprs", function(x_53, x_54, x_55) {
    let x_56;
    x_56 = [];
    let x_57;
    x_57 = x_53[Symbol["iterator"]]();
    let x_58;
    x_58 = x_57["next"]();
    let x_59;
    for (;;) {
      let x_60;
      x_60 = RT["poet::not"](x_58["done"]);
      if (RT.__truthy(x_60)) {
        ;
      } else {
        break;
      };
      let x_61;
      x_61 = x_58["value"];
      x_58 = x_57["next"]();
      x_59 = x_56["push"](RT["poet/compiler/linearizer::linearize-expr"](x_61, x_54, x_55));
    };
    return x_56;
  });
  RT.__def("poet/compiler/linearizer::linearize-quote-expr", function(x_62, x_63, x_64) {
    if (RT.__truthy(RT["poet::sym?"](x_62))) {
      let x_65;
      x_65 = [RT["poet::keyword"]("global"), "poet::sym"];
      let x_66;
      let x_67;
      let x_68;
      x_68 = x_62["name"];
      x_67 = [RT["poet::keyword"]("lit"), x_68];
      x_66 = [x_67];
      return [RT["poet::keyword"]("call"), x_65, x_66];
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_62))) {
        let x_69;
        x_69 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_70;
        let x_71;
        let x_72;
        x_72 = x_62["name"];
        x_71 = [RT["poet::keyword"]("lit"), x_72];
        x_70 = [x_71];
        return [RT["poet::keyword"]("call"), x_69, x_70];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_62))) {
          return [RT["poet::keyword"]("lit"), x_62];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_62))) {
            let x_73;
            let x_74;
            x_74 = [];
            let x_75;
            x_75 = x_62[Symbol["iterator"]]();
            let x_76;
            x_76 = x_75["next"]();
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
              x_79 = x_76["value"];
              x_76 = x_75["next"]();
              x_77 = x_74["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_79, x_63, x_64));
            };
            x_73 = x_74;
            return [RT["poet::keyword"]("array"), x_73];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_62))) {
              let x_80;
              x_80 = [RT["poet::keyword"]("global"), "poet::list"];
              let x_81;
              let x_82;
              x_82 = [];
              let x_83;
              x_83 = x_62[Symbol["iterator"]]();
              let x_84;
              x_84 = x_83["next"]();
              let x_85;
              for (;;) {
                let x_86;
                x_86 = RT["poet::not"](x_84["done"]);
                if (RT.__truthy(x_86)) {
                  ;
                } else {
                  break;
                };
                let x_87;
                x_87 = x_84["value"];
                x_84 = x_83["next"]();
                x_85 = x_82["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_87, x_63, x_64));
              };
              x_81 = x_82;
              return [RT["poet::keyword"]("call"), x_80, x_81];
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("unquotable form: ", x_62));
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr-list", function(x_88, x_89, x_90) {
    let x_91;
    x_91 = RT["poet::apply"](RT["poet::array"], x_88);
    let x_92;
    x_92 = x_91[0];
    if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$throw")))) {
      return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
    } else {
      if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$let")))) {
        return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
      } else {
        if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$set!")))) {
          return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
        } else {
          if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$def")))) {
            return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
          } else {
            if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$do")))) {
              return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
            } else {
              if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$set-property!")))) {
                return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
              } else {
                if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$fn")))) {
                  return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
                } else {
                  if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$while")))) {
                      return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$quote")))) {
                        return RT["poet/compiler/linearizer::linearize-quote-expr"](x_91[1], x_89, x_90);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$try")))) {
                          return RT["poet/compiler/linearizer::linearize-name"](x_88, x_89, x_90);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$get-property")))) {
                            let x_93;
                            let x_94;
                            x_94 = function(x_95) {
                              return RT["poet/compiler/linearizer::linearize-expr"](x_95, x_89, x_90);
                            };
                            x_93 = x_91["slice"](1)["map"](x_94);
                            let x_96;
                            x_96 = x_93[0];
                            let x_97;
                            x_97 = x_93[1];
                            return [RT["poet::keyword"]("prop"), x_96, x_97];
                          } else {
                            if (RT.__truthy(RT["poet::="](x_92, RT["poet::sym"]("poet::$$invoke")))) {
                              let x_98;
                              let x_99;
                              x_99 = function(x_100) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_100, x_89, x_90);
                              };
                              x_98 = x_91["slice"](1)["map"](x_99);
                              let x_101;
                              let x_102;
                              x_102 = x_98[0];
                              let x_103;
                              x_103 = x_98[1];
                              x_101 = [RT["poet::keyword"]("prop"), x_102, x_103];
                              let x_104;
                              x_104 = x_98["slice"](2);
                              return [RT["poet::keyword"]("call"), x_101, x_104];
                            } else {
                              let x_105;
                              let x_106;
                              x_106 = function(x_107) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_107, x_89, x_90);
                              };
                              x_105 = x_91["map"](x_106);
                              let x_108;
                              x_108 = x_105[0];
                              let x_109;
                              x_109 = x_105["slice"](1);
                              return [RT["poet::keyword"]("call"), x_108, x_109];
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
  RT.__def("poet/compiler/linearizer::linearize-name", function(x_110, x_111, x_112) {
    if (RT.__truthy(RT["poet::sym?"](x_110))) {
      return RT["poet/compiler/linearizer::resolve"](x_110, x_112);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_110))) {
        let x_113;
        x_113 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_114;
        let x_115;
        let x_116;
        x_116 = x_110["name"];
        x_115 = [RT["poet::keyword"]("lit"), x_116];
        x_114 = [x_115];
        return [RT["poet::keyword"]("call"), x_113, x_114];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_110))) {
          return [RT["poet::keyword"]("lit"), x_110];
        } else {
          let x_117;
          x_117 = RT["poet/compiler/linearizer::gen-local"](x_111);
          let x_118;
          x_118 = RT["poet/compiler/linearizer::make-var-tracer"](x_117);
          RT["poet/compiler/linearizer::linearize*"](x_110, x_111, x_118, x_112);
          return x_117;
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-names", function(x_119, x_120, x_121) {
    let x_122;
    x_122 = [];
    let x_123;
    x_123 = x_119[Symbol["iterator"]]();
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
      x_125 = x_122["push"](RT["poet/compiler/linearizer::linearize-name"](x_127, x_120, x_121));
    };
    return x_122;
  });
  RT.__def("poet/compiler/linearizer::linearize-literal", function(x_128, x_129, x_130, x_131) {
    if (RT.__truthy(RT["poet::keyword?"](x_128))) {
      return RT["poet/compiler/linearizer::write!"](x_129, x_130([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_128["name"]]]]));
    } else {
      return RT["poet/compiler/linearizer::write!"](x_129, x_130([RT["poet::keyword"]("lit"), x_128]));
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-array", function(x_132, x_133, x_134, x_135) {
    return RT["poet/compiler/linearizer::write!"](x_133, x_134([RT["poet::keyword"]("array"), RT["poet/compiler/linearizer::linearize-names"](x_132, x_133, x_135)]));
  });
  RT.__def("poet/compiler/linearizer::linearize-sym", function(x_136, x_137, x_138, x_139) {
    return RT["poet/compiler/linearizer::write!"](x_137, x_138(RT["poet/compiler/linearizer::resolve"](x_136, x_139)));
  });
  RT.__def("poet/compiler/linearizer::linearize-list", function(x_140, x_141, x_142, x_143) {
    let x_144;
    x_144 = RT["poet::apply"](RT["poet::array"], x_140);
    let x_145;
    x_145 = x_144[0];
    if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$let")))) {
      return RT["poet/compiler/linearizer::linearize-let"](x_144, x_141, x_142, x_143);
    } else {
      if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$set!")))) {
        return RT["poet/compiler/linearizer::linearize-set"](x_144, x_141, x_142, x_143);
      } else {
        if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$def")))) {
          return RT["poet/compiler/linearizer::linearize-def"](x_144, x_141, x_142, x_143);
        } else {
          if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$do")))) {
            return RT["poet/compiler/linearizer::linearize-body"](x_144["slice"](1), x_141, x_142, x_143);
          } else {
            if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$set-property!")))) {
              return RT["poet/compiler/linearizer::linearize-set-property"](x_144, x_141, x_142, x_143);
            } else {
              if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$invoke")))) {
                return RT["poet/compiler/linearizer::linearize-invoke"](x_144, x_141, x_142, x_143);
              } else {
                if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$get-property")))) {
                  return RT["poet/compiler/linearizer::linearize-get-property"](x_144, x_141, x_142, x_143);
                } else {
                  if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$fn")))) {
                    return RT["poet/compiler/linearizer::linearize-fn"](x_144, x_141, x_142, x_143);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$if")))) {
                      return RT["poet/compiler/linearizer::linearize-if"](x_144, x_141, x_142, x_143);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$while")))) {
                        return RT["poet/compiler/linearizer::linearize-while"](x_144, x_141, x_142, x_143);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$quote")))) {
                          return RT["poet/compiler/linearizer::linearize-quote"](x_144, x_141, x_142, x_143);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$try")))) {
                            return RT["poet/compiler/linearizer::linearize-try"](x_144, x_141, x_142, x_143);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_145, RT["poet::sym"]("poet::$$throw")))) {
                              return RT["poet/compiler/linearizer::linearize-throw"](x_144, x_141, x_142, x_143);
                            } else {
                              return RT["poet/compiler/linearizer::linearize-call"](x_144, x_141, x_142, x_143);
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
  RT.__def("poet/compiler/linearizer::linearize-throw", function(x_146, x_147, x_148, x_149) {
    let x_150;
    x_150 = RT["poet/compiler/linearizer::linearize-expr"](x_146[1], x_147, x_149);
    return RT["poet/compiler/linearizer::write!"](x_147, [RT["poet::keyword"]("throw"), x_150]);
  });
  RT.__def("poet/compiler/linearizer::linearize-set", function(x_151, x_152, x_153, x_154) {
    let x_155;
    x_155 = x_151[1];
    let x_156;
    x_156 = x_151[2];
    RT["poet/compiler/linearizer::linearize*"](x_156, x_152, RT["poet/compiler/linearizer::make-var-tracer"](RT["poet/compiler/linearizer::resolve"](x_155, x_154)), x_154);
    return RT["poet/compiler/linearizer::linearize*"](x_155, x_152, x_153, x_154);
  });
  RT.__def("poet/compiler/linearizer::linearize-let", function(x_157, x_158, x_159, x_160) {
    let x_161;
    x_161 = RT["poet/compiler/linearizer::extend-env"](x_160);
    let x_162;
    x_162 = x_157[1][0];
    let x_163;
    x_163 = x_157[1][1];
    let x_164;
    x_164 = x_157["slice"](2);
    let x_165;
    x_165 = RT["poet/compiler/linearizer::bind-local"](x_162, x_158, x_161, true);
    RT["poet/compiler/linearizer::linearize*"](x_163, x_158, RT["poet/compiler/linearizer::make-var-tracer"](x_165), x_160);
    return RT["poet/compiler/linearizer::linearize-body"](x_164, x_158, x_159, x_161);
  });
  RT.__def("poet/compiler/linearizer::linearize-body", function(x_166, x_167, x_168, x_169) {
    let x_170;
    x_170 = function(x_171, x_172) {
      let x_173;
      if (RT.__truthy(RT["poet::="](x_172, RT["poet::dec"](x_166["length"])))) {
        x_173 = x_168;
      } else {
        x_173 = RT["poet/compiler/linearizer::nop-tracer"];
      };
      return RT["poet/compiler/linearizer::linearize*"](x_171, x_167, x_173, x_169);
    };
    return x_166["forEach"](x_170);
  });
  RT.__def("poet/compiler/linearizer::linearize-set-property", function(x_174, x_175, x_176, x_177) {
    let x_178;
    x_178 = RT["poet/compiler/linearizer::linearize-expr"](x_174[1], x_175, x_177);
    let x_179;
    x_179 = RT["poet/compiler/linearizer::linearize-expr"](x_174[2], x_175, x_177);
    RT["poet/compiler/linearizer::linearize*"](x_174[3], x_175, RT["poet/compiler/linearizer::make-prop-tracer"](x_178, x_179), x_177);
    return RT["poet/compiler/linearizer::write!"](x_175, x_176([RT["poet::keyword"]("prop"), x_178, x_179]));
  });
  RT.__def("poet/compiler/linearizer::linearize-get-property", function(x_180, x_181, x_182, x_183) {
    let x_184;
    x_184 = RT["poet/compiler/linearizer::linearize-expr"](x_180[1], x_181, x_183);
    let x_185;
    x_185 = RT["poet/compiler/linearizer::linearize-expr"](x_180[2], x_181, x_183);
    return RT["poet/compiler/linearizer::write!"](x_181, x_182([RT["poet::keyword"]("prop"), x_184, x_185]));
  });
  RT.__def("poet/compiler/linearizer::linearize-if", function(x_186, x_187, x_188, x_189) {
    let x_190;
    x_190 = x_186[1];
    let x_191;
    x_191 = x_186[2];
    let x_192;
    x_192 = x_186[3];
    let x_193;
    x_193 = RT["poet/compiler/linearizer::linearize-expr"](x_190, x_187, x_189);
    let x_194;
    x_194 = [];
    let x_195;
    x_195 = [];
    RT["poet/compiler/linearizer::linearize*"](x_191, x_194, x_188, x_189);
    RT["poet/compiler/linearizer::linearize*"](x_192, x_195, x_188, x_189);
    return RT["poet/compiler/linearizer::write!"](x_187, [RT["poet::keyword"]("if"), x_193, x_194, x_195]);
  });
  RT.__def("poet/compiler/linearizer::linearize-fn", function(x_196, x_197, x_198, x_199) {
    let x_200;
    x_200 = RT["poet/compiler/linearizer::extend-env"](x_199);
    let x_201;
    x_201 = x_196[1];
    let x_202;
    x_202 = x_196[2];
    let x_203;
    x_203 = x_196["slice"](3);
    let x_204;
    x_204 = [];
    let x_205;
    let x_206;
    x_206 = function(x_207) {
      return RT["poet/compiler/linearizer::bind-local"](x_207, null, x_200, false);
    };
    x_205 = x_201["map"](x_206);
    let x_208;
    if (RT.__truthy(x_202)) {
      x_208 = RT["poet/compiler/linearizer::bind-local"](x_202, null, x_200, false);
    } else {
      x_208 = null;
    };
    RT["poet/compiler/linearizer::linearize-body"](x_203, x_204, RT["poet/compiler/linearizer::return-tracer"], x_200);
    return RT["poet/compiler/linearizer::write!"](x_197, x_198([RT["poet::keyword"]("fn"), x_205, x_208, x_204]));
  });
  RT.__def("poet/compiler/linearizer::linearize-while", function(x_209, x_210, x_211, x_212) {
    let x_213;
    x_213 = RT["poet/compiler/linearizer::gen-local"](x_210);
    let x_214;
    x_214 = [];
    let x_215;
    x_215 = [];
    let x_216;
    x_216 = x_209[1];
    let x_217;
    x_217 = x_209["slice"](2);
    let x_218;
    x_218 = RT["poet/compiler/linearizer::linearize-name"](x_216, x_214, x_212);
    RT["poet/compiler/linearizer::linearize-body"](x_217, x_215, RT["poet/compiler/linearizer::make-var-tracer"](x_213), x_212);
    let x_219;
    x_219 = x_214["concat"]([[RT["poet::keyword"]("if"), x_218, [[RT["poet::keyword"]("nop")]], [[RT["poet::keyword"]("break")]]]], x_215);
    let x_220;
    x_220 = [RT["poet::keyword"]("loop"), x_219];
    RT["poet/compiler/linearizer::write!"](x_210, x_220);
    return RT["poet/compiler/linearizer::write!"](x_210, x_211(x_213));
  });
  RT.__def("poet/compiler/linearizer::linearize-call", function(x_221, x_222, x_223, x_224) {
    let x_225;
    x_225 = RT["poet/compiler/linearizer::linearize-exprs"](x_221, x_222, x_224);
    let x_226;
    let x_227;
    x_227 = x_225[0];
    let x_228;
    x_228 = x_225["slice"](1);
    x_226 = [RT["poet::keyword"]("call"), x_227, x_228];
    return RT["poet/compiler/linearizer::write!"](x_222, x_223(x_226));
  });
  RT.__def("poet/compiler/linearizer::linearize-invoke", function(x_229, x_230, x_231, x_232) {
    let x_233;
    x_233 = RT["poet/compiler/linearizer::linearize-exprs"](x_229["slice"](1), x_230, x_232);
    let x_234;
    let x_235;
    let x_236;
    x_236 = x_233[0];
    let x_237;
    x_237 = x_233[1];
    x_235 = [RT["poet::keyword"]("prop"), x_236, x_237];
    let x_238;
    x_238 = x_233["slice"](2);
    x_234 = [RT["poet::keyword"]("call"), x_235, x_238];
    return RT["poet/compiler/linearizer::write!"](x_230, x_231(x_234));
  });
  RT.__def("poet/compiler/linearizer::linearize-def", function(x_239, x_240, x_241, x_242) {
    let x_243;
    x_243 = x_239[1];
    let x_244;
    x_244 = x_239[2];
    let x_245;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_242))) {
      let x_246;
      x_246 = x_243["name"];
      x_245 = [RT["poet::keyword"]("global"), x_246];
    } else {
      x_245 = RT["poet/compiler/linearizer::bind-local"](x_243, x_240, x_242, true);
    };
    let x_247;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_242))) {
      x_247 = RT["poet/compiler/linearizer::make-def-tracer"](x_245);
    } else {
      x_247 = RT["poet/compiler/linearizer::make-var-tracer"](x_245);
    };
    RT["poet/compiler/linearizer::linearize*"](x_244, x_240, x_247, x_242);
    return RT["poet/compiler/linearizer::write!"](x_240, x_241(x_245));
  });
  RT.__def("poet/compiler/linearizer::linearize-quote", function(x_248, x_249, x_250, x_251) {
    if (RT.__truthy(RT["poet::array?"](x_248[1]))) {
      let x_252;
      let x_253;
      x_253 = [];
      let x_254;
      x_254 = x_248[1][Symbol["iterator"]]();
      let x_255;
      x_255 = x_254["next"]();
      let x_256;
      for (;;) {
        let x_257;
        x_257 = RT["poet::not"](x_255["done"]);
        if (RT.__truthy(x_257)) {
          ;
        } else {
          break;
        };
        let x_258;
        x_258 = x_255["value"];
        x_255 = x_254["next"]();
        x_256 = x_253["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_258), x_249, x_251));
      };
      x_252 = x_253;
      return RT["poet/compiler/linearizer::write!"](x_249, x_250([RT["poet::keyword"]("array"), x_252]));
    } else {
      if (RT.__truthy(RT["poet::list?"](x_248[1]))) {
        let x_259;
        let x_260;
        x_260 = [];
        let x_261;
        x_261 = x_248[1][Symbol["iterator"]]();
        let x_262;
        x_262 = x_261["next"]();
        let x_263;
        for (;;) {
          let x_264;
          x_264 = RT["poet::not"](x_262["done"]);
          if (RT.__truthy(x_264)) {
            ;
          } else {
            break;
          };
          let x_265;
          x_265 = x_262["value"];
          x_262 = x_261["next"]();
          x_263 = x_260["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_265), x_249, x_251));
        };
        x_259 = x_260;
        return RT["poet/compiler/linearizer::write!"](x_249, x_250([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::list"], x_259]));
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_248[1]))) {
          return RT["poet/compiler/linearizer::write!"](x_249, x_250([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_248[1]["name"]]]]));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_248[1]))) {
            return RT["poet/compiler/linearizer::write!"](x_249, x_250([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::sym"], [[RT["poet::keyword"]("lit"), x_248[1]["name"]]]]));
          } else {
            return RT["poet/compiler/linearizer::linearize*"](x_248[1], x_249, x_250, x_251);
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-try", function(x_266, x_267, x_268, x_269) {
    let x_270;
    x_270 = x_266[1];
    let x_271;
    x_271 = x_266[2];
    let x_272;
    x_272 = x_266[3];
    let x_273;
    x_273 = x_266[4];
    let x_274;
    x_274 = [];
    let x_275;
    x_275 = [];
    let x_276;
    x_276 = [];
    let x_277;
    x_277 = null;
    RT["poet/compiler/linearizer::linearize*"](x_270, x_274, x_268, x_269);
    if (RT.__truthy(x_271)) {
      let x_278;
      x_278 = RT["poet/compiler/linearizer::extend-env"](x_269);
      x_277 = RT["poet/compiler/linearizer::bind-local"](x_271, null, x_278, false);
      RT["poet/compiler/linearizer::linearize*"](x_272, x_275, x_268, x_278);
    } else {
    };
    if (RT.__truthy(x_273)) {
      RT["poet/compiler/linearizer::linearize*"](x_273, x_276, RT["poet/compiler/linearizer::nop-tracer"], x_269);
    } else {
    };
    return RT["poet/compiler/linearizer::write!"](x_267, [RT["poet::keyword"]("try"), x_274, x_277, x_275, x_276]);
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
    x_4 = RT["poet::range"](RT["poet::*"](RT["poet/compiler/emitter::*indention*"], RT["poet/compiler/emitter::*tab-size*"]))[Symbol["iterator"]]();
    let x_5;
    x_5 = x_4["next"]();
    let x_6;
    for (;;) {
      let x_7;
      x_7 = RT["poet::not"](x_5["done"]);
      if (RT.__truthy(x_7)) {
        ;
      } else {
        break;
      };
      let x_8;
      x_8 = x_5["value"];
      x_5 = x_4["next"]();
      x_6 = x_3["push"](RT["poet::print"](" "));
    };
    return x_3;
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
  RT.__def("poet/compiler/emitter::emit-block", function(x_9, x_10) {
    RT["poet/compiler/emitter::start-block"]();
    if (RT.__truthy(x_10)) {
      RT["poet::print"](x_10);
    } else {
    };
    let x_11;
    x_11 = function(x_12) {
      RT["poet::println"]();
      RT["poet/compiler/emitter::tab"]();
      RT["poet/compiler/emitter::emit"](x_12);
      return RT["poet::print"](";");
    };
    x_9["forEach"](x_11);
    return RT["poet/compiler/emitter::end-block"]();
  });
  RT.__def("poet/compiler/emitter::emit-params", function(x_13) {
    let x_14;
    x_14 = function(x_15, x_16) {
      RT["poet/compiler/emitter::emit"](x_15);
      if (RT.__truthy(RT["poet::<"](x_16, RT["poet::dec"](x_13["length"])))) {
        return RT["poet::print"](", ");
      } else {
        return null;
      };
    };
    return x_13["forEach"](x_14);
  });
  RT.__def("poet/compiler/emitter::emit-try", function(x_17) {
    let x_18;
    x_18 = x_17[1];
    let x_19;
    x_19 = x_17[2];
    let x_20;
    x_20 = x_17[3];
    let x_21;
    x_21 = x_17[4];
    RT["poet::print"]("try ");
    RT["poet/compiler/emitter::emit-block"](x_18);
    if (RT.__truthy(x_19)) {
      RT["poet::print"](" catch (");
      RT["poet/compiler/emitter::emit"](x_19);
      RT["poet::print"](") ");
    } else {
    };
    RT["poet/compiler/emitter::emit-block"](x_20);
    if (RT.__truthy(RT["poet::>"](x_21["length"], 0))) {
      RT["poet::print"](" finally ");
      return RT["poet/compiler/emitter::emit-block"](x_21);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/emitter::emit", function(x_22) {
    let x_23;
    x_23 = x_22[0];
    if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("nop")))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("try")))) {
        return RT["poet/compiler/emitter::emit-try"](x_22);
      } else {
        if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("let")))) {
          RT["poet::print"]("let ");
          return RT["poet/compiler/emitter::emit"](x_22[1]);
        } else {
          if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("local")))) {
            return RT["poet::print"](x_22[1]);
          } else {
            if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("global")))) {
              if (RT.__truthy(x_22[1]["startsWith"]("js::"))) {
                return RT["poet::print"](x_22[1]["substring"](4));
              } else {
                return RT["poet::print"](RT["poet::str"]("RT[\"", x_22[1], "\"]"));
              };
            } else {
              if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("throw")))) {
                RT["poet::print"]("throw ");
                return RT["poet/compiler/emitter::emit"](x_22[1]);
              } else {
                if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("return")))) {
                  RT["poet::print"]("return ");
                  return RT["poet/compiler/emitter::emit"](x_22[1]);
                } else {
                  if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("lit")))) {
                    if (RT.__truthy(RT["poet::="](x_22[1], null))) {
                      return RT["poet::print"]("null");
                    } else {
                      if (RT.__truthy(RT["poet::="](x_22[1], (void 0)))) {
                        return RT["poet::print"]("(void 0)");
                      } else {
                        if (RT.__truthy(RT["poet::="](x_22[1], true))) {
                          return RT["poet::print"]("true");
                        } else {
                          if (RT.__truthy(RT["poet::="](x_22[1], false))) {
                            return RT["poet::print"]("false");
                          } else {
                            return RT["poet::pr"](x_22[1]);
                          };
                        };
                      };
                    };
                  } else {
                    if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("array")))) {
                      RT["poet::print"]("[");
                      RT["poet/compiler/emitter::emit-params"](x_22[1]);
                      return RT["poet::print"]("]");
                    } else {
                      if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("fn")))) {
                        RT["poet::print"]("function(");
                        RT["poet/compiler/emitter::emit-params"](x_22[1]);
                        let x_24;
                        let x_25;
                        x_25 = RT["poet::>"](x_22[1]["length"], 0);
                        if (RT.__truthy(x_25)) {
                          x_24 = x_22[2];
                        } else {
                          x_24 = x_25;
                        };
                        if (RT.__truthy(x_24)) {
                          RT["poet::print"](", ");
                        } else {
                        };
                        if (RT.__truthy(x_22[2])) {
                          RT["poet::print"]("...");
                          RT["poet/compiler/emitter::emit"](x_22[2]);
                        } else {
                        };
                        RT["poet::print"](") ");
                        return RT["poet/compiler/emitter::emit-block"](x_22[3]);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("call")))) {
                          RT["poet/compiler/emitter::emit"](x_22[1]);
                          RT["poet::print"]("(");
                          RT["poet/compiler/emitter::emit-params"](x_22[2]);
                          return RT["poet::print"](")");
                        } else {
                          if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("if")))) {
                            RT["poet::print"]("if (RT.__truthy(");
                            RT["poet/compiler/emitter::emit"](x_22[1]);
                            RT["poet::print"](")) ");
                            RT["poet/compiler/emitter::emit-block"](x_22[2]);
                            RT["poet::print"](" else ");
                            return RT["poet/compiler/emitter::emit-block"](x_22[3]);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("break")))) {
                              return RT["poet::print"]("break");
                            } else {
                              if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("loop")))) {
                                RT["poet::print"]("for (;;) ");
                                return RT["poet/compiler/emitter::emit-block"](x_22[1]);
                              } else {
                                if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("def")))) {
                                  RT["poet::print"]("RT.__def(");
                                  RT["poet::pr"](x_22[1][1]);
                                  RT["poet::print"](", ");
                                  RT["poet/compiler/emitter::emit"](x_22[2]);
                                  return RT["poet::print"](")");
                                } else {
                                  if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("defmacro")))) {
                                    RT["poet::print"]("RT.__defmacro(");
                                    RT["poet::pr"](x_22[1][1]);
                                    RT["poet::print"](", ");
                                    RT["poet/compiler/emitter::emit"](x_22[2]);
                                    return RT["poet::print"](")");
                                  } else {
                                    if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("set")))) {
                                      RT["poet/compiler/emitter::emit"](x_22[1]);
                                      RT["poet::print"](" = ");
                                      return RT["poet/compiler/emitter::emit"](x_22[2]);
                                    } else {
                                      if (RT.__truthy(RT["poet::="](x_23, RT["poet::keyword"]("prop")))) {
                                        RT["poet/compiler/emitter::emit"](x_22[1]);
                                        RT["poet::print"]("[");
                                        RT["poet/compiler/emitter::emit"](x_22[2]);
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
    x_7 = [];
    let x_8;
    x_8 = x_3[Symbol["iterator"]]();
    let x_9;
    x_9 = x_8["next"]();
    let x_10;
    for (;;) {
      let x_11;
      x_11 = RT["poet::not"](x_9["done"]);
      if (RT.__truthy(x_11)) {
        ;
      } else {
        break;
      };
      let x_12;
      x_12 = x_9["value"];
      x_9 = x_8["next"]();
      let x_13;
      let x_14;
      x_14 = RT["poet/compiler::macroexpand*"](x_12, x_4);
      let x_15;
      x_15 = RT["poet/compiler/linearizer::linearize"](x_14);
      let x_16;
      x_16 = [];
      let x_17;
      x_17 = x_15[Symbol["iterator"]]();
      let x_18;
      x_18 = x_17["next"]();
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
        x_21 = x_18["value"];
        x_18 = x_17["next"]();
        x_19 = x_16["push"](x_6["push"](x_21));
      };
      x_13 = x_16;
      x_10 = x_7["push"](x_13);
    };
    let x_22;
    let x_23;
    x_23 = function() {
      return RT["poet/compiler/emitter::emit-block"](x_6, x_5);
    };
    x_22 = RT["poet::with-out-string"](x_23);
    let x_24;
    x_24 = RT["poet::str"]("function init(RT) ", x_22);
    return x_24;
  });
  RT.__def("poet/compiler::compile-and-eval", function(x_25, x_26, x_27) {
    let x_28;
    x_28 = [];
    let x_29;
    x_29 = x_25[Symbol["iterator"]]();
    let x_30;
    x_30 = x_29["next"]();
    let x_31;
    for (;;) {
      let x_32;
      x_32 = RT["poet::not"](x_30["done"]);
      if (RT.__truthy(x_32)) {
        ;
      } else {
        break;
      };
      let x_33;
      x_33 = x_30["value"];
      x_30 = x_29["next"]();
      let x_34;
      let x_35;
      x_35 = RT["poet::get-meta"](RT["poet::keyword"]("poet/reader::source"), x_33);
      try {
        let x_36;
        x_36 = RT["poet/compiler::compile-top-level"]([x_33], x_26);
        let x_37;
        x_37 = RT["poet::new"](Function, RT["poet::str"](RT["poet/compiler::strict"], "return ", x_36));
        let x_38;
        x_38 = x_37();
        x_34 = x_38(x_27);
      } catch (x_39) {
        RT["poet::print"]("error on form ");
        RT["poet::pr"](x_33);
        RT["poet::print"](" at ");
        RT["poet::prn"](x_35);
        throw x_39;
      };
      x_31 = x_28["push"](x_34);
    };
    return x_28;
  });
  RT.__def("poet/compiler::compile-and-eval-module", function(x_40, x_41) {
    let x_42;
    x_42 = RT["poet/compiler::get-or-load-module"](x_40);
    let x_43;
    x_43 = RT["poet/compiler::*load-resource*"](RT["poet::str"](x_40, ".poet"));
    let x_44;
    x_44 = RT["poet/reader::read-all"](x_43, x_40);
    let x_45;
    x_45 = [];
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_46;
    x_46 = [];
    let x_47;
    x_47 = RT["poet::rest"](x_44)[Symbol["iterator"]]();
    let x_48;
    x_48 = x_47["next"]();
    let x_49;
    for (;;) {
      let x_50;
      x_50 = RT["poet::not"](x_48["done"]);
      if (RT.__truthy(x_50)) {
        ;
      } else {
        break;
      };
      let x_51;
      x_51 = x_48["value"];
      x_48 = x_47["next"]();
      let x_52;
      let x_53;
      x_53 = RT["poet::macroexpand"](x_51, RT["poet/compiler::host-make-lexical-env-from-module"](x_40, x_41));
      let x_54;
      x_54 = RT["poet/compiler/linearizer::linearize"](x_53);
      let x_55;
      x_55 = RT["poet/compiler/emitter::emit-string"](x_54);
      x_52 = x_45["push"](x_55);
      x_49 = x_46["push"](x_52);
    };
    let x_56;
    x_56 = RT["poet::str"]("return function(RT) {", x_45["join"](""), "}");
    let x_57;
    x_57 = RT["poet::new"](Function, x_56);
    let x_58;
    x_58 = x_57();
    return x_58(x_41);
  });
  RT.__def("poet/compiler::compile-module", function(x_59, x_60) {
    let x_61;
    x_61 = x_60["__retrieve_module"](x_59);
    x_60["__current_module"] = x_59;
    let x_62;
    x_62 = x_60["__load_poet_file"](x_59);
    let x_63;
    x_63 = RT["poet/reader::read-all"](x_62);
    let x_64;
    x_64 = RT["poet::first"](x_63);
    let x_65;
    x_65 = RT["poet::rest"](x_63);
    let x_66;
    x_66 = RT["poet/compiler::create-import-stubs-from-header"](x_64);
    let x_67;
    x_67 = RT["poet/compiler::compile-top-level"](x_65, x_59, x_66);
    return x_67;
  });
  RT.__def("poet/compiler::create-import-stubs-from-header", function(x_68) {
    let x_69;
    x_69 = [];
    let x_70;
    x_70 = RT["poet::first"](RT["poet::rest"](x_68));
    let x_71;
    x_71 = [];
    let x_72;
    x_72 = RT["poet::rest"](RT["poet::rest"](x_68))[Symbol["iterator"]]();
    let x_73;
    x_73 = x_72["next"]();
    let x_74;
    for (;;) {
      let x_75;
      x_75 = RT["poet::not"](x_73["done"]);
      if (RT.__truthy(x_75)) {
        ;
      } else {
        break;
      };
      let x_76;
      x_76 = x_73["value"];
      x_73 = x_72["next"]();
      let x_77;
      let x_78;
      x_78 = RT["poet::apply"](RT["poet::array"], x_76);
      if (RT.__truthy(RT["poet::="](x_78[0], RT["poet::keyword"]("use")))) {
        if (RT.__truthy(RT["poet::="](x_78[2], RT["poet::keyword"]("prefix")))) {
          x_77 = x_69["push"](RT["poet::str"]("RT.__import('", x_70, "', '", x_78[1], "', '", x_78[3], "');\n"));
        } else {
          x_77 = x_69["push"](RT["poet::str"]("RT.__import('", x_70, "', '", x_78[1], "', null);\n"));
        };
      } else {
        x_77 = null;
      };
      x_74 = x_71["push"](x_77);
    };
    x_69["push"](RT["poet::str"]("if (RT.__modules) { RT.__modules['", x_70, "'].ready = true; }\n"));
    return RT["poet::str"]("\n", x_69["join"](""));
  });
})(RT);
}