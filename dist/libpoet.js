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
    RT["__defmacro"] = Function("\r\n      return function(RT) {\r\n        return function(qname, thunk) {\r\n          const pair = qname.split('::');\r\n          const mname = pair[0];\r\n          const name = pair[1];\r\n          RT.__ensure_module(mname);\r\n          RT.__modules[mname].definitions.add(name);\r\n          RT.__macros[qname] = {\r\n            thunk: thunk,\r\n            resolved: false,\r\n            value: null,\r\n            getValue: function() {\r\n              if (!this.resolved) {\r\n                this.value = this.thunk();\r\n                this.thunk = null;\r\n                this.resolved = true;\r\n              }\r\n              return this.value;\r\n            }\r\n          };\r\n        }\r\n      }\r\n  ")()(RT);
    RT["__ensure_module"]("poet");
    RT["__modules"]["poet"]["ready"] = true;
  };
  let x_1;
  x_1 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defsyntax"), RT["poet::sym"]("?forms"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$defsyntax"), RT["poet::sym"]("?forms"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::defsyntax", x_1);
  let x_2;
  x_2 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?form:sym?"), RT["poet::sym"]("?hygiene-tag:sym?"), RT["poet::sym"]("?calling-env:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$defmacro"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("macro-module-name")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?form"), RT["poet::sym"]("?hygiene-tag"), RT["poet::sym"]("?calling-env")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("raw-form"), RT["poet::sym"]("calling-env")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("env"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-lexical-env-from-module"), RT["poet::sym"]("macro-module-name"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tag"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-lexical-tag"), RT["poet::sym"]("env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tagged-form"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("raw-form"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformed-form"), RT["poet::list"](RT["poet::sym"]("transformer"), RT["poet::sym"]("tagged-form"), RT["poet::sym"]("tag"), RT["poet::sym"]("calling-env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("retagged-form"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("tag"))), RT["poet::sym"]("retagged"))))]);
  };
  RT["__defmacro"]("poet::defmacro", x_2);
  let x_3;
  x_3 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("$$quote"), RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quote", x_3);
  let x_4;
  x_4 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("$$if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else"))]);
  };
  RT["__defmacro"]("poet::if", x_4);
  let x_5;
  x_5 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("if-not"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?else"), RT["poet::sym"]("?then"))]);
  };
  RT["__defmacro"]("poet::if-not", x_5);
  let x_6;
  x_6 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("do")), null, RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::do", x_6);
  let x_7;
  x_7 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("let"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::let", x_7);
  let x_8;
  x_8 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], null, RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::fn", x_8);
  let x_9;
  x_9 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::while", x_9);
  let x_10;
  x_10 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("...")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?params"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?params"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::sym"]("?val"))]);
  };
  RT["__defmacro"]("poet::def", x_10);
  let x_11;
  x_11 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), [RT["poet::sym"]("?args"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"]("$$invoke"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), RT["poet::sym"]("?args"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::.", x_11);
  let x_12;
  x_12 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::..", x_12);
  let x_13;
  x_13 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::set!", x_13);
  let x_14;
  x_14 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("_"), null, RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::sym"]("?finally-expr"))]);
  };
  RT["__defmacro"]("poet::try", x_14);
  let x_15;
  x_15 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("throw!"), RT["poet::sym"]("err")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::sym"]("err"))]);
  };
  RT["__defmacro"]("poet::throw!", x_15);
  let x_16;
  x_16 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::list"](RT["poet::sym"]("new"), RT["poet::sym"]("js::Error"), RT["poet::sym"]("?msg")))]);
  };
  RT["__defmacro"]("poet::panic!", x_16);
  let x_17;
  x_17 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("cond")), null, RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), null), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::cond", x_17);
  let x_18;
  x_18 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case"), RT["poet::sym"]("?expr"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?expr")], RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("tmp"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case", x_18);
  let x_19;
  x_19 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr")), null, RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?default")), RT["poet::sym"]("?default"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::list"](RT["poet::sym"]("="), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test")), RT["poet::sym"]("?then"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case*", x_19);
  let x_20;
  x_20 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("or")), false, RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))))]);
  };
  RT["__defmacro"]("poet::or", x_20);
  let x_21;
  x_21 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("and")), true, RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::sym"]("tmp")))]);
  };
  RT["__defmacro"]("poet::and", x_21);
  let x_22;
  x_22 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), null)]);
  };
  RT["__defmacro"]("poet::when", x_22);
  let x_23;
  x_23 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("when"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("?test")), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::when-not", x_23);
  RT.__def("poet::inc", function(x_24) {
    return RT["poet::+"](x_24, 1);
  });
  RT.__def("poet::dec", function(x_25) {
    return RT["poet::-"](x_25, 1);
  });
  let x_26;
  x_26 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inc!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("inc"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::inc!", x_26);
  let x_27;
  x_27 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("dec!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("dec"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::dec!", x_27);
  RT.__def("poet::*release-build*", false);
  let x_28;
  x_28 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("assert"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("*release-build*"), null, RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg"))))]);
  };
  RT["__defmacro"]("poet::assert!", x_28);
  let x_29;
  x_29 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for", x_29);
  let x_30;
  x_30 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inspect-form"), RT["poet::sym"]("?form")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("quoted"), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?form")), RT["poet::sym"]("value"), RT["poet::sym"]("?form")], RT["poet::list"](RT["poet::sym"]("print"), "[inspect-form] "), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[92m"), RT["poet::list"](RT["poet::sym"]("pr"), RT["poet::sym"]("quoted")), RT["poet::list"](RT["poet::sym"]("println"), "\u001b[93m "), RT["poet::list"](RT["poet::sym"]("prn"), RT["poet::sym"]("value")), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[0m"), RT["poet::sym"]("value"))]);
  };
  RT["__defmacro"]("poet::inspect-form", x_30);
  let x_31;
  x_31 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defstruct"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?fields:sym?"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-struct-constructor"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), [RT["poet::sym"]("?fields"), RT["poet::sym"]("...")]))), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("defstruct"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?fields:sym?"), RT["poet::sym"]("...")], RT["poet::keyword"]("predicate"), RT["poet::sym"]("?predicate-name:sym?")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-struct-constructor"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), [RT["poet::sym"]("?fields"), RT["poet::sym"]("...")]))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?predicate-name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("x")], RT["poet::list"](RT["poet::sym"]("instance?"), RT["poet::sym"]("x"), RT["poet::sym"]("?name")))), RT["poet::sym"]("?name"))]);
  };
  RT["__defmacro"]("poet::defstruct", x_31);
  let x_32;
  x_32 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), (void 0))), RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name"), RT["poet::sym"]("?default-impl")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), RT["poet::sym"]("?default-impl")))]);
  };
  RT["__defmacro"]("poet::defgeneric", x_32);
  let x_33;
  x_33 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic-fn*"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl"), RT["poet::sym"]("more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::extend-generic", x_33);
  RT.__def("poet::-str", function(...x_34) {
    return x_34["join"]("");
  });
  RT.__def("poet::jsfn", function(x_35, x_36) {
    let x_37;
    x_37 = RT["poet::-str"]("return function(", x_35["join"](", "), ") {", x_36, "}");
    let x_38;
    x_38 = Function(x_37);
    return x_38();
  });
  let x_39;
  x_39 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def-jsfn"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?args"), RT["poet::sym"]("?body")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("jsfn"), RT["poet::sym"]("?args"), RT["poet::list"](RT["poet::sym"](".trim"), RT["poet::sym"]("?body"))))]);
  };
  RT["__defmacro"]("poet::def-jsfn", x_39);
  let x_40;
  x_40 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quasiquote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quasiquote", x_40);
  let x_41;
  x_41 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:quasiquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::quasiquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:inc"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")])), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("apply"), RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x:sym?")), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("_"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x")]);
  };
  RT["__defmacro"]("poet::-quasiquote-lvl", x_41);
  let x_42;
  x_42 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?xs")), RT["poet::sym"]("...")]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq", x_42);
  let x_43;
  x_43 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), [RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote-splicing")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x")))], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x")), [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x"))]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq*", x_43);
  RT.__def("poet::quasiquote?", function(x_44) {
    return RT["poet::="](x_44, RT["poet::sym"]("poet::quasiquote"));
  });
  RT.__def("poet::unquote?", function(x_45) {
    return RT["poet::="](x_45, RT["poet::sym"]("poet::unquote"));
  });
  RT.__def("poet::unquote-splicing?", function(x_46) {
    return RT["poet::="](x_46, RT["poet::sym"]("poet::unquote-splicing"));
  });
  if (RT.__truthy(RT["__bootstrapped"])) {
  } else {
    RT.__def("poet::+", RT["poet::jsfn"](["...args"], "\r\n  return args.reduce((a, b) => a + b, 0);\r\n  "["trim"]()));
    RT.__def("poet::-", RT["poet::jsfn"](["...args"], "\r\n  if (args.length === 0) return 0;\r\n  if (args.length === 1) return -args[0];\r\n  return args.reduce((a, b) => a - b);\r\n  "["trim"]()));
    RT.__def("poet::*", RT["poet::jsfn"](["...args"], "\r\n  return args.reduce((a, b) => a * b, 1);\r\n  "["trim"]()));
    RT.__def("poet::/", RT["poet::jsfn"](["...args"], "\r\n  if (args.length === 0) return 1;\r\n  if (args.length === 1) return 1 / args[0];\r\n  return args.reduce((a, b) => a / b);\r\n  "["trim"]()));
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
    RT.__def("poet::apply", RT["poet::jsfn"](["f", "...args"], "const last = args.pop();\r\n     return f(...args, ...last)"["trim"]()));
    RT.__def("poet::array", function(...x_47) {
      return x_47;
    });
    RT.__def("poet::array?", function(x_48) {
      return RT["poet::instance?"](x_48, Array);
    });
    RT.__def("poet::string?", function(x_49) {
      return RT["poet::=="](RT["poet::typeof"](x_49), "string");
    });
    RT.__def("poet::number?", function(x_50) {
      return RT["poet::=="](RT["poet::typeof"](x_50), "number");
    });
    RT.__def("poet::bool?", function(x_51) {
      return RT["poet::=="](RT["poet::typeof"](x_51), "boolean");
    });
    RT.__def("poet::fn?", function(x_52) {
      return RT["poet::=="](RT["poet::typeof"](x_52), "function");
    });
    RT.__def("poet::object?", function(x_53) {
      let x_54;
      x_54 = x_53;
      if (RT.__truthy(x_54)) {
        return RT["poet::=="](RT["poet::typeof"](x_53), "object");
      } else {
        return x_54;
      };
    });
    RT.__def("poet::nil?", function(x_55) {
      return RT["poet::=="](x_55, null);
    });
    RT.__def("poet::void?", function(x_56) {
      return RT["poet::=="](x_56, (void 0));
    });
    RT.__def("poet::true?", function(x_57) {
      return RT["poet::=="](x_57, true);
    });
    RT.__def("poet::false?", function(x_58) {
      return RT["poet::=="](x_58, false);
    });
    RT.__def("poet::sym", function(x_59) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_59)))) {
          throw RT["poet::new"](Error, "symbol name must be a string");
        } else {
        };
      };
      if (RT.__truthy(RT["poet::instance?"](this, RT["poet::sym"]))) {
        this["name"] = x_59;
        return RT["poet::this"];
      } else {
        return RT["poet::new"](RT["poet::sym"], x_59);
      };
    });
    RT.__def("poet::sym?", function(x_60) {
      return RT["poet::instance?"](x_60, RT["poet::sym"]);
    });
    RT.__def("poet::-keyword-interns", Object());
    RT.__def("poet::keyword", function(x_61) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_61)))) {
          throw RT["poet::new"](Error, "keyword name must be a string");
        } else {
        };
      };
      if (RT.__truthy(RT["poet::in-object?"](x_61, RT["poet::-keyword-interns"]))) {
        return RT["poet::-keyword-interns"][x_61];
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::instance?"](this, RT["poet::keyword"])))) {
          return RT["poet::new"](RT["poet::keyword"], x_61);
        } else {
          if (RT.__truthy(true)) {
            RT["poet::-keyword-interns"][x_61] = this;
            this["name"] = x_61;
            return this;
          } else {
            return null;
          };
        };
      };
    });
    RT.__def("poet::keyword?", function(x_62) {
      return RT["poet::instance?"](x_62, RT["poet::keyword"]);
    });
    RT.__def("poet::js-object", function(...x_63) {
      let x_64;
      x_64 = Object();
      let x_65;
      x_65 = 0;
      let x_66;
      for (;;) {
        let x_67;
        x_67 = RT["poet::<"](x_65, x_63["length"]);
        if (RT.__truthy(x_67)) {
          ;
        } else {
          break;
        };
        let x_68;
        x_68 = x_63[x_65];
        let x_69;
        x_69 = x_63[RT["poet::inc"](x_65)];
        x_65 = RT["poet::+"](x_65, 2);
        if (RT.__truthy(RT["poet::string?"](x_68))) {
          x_64[x_68] = x_69;
          x_66 = x_64[x_68];
        } else {
          if (RT.__truthy(RT["poet::keyword?"](x_68))) {
            x_64[x_68["name"]] = x_69;
            x_66 = x_64[x_68["name"]];
          } else {
            if (RT.__truthy(true)) {
              throw RT["poet::new"](Error, "keys in js-object args must be strings or keywords");
            } else {
              x_66 = null;
            };
          };
        };
      };
      return x_64;
    });
    RT.__def("poet::range", function(x_70, x_71, x_72) {
      let x_73;
      x_73 = arguments["length"];
      if (RT.__truthy(RT["poet::=="](x_73, 0))) {
        return RT["poet::panic"]("range takes at least 1 argument but got 0");
      } else {
        if (RT.__truthy(RT["poet::=="](x_73, 1))) {
          return RT["poet::range*"](0, x_70, 1);
        } else {
          if (RT.__truthy(RT["poet::=="](x_73, 2))) {
            let x_74;
            if (RT.__truthy(RT["poet::<="](x_70, x_71))) {
              x_74 = 1;
            } else {
              x_74 = -1;
            };
            return RT["poet::range*"](x_70, x_71, x_74);
          } else {
            if (RT.__truthy(RT["poet::=="](x_73, 3))) {
              return RT["poet::range*"](x_70, x_71, x_72);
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
    RT.__def("poet::range*", function(x_75, x_76, x_77) {
      if (RT.__truthy(RT["poet::<="](x_75, x_76))) {
        if (RT.__truthy(RT["poet::*release-build*"])) {
        } else {
          if (RT.__truthy(RT["poet::not"](RT["poet::>"](x_77, 0)))) {
            throw RT["poet::new"](Error, "start is lower than end but called with step zero or negative step");
          } else {
          };
        };
      } else {
        if (RT.__truthy(RT["poet::*release-build*"])) {
        } else {
          if (RT.__truthy(RT["poet::not"](RT["poet::<"](x_77, 0)))) {
            throw RT["poet::new"](Error, "start is greater than end but called with positive or zero step");
          } else {
          };
        };
      };
      let x_78;
      x_78 = Object();
      x_78[Symbol["iterator"]] = function() {
        let x_79;
        x_79 = x_75;
        let x_80;
        x_80 = function() {
          let x_81;
          if (RT.__truthy(RT["poet::>"](x_77, 0))) {
            x_81 = RT["poet::>="](x_79, x_76);
          } else {
            x_81 = RT["poet::<="](x_79, x_76);
          };
          if (RT.__truthy(x_81)) {
            return RT["poet::js-object"](RT["poet::keyword"]("value"), (void 0), RT["poet::keyword"]("done"), true);
          } else {
            let x_82;
            x_82 = x_79;
            x_79 = RT["poet::+"](x_79, x_77);
            return RT["poet::js-object"](RT["poet::keyword"]("value"), x_82, RT["poet::keyword"]("done"), false);
          };
        };
        return RT["poet::js-object"](RT["poet::keyword"]("next"), x_80);
      };
      return x_78;
    });
    RT.__def("poet::generic-default-symbol", Symbol("gfn-default"));
    RT.__def("poet::generic-void-symbol", Symbol("gfn-void"));
    RT.__def("poet::generic-nil-symbol", Symbol("gfn-nil"));
    RT.__def("poet::generic-unique-symbol", Symbol("gfn-unique"));
    RT.__def("poet::generic-alias-symbol", Symbol("gfn-alias"));
    RT.__def("poet::make-generic-fn*", function(x_83, x_84) {
      let x_85;
      x_85 = Symbol(x_83);
      let x_86;
      x_86 = function(x_87, ...x_88) {
        let x_89;
        x_89 = x_86[RT["poet::generic-default-symbol"]];
        let x_90;
        if (RT.__truthy(RT["poet::void?"](x_87))) {
          let x_91;
          x_91 = x_86[RT["poet::generic-void-symbol"]];
          if (RT.__truthy(x_91)) {
            x_90 = x_91;
          } else {
            x_90 = x_89;
          };
        } else {
          if (RT.__truthy(RT["poet::nil?"](x_87))) {
            let x_92;
            x_92 = x_86[RT["poet::generic-nil-symbol"]];
            if (RT.__truthy(x_92)) {
              x_90 = x_92;
            } else {
              x_90 = x_89;
            };
          } else {
            if (RT.__truthy(true)) {
              let x_93;
              x_93 = x_87["constructor"][x_85];
              if (RT.__truthy(x_93)) {
                x_90 = x_93;
              } else {
                x_90 = x_89;
              };
            } else {
              x_90 = null;
            };
          };
        };
        if (RT.__truthy(RT["poet::not"](x_90))) {
          throw RT["poet::new"](Error, RT["poet::-str"]("no implementation found for generic function: ", x_83));
        } else {
        };
        return RT["poet::apply"](x_90, x_87, x_88);
      };
      x_86[RT["poet::generic-default-symbol"]] = x_84;
      x_86[RT["poet::generic-unique-symbol"]] = x_85;
      return x_86;
    });
    RT.__def("poet::extend-generic-fn*", function(x_94, x_95, x_96) {
      if (RT.__truthy(RT["poet::void?"](x_95))) {
        x_94[RT["poet::generic-void-symbol"]] = x_96;
      } else {
        if (RT.__truthy(RT["poet::nil?"](x_95))) {
          x_94[RT["poet::generic-nil-symbol"]] = x_96;
        } else {
          if (RT.__truthy(RT["poet::in-object?"](RT["poet::generic-alias-symbol"], x_95))) {
            RT["poet::extend-generic-fn*"](x_94, x_95[RT["poet::generic-alias-symbol"]], x_96);
          } else {
            if (RT.__truthy(RT["poet::keyword"]("else"))) {
              x_95[x_94[RT["poet::generic-unique-symbol"]]] = x_96;
            } else {
            };
          };
        };
      };
      return null;
    });
    RT.__def("poet::set-generic-alias", function(x_97, x_98) {
      x_97[RT["poet::generic-alias-symbol"]] = x_98;
      return x_97[RT["poet::generic-alias-symbol"]];
    });
    RT.__def("poet::set-generic-default!", function(x_99, x_100) {
      x_99[RT["poet::generic-default-symbol"]] = x_100;
      return x_99[RT["poet::generic-default-symbol"]];
    });
    RT.__def("poet::make-struct-constructor", function(x_101, x_102) {
      let x_103;
      let x_104;
      x_104 = [];
      let x_105;
      x_105 = x_102[Symbol["iterator"]]();
      let x_106;
      x_106 = x_105["next"]();
      let x_107;
      for (;;) {
        let x_108;
        x_108 = RT["poet::not"](x_106["done"]);
        if (RT.__truthy(x_108)) {
          ;
        } else {
          break;
        };
        let x_109;
        x_109 = x_106["value"];
        x_106 = x_105["next"]();
        x_107 = x_104["push"](x_109["name"]);
      };
      x_103 = x_104;
      let x_110;
      let x_111;
      x_111 = [];
      let x_112;
      x_112 = RT["poet::range"](x_102["length"])[Symbol["iterator"]]();
      let x_113;
      x_113 = x_112["next"]();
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
        x_116 = x_113["value"];
        x_113 = x_112["next"]();
        x_114 = x_111["push"](RT["poet::-str"]("field_", RT["poet::inc"](x_116)));
      };
      x_110 = x_111;
      let x_117;
      let x_118;
      x_118 = [];
      let x_119;
      x_119 = RT["poet::range"](x_103["length"])[Symbol["iterator"]]();
      let x_120;
      x_120 = x_119["next"]();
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
        x_123 = x_120["value"];
        x_120 = x_119["next"]();
        x_121 = x_118["push"](RT["poet::-str"]("this[\"", x_103[x_123], "\"] = ", x_110[x_123], ";"));
      };
      x_117 = x_118;
      let x_124;
      x_124 = RT["poet::-str"]("const Struct = function (", x_110["join"](","), ") {\n", "if (!(this instanceof Struct)) { return new Struct(", x_110["join"](","), ") }\n", x_117["join"]("\n"), "}\nreturn Struct;");
      let x_125;
      x_125 = RT["poet::new"](Function, x_124);
      let x_126;
      x_126 = x_125();
      x_126[RT["poet::struct-fields-symbol"]] = x_102;
      let x_127;
      x_127 = function(x_128) {
        let x_129;
        let x_130;
        x_130 = [];
        let x_131;
        x_131 = x_103[Symbol["iterator"]]();
        let x_132;
        x_132 = x_131["next"]();
        let x_133;
        for (;;) {
          let x_134;
          x_134 = RT["poet::not"](x_132["done"]);
          if (RT.__truthy(x_134)) {
            ;
          } else {
            break;
          };
          let x_135;
          x_135 = x_132["value"];
          x_132 = x_131["next"]();
          x_133 = x_130["push"](x_128[x_135]);
        };
        x_129 = x_130;
        return RT["poet::apply"](x_126, x_129);
      };
      RT["poet::extend-generic-fn*"](RT["poet::dup"], x_126, x_127);
      let x_136;
      x_136 = function(x_137, x_138) {
        let x_139;
        x_139 = x_138;
        if (RT.__truthy(x_139)) {
          x_138 = x_139;
        } else {
          x_138 = RT["poet::new"](Set);
        };
        x_138["add"](x_137);
        let x_140;
        let x_141;
        let x_142;
        x_142 = [];
        let x_143;
        x_143 = x_103[Symbol["iterator"]]();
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
          x_145 = x_142["push"](RT["poet::stringify"](x_137[x_147], x_138));
        };
        x_141 = x_142;
        x_140 = RT["poet::-str"]("#<", x_101["name"], " ", x_141["join"](" "), ">");
        x_138["delete"](x_137);
        return x_140;
      };
      RT["poet::extend-generic-fn*"](RT["poet::stringify"], x_126, x_136);
      let x_148;
      x_148 = function(x_149, x_150, x_151) {
        let x_152;
        x_152 = x_151;
        if (RT.__truthy(x_152)) {
          x_151 = x_152;
        } else {
          x_151 = [];
        };
        if (RT.__truthy(RT["poet::not"](RT["poet::instance?"](x_150, x_126)))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet::-has-pair?"](x_149, x_150, x_151))) {
            return true;
          } else {
            if (RT.__truthy(true)) {
              x_151["push"]([x_149, x_150]);
              let x_153;
              let x_154;
              x_154 = [];
              let x_155;
              x_155 = x_103[Symbol["iterator"]]();
              let x_156;
              x_156 = x_155["next"]();
              let x_157;
              for (;;) {
                let x_158;
                x_158 = RT["poet::not"](x_156["done"]);
                if (RT.__truthy(x_158)) {
                  ;
                } else {
                  break;
                };
                let x_159;
                x_159 = x_156["value"];
                x_156 = x_155["next"]();
                x_157 = x_154["push"](x_149[x_159]);
              };
              x_153 = x_154;
              let x_160;
              let x_161;
              x_161 = [];
              let x_162;
              x_162 = x_103[Symbol["iterator"]]();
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
                x_164 = x_161["push"](x_150[x_166]);
              };
              x_160 = x_161;
              let x_167;
              x_167 = RT["poet::-iterable-compare"](x_153, x_160, x_151);
              x_151["pop"]();
              return x_167;
            } else {
              return null;
            };
          };
        };
      };
      RT["poet::extend-generic-fn*"](RT["poet::="], x_126, x_148);
      return x_126;
    });
    RT.__def("poet::->name", RT["poet::make-generic-fn*"](RT["poet::sym"]("->name")["name"], (void 0)));
    RT.__def("poet::empty?", RT["poet::make-generic-fn*"](RT["poet::sym"]("empty?")["name"], (void 0)));
    RT.__def("poet::dup", RT["poet::make-generic-fn*"](RT["poet::sym"]("dup")["name"], (void 0)));
    RT.__def("poet::count", RT["poet::make-generic-fn*"](RT["poet::sym"]("count")["name"], (void 0)));
    RT.__def("poet::first", RT["poet::make-generic-fn*"](RT["poet::sym"]("first")["name"], (void 0)));
    RT.__def("poet::rest", RT["poet::make-generic-fn*"](RT["poet::sym"]("rest")["name"], (void 0)));
    let x_168;
    x_168 = function(x_169) {
      return JSON["stringify"](x_169);
    };
    RT.__def("poet::stringify", RT["poet::make-generic-fn*"](RT["poet::sym"]("stringify")["name"], x_168));
    let x_170;
    x_170 = function(x_171, x_172, x_173) {
      return RT["poet::=="](x_171, x_172);
    };
    RT.__def("poet::=", RT["poet::make-generic-fn*"](RT["poet::sym"]("=")["name"], x_170));
    RT.__def("poet::not=", function(x_174, x_175) {
      return RT["poet::not"](RT["poet::="](x_174, x_175));
    });
    RT.__def("poet::List", RT["poet::make-struct-constructor"](RT["poet::sym"]("List"), [RT["poet::sym"]("size"), RT["poet::sym"]("nodes")]));
    RT.__def("poet::ListNode", RT["poet::make-struct-constructor"](RT["poet::sym"]("ListNode"), [RT["poet::sym"]("head"), RT["poet::sym"]("tail")]));
    RT.__def("poet::cons", function(x_176, x_177) {
      return RT["poet::List"](RT["poet::inc"](x_177["size"]), RT["poet::ListNode"](x_176, x_177["nodes"]));
    });
    RT["poet::List"]["prototype"][Symbol["iterator"]] = function() {
      let x_178;
      x_178 = this["nodes"];
      let x_179;
      x_179 = function() {
        if (RT.__truthy(RT["poet::nil?"](x_178))) {
          return RT["poet::js-object"](RT["poet::keyword"]("done"), true);
        } else {
          let x_180;
          x_180 = x_178["head"];
          x_178 = x_178["tail"];
          return RT["poet::js-object"](RT["poet::keyword"]("value"), x_180, RT["poet::keyword"]("done"), false);
        };
      };
      return RT["poet::js-object"](RT["poet::keyword"]("next"), x_179);
    };
    RT.__def("poet::array->list", function(x_181) {
      let x_182;
      x_182 = RT["poet::List"](0, null);
      let x_183;
      x_183 = RT["poet::dec"](x_181["length"]);
      let x_184;
      for (;;) {
        let x_185;
        x_185 = RT["poet::>="](x_183, 0);
        if (RT.__truthy(x_185)) {
          ;
        } else {
          break;
        };
        x_182 = RT["poet::cons"](x_181[x_183], x_182);
        x_183 = RT["poet::dec"](x_183);
        x_184 = x_183;
      };
      return x_182;
    });
    RT.__def("poet::list", function(...x_186) {
      return RT["poet::array->list"](x_186);
    });
    RT.__def("poet::list?", function(x_187) {
      return RT["poet::instance?"](x_187, RT["poet::List"]);
    });
    RT["poet::set-generic-alias"](RT["poet::list"], RT["poet::List"]);
    RT.__def("poet::array", function(...x_188) {
      return x_188;
    });
    RT.__def("poet::array?", function(x_189) {
      return Array["isArray"](x_189);
    });
    let x_190;
    x_190 = function(x_191) {
      return x_191["slice"]();
    };
    RT["poet::extend-generic-fn*"](RT["poet::dup"], Array, x_190);
    let x_192;
    x_192 = function(x_193) {
      return RT["poet::new"](Map, Array["from"](x_193));
    };
    RT["poet::extend-generic-fn*"](RT["poet::dup"], Map, x_192);
    let x_194;
    x_194 = function(x_195) {
      return RT["poet::new"](Set, Array["from"](x_195));
    };
    RT["poet::extend-generic-fn*"](RT["poet::dup"], Set, x_194);
    let x_196;
    x_196 = function(x_197) {
      return Object["assign"](RT["poet::js-object"](), x_197);
    };
    RT["poet::extend-generic-fn*"](RT["poet::dup"], Object, x_196);
    let x_198;
    x_198 = function(x_199) {
      return x_199;
    };
    RT["poet::extend-generic-fn*"](RT["poet::->name"], String, x_198);
    let x_200;
    x_200 = function(x_201) {
      return x_201["name"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::sym"], x_200);
    let x_202;
    x_202 = function(x_203) {
      return x_203["name"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::keyword"], x_202);
    let x_204;
    x_204 = function(x_205) {
      return true;
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], null, x_204);
    let x_206;
    x_206 = function(x_207) {
      return true;
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], (void 0), x_206);
    let x_208;
    x_208 = function(x_209) {
      return RT["poet::=="](x_209, "");
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], String, x_208);
    let x_210;
    x_210 = function(x_211) {
      return RT["poet::=="](x_211["length"], 0);
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], Array, x_210);
    let x_212;
    x_212 = function(x_213) {
      return RT["poet::=="](x_213["size"], 0);
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], RT["poet::List"], x_212);
    let x_214;
    x_214 = function(x_215) {
      return RT["poet::=="](x_215["size"], 0);
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], Map, x_214);
    let x_216;
    x_216 = function(x_217) {
      return RT["poet::=="](x_217["size"], 0);
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], Set, x_216);
    let x_218;
    x_218 = function(x_219) {
      return RT["poet::=="](Object["keys"](x_219)["length"], 0);
    };
    RT["poet::extend-generic-fn*"](RT["poet::empty?"], Object, x_218);
    let x_220;
    x_220 = function(x_221) {
      return x_221["length"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], String, x_220);
    let x_222;
    x_222 = function(x_223) {
      return x_223["length"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], Array, x_222);
    let x_224;
    x_224 = function(x_225) {
      return x_225["size"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], RT["poet::List"], x_224);
    let x_226;
    x_226 = function(x_227) {
      return x_227["size"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], Map, x_226);
    let x_228;
    x_228 = function(x_229) {
      return x_229["size"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], Set, x_228);
    let x_230;
    x_230 = function(x_231) {
      return Object["keys"](x_231)["length"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::count"], Object, x_230);
    let x_232;
    x_232 = function(x_233) {
      return x_233[0];
    };
    RT["poet::extend-generic-fn*"](RT["poet::first"], String, x_232);
    let x_234;
    x_234 = function(x_235) {
      return x_235[0];
    };
    RT["poet::extend-generic-fn*"](RT["poet::first"], Array, x_234);
    let x_236;
    x_236 = function(x_237) {
      let x_238;
      x_238 = x_237["nodes"];
      if (RT.__truthy(x_238)) {
        return x_237["nodes"]["head"];
      } else {
        return x_238;
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::first"], RT["poet::List"], x_236);
    let x_239;
    x_239 = function(x_240) {
      return x_240["substring"](1);
    };
    RT["poet::extend-generic-fn*"](RT["poet::rest"], String, x_239);
    let x_241;
    x_241 = function(x_242) {
      return x_242["slice"](1);
    };
    RT["poet::extend-generic-fn*"](RT["poet::rest"], Array, x_241);
    let x_243;
    x_243 = function(x_244) {
      if (RT.__truthy(RT["poet::="](0, x_244["size"]))) {
        return x_244;
      } else {
        return RT["poet::List"](RT["poet::dec"](x_244["size"]), x_244["nodes"]["tail"]);
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::rest"], RT["poet::List"], x_243);
    RT.__def("poet::circular-stringify-token", "<circular>");
    RT.__def("poet::-stringifier", function(x_245) {
      return function(x_246, x_247) {
        let x_248;
        x_248 = x_247;
        if (RT.__truthy(x_248)) {
          x_247 = x_248;
        } else {
          x_247 = RT["poet::new"](Set);
        };
        if (RT.__truthy(x_247["has"](x_246))) {
          return RT["poet::circular-stringify-token"];
        } else {
          x_247["add"](x_246);
          let x_249;
          x_249 = x_245(x_246, x_247);
          x_247["delete"](x_246);
          return x_249;
        };
      };
    });
    let x_250;
    x_250 = function(x_251, x_252) {
      let x_253;
      let x_254;
      x_254 = [];
      let x_255;
      x_255 = Object["keys"](x_251)[Symbol["iterator"]]();
      let x_256;
      x_256 = x_255["next"]();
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
        x_259 = x_256["value"];
        x_256 = x_255["next"]();
        x_257 = x_254["push"](RT["poet::-str"](":", x_259, " ", RT["poet::stringify"](x_251[x_259], x_252)));
      };
      x_253 = x_254;
      return RT["poet::-str"]("{", x_253["join"](" "), "}");
    };
    RT.__def("poet::-stringify-object", RT["poet::-stringifier"](x_250));
    RT.__def("poet::--current-default", RT["poet::stringify"][RT["poet::generic-default-symbol"]]);
    let x_260;
    x_260 = function(x_261, x_262) {
      if (RT.__truthy(RT["poet::instance?"](x_261, Object))) {
        return RT["poet::-stringify-object"](x_261, x_262);
      } else {
        return JSON["stringify"](x_261);
      };
    };
    RT["poet::set-generic-default!"](RT["poet::stringify"], x_260);
    let x_263;
    x_263 = function(x_264, x_265) {
      return "#nil";
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], null, x_263);
    let x_266;
    x_266 = function(x_267, x_268) {
      return "#void";
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], (void 0), x_266);
    let x_269;
    x_269 = function(x_270, x_271) {
      if (RT.__truthy(x_270)) {
        return "#t";
      } else {
        return "#f";
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Boolean, x_269);
    let x_272;
    x_272 = function(x_273, x_274) {
      return x_273["toString"]();
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Number, x_272);
    let x_275;
    x_275 = function(x_276, x_277) {
      return RT["poet::str"]("#<js::Symbol ", x_276["toString"]());
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Symbol, x_275);
    let x_278;
    x_278 = function(x_279, x_280) {
      return x_279["name"];
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::sym"], x_278);
    let x_281;
    x_281 = function(x_282, x_283) {
      return RT["poet::str"](":", x_282["name"]);
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::keyword"], x_281);
    let x_284;
    x_284 = function(x_285, x_286) {
      return JSON["stringify"](x_285);
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], String, x_284);
    let x_287;
    x_287 = function(x_288, x_289) {
      let x_290;
      let x_291;
      x_291 = [];
      let x_292;
      x_292 = x_288[Symbol["iterator"]]();
      let x_293;
      x_293 = x_292["next"]();
      let x_294;
      for (;;) {
        let x_295;
        x_295 = RT["poet::not"](x_293["done"]);
        if (RT.__truthy(x_295)) {
          ;
        } else {
          break;
        };
        let x_296;
        x_296 = x_293["value"];
        x_293 = x_292["next"]();
        x_294 = x_291["push"](RT["poet::stringify"](x_296, x_289));
      };
      x_290 = x_291;
      return RT["poet::-str"]("[", x_290["join"](" "), "]");
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Array, RT["poet::-stringifier"](x_287));
    let x_297;
    x_297 = function(x_298, x_299) {
      let x_300;
      let x_301;
      x_301 = [];
      let x_302;
      x_302 = x_298[Symbol["iterator"]]();
      let x_303;
      x_303 = x_302["next"]();
      let x_304;
      for (;;) {
        let x_305;
        x_305 = RT["poet::not"](x_303["done"]);
        if (RT.__truthy(x_305)) {
          ;
        } else {
          break;
        };
        let x_306;
        x_306 = x_303["value"];
        x_303 = x_302["next"]();
        x_304 = x_301["push"](RT["poet::stringify"](x_306, x_299));
      };
      x_300 = x_301;
      return RT["poet::-str"]("(", x_300["join"](" "), ")");
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::List"], RT["poet::-stringifier"](x_297));
    let x_307;
    x_307 = function(x_308, x_309) {
      let x_310;
      let x_311;
      x_311 = [];
      let x_312;
      x_312 = x_308["entries"]()[Symbol["iterator"]]();
      let x_313;
      x_313 = x_312["next"]();
      let x_314;
      for (;;) {
        let x_315;
        x_315 = RT["poet::not"](x_313["done"]);
        if (RT.__truthy(x_315)) {
          ;
        } else {
          break;
        };
        let x_316;
        x_316 = x_313["value"];
        x_313 = x_312["next"]();
        x_314 = x_311["push"](RT["poet::stringify"](x_316, x_309));
      };
      x_310 = x_311;
      return RT["poet::-str"]("#<js::Map ", x_310["join"](" "), ">");
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Map, RT["poet::-stringifier"](x_307));
    let x_317;
    x_317 = function(x_318, x_319) {
      let x_320;
      let x_321;
      x_321 = [];
      let x_322;
      x_322 = x_318["values"]()[Symbol["iterator"]]();
      let x_323;
      x_323 = x_322["next"]();
      let x_324;
      for (;;) {
        let x_325;
        x_325 = RT["poet::not"](x_323["done"]);
        if (RT.__truthy(x_325)) {
          ;
        } else {
          break;
        };
        let x_326;
        x_326 = x_323["value"];
        x_323 = x_322["next"]();
        x_324 = x_321["push"](RT["poet::stringify"](x_326, x_319));
      };
      x_320 = x_321;
      return RT["poet::-str"]("#<js::Set ", x_320["join"](" "), ">");
    };
    RT["poet::extend-generic-fn*"](RT["poet::stringify"], Set, RT["poet::-stringifier"](x_317));
    RT.__def("poet::str", function(...x_327) {
      let x_328;
      let x_329;
      x_329 = [];
      let x_330;
      x_330 = x_327[Symbol["iterator"]]();
      let x_331;
      x_331 = x_330["next"]();
      let x_332;
      for (;;) {
        let x_333;
        x_333 = RT["poet::not"](x_331["done"]);
        if (RT.__truthy(x_333)) {
          ;
        } else {
          break;
        };
        let x_334;
        x_334 = x_331["value"];
        x_331 = x_330["next"]();
        let x_335;
        if (RT.__truthy(RT["poet::string?"](x_334))) {
          x_335 = x_334;
        } else {
          x_335 = RT["poet::stringify"](x_334);
        };
        x_332 = x_329["push"](x_335);
      };
      x_328 = x_329;
      return x_328["join"]("");
    });
    RT.__def("poet::pr", function(...x_336) {
      let x_337;
      let x_338;
      x_338 = [];
      let x_339;
      x_339 = x_336[Symbol["iterator"]]();
      let x_340;
      x_340 = x_339["next"]();
      let x_341;
      for (;;) {
        let x_342;
        x_342 = RT["poet::not"](x_340["done"]);
        if (RT.__truthy(x_342)) {
          ;
        } else {
          break;
        };
        let x_343;
        x_343 = x_340["value"];
        x_340 = x_339["next"]();
        x_341 = x_338["push"](RT["poet::stringify"](x_343));
      };
      x_337 = x_338;
      return RT["poet::*out*"](x_337["join"](" "));
    });
    RT.__def("poet::prn", function(...x_344) {
      RT["poet::apply"](RT["poet::pr"], x_344);
      return RT["poet::*out*"]("\n");
    });
    RT.__def("poet::print", function(...x_345) {
      return RT["poet::*out*"](RT["poet::apply"](RT["poet::str"], x_345));
    });
    RT.__def("poet::println", function(...x_346) {
      RT["poet::apply"](RT["poet::print"], x_346);
      return RT["poet::*out*"]("\n");
    });
    RT.__def("poet::pr-str", function(...x_347) {
      let x_348;
      x_348 = function() {
        return RT["poet::apply"](RT["poet::pr"], x_347);
      };
      return RT["poet::with-out-string"](x_348);
    });
    RT.__def("poet::with-out-string", function(x_349) {
      let x_350;
      x_350 = RT["poet::*out*"];
      let x_351;
      x_351 = [];
      RT["poet::*out*"] = function(x_352) {
        return x_351["push"](x_352);
      };
      try {
        x_349();
      } catch (x_353) {
        throw x_353;
      } finally {
        RT["poet::*out*"] = x_350;
      };
      return x_351["join"]("");
    });
    RT.__def("poet::-has-pair?", function(x_354, x_355, x_356) {
      let x_357;
      x_357 = false;
      let x_358;
      x_358 = [];
      let x_359;
      x_359 = x_356[Symbol["iterator"]]();
      let x_360;
      x_360 = x_359["next"]();
      let x_361;
      for (;;) {
        let x_362;
        x_362 = RT["poet::not"](x_360["done"]);
        if (RT.__truthy(x_362)) {
          ;
        } else {
          break;
        };
        let x_363;
        x_363 = x_360["value"];
        x_360 = x_359["next"]();
        let x_364;
        let x_365;
        let x_366;
        x_366 = RT["poet::=="](x_363[0], x_354);
        if (RT.__truthy(x_366)) {
          x_365 = RT["poet::=="](x_363[1], x_355);
        } else {
          x_365 = x_366;
        };
        if (RT.__truthy(x_365)) {
          x_357 = true;
          x_364 = x_357;
        } else {
          x_364 = null;
        };
        x_361 = x_358["push"](x_364);
      };
      return x_357;
    });
    RT.__def("poet::-iterable-compare", function(x_367, x_368, x_369) {
      let x_370;
      x_370 = x_369;
      if (RT.__truthy(x_370)) {
        x_369 = x_370;
      } else {
        x_369 = [];
      };
      x_369["push"]([x_367, x_368]);
      let x_371;
      x_371 = x_367[Symbol["iterator"]]();
      let x_372;
      x_372 = x_368[Symbol["iterator"]]();
      let x_373;
      x_373 = x_371["next"]();
      let x_374;
      x_374 = x_372["next"]();
      let x_375;
      x_375 = true;
      let x_376;
      for (;;) {
        let x_377;
        let x_378;
        x_378 = x_375;
        if (RT.__truthy(x_378)) {
          let x_379;
          x_379 = RT["poet::="](x_373["done"], false);
          if (RT.__truthy(x_379)) {
            x_377 = RT["poet::="](x_374["done"], false);
          } else {
            x_377 = x_379;
          };
        } else {
          x_377 = x_378;
        };
        if (RT.__truthy(x_377)) {
          ;
        } else {
          break;
        };
        x_375 = RT["poet::="](x_373["value"], x_374["value"], x_369);
        x_373 = x_371["next"]();
        x_374 = x_372["next"]();
        x_376 = x_369["pop"]();
      };
      let x_380;
      x_380 = x_375;
      if (RT.__truthy(x_380)) {
        let x_381;
        x_381 = RT["poet::="](x_373["done"], true);
        if (RT.__truthy(x_381)) {
          return RT["poet::="](x_374["done"], true);
        } else {
          return x_381;
        };
      } else {
        return x_380;
      };
    });
    let x_382;
    x_382 = function(x_383, x_384) {
      let x_385;
      x_385 = RT["poet::instance?"](x_384, RT["poet::sym"]);
      if (RT.__truthy(x_385)) {
        return RT["poet::=="](x_383["name"], x_384["name"]);
      } else {
        return x_385;
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::sym"], x_382);
    let x_386;
    x_386 = function(x_387, x_388, x_389) {
      let x_390;
      x_390 = x_389;
      if (RT.__truthy(x_390)) {
        x_389 = x_390;
      } else {
        x_389 = [];
      };
      if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_388)))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::not="](RT["poet::count"](x_387), RT["poet::count"](x_388)))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet::-has-pair?"](x_387, x_388, x_389))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::keyword"]("else"))) {
              return RT["poet::-iterable-compare"](x_387, x_388, x_389);
            } else {
              return null;
            };
          };
        };
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::="], Array, x_386);
    let x_391;
    x_391 = function(x_392, x_393, x_394) {
      let x_395;
      x_395 = x_394;
      if (RT.__truthy(x_395)) {
        x_394 = x_395;
      } else {
        x_394 = [];
      };
      if (RT.__truthy(RT["poet::not"](RT["poet::list?"](x_393)))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::not="](RT["poet::count"](x_392), RT["poet::count"](x_393)))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet::-has-pair?"](x_392, x_393, x_394))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::keyword"]("else"))) {
              return RT["poet::-iterable-compare"](x_392, x_393, x_394);
            } else {
              return null;
            };
          };
        };
      };
    };
    RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::List"], x_391);
    RT.__def("poet::macroexpand", function(x_396, x_397) {
      let x_398;
      x_398 = RT["__current_module"];
      let x_399;
      let x_400;
      x_400 = x_397;
      if (RT.__truthy(x_400)) {
        x_399 = x_400;
      } else {
        x_399 = x_398;
      };
      RT["__set_current_module"](x_399);
      try {
        let x_401;
        x_401 = RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]);
        return RT["poet/expander::expand"](x_396, x_401);
      } catch (x_402) {
        throw x_402;
      } finally {
        RT["__set_current_module"](x_398);
      };
    });
    RT["__retrieve_module"] = function(x_403) {
      let x_404;
      x_404 = RT["__modules"][x_403];
      let x_405;
      let x_406;
      x_406 = RT["poet::not"](x_404);
      if (RT.__truthy(x_406)) {
        x_405 = x_406;
      } else {
        let x_407;
        x_407 = RT["poet::not"](x_404["loading"]);
        if (RT.__truthy(x_407)) {
          x_405 = RT["poet::not"](x_404["ready"]);
        } else {
          x_405 = x_407;
        };
      };
      if (RT.__truthy(x_405)) {
        RT["__load_module"](x_403);
      } else {
      };
      return RT["__modules"][x_403];
    };
    let x_408;
    x_408 = RT["__import"];
    if (RT.__truthy(x_408)) {
      RT["__import"] = x_408;
    } else {
      RT["__import"] = function(x_409, x_410, x_411) {
        RT["__ensure_module"](x_409);
        return RT["__modules"][x_409]["imports"]["set"](x_410, RT["poet::js-object"](RT["poet::keyword"]("name"), x_410, RT["poet::keyword"]("prefix"), x_411));
      };
    };
    let x_412;
    x_412 = RT["__load_resource"];
    if (RT.__truthy(x_412)) {
      RT["__load_resource"] = x_412;
    } else {
      RT["__load_resource"] = function() {
        throw RT["poet::new"](Error, "platform harness must set load_resource");
      };
    };
    let x_413;
    x_413 = RT["__load_poet_file"];
    if (RT.__truthy(x_413)) {
      RT["__load_poet_file"] = x_413;
    } else {
      RT["__load_poet_file"] = function() {
        throw RT["poet::new"](Error, "platform harness must set load_poet_file");
      };
    };
    let x_414;
    x_414 = RT["__load_path"];
    if (RT.__truthy(x_414)) {
      RT["__load_path"] = x_414;
    } else {
      RT["__load_path"] = [];
    };
    RT["__add_load_path"] = function(x_415) {
      if (RT.__truthy(RT["poet::="](RT["__load_path"]["indexOf"](x_415), -1))) {
        return RT["__load_path"]["push"](x_415);
      } else {
        return null;
      };
    };
    RT["__set_current_module"] = function(x_416) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_416)))) {
          throw RT["poet::new"](Error, "__current_module must be a string");
        } else {
        };
      };
      RT["__current_module"] = x_416;
      return RT["__current_module"];
    };
    RT["__load_module"] = function(x_417) {
      try {
        let x_418;
        x_418 = RT["__ensure_module"](x_417);
        x_418["loading"] = true;
        let x_419;
        x_419 = RT["__load_poet_file"](x_417);
        let x_420;
        x_420 = RT["poet/reader::make-reader"](x_419, RT["poet::str"](x_417, ".poet"));
        let x_421;
        x_421 = RT["poet/reader::read-form"](x_420);
        RT["__process_module_header"](x_421, x_417);
        RT["__set_current_module"](x_417);
        RT["poet/compiler::compile-and-eval"](RT["poet/reader::read-all*"](x_420), x_417, RT);
        x_418["ready"] = true;
        return x_418["ready"];
      } catch (x_422) {
        throw x_422;
      } finally {
        RT["__modules"][x_417]["loading"] = false;
      };
    };
    RT["__process_module_header"] = function(x_423, x_424) {
      let x_425;
      x_425 = RT["poet::first"](RT["poet::rest"](x_423));
      if (RT.__truthy(RT["poet::not="](x_424, x_425["name"]))) {
        throw RT["poet::new"](Error, RT["poet::str"]("expected ", x_424, ".poet to define ", x_424, " but found ", x_425));
      } else {
      };
      let x_426;
      x_426 = RT["__ensure_module"](x_424);
      let x_427;
      x_427 = RT["poet::rest"](RT["poet::rest"](x_423));
      let x_428;
      x_428 = [];
      let x_429;
      x_429 = x_427[Symbol["iterator"]]();
      let x_430;
      x_430 = x_429["next"]();
      let x_431;
      for (;;) {
        let x_432;
        x_432 = RT["poet::not"](x_430["done"]);
        if (RT.__truthy(x_432)) {
          ;
        } else {
          break;
        };
        let x_433;
        x_433 = x_430["value"];
        x_430 = x_429["next"]();
        let x_434;
        let x_435;
        x_435 = RT["poet::apply"](RT["poet::array"], x_433);
        let x_436;
        x_436 = x_435[0];
        if (RT.__truthy(RT["poet::="](x_436, RT["poet::keyword"]("use")))) {
          let x_437;
          x_437 = x_435[1]["name"];
          let x_438;
          x_438 = RT["poet::js-object"](RT["poet::keyword"]("name"), x_437, RT["poet::keyword"]("prefix"), null);
          RT["__retrieve_module"](x_437);
          if (RT.__truthy(RT["poet::="](x_435[2], RT["poet::keyword"]("prefix")))) {
            x_438["prefix"] = x_435[3]["name"];
          } else {
          };
          x_434 = x_426["imports"]["set"](x_437, x_438);
        } else {
          throw RT["poet::new"](Error, RT["poet::str"]("unsupported module header clause: ", x_433));
        };
        x_431 = x_428["push"](x_434);
      };
      return x_426;
    };
    RT["__bootstrapped"] = true;
    let x_439;
    x_439 = RT["__retrieve_module"]("poet");
    x_439["ready"] = true;
  };
})(RT);// begin poet/reader
(function init(RT) {
RT.__import('poet/reader', 'poet', null);
if (RT.__modules) { RT.__modules['poet/reader'].ready = true; }

  RT.__def("poet/reader::Position", RT["poet::make-struct-constructor"](RT["poet::sym"]("Position"), [RT["poet::sym"]("origin"), RT["poet::sym"]("line"), RT["poet::sym"]("column")]));
  RT.__def("poet/reader::Reader", RT["poet::make-struct-constructor"](RT["poet::sym"]("Reader"), [RT["poet::sym"]("input"), RT["poet::sym"]("offset"), RT["poet::sym"]("position")]));
  RT.__def("poet/reader::whitespace-regex", RegExp("\\s"));
  RT.__def("poet/reader::int-regex", RegExp("^(\\+|\\-)?\\d+$"));
  RT.__def("poet/reader::float-regex", RegExp("^(\\+|\\-)?\\d+\\.\\d+"));
  RT.__def("poet/reader::hex-regex", RegExp("([A-Fa-f0-9])+"));
  RT.__def("poet/reader::terminal-set", RT["poet::new"](Set, [" ", "\n", "\t", "\r", "\f", "(", ")", "[", "]", "{", "}", "'", ";", ",", "`"]));
  RT.__def("poet/reader::terminal?", function(x_1) {
    return RT["poet/reader::terminal-set"]["has"](x_1);
  });
  RT.__def("poet/reader::read-or-die", function(x_2, x_3) {
    return function(x_4) {
      let x_5;
      x_5 = x_4["input"]["substring"](x_4["offset"], RT["poet::+"](x_4["offset"], x_2["length"]));
      if (RT.__truthy(RT["poet::not"](RT["poet::="](x_5, x_2)))) {
        throw RT["poet::new"](Error, RT["poet::str"]("expected to read ", x_2, " but found ", x_5, " at ", x_4["position"]));
      } else {
      };
      let x_6;
      x_6 = RT["poet::+"](x_4["offset"], x_2["length"]);
      let x_7;
      let x_8;
      x_8 = RT["poet::>="](x_6, x_4["input"]["length"]);
      if (RT.__truthy(x_8)) {
        x_7 = x_8;
      } else {
        x_7 = RT["poet/reader::terminal?"](x_4["input"][x_6]);
      };
      if (RT.__truthy(RT["poet::not"](x_7))) {
        throw RT["poet::new"](Error, RT["poet::str"]("expected to read ", x_2, " but found ", x_4["input"]["substring"](x_4["offset"], RT["poet::+"](x_4["offset"], RT["poet::inc"](x_2["length"])))));
      } else {
      };
      x_4["offset"] = RT["poet::+"](x_4["offset"], x_2["length"]);
      return x_3;
    };
  });
  RT.__def("poet/reader::read-regex", function(x_9) {
    let x_10;
    x_10 = RT["poet::dup"](x_9["position"]);
    let x_11;
    x_11 = [];
    let x_12;
    x_12 = false;
    RT["poet/reader::get-char"](x_9);
    let x_13;
    for (;;) {
      let x_14;
      x_14 = RT["poet::not"](x_12);
      if (RT.__truthy(x_14)) {
        ;
      } else {
        break;
      };
      let x_15;
      x_15 = RT["poet/reader::get-char"](x_9);
      if (RT.__truthy(RT["poet::="](x_15, "#void"))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unclosed regex literal starting at ", x_10));
      } else {
        if (RT.__truthy(RT["poet::="](x_15, "/"))) {
          x_12 = true;
          x_13 = x_12;
        } else {
          if (RT.__truthy(RT["poet::="](x_15, "\\"))) {
            let x_16;
            x_16 = RT["poet/reader::peek-char"](x_9);
            if (RT.__truthy(RT["poet::="](x_16, "/"))) {
              RT["poet/reader::get-char"](x_9);
              x_13 = x_11["push"]("/");
            } else {
              x_13 = x_11["push"]("\\");
            };
          } else {
            if (RT.__truthy(RT["poet::keyword"]("else"))) {
              x_13 = x_11["push"](x_15);
            } else {
              x_13 = null;
            };
          };
        };
      };
    };
    return RT["poet::list"](RT["poet::sym"]("js::RegExp"), x_11["join"](""));
  });
  RT.__def("poet/reader::apply-log-macro", function(x_17) {
    RT["poet/reader::read-or-die"]("p", null)(x_17);
    let x_18;
    x_18 = RT["poet/reader::read-form"](x_17);
    return RT["poet::list"](RT["poet::sym"]("poet::inspect-form"), x_18);
  });
  RT.__def("poet/reader::dispatch-macros", RT["poet::js-object"](RT["poet::keyword"]("t"), RT["poet/reader::read-or-die"]("t", true), RT["poet::keyword"]("f"), RT["poet/reader::read-or-die"]("f", false), RT["poet::keyword"]("n"), RT["poet/reader::read-or-die"]("nil", null), RT["poet::keyword"]("v"), RT["poet/reader::read-or-die"]("void", (void 0)), RT["poet::keyword"]("p"), RT["poet/reader::apply-log-macro"], RT["poet::keyword"]("/"), RT["poet/reader::read-regex"]));
  RT.__def("poet/reader::make-reader", function(x_19, x_20) {
    return RT["poet/reader::Reader"](x_19, 0, RT["poet/reader::Position"](x_20, 0, 0));
  });
  RT.__def("poet/reader::peek-char", function(x_21) {
    return x_21["input"][x_21["offset"]];
  });
  RT.__def("poet/reader::get-char", function(x_22) {
    let x_23;
    x_23 = RT["poet/reader::peek-char"](x_22);
    x_22["offset"] = RT["poet::inc"](x_22["offset"]);
    RT["poet/reader::update-position"](x_22, x_23);
    return x_23;
  });
  RT.__def("poet/reader::update-position", function(x_24, x_25) {
    if (RT.__truthy(RT["poet::="](x_25, "\n"))) {
      x_24["position"]["line"] = RT["poet::inc"](x_24["position"]["line"]);
      x_24["position"]["column"] = 0;
      return x_24["position"]["column"];
    } else {
      x_24["position"]["column"] = RT["poet::inc"](x_24["position"]["column"]);
      return x_24["position"]["column"];
    };
  });
  RT.__def("poet/reader::whitespace?", function(x_26) {
    return RT["poet/reader::whitespace-regex"]["test"](x_26);
  });
  RT.__def("poet/reader::comment-start?", function(x_27) {
    return RT["poet::="](x_27, ";");
  });
  RT.__def("poet/reader::newline?", function(x_28) {
    return RT["poet::="](x_28, "\n");
  });
  RT.__def("poet/reader::eof?", function(x_29) {
    return RT["poet::>="](x_29["offset"], x_29["input"]["length"]);
  });
  RT.__def("poet/reader::skip-comment", function(x_30) {
    RT["poet/reader::get-char"](x_30);
    let x_31;
    for (;;) {
      let x_32;
      let x_33;
      let x_34;
      x_34 = RT["poet/reader::eof?"](x_30);
      if (RT.__truthy(x_34)) {
        x_33 = x_34;
      } else {
        x_33 = RT["poet/reader::newline?"](RT["poet/reader::peek-char"](x_30));
      };
      x_32 = RT["poet::not"](x_33);
      if (RT.__truthy(x_32)) {
        ;
      } else {
        break;
      };
      x_31 = RT["poet/reader::get-char"](x_30);
    };
    return x_31;
  });
  RT.__def("poet/reader::skip-whitespace", function(x_35) {
    let x_36;
    x_36 = true;
    let x_37;
    for (;;) {
      if (RT.__truthy(x_36)) {
        ;
      } else {
        break;
      };
      let x_38;
      x_38 = RT["poet/reader::peek-char"](x_35);
      if (RT.__truthy(RT["poet/reader::whitespace?"](x_38))) {
        x_37 = RT["poet/reader::get-char"](x_35);
      } else {
        if (RT.__truthy(RT["poet/reader::comment-start?"](x_38))) {
          x_37 = RT["poet/reader::skip-comment"](x_35);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            x_36 = false;
            x_37 = x_36;
          } else {
            x_37 = null;
          };
        };
      };
    };
    return x_37;
  });
  RT.__def("poet/reader::mismatched-delimiter-error", function(x_39, x_40) {
    throw RT["poet::new"](Error, RT["poet::str"]("mismatched delimiter ", x_39, " at: ", x_40));
  });
  RT.__def("poet/reader::unclosed-delimiter-error", function(x_41, x_42) {
    throw RT["poet::new"](Error, RT["poet::str"]("unclosed ", x_41, " starting at: ", x_42));
  });
  RT.__def("poet/reader::read-all", function(x_43, x_44) {
    let x_45;
    x_45 = RT["poet/reader::make-reader"](x_43, x_44);
    return RT["poet/reader::read-all*"](x_45);
  });
  RT.__def("poet/reader::read-all*", function(x_46) {
    let x_47;
    x_47 = [];
    RT["poet/reader::skip-whitespace"](x_46);
    let x_48;
    for (;;) {
      let x_49;
      x_49 = RT["poet::not"](RT["poet/reader::eof?"](x_46));
      if (RT.__truthy(x_49)) {
        ;
      } else {
        break;
      };
      x_47["push"](RT["poet/reader::read-form"](x_46));
      x_48 = RT["poet/reader::skip-whitespace"](x_46);
    };
    return x_47;
  });
  RT.__def("poet/reader::read-form", function(x_50) {
    RT["poet/reader::skip-whitespace"](x_50);
    let x_51;
    x_51 = RT["poet::dup"](x_50["position"]);
    let x_52;
    x_52 = RT["poet/reader::peek-char"](x_50);
    if (RT.__truthy(RT["poet::="](x_52, (void 0)))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_52, "#"))) {
        return RT["poet/reader::read-macro"](x_50);
      } else {
        if (RT.__truthy(RT["poet::="](x_52, "\""))) {
          return RT["poet/reader::read-string"](x_50);
        } else {
          if (RT.__truthy(RT["poet::="](x_52, "("))) {
            return RT["poet/reader::read-list"](x_50);
          } else {
            if (RT.__truthy(RT["poet::="](x_52, "["))) {
              return RT["poet/reader::read-array"](x_50);
            } else {
              if (RT.__truthy(RT["poet::="](x_52, "{"))) {
                return RT["poet/reader::read-object"](x_50);
              } else {
                if (RT.__truthy(RT["poet::="](x_52, "'"))) {
                  return RT["poet/reader::read-quote"](x_50);
                } else {
                  if (RT.__truthy(RT["poet::="](x_52, "`"))) {
                    return RT["poet/reader::read-quasiquote"](x_50);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_52, ","))) {
                      return RT["poet/reader::read-unquote"](x_50);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_52, ")"))) {
                        return RT["poet/reader::mismatched-delimiter-error"](")", x_51);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_52, "]"))) {
                          return RT["poet/reader::mismatched-delimiter-error"]("]", x_51);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_52, "}"))) {
                            return RT["poet/reader::mismatched-delimiter-error"]("}", x_51);
                          } else {
                            return RT["poet/reader::read-atom"](x_50);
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
  RT.__def("poet/reader::read-macro", function(x_53) {
    RT["poet/reader::get-char"](x_53);
    let x_54;
    x_54 = RT["poet/reader::dispatch-macros"][RT["poet/reader::peek-char"](x_53)];
    return x_54(x_53);
  });
  RT.__def("poet/reader::escape-string-char", function(x_55, x_56) {
    let x_57;
    x_57 = x_55;
    if (RT.__truthy(RT["poet::="](x_57, "\\"))) {
      return "\\";
    } else {
      if (RT.__truthy(RT["poet::="](x_57, "\""))) {
        return "\"";
      } else {
        if (RT.__truthy(RT["poet::="](x_57, "f"))) {
          return "\f";
        } else {
          if (RT.__truthy(RT["poet::="](x_57, "t"))) {
            return "\t";
          } else {
            if (RT.__truthy(RT["poet::="](x_57, "n"))) {
              return "\n";
            } else {
              if (RT.__truthy(RT["poet::="](x_57, "r"))) {
                return "\r";
              } else {
                if (RT.__truthy(RT["poet::="](x_57, "b"))) {
                  return "\b";
                } else {
                  if (RT.__truthy(RT["poet::="](x_57, "x"))) {
                    let x_58;
                    x_58 = RT["poet/reader::get-char"](x_56);
                    let x_59;
                    x_59 = RT["poet/reader::get-char"](x_56);
                    let x_60;
                    x_60 = [x_58, x_59]["join"]("");
                    let x_61;
                    x_61 = parseInt(x_60, 16);
                    return String["fromCharCode"](x_61);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_57, "u"))) {
                      let x_62;
                      x_62 = RT["poet/reader::get-char"](x_56);
                      let x_63;
                      x_63 = RT["poet/reader::get-char"](x_56);
                      let x_64;
                      x_64 = RT["poet/reader::get-char"](x_56);
                      let x_65;
                      x_65 = RT["poet/reader::get-char"](x_56);
                      let x_66;
                      x_66 = [x_62, x_63, x_64, x_65]["join"]("");
                      let x_67;
                      x_67 = parseInt(x_66, 16);
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("unrecognized escape char ", x_55));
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
  RT.__def("poet/reader::read-string", function(x_68) {
    let x_69;
    x_69 = RT["poet::dup"](x_68["position"]);
    let x_70;
    x_70 = [];
    RT["poet/reader::get-char"](x_68);
    let x_71;
    for (;;) {
      let x_72;
      let x_73;
      let x_74;
      x_74 = RT["poet/reader::eof?"](x_68);
      if (RT.__truthy(x_74)) {
        x_73 = x_74;
      } else {
        x_73 = RT["poet::="](RT["poet/reader::peek-char"](x_68), "\"");
      };
      x_72 = RT["poet::not"](x_73);
      if (RT.__truthy(x_72)) {
        ;
      } else {
        break;
      };
      let x_75;
      x_75 = RT["poet/reader::get-char"](x_68);
      if (RT.__truthy(RT["poet::not="](x_75, "\\"))) {
        x_71 = x_70["push"](x_75);
      } else {
        x_71 = x_70["push"](RT["poet/reader::escape-string-char"](RT["poet/reader::get-char"](x_68), x_68));
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](RT["poet/reader::peek-char"](x_68), "\"")))) {
      throw RT["poet::new"](Error, RT["poet::str"]("unclosed string literal at ", x_69));
    } else {
    };
    RT["poet/reader::get-char"](x_68);
    return x_70["join"]("");
  });
  RT.__def("poet/reader::read-list", function(x_76) {
    return RT["poet::apply"](RT["poet::list"], RT["poet/reader::read-sequence"](x_76, "(", ")"));
  });
  RT.__def("poet/reader::read-array", function(x_77) {
    return RT["poet/reader::read-sequence"](x_77, "[", "]");
  });
  RT.__def("poet/reader::read-object", function(x_78) {
    return RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("poet::js-object"), RT["poet/reader::read-sequence"](x_78, "{", "}"));
  });
  RT.__def("poet/reader::read-sequence", function(x_79, x_80, x_81) {
    let x_82;
    x_82 = RT["poet::dup"](x_79["position"]);
    let x_83;
    x_83 = [];
    RT["poet/reader::get-char"](x_79);
    RT["poet/reader::skip-whitespace"](x_79);
    let x_84;
    for (;;) {
      let x_85;
      let x_86;
      let x_87;
      x_87 = RT["poet/reader::eof?"](x_79);
      if (RT.__truthy(x_87)) {
        x_86 = x_87;
      } else {
        x_86 = RT["poet::="](x_81, RT["poet/reader::peek-char"](x_79));
      };
      x_85 = RT["poet::not"](x_86);
      if (RT.__truthy(x_85)) {
        ;
      } else {
        break;
      };
      x_83["push"](RT["poet/reader::read-form"](x_79));
      x_84 = RT["poet/reader::skip-whitespace"](x_79);
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_81, RT["poet/reader::peek-char"](x_79))))) {
      RT["poet/reader::unclosed-delimiter-error"](x_80, x_82);
    } else {
    };
    RT["poet/reader::get-char"](x_79);
    return x_83;
  });
  RT.__def("poet/reader::read-quote", function(x_88) {
    RT["poet/reader::get-char"](x_88);
    return RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet/reader::read-form"](x_88));
  });
  RT.__def("poet/reader::read-quasiquote", function(x_89) {
    RT["poet/reader::get-char"](x_89);
    return RT["poet::list"](RT["poet::sym"]("poet::quasiquote"), RT["poet/reader::read-form"](x_89));
  });
  RT.__def("poet/reader::read-unquote", function(x_90) {
    RT["poet/reader::get-char"](x_90);
    if (RT.__truthy(RT["poet::="](RT["poet/reader::peek-char"](x_90), "@"))) {
      RT["poet/reader::get-char"](x_90);
      return RT["poet::list"](RT["poet::sym"]("poet::unquote-splicing"), RT["poet/reader::read-form"](x_90));
    } else {
      return RT["poet::list"](RT["poet::sym"]("poet::unquote"), RT["poet/reader::read-form"](x_90));
    };
  });
  RT.__def("poet/reader::read-atom", function(x_91) {
    let x_92;
    x_92 = [];
    let x_93;
    for (;;) {
      let x_94;
      let x_95;
      let x_96;
      x_96 = RT["poet/reader::eof?"](x_91);
      if (RT.__truthy(x_96)) {
        x_95 = x_96;
      } else {
        x_95 = RT["poet/reader::terminal?"](RT["poet/reader::peek-char"](x_91));
      };
      x_94 = RT["poet::not"](x_95);
      if (RT.__truthy(x_94)) {
        ;
      } else {
        break;
      };
      x_93 = x_92["push"](RT["poet/reader::get-char"](x_91));
    };
    return RT["poet/reader::parse-atom"](x_92["join"](""));
  });
  RT.__def("poet/reader::parse-atom", function(x_97) {
    if (RT.__truthy(RT["poet/reader::float-regex"]["test"](x_97))) {
      return parseFloat(x_97);
    } else {
      if (RT.__truthy(RT["poet/reader::int-regex"]["test"](x_97))) {
        return parseInt(x_97, 10);
      } else {
        if (RT.__truthy(x_97["startsWith"](":"))) {
          return RT["poet::keyword"](x_97["slice"](1));
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return RT["poet::sym"](x_97);
          } else {
            return null;
          };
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
    if (RT.__truthy(RT["poet::list?"](x_3))) {
      return RT["poet/expander::expand-list"](x_3, x_4);
    } else {
      if (RT.__truthy(RT["poet::array?"](x_3))) {
        let x_5;
        x_5 = [];
        let x_6;
        x_6 = x_3[Symbol["iterator"]]();
        let x_7;
        x_7 = x_6["next"]();
        let x_8;
        for (;;) {
          let x_9;
          x_9 = RT["poet::not"](x_7["done"]);
          if (RT.__truthy(x_9)) {
            ;
          } else {
            break;
          };
          let x_10;
          x_10 = x_7["value"];
          x_7 = x_6["next"]();
          x_8 = x_5["push"](RT["poet/expander::expand"](x_10, x_4));
        };
        return x_5;
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_3))) {
          return RT["poet/expander::expand-symbol"](x_3, x_4);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return x_3;
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander::expand-symbol", function(x_11, x_12) {
    let x_13;
    x_13 = x_11["name"]["split"](".");
    if (RT.__truthy(RT["poet::="](x_13["length"], 1))) {
      return RT["poet/expander/env::resolve"](x_11, x_12);
    } else {
      let x_14;
      x_14 = function(x_15) {
        return RT["poet::="](x_15, "");
      };
      if (RT.__truthy(x_13["some"](x_14))) {
        return RT["poet/expander/env::resolve"](x_11, x_12);
      } else {
        if (RT.__truthy(RT["poet::keyword"]("else"))) {
          let x_16;
          x_16 = x_13[0];
          let x_17;
          x_17 = x_13["slice"](1);
          let x_18;
          x_18 = RT["poet::sym"](x_16);
          let x_19;
          x_19 = RT["poet/expander/env::get-tags"](x_11);
          let x_20;
          x_20 = RT["poet/expander/env::set-tags"](x_18, x_19);
          let x_21;
          x_21 = RT["poet/expander/env::resolve"](x_18, x_12);
          let x_22;
          x_22 = x_21;
          let x_23;
          x_23 = [];
          let x_24;
          x_24 = x_17[Symbol["iterator"]]();
          let x_25;
          x_25 = x_24["next"]();
          let x_26;
          for (;;) {
            let x_27;
            x_27 = RT["poet::not"](x_25["done"]);
            if (RT.__truthy(x_27)) {
              ;
            } else {
              break;
            };
            let x_28;
            x_28 = x_25["value"];
            x_25 = x_24["next"]();
            let x_29;
            let x_30;
            x_30 = parseInt(x_28, 10);
            let x_31;
            if (RT.__truthy(isNaN(x_30))) {
              x_31 = x_28;
            } else {
              x_31 = x_30;
            };
            x_22 = RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), x_22, x_31);
            x_29 = x_22;
            x_26 = x_23["push"](x_29);
          };
          return x_22;
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet/expander::macro?", function(x_32, x_33) {
    let x_34;
    x_34 = RT["poet::sym?"](x_32);
    if (RT.__truthy(x_34)) {
      return RT["__macros"][RT["poet/expander/env::resolve"](x_32, x_33)["name"]];
    } else {
      return x_34;
    };
  });
  RT.__def("poet/expander::front-dotted?", function(x_35) {
    let x_36;
    x_36 = RT["poet::sym?"](x_35);
    if (RT.__truthy(x_36)) {
      let x_37;
      x_37 = RT["poet::>"](x_35["name"]["length"], 1);
      if (RT.__truthy(x_37)) {
        let x_38;
        x_38 = RT["poet::="](x_35["name"][0], ".");
        if (RT.__truthy(x_38)) {
          let x_39;
          x_39 = RT["poet::not="](x_35["name"][1], ".");
          if (RT.__truthy(x_39)) {
            return RT["poet::="](2, x_35["name"]["split"](".")["length"]);
          } else {
            return x_39;
          };
        } else {
          return x_38;
        };
      } else {
        return x_37;
      };
    } else {
      return x_36;
    };
  });
  RT.__def("poet/expander::expand-front-dotted-list", function(x_40, x_41) {
    let x_42;
    x_42 = RT["poet::apply"](RT["poet::array"], x_40);
    let x_43;
    x_43 = x_42[0]["name"]["substring"](1);
    let x_44;
    let x_45;
    x_45 = [];
    let x_46;
    x_46 = x_42["slice"](1)[Symbol["iterator"]]();
    let x_47;
    x_47 = x_46["next"]();
    let x_48;
    for (;;) {
      let x_49;
      x_49 = RT["poet::not"](x_47["done"]);
      if (RT.__truthy(x_49)) {
        ;
      } else {
        break;
      };
      let x_50;
      x_50 = x_47["value"];
      x_47 = x_46["next"]();
      x_48 = x_45["push"](RT["poet/expander::expand"](x_50, x_41));
    };
    x_44 = x_45;
    let x_51;
    x_51 = RT["poet::apply"](RT["poet::list"], RT["poet::sym"]("poet::$$invoke"), x_44[0], x_43, x_44["slice"](1));
    return x_51;
  });
  RT.__def("poet/expander::expand-list", function(x_52, x_53) {
    if (RT.__truthy(RT["poet/expander::front-dotted?"](RT["poet::first"](x_52)))) {
      return RT["poet/expander::expand-front-dotted-list"](x_52, x_53);
    } else {
      return RT["poet/expander::expand-list*"](x_52, x_53);
    };
  });
  RT.__def("poet/expander::expand-list*", function(x_54, x_55) {
    let x_56;
    x_56 = RT["poet/expander::expand"](RT["poet::first"](x_54), x_55);
    let x_57;
    x_57 = RT["poet::rest"](x_54);
    if (RT.__truthy(RT["poet/expander::front-dotted?"](x_56))) {
      return RT["poet/expander::expand-front-dotted-list"](RT["poet::apply"](RT["poet::list"], x_56, x_57), x_55);
    } else {
      if (RT.__truthy(RT["poet/expander::macro?"](x_56, x_55))) {
        return RT["poet/expander::expand-macro"](x_56, x_54, x_55);
      } else {
        if (RT.__truthy(RT["poet/expander::special?"](x_56, x_55))) {
          return RT["poet/expander::expand-special"](x_56, x_57, x_55);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            let x_58;
            let x_59;
            x_59 = [];
            let x_60;
            x_60 = x_57[Symbol["iterator"]]();
            let x_61;
            x_61 = x_60["next"]();
            let x_62;
            for (;;) {
              let x_63;
              x_63 = RT["poet::not"](x_61["done"]);
              if (RT.__truthy(x_63)) {
                ;
              } else {
                break;
              };
              let x_64;
              x_64 = x_61["value"];
              x_61 = x_60["next"]();
              x_62 = x_59["push"](RT["poet/expander::expand"](x_64, x_55));
            };
            x_58 = x_59;
            return RT["poet::apply"](RT["poet::list"], x_56, x_58);
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander::expand-macro", function(x_65, x_66, x_67) {
    if (RT.__truthy(RT["poet/expander::*log-macro-expansions*"])) {
      let x_68;
      x_68 = RT["poet::sym"]("form");
      let x_69;
      x_69 = x_66;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_68);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_69);
      RT["poet::print"]("\u001b[0m");
    } else {
    };
    let x_70;
    x_70 = RT["__macros"][x_65["name"]]["getValue"]();
    let x_71;
    x_71 = x_70(x_66, x_67);
    if (RT.__truthy(RT["poet/expander::*log-macro-expansion*"])) {
      let x_72;
      x_72 = RT["poet::sym"]("transformed");
      let x_73;
      x_73 = x_71;
      RT["poet::print"]("[inspect-form] ");
      RT["poet::print"]("\u001b[92m");
      RT["poet::pr"](x_72);
      RT["poet::println"]("\u001b[93m ");
      RT["poet::prn"](x_73);
      RT["poet::print"]("\u001b[0m");
    } else {
    };
    return RT["poet/expander::expand"](x_71, x_67);
  });
  RT.__def("poet/expander::expand-special", function(x_74, x_75, x_76) {
    let x_77;
    x_77 = RT["poet::apply"](RT["poet::array"], x_75);
    let x_78;
    x_78 = x_74;
    if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$do")))) {
      return RT["poet::apply"](RT["poet::list"], x_74, RT["poet/expander::expand-body"](x_77, x_76));
    } else {
      if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$def")))) {
        return RT["poet/expander::expand-def"](x_74, x_77, x_76);
      } else {
        if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$fn")))) {
          return RT["poet/expander::expand-fn"](x_74, x_77, x_76);
        } else {
          if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$let")))) {
            return RT["poet/expander::expand-let"](x_74, x_77, x_76);
          } else {
            if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$defsyntax")))) {
              return RT["poet/expander::expand-defsyntax"](x_74, x_77, x_76);
            } else {
              if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$set!")))) {
                let x_79;
                x_79 = RT["poet/expander::expand"](x_77[0], x_76);
                let x_80;
                let x_81;
                x_81 = RT["poet::list?"](x_79);
                if (RT.__truthy(x_81)) {
                  x_80 = RT["poet::="](RT["poet::first"](x_79), RT["poet::sym"]("poet::$$get-property"));
                } else {
                  x_80 = x_81;
                };
                if (RT.__truthy(x_80)) {
                  let x_82;
                  x_82 = RT["poet::apply"](RT["poet::array"], x_79);
                  return RT["poet::list"](RT["poet::sym"]("poet::$$set-property!"), x_82[1], x_82[2], RT["poet/expander::expand"](x_77[1], x_76));
                } else {
                  return RT["poet::list"](x_74, RT["poet/expander::expand"](x_77[0], x_76), RT["poet/expander::expand"](x_77[1], x_76));
                };
              } else {
                if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$if")))) {
                  return RT["poet::list"](x_74, RT["poet/expander::expand"](x_77[0], x_76), RT["poet/expander::expand"](x_77[1], x_76), RT["poet/expander::expand"](x_77[2], x_76));
                } else {
                  if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$while")))) {
                    let x_83;
                    let x_84;
                    x_84 = [];
                    let x_85;
                    x_85 = x_77[Symbol["iterator"]]();
                    let x_86;
                    x_86 = x_85["next"]();
                    let x_87;
                    for (;;) {
                      let x_88;
                      x_88 = RT["poet::not"](x_86["done"]);
                      if (RT.__truthy(x_88)) {
                        ;
                      } else {
                        break;
                      };
                      let x_89;
                      x_89 = x_86["value"];
                      x_86 = x_85["next"]();
                      x_87 = x_84["push"](RT["poet/expander::expand"](x_89, x_76));
                    };
                    x_83 = x_84;
                    return RT["poet::apply"](RT["poet::list"], x_74, x_83);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$invoke")))) {
                      let x_90;
                      let x_91;
                      let x_92;
                      x_92 = [];
                      let x_93;
                      x_93 = x_77[Symbol["iterator"]]();
                      let x_94;
                      x_94 = x_93["next"]();
                      let x_95;
                      for (;;) {
                        let x_96;
                        x_96 = RT["poet::not"](x_94["done"]);
                        if (RT.__truthy(x_96)) {
                          ;
                        } else {
                          break;
                        };
                        let x_97;
                        x_97 = x_94["value"];
                        x_94 = x_93["next"]();
                        x_95 = x_92["push"](RT["poet/expander::expand"](x_97, x_76));
                      };
                      x_91 = x_92;
                      x_90 = RT["poet::apply"](RT["poet::list"], x_74, x_91);
                      return x_90;
                    } else {
                      if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$get-property")))) {
                        let x_98;
                        let x_99;
                        x_99 = [];
                        let x_100;
                        x_100 = x_77[Symbol["iterator"]]();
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
                          x_102 = x_99["push"](RT["poet/expander::expand"](x_104, x_76));
                        };
                        x_98 = x_99;
                        return RT["poet::apply"](RT["poet::list"], x_74, x_98);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$set-property!")))) {
                          let x_105;
                          let x_106;
                          x_106 = [];
                          let x_107;
                          x_107 = x_77[Symbol["iterator"]]();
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
                            x_109 = x_106["push"](RT["poet/expander::expand"](x_111, x_76));
                          };
                          x_105 = x_106;
                          return RT["poet::apply"](RT["poet::list"], x_74, x_105);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$throw")))) {
                            let x_112;
                            let x_113;
                            x_113 = [];
                            let x_114;
                            x_114 = x_77[Symbol["iterator"]]();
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
                              x_116 = x_113["push"](RT["poet/expander::expand"](x_118, x_76));
                            };
                            x_112 = x_113;
                            return RT["poet::apply"](RT["poet::list"], x_74, x_112);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$try")))) {
                              return RT["poet/expander::expand-try"](x_74, x_77, x_76);
                            } else {
                              if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$quote")))) {
                                return RT["poet::list"](x_74, x_77[0]);
                              } else {
                                throw RT["poet::new"](Error, RT["poet::str"]("fallthrough on special form ", x_74));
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
  RT.__def("poet/expander::expand-body", function(x_119, x_120) {
    let x_121;
    x_121 = [];
    let x_122;
    x_122 = x_119[Symbol["iterator"]]();
    let x_123;
    x_123 = x_122["next"]();
    let x_124;
    for (;;) {
      let x_125;
      x_125 = RT["poet::not"](x_123["done"]);
      if (RT.__truthy(x_125)) {
        ;
      } else {
        break;
      };
      let x_126;
      x_126 = x_123["value"];
      x_123 = x_122["next"]();
      x_124 = x_121["push"](RT["poet/expander::expand"](x_126, x_120));
    };
    return x_121;
  });
  RT.__def("poet/expander::expand-def", function(x_127, x_128, x_129) {
    let x_130;
    x_130 = RT["poet/expander/env::bind"](x_128[0], x_129);
    let x_131;
    x_131 = RT["poet::list"](x_127, x_130, RT["poet/expander::expand"](x_128[1], x_129));
    return x_131;
  });
  RT.__def("poet/expander::expand-fn", function(x_132, x_133, x_134) {
    let x_135;
    x_135 = RT["poet/expander/env::extend"](x_134);
    let x_136;
    x_136 = x_133[0];
    let x_137;
    x_137 = x_133[1];
    let x_138;
    let x_139;
    x_139 = [];
    let x_140;
    x_140 = x_136[Symbol["iterator"]]();
    let x_141;
    x_141 = x_140["next"]();
    let x_142;
    for (;;) {
      let x_143;
      x_143 = RT["poet::not"](x_141["done"]);
      if (RT.__truthy(x_143)) {
        ;
      } else {
        break;
      };
      let x_144;
      x_144 = x_141["value"];
      x_141 = x_140["next"]();
      x_142 = x_139["push"](RT["poet/expander/env::bind"](x_144, x_135));
    };
    x_138 = x_139;
    let x_145;
    if (RT.__truthy(x_137)) {
      x_145 = RT["poet/expander/env::bind"](x_137, x_135);
    } else {
      x_145 = null;
    };
    return RT["poet::apply"](RT["poet::list"], x_132, x_138, x_145, RT["poet/expander::expand-body"](x_133["slice"](2), x_135));
  });
  RT.__def("poet/expander::expand-let", function(x_146, x_147, x_148) {
    let x_149;
    x_149 = RT["poet/expander/env::extend"](x_148);
    let x_150;
    x_150 = x_147[0][0];
    let x_151;
    x_151 = RT["poet/expander::expand"](x_147[0][1], x_148);
    let x_152;
    x_152 = RT["poet/expander/env::bind"](x_150, x_149);
    return RT["poet::apply"](RT["poet::list"], x_146, [x_152, x_151], RT["poet/expander::expand-body"](x_147["slice"](1), x_149));
  });
  RT.__def("poet/expander::expand-defsyntax", function(x_153, x_154, x_155) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_155)))) {
      throw RT["poet::new"](Error, "defsyntax is only allowed at top level");
    } else {
    };
    let x_156;
    x_156 = RT["poet/expander/env::resolve"](x_154[0], x_155);
    let x_157;
    x_157 = x_154["slice"](1);
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_156["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet::list"](RT["poet::sym"]("poet/expander/syntax::make-syntax-rules-macro"), x_155["name"], RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_157))));
  });
  RT.__def("poet/expander::expand-defmacro", function(x_158, x_159, x_160) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_160)))) {
      throw RT["poet::new"](Error, "defmacro is only allowed at top level");
    } else {
    };
    let x_161;
    x_161 = RT["poet/expander/env::resolve"](x_159[0], x_160);
    let x_162;
    x_162 = x_159[1];
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_161["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet/expander::expand"](x_162, x_160)(x_160["name"])));
  });
  RT.__def("poet/expander::expand-try", function(x_163, x_164, x_165) {
    let x_166;
    x_166 = RT["poet/expander/env::extend"](x_165);
    if (RT.__truthy(x_164[1])) {
      RT["poet/expander/env::bind"](x_164[1], x_166);
    } else {
    };
    return RT["poet::list"](x_163, RT["poet/expander::expand"](x_164[0], x_165), x_164[1], RT["poet/expander::expand"](x_164[2], x_166), RT["poet/expander::expand"](x_164[3], x_165));
  });
})(RT);// begin poet/expander/env
(function init(RT) {
RT.__import('poet/expander/env', 'poet', null);
if (RT.__modules) { RT.__modules['poet/expander/env'].ready = true; }

  RT.__def("poet/expander/env::next-tag-id", 1);
  RT.__def("poet/expander/env::uids", RT["poet::new"](Map));
  RT.__def("poet/expander/env::tag-metadata", RT["poet::new"](Map));
  RT.__def("poet/expander/env::lexical-tag", RT["poet::make-struct-constructor"](RT["poet::sym"]("lexical-tag"), [RT["poet::sym"]("env"), RT["poet::sym"]("id")]));
  RT.__def("poet/expander/env::lexical-env", RT["poet::make-struct-constructor"](RT["poet::sym"]("lexical-env"), [RT["poet::sym"]("name"), RT["poet::sym"]("bindings"), RT["poet::sym"]("parent")]));
  RT.__def("poet/expander/env::apply-tag", function(x_1, x_2) {
    if (RT.__truthy(RT["poet::sym?"](x_1))) {
      return RT["poet/expander/env::apply-tag*"](x_1, x_2);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_1))) {
        let x_3;
        let x_4;
        x_4 = [];
        let x_5;
        x_5 = x_1[Symbol["iterator"]]();
        let x_6;
        x_6 = x_5["next"]();
        let x_7;
        for (;;) {
          let x_8;
          x_8 = RT["poet::not"](x_6["done"]);
          if (RT.__truthy(x_8)) {
            ;
          } else {
            break;
          };
          let x_9;
          x_9 = x_6["value"];
          x_6 = x_5["next"]();
          x_7 = x_4["push"](RT["poet/expander/env::apply-tag"](x_9, x_2));
        };
        x_3 = x_4;
        return RT["poet::apply"](RT["poet::list"], x_3);
      } else {
        if (RT.__truthy(RT["poet::array?"](x_1))) {
          let x_10;
          x_10 = [];
          let x_11;
          x_11 = x_1[Symbol["iterator"]]();
          let x_12;
          x_12 = x_11["next"]();
          let x_13;
          for (;;) {
            let x_14;
            x_14 = RT["poet::not"](x_12["done"]);
            if (RT.__truthy(x_14)) {
              ;
            } else {
              break;
            };
            let x_15;
            x_15 = x_12["value"];
            x_12 = x_11["next"]();
            x_13 = x_10["push"](RT["poet/expander/env::apply-tag"](x_15, x_2));
          };
          return x_10;
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return x_1;
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/env::apply-tag*", function(x_16, x_17) {
    let x_18;
    x_18 = RT["poet/expander/env::get-tags"](x_16);
    let x_19;
    x_19 = x_18["slice"]();
    let x_20;
    x_20 = x_18[RT["poet::dec"](x_18["length"])];
    let x_21;
    x_21 = RT["poet::sym"](x_16["name"]);
    if (RT.__truthy(RT["poet::="](x_17, x_20))) {
      x_19["pop"]();
    } else {
      x_19["push"](x_17);
    };
    RT["poet/expander/env::set-tags"](x_21, x_19);
    return x_21;
  });
  RT.__def("poet/expander/env::top-level?", function(x_22) {
    return RT["poet::="](x_22["parent"], null);
  });
  RT.__def("poet/expander/env::bind", function(x_23, x_24) {
    let x_25;
    x_25 = RT["poet/expander/env::reify"](x_23);
    let x_26;
    if (RT.__truthy(RT["poet/expander/env::top-level?"](x_24))) {
      x_26 = RT["poet/expander/env::qualify"](x_25, x_24);
    } else {
      x_26 = x_25;
    };
    x_24["bindings"]["set"](x_25["name"], x_26);
    return x_26;
  });
  RT.__def("poet/expander/env::qualified?", function(x_27) {
    let x_28;
    x_28 = x_27["name"]["split"]("::");
    return RT["poet::>"](x_28["length"], 1);
  });
  RT.__def("poet/expander/env::qualify", function(x_29, x_30) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_29))) {
      return x_29;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_30["name"], "::", x_29["name"]));
    };
  });
  RT.__def("poet/expander/env::clear-tag-metadata", function() {
    return RT["poet/expander/env::tag-metadata"]["clear"]();
  });
  RT.__def("poet/expander/env::get-tags", function(x_31) {
    let x_32;
    x_32 = RT["poet/expander/env::tag-metadata"]["get"](x_31);
    if (RT.__truthy(x_32)) {
      return x_32;
    } else {
      return [];
    };
  });
  RT.__def("poet/expander/env::set-tags", function(x_33, x_34) {
    return RT["poet/expander/env::tag-metadata"]["set"](x_33, x_34);
  });
  RT.__def("poet/expander/env::with-tags", function(x_35, x_36) {
    let x_37;
    x_37 = RT["poet::sym"](x_35["name"]);
    RT["poet/expander/env::set-tag-metadata"](x_37, x_36);
    return x_35;
  });
  RT.__def("poet/expander/env::make-tag", function(x_38) {
    let x_39;
    RT["poet/expander/env::next-tag-id"] = RT["poet::inc"](RT["poet/expander/env::next-tag-id"]);
    x_39 = RT["poet/expander/env::next-tag-id"];
    return RT["poet/expander/env::lexical-tag"](x_38, x_39);
  });
  RT.__def("poet/expander/env::tags-to-uid", function(x_40) {
    if (RT.__truthy(RT["poet::="](0, x_40["length"]))) {
      return "";
    } else {
      return RT["poet/expander/env::tags-to-uid*"](x_40);
    };
  });
  RT.__def("poet/expander/env::tags-to-uid*", function(x_41) {
    let x_42;
    let x_43;
    x_43 = function(x_44) {
      return x_44["id"];
    };
    x_42 = x_41["map"](x_43)["join"](".");
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::uids"]["has"](x_42)))) {
      RT["poet/expander/env::uids"]["set"](x_42, RT["poet::str"]("__g", RT["poet/expander/env::uids"]["size"]["toString"](16)));
    } else {
    };
    return RT["poet/expander/env::uids"]["get"](x_42);
  });
  RT.__def("poet/expander/env::reify", function(x_45) {
    return RT["poet/expander/env::reify*"](x_45, RT["poet/expander/env::get-tags"](x_45));
  });
  RT.__def("poet/expander/env::reify*", function(x_46, x_47) {
    if (RT.__truthy(RT["poet::="](0, x_47["length"]))) {
      return x_46;
    } else {
      return RT["poet::sym"](RT["poet::str"](x_46["name"], RT["poet/expander/env::tags-to-uid"](x_47)));
    };
  });
  RT.__def("poet/expander/env::make-lexical-env", function(x_48) {
    return RT["poet/expander/env::lexical-env"](x_48, RT["poet::new"](Map), null);
  });
  RT.__def("poet/expander/env::extend", function(x_49) {
    return RT["poet/expander/env::lexical-env"](x_49["name"], RT["poet::new"](Map), x_49);
  });
  RT.__def("poet/expander/env::make-lexical-env-from-module", function(x_50) {
    let x_51;
    x_51 = RT["__retrieve_module"](x_50);
    let x_52;
    x_52 = RT["poet/expander/env::make-lexical-env"](x_50);
    let x_53;
    x_53 = [];
    let x_54;
    x_54 = x_51["imports"]["values"]()[Symbol["iterator"]]();
    let x_55;
    x_55 = x_54["next"]();
    let x_56;
    for (;;) {
      let x_57;
      x_57 = RT["poet::not"](x_55["done"]);
      if (RT.__truthy(x_57)) {
        ;
      } else {
        break;
      };
      let x_58;
      x_58 = x_55["value"];
      x_55 = x_54["next"]();
      let x_59;
      let x_60;
      if (RT.__truthy(x_58["prefix"])) {
        x_60 = RT["poet::str"](x_58["prefix"], "/");
      } else {
        x_60 = "";
      };
      let x_61;
      x_61 = RT["__retrieve_module"](x_58["name"]);
      let x_62;
      x_62 = [];
      let x_63;
      x_63 = x_61["definitions"][Symbol["iterator"]]();
      let x_64;
      x_64 = x_63["next"]();
      let x_65;
      for (;;) {
        let x_66;
        x_66 = RT["poet::not"](x_64["done"]);
        if (RT.__truthy(x_66)) {
          ;
        } else {
          break;
        };
        let x_67;
        x_67 = x_64["value"];
        x_64 = x_63["next"]();
        let x_68;
        let x_69;
        x_69 = RT["poet::sym"](RT["poet::str"](x_61["name"], "::", x_67));
        let x_70;
        x_70 = RT["poet::str"](x_60, x_67);
        x_68 = x_52["bindings"]["set"](x_70, x_69);
        x_65 = x_62["push"](x_68);
      };
      x_59 = x_62;
      x_56 = x_53["push"](x_59);
    };
    let x_71;
    x_71 = [];
    let x_72;
    x_72 = x_51["definitions"][Symbol["iterator"]]();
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
      x_78 = RT["poet::sym"](RT["poet::str"](x_50, "::", x_76));
      x_77 = x_52["bindings"]["set"](x_76, x_78);
      x_74 = x_71["push"](x_77);
    };
    return x_52;
  });
  RT.__def("poet/expander/env::get-binding", function(x_79, x_80) {
    if (RT.__truthy(x_80["bindings"]["has"](x_79))) {
      return x_80["bindings"]["get"](x_79);
    } else {
      if (RT.__truthy(x_80["parent"])) {
        return RT["poet/expander/env::get-binding"](x_79, x_80["parent"]);
      } else {
        if (RT.__truthy(RT["poet::keyword"]("else"))) {
          return null;
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet/expander/env::resolve", function(x_81, x_82) {
    if (RT.__truthy(RT["poet::void?"](x_82))) {
      throw RT["poet::new"](Error, "resolve called with void env");
    } else {
    };
    return RT["poet/expander/env::resolve*"](x_81, RT["poet/expander/env::get-tags"](x_81), x_82);
  });
  RT.__def("poet/expander/env::resolve*", function(x_83, x_84, x_85) {
    let x_86;
    x_86 = RT["poet/expander/env::reify*"](x_83, x_84);
    let x_87;
    x_87 = RT["poet/expander/env::get-binding"](x_86["name"], x_85);
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_83))) {
      return x_83;
    } else {
      if (RT.__truthy(x_87)) {
        return x_87;
      } else {
        if (RT.__truthy(RT["poet::>"](x_84["length"], 0))) {
          let x_88;
          x_88 = RT["poet::dup"](x_84);
          let x_89;
          x_89 = x_88["pop"]();
          return RT["poet/expander/env::resolve*"](x_83, x_88, x_89["env"]);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return RT["poet/expander/env::qualify"](x_83, x_85);
          } else {
            return null;
          };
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
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return [RT["poet::keyword"]("lit"), x_76];
          } else {
            return null;
          };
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
            return x_103["set"](x_101[1], RT["poet::js-object"](RT["poet::keyword"]("value"), x_102));
          } else {
            if (RT.__truthy(RT["poet::not"](x_103["has"](x_101[1])))) {
              x_103["set"](x_101[1], []);
            } else {
            };
            return x_103["get"](x_101[1])["push"](RT["poet::js-object"](RT["poet::keyword"]("value"), x_102));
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
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_110[x_114], x_111[x_115], x_112, x_113))) {
              return RT["poet/expander/syntax::try-seq-pattern"](x_110, x_111, x_112, x_113, RT["poet::inc"](x_114), RT["poet::inc"](x_115));
            } else {
              return null;
            };
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-many-pattern", function(x_117, x_118, x_119, x_120, x_121) {
    let x_122;
    x_122 = x_117[1];
    let x_123;
    x_123 = x_117[2];
    let x_124;
    x_124 = [];
    let x_125;
    x_125 = x_123[Symbol["iterator"]]();
    let x_126;
    x_126 = x_125["next"]();
    let x_127;
    for (;;) {
      let x_128;
      x_128 = RT["poet::not"](x_126["done"]);
      if (RT.__truthy(x_128)) {
        ;
      } else {
        break;
      };
      let x_129;
      x_129 = x_126["value"];
      x_126 = x_125["next"]();
      x_127 = x_124["push"](x_119["set"](x_129, []));
    };
    return RT["poet/expander/syntax::try-many-pattern*"](x_122, x_118, x_119, x_120, x_121);
  });
  RT.__def("poet/expander/syntax::try-many-pattern*", function(x_130, x_131, x_132, x_133, x_134) {
    let x_135;
    let x_136;
    x_136 = RT["poet::<"](x_134, x_131["length"]);
    if (RT.__truthy(x_136)) {
      x_135 = RT["poet/expander/syntax::try-pattern"](x_130, x_131[x_134], x_132, RT["poet::inc"](x_133));
    } else {
      x_135 = x_136;
    };
    if (RT.__truthy(x_135)) {
      return RT["poet/expander/syntax::try-many-pattern*"](x_130, x_131, x_132, x_133, RT["poet::inc"](x_134));
    } else {
      return x_134;
    };
  });
  RT.__def("poet/expander/syntax::hydrate-template", function(x_137, x_138, x_139, x_140) {
    let x_141;
    x_141 = x_137[0];
    if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("var")))) {
      let x_142;
      x_142 = x_138["get"](x_137[1]);
      if (RT.__truthy(RT["poet::array?"](x_142))) {
        return x_142[x_139]["value"];
      } else {
        return x_142["value"];
      };
    } else {
      if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("sym")))) {
        return RT["poet::sym"](x_137[1]);
      } else {
        if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("lit")))) {
          return x_137[1];
        } else {
          if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("list")))) {
            return RT["poet::apply"](RT["poet::list"], RT["poet/expander/syntax::hydrate-template"](x_137[1], x_138, x_139, x_140));
          } else {
            if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("array")))) {
              return RT["poet/expander/syntax::hydrate-template"](x_137[1], x_138, x_139, x_140);
            } else {
              if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("seq")))) {
                return RT["poet/expander/syntax::hydrate-seq-template"](x_137[1], x_138, x_139, x_140);
              } else {
                if (RT.__truthy(RT["poet::="](x_141, RT["poet::keyword"]("modify")))) {
                  let x_143;
                  x_143 = RT["poet/expander/syntax::hydrate-template"](x_137[2], x_138, x_139, x_140);
                  let x_144;
                  x_144 = RT["poet/expander/env::resolve"](RT["poet::sym"](x_137[1]), x_140);
                  let x_145;
                  x_145 = RT[x_144["name"]];
                  return x_145(x_143);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("no opcode matched in hydrate-template: ", x_137[0]));
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::hydrate-seq-template", function(x_146, x_147, x_148, x_149) {
    let x_150;
    x_150 = [];
    let x_151;
    x_151 = [];
    let x_152;
    x_152 = x_146[Symbol["iterator"]]();
    let x_153;
    x_153 = x_152["next"]();
    let x_154;
    for (;;) {
      let x_155;
      x_155 = RT["poet::not"](x_153["done"]);
      if (RT.__truthy(x_155)) {
        ;
      } else {
        break;
      };
      let x_156;
      x_156 = x_153["value"];
      x_153 = x_152["next"]();
      let x_157;
      if (RT.__truthy(RT["poet::="](x_156[0], RT["poet::keyword"]("many")))) {
        let x_158;
        x_158 = RT["poet/expander/syntax::validate-bindings"](x_156[2], x_147);
        let x_159;
        x_159 = [];
        let x_160;
        x_160 = RT["poet::range"](x_158)[Symbol["iterator"]]();
        let x_161;
        x_161 = x_160["next"]();
        let x_162;
        for (;;) {
          let x_163;
          x_163 = RT["poet::not"](x_161["done"]);
          if (RT.__truthy(x_163)) {
            ;
          } else {
            break;
          };
          let x_164;
          x_164 = x_161["value"];
          x_161 = x_160["next"]();
          x_162 = x_159["push"](x_150["push"](RT["poet/expander/syntax::hydrate-template"](x_156[1], x_147, x_164, x_149)));
        };
        x_157 = x_159;
      } else {
        x_157 = x_150["push"](RT["poet/expander/syntax::hydrate-template"](x_156, x_147, x_148, x_149));
      };
      x_154 = x_151["push"](x_157);
    };
    return x_150;
  });
  RT.__def("poet/expander/syntax::compile-template", function(x_165, x_166, x_167, x_168) {
    if (RT.__truthy(RT["poet::list?"](x_165))) {
      let x_169;
      x_169 = RT["poet/expander/syntax::compile-seq-template"](RT["poet::apply"](RT["poet::array"], x_165), x_166, x_167, x_168);
      return [RT["poet::keyword"]("list"), x_169];
    } else {
      if (RT.__truthy(RT["poet::array?"](x_165))) {
        let x_170;
        x_170 = RT["poet/expander/syntax::compile-seq-template"](x_165, x_166, x_167, x_168);
        return [RT["poet::keyword"]("array"), x_170];
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_165))) {
          return RT["poet/expander/syntax::compile-sym-template"](x_165, x_166, x_167, x_168);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return [RT["poet::keyword"]("lit"), x_165];
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::parse-template-var", function(x_171) {
    if (RT.__truthy(RT["poet/expander/env::qualified?"](x_171))) {
      let x_172;
      x_172 = x_171["name"];
      return [x_172, null];
    } else {
      let x_173;
      x_173 = x_171["name"]["split"](":");
      if (RT.__truthy(RT["poet::>"](x_173["length"], 2))) {
        throw RT["poet::new"](Error, RT["poet::str"]("malformed pattern variable ", x_171, ". pattern variables must contain at most one colon"));
      } else {
        let x_174;
        x_174 = x_173[0];
        let x_175;
        let x_176;
        x_176 = x_173[1];
        if (RT.__truthy(x_176)) {
          x_175 = x_176;
        } else {
          x_175 = null;
        };
        return [x_174, x_175];
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-sym-template", function(x_177, x_178, x_179, x_180) {
    let x_181;
    x_181 = RT["poet/expander/syntax::parse-template-var"](x_177);
    let x_182;
    x_182 = x_181[0];
    let x_183;
    x_183 = x_181[1];
    let x_184;
    x_184 = x_178["has"](x_182);
    let x_185;
    let x_186;
    x_186 = x_183;
    if (RT.__truthy(x_186)) {
      x_185 = RT["poet::not"](x_184);
    } else {
      x_185 = x_186;
    };
    if (RT.__truthy(x_185)) {
      throw RT["poet::new"](Error, RT["poet::str"]("modifiers can only be used on bound variables but ", x_182, " in ", x_177, " is unbound"));
    } else {
    };
    if (RT.__truthy(x_184)) {
      x_179["add"](x_182);
    } else {
    };
    if (RT.__truthy(x_183)) {
      let x_187;
      x_187 = [RT["poet::keyword"]("var"), x_182];
      return [RT["poet::keyword"]("modify"), x_183, x_187];
    } else {
      if (RT.__truthy(x_184)) {
        return [RT["poet::keyword"]("var"), x_182];
      } else {
        if (RT.__truthy(RT["poet::keyword"]("else"))) {
          return [RT["poet::keyword"]("sym"), x_182];
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::compile-seq-template", function(x_188, x_189, x_190, x_191) {
    let x_192;
    x_192 = [];
    let x_193;
    x_193 = 0;
    let x_194;
    for (;;) {
      let x_195;
      x_195 = RT["poet::<"](x_193, x_188["length"]);
      if (RT.__truthy(x_195)) {
        ;
      } else {
        break;
      };
      let x_196;
      x_196 = x_188[x_193];
      let x_197;
      x_197 = x_188[RT["poet::inc"](x_193)];
      x_193 = RT["poet::inc"](x_193);
      if (RT.__truthy(RT["poet/expander/syntax::ellipsis?"](x_197))) {
        let x_198;
        x_198 = RT["poet::new"](Set);
        let x_199;
        x_199 = RT["poet/expander/syntax::compile-template"](x_196, x_189, x_198, RT["poet::inc"](x_191));
        x_192["push"]([RT["poet::keyword"]("many"), x_199, x_198]);
        x_193 = RT["poet::inc"](x_193);
        x_194 = x_193;
      } else {
        x_194 = x_192["push"](RT["poet/expander/syntax::compile-template"](x_196, x_189, x_190, RT["poet::inc"](x_191)));
      };
    };
    return [RT["poet::keyword"]("seq"), x_192];
  });
  RT.__def("poet/expander/syntax::validate-bindings", function(x_200, x_201) {
    let x_202;
    x_202 = false;
    let x_203;
    x_203 = -1;
    let x_204;
    x_204 = [];
    let x_205;
    x_205 = x_200[Symbol["iterator"]]();
    let x_206;
    x_206 = x_205["next"]();
    let x_207;
    for (;;) {
      let x_208;
      x_208 = RT["poet::not"](x_206["done"]);
      if (RT.__truthy(x_208)) {
        ;
      } else {
        break;
      };
      let x_209;
      x_209 = x_206["value"];
      x_206 = x_205["next"]();
      let x_210;
      let x_211;
      x_211 = x_201["get"](x_209);
      if (RT.__truthy(RT["poet::array?"](x_211))) {
        if (RT.__truthy(RT["poet::not"](x_202))) {
          x_202 = true;
          x_203 = x_211["length"];
          x_210 = x_203;
        } else {
          if (RT.__truthy(RT["poet::not="](x_211["length"], x_203))) {
            throw RT["poet::new"](Error, "invalid binding");
          } else {
            x_210 = null;
          };
        };
      } else {
        x_210 = null;
      };
      x_207 = x_204["push"](x_210);
    };
    return x_203;
  });
  RT["poet/syntax::make-syntax-rules-macro"] = RT["poet/expander/syntax::make-syntax-rules-macro"];
})(RT);// begin poet/compiler
(function init(RT) {
RT.__import('poet/compiler', 'poet', null);
RT.__import('poet/compiler', 'poet/reader', null);
RT.__import('poet/compiler', 'poet/compiler/linearizer', 'l');
RT.__import('poet/compiler', 'poet/compiler/emitter', 'e');
if (RT.__modules) { RT.__modules['poet/compiler'].ready = true; }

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
    x_28 = RT["poet/compiler::compile-top-level"](x_25, x_26);
    let x_29;
    x_29 = RT["poet::new"](Function, RT["poet::str"]("return ", x_28));
    let x_30;
    x_30 = x_29();
    return x_30(x_27);
  });
  RT.__def("poet/compiler::compile-and-eval-module", function(x_31, x_32) {
    let x_33;
    x_33 = RT["poet/compiler::get-or-load-module"](x_31);
    let x_34;
    x_34 = RT["poet/compiler::*load-resource*"](RT["poet::str"](x_31, ".poet"));
    let x_35;
    x_35 = RT["poet/compiler::read"](x_34);
    let x_36;
    x_36 = [];
    RT["poet/compiler/linearizer::reset-gensyms"]();
    let x_37;
    x_37 = [];
    let x_38;
    x_38 = RT["poet::rest"](x_35)[Symbol["iterator"]]();
    let x_39;
    x_39 = x_38["next"]();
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
      x_42 = x_39["value"];
      x_39 = x_38["next"]();
      let x_43;
      let x_44;
      x_44 = RT["poet::macroexpand"](x_42, RT["poet/compiler::host-make-lexical-env-from-module"](x_31, x_32));
      let x_45;
      x_45 = RT["poet/compiler/linearizer::linearize"](x_44);
      let x_46;
      x_46 = RT["poet/compiler/emitter::emit-string"](x_45);
      x_43 = x_36["push"](x_46);
      x_40 = x_37["push"](x_43);
    };
    let x_47;
    x_47 = RT["poet::str"]("return function(RT) {", x_36["join"](""), "}");
    let x_48;
    x_48 = RT["poet::new"](Function, x_47);
    let x_49;
    x_49 = x_48();
    return x_49(x_32);
  });
})(RT);// begin poet/compiler/linearizer
(function init(RT) {
RT.__import('poet/compiler/linearizer', 'poet', null);
if (RT.__modules) { RT.__modules['poet/compiler/linearizer'].ready = true; }

  RT.__def("poet/compiler/linearizer::LocalEnv", RT["poet::make-struct-constructor"](RT["poet::sym"]("LocalEnv"), [RT["poet::sym"]("bindings"), RT["poet::sym"]("parent")]));
  RT.__def("poet/compiler/linearizer::next-gensym-id", 1);
  RT.__def("poet/compiler/linearizer::gensym", function() {
    let x_1;
    x_1 = RT["poet::str"]("x_", RT["poet/compiler/linearizer::next-gensym-id"]);
    RT["poet/compiler/linearizer::next-gensym-id"] = RT["poet::inc"](RT["poet/compiler/linearizer::next-gensym-id"]);
    return x_1;
  });
  RT.__def("poet/compiler/linearizer::reset-gensyms", function() {
    RT["poet/compiler/linearizer::next-gensym-id"] = 1;
    return RT["poet/compiler/linearizer::next-gensym-id"];
  });
  RT.__def("poet/compiler/linearizer::gen-local", function(x_2) {
    let x_3;
    x_3 = RT["poet/compiler/linearizer::gensym"]();
    x_2["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_3]]);
    return [RT["poet::keyword"]("local"), x_3];
  });
  RT.__def("poet/compiler/linearizer::top-level?", function(x_4) {
    return RT["poet::nil?"](x_4["parent"]);
  });
  RT.__def("poet/compiler/linearizer::make-env", function() {
    return RT["poet/compiler/linearizer::LocalEnv"](RT["poet::new"](Map), null);
  });
  RT.__def("poet/compiler/linearizer::extend-env", function(x_5) {
    return RT["poet/compiler/linearizer::LocalEnv"](RT["poet::new"](Map), x_5);
  });
  RT.__def("poet/compiler/linearizer::bind-local", function(x_6, x_7, x_8, x_9) {
    let x_10;
    x_10 = RT["poet/compiler/linearizer::gensym"]();
    x_8["bindings"]["set"](x_6["name"], x_10);
    if (RT.__truthy(x_9)) {
      x_7["push"]([RT["poet::keyword"]("let"), [RT["poet::keyword"]("local"), x_10]]);
    } else {
    };
    return [RT["poet::keyword"]("local"), x_10];
  });
  RT.__def("poet/compiler/linearizer::resolve", function(x_11, x_12) {
    if (RT.__truthy(x_11["name"]["includes"]("::"))) {
      let x_13;
      x_13 = x_11["name"];
      return [RT["poet::keyword"]("global"), x_13];
    } else {
      if (RT.__truthy(RT["poet::not"](x_12))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unable to resolve symbol: ", x_11));
      } else {
        if (RT.__truthy(x_12["bindings"]["has"](x_11["name"]))) {
          let x_14;
          x_14 = x_12["bindings"]["get"](x_11["name"]);
          return [RT["poet::keyword"]("local"), x_14];
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return RT["poet/compiler/linearizer::resolve"](x_11, x_12["parent"]);
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::make-var-tracer", function(x_15) {
    return function(x_16) {
      return [RT["poet::keyword"]("set"), x_15, x_16];
    };
  });
  RT.__def("poet/compiler/linearizer::make-def-tracer", function(x_17) {
    return function(x_18) {
      return [RT["poet::keyword"]("def"), x_17, x_18];
    };
  });
  RT.__def("poet/compiler/linearizer::make-prop-tracer", function(x_19, x_20) {
    return function(x_21) {
      let x_22;
      x_22 = [RT["poet::keyword"]("prop"), x_19, x_20];
      return [RT["poet::keyword"]("set"), x_22, x_21];
    };
  });
  RT.__def("poet/compiler/linearizer::return-tracer", function(x_23) {
    return [RT["poet::keyword"]("return"), x_23];
  });
  RT.__def("poet/compiler/linearizer::throw-tracer", function(x_24) {
    return [RT["poet::keyword"]("throw"), x_24];
  });
  RT.__def("poet/compiler/linearizer::nop-tracer", function(x_25) {
    return x_25;
  });
  RT.__def("poet/compiler/linearizer::has-side-effects?", function(x_26) {
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_26)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("break"), x_26[0]))) {
        return true;
      } else {
        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("loop"), x_26[0]))) {
          return true;
        } else {
          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("def"), x_26[0]))) {
            return true;
          } else {
            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_26[0]))) {
              return true;
            } else {
              if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("return"), x_26[0]))) {
                return true;
              } else {
                if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set"), x_26[0]))) {
                  return true;
                } else {
                  if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("set-prop"), x_26[0]))) {
                    return true;
                  } else {
                    if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("call"), x_26[0]))) {
                      return true;
                    } else {
                      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("try"), x_26[0]))) {
                        return true;
                      } else {
                        if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("throw"), x_26[0]))) {
                          return true;
                        } else {
                          if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("while"), x_26[0]))) {
                            return true;
                          } else {
                            if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("if"), x_26[0]))) {
                              return true;
                            } else {
                              if (RT.__truthy(RT["poet::keyword"]("else"))) {
                                return false;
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
  });
  RT.__def("poet/compiler/linearizer::write!", function(x_27, x_28) {
    if (RT.__truthy(RT["poet/compiler/linearizer::has-side-effects?"](x_28))) {
      return x_27["push"](x_28);
    } else {
      return null;
    };
  });
  RT.__def("poet/compiler/linearizer::lit?", function(x_29) {
    let x_30;
    x_30 = RT["poet::keyword?"](x_29);
    if (RT.__truthy(x_30)) {
      return x_30;
    } else {
      let x_31;
      x_31 = RT["poet::string?"](x_29);
      if (RT.__truthy(x_31)) {
        return x_31;
      } else {
        let x_32;
        x_32 = RT["poet::number?"](x_29);
        if (RT.__truthy(x_32)) {
          return x_32;
        } else {
          let x_33;
          x_33 = RT["poet::bool?"](x_29);
          if (RT.__truthy(x_33)) {
            return x_33;
          } else {
            let x_34;
            x_34 = RT["poet::nil?"](x_29);
            if (RT.__truthy(x_34)) {
              return x_34;
            } else {
              return RT["poet::void?"](x_29);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize", function(x_35) {
    let x_36;
    x_36 = [];
    RT["poet/compiler/linearizer::linearize*"](x_35, x_36, RT["poet/compiler/linearizer::nop-tracer"], RT["poet/compiler/linearizer::make-env"]());
    return x_36;
  });
  RT.__def("poet/compiler/linearizer::linearize*", function(x_37, x_38, x_39, x_40) {
    if (RT.__truthy(RT["poet::array?"](x_37))) {
      return RT["poet/compiler/linearizer::linearize-array"](x_37, x_38, x_39, x_40);
    } else {
      if (RT.__truthy(RT["poet::list?"](x_37))) {
        return RT["poet/compiler/linearizer::linearize-list"](x_37, x_38, x_39, x_40);
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_37))) {
          return RT["poet/compiler/linearizer::linearize-sym"](x_37, x_38, x_39, x_40);
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            return RT["poet/compiler/linearizer::linearize-literal"](x_37, x_38, x_39, x_40);
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr", function(x_41, x_42, x_43) {
    if (RT.__truthy(RT["poet::sym?"](x_41))) {
      return RT["poet/compiler/linearizer::resolve"](x_41, x_43);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_41))) {
        let x_44;
        x_44 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_45;
        let x_46;
        let x_47;
        x_47 = x_41["name"];
        x_46 = [RT["poet::keyword"]("lit"), x_47];
        x_45 = [x_46];
        return [RT["poet::keyword"]("call"), x_44, x_45];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_41))) {
          return [RT["poet::keyword"]("lit"), x_41];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_41))) {
            let x_48;
            let x_49;
            x_49 = function(x_50) {
              return RT["poet/compiler/linearizer::linearize-expr"](x_50, x_42, x_43);
            };
            x_48 = x_41["map"](x_49);
            return [RT["poet::keyword"]("array"), x_48];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_41))) {
              return RT["poet/compiler/linearizer::linearize-expr-list"](x_41, x_42, x_43);
            } else {
              if (RT.__truthy(RT["poet::keyword"]("else"))) {
                throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in linearize-expr on ", x_41));
              } else {
                if (RT.__truthy(RT["poet::keyword"]("else"))) {
                  return RT["poet/compiler/linearizer::linearize-expr-list"](x_41, x_42, x_43);
                } else {
                  return null;
                };
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-exprs", function(x_51, x_52, x_53) {
    let x_54;
    x_54 = [];
    let x_55;
    x_55 = x_51[Symbol["iterator"]]();
    let x_56;
    x_56 = x_55["next"]();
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
      x_59 = x_56["value"];
      x_56 = x_55["next"]();
      x_57 = x_54["push"](RT["poet/compiler/linearizer::linearize-expr"](x_59, x_52, x_53));
    };
    return x_54;
  });
  RT.__def("poet/compiler/linearizer::linearize-quote-expr", function(x_60, x_61, x_62) {
    if (RT.__truthy(RT["poet::sym?"](x_60))) {
      let x_63;
      x_63 = [RT["poet::keyword"]("global"), "poet::sym"];
      let x_64;
      let x_65;
      let x_66;
      x_66 = x_60["name"];
      x_65 = [RT["poet::keyword"]("lit"), x_66];
      x_64 = [x_65];
      return [RT["poet::keyword"]("call"), x_63, x_64];
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_60))) {
        let x_67;
        x_67 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_68;
        let x_69;
        let x_70;
        x_70 = x_60["name"];
        x_69 = [RT["poet::keyword"]("lit"), x_70];
        x_68 = [x_69];
        return [RT["poet::keyword"]("call"), x_67, x_68];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_60))) {
          return [RT["poet::keyword"]("lit"), x_60];
        } else {
          if (RT.__truthy(RT["poet::array?"](x_60))) {
            let x_71;
            let x_72;
            x_72 = [];
            let x_73;
            x_73 = x_60[Symbol["iterator"]]();
            let x_74;
            x_74 = x_73["next"]();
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
              x_77 = x_74["value"];
              x_74 = x_73["next"]();
              x_75 = x_72["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_77, x_61, x_62));
            };
            x_71 = x_72;
            return [RT["poet::keyword"]("array"), x_71];
          } else {
            if (RT.__truthy(RT["poet::list?"](x_60))) {
              let x_78;
              x_78 = [RT["poet::keyword"]("global"), "poet::list"];
              let x_79;
              let x_80;
              x_80 = [];
              let x_81;
              x_81 = x_60[Symbol["iterator"]]();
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
                x_83 = x_80["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_85, x_61, x_62));
              };
              x_79 = x_80;
              return [RT["poet::keyword"]("call"), x_78, x_79];
            } else {
              if (RT.__truthy(RT["poet::keyword"]("else"))) {
                throw RT["poet::new"](Error, RT["poet::str"]("unquotable form: ", x_60));
              } else {
                return null;
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-expr-list", function(x_86, x_87, x_88) {
    let x_89;
    x_89 = RT["poet::apply"](RT["poet::array"], x_86);
    let x_90;
    x_90 = x_89[0];
    if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$throw")))) {
      return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
    } else {
      if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$let")))) {
        return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
      } else {
        if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$set!")))) {
          return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
        } else {
          if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$def")))) {
            return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
          } else {
            if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$do")))) {
              return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
            } else {
              if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$set-property!")))) {
                return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
              } else {
                if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$fn")))) {
                  return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
                } else {
                  if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$if")))) {
                    return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$while")))) {
                      return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$quote")))) {
                        return RT["poet/compiler/linearizer::linearize-quote-expr"](x_89[1], x_87, x_88);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$try")))) {
                          return RT["poet/compiler/linearizer::linearize-name"](x_86, x_87, x_88);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$get-property")))) {
                            let x_91;
                            let x_92;
                            x_92 = function(x_93) {
                              return RT["poet/compiler/linearizer::linearize-expr"](x_93, x_87, x_88);
                            };
                            x_91 = x_89["slice"](1)["map"](x_92);
                            let x_94;
                            x_94 = x_91[0];
                            let x_95;
                            x_95 = x_91[1];
                            return [RT["poet::keyword"]("prop"), x_94, x_95];
                          } else {
                            if (RT.__truthy(RT["poet::="](x_90, RT["poet::sym"]("poet::$$invoke")))) {
                              let x_96;
                              let x_97;
                              x_97 = function(x_98) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_98, x_87, x_88);
                              };
                              x_96 = x_89["slice"](1)["map"](x_97);
                              let x_99;
                              let x_100;
                              x_100 = x_96[0];
                              let x_101;
                              x_101 = x_96[1];
                              x_99 = [RT["poet::keyword"]("prop"), x_100, x_101];
                              let x_102;
                              x_102 = x_96["slice"](2);
                              return [RT["poet::keyword"]("call"), x_99, x_102];
                            } else {
                              let x_103;
                              let x_104;
                              x_104 = function(x_105) {
                                return RT["poet/compiler/linearizer::linearize-expr"](x_105, x_87, x_88);
                              };
                              x_103 = x_89["map"](x_104);
                              let x_106;
                              x_106 = x_103[0];
                              let x_107;
                              x_107 = x_103["slice"](1);
                              return [RT["poet::keyword"]("call"), x_106, x_107];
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
  RT.__def("poet/compiler/linearizer::linearize-name", function(x_108, x_109, x_110) {
    if (RT.__truthy(RT["poet::sym?"](x_108))) {
      return RT["poet/compiler/linearizer::resolve"](x_108, x_110);
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_108))) {
        let x_111;
        x_111 = [RT["poet::keyword"]("global"), "poet::keyword"];
        let x_112;
        let x_113;
        let x_114;
        x_114 = x_108["name"];
        x_113 = [RT["poet::keyword"]("lit"), x_114];
        x_112 = [x_113];
        return [RT["poet::keyword"]("call"), x_111, x_112];
      } else {
        if (RT.__truthy(RT["poet/compiler/linearizer::lit?"](x_108))) {
          return [RT["poet::keyword"]("lit"), x_108];
        } else {
          if (RT.__truthy(RT["poet::keyword"]("else"))) {
            let x_115;
            x_115 = RT["poet/compiler/linearizer::gen-local"](x_109);
            let x_116;
            x_116 = RT["poet/compiler/linearizer::make-var-tracer"](x_115);
            RT["poet/compiler/linearizer::linearize*"](x_108, x_109, x_116, x_110);
            return x_115;
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-names", function(x_117, x_118, x_119) {
    let x_120;
    x_120 = [];
    let x_121;
    x_121 = x_117[Symbol["iterator"]]();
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
      x_123 = x_120["push"](RT["poet/compiler/linearizer::linearize-name"](x_125, x_118, x_119));
    };
    return x_120;
  });
  RT.__def("poet/compiler/linearizer::linearize-literal", function(x_126, x_127, x_128, x_129) {
    if (RT.__truthy(RT["poet::keyword?"](x_126))) {
      return RT["poet/compiler/linearizer::write!"](x_127, x_128([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_126["name"]]]]));
    } else {
      return RT["poet/compiler/linearizer::write!"](x_127, x_128([RT["poet::keyword"]("lit"), x_126]));
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-array", function(x_130, x_131, x_132, x_133) {
    return RT["poet/compiler/linearizer::write!"](x_131, x_132([RT["poet::keyword"]("array"), RT["poet/compiler/linearizer::linearize-names"](x_130, x_131, x_133)]));
  });
  RT.__def("poet/compiler/linearizer::linearize-sym", function(x_134, x_135, x_136, x_137) {
    return RT["poet/compiler/linearizer::write!"](x_135, x_136(RT["poet/compiler/linearizer::resolve"](x_134, x_137)));
  });
  RT.__def("poet/compiler/linearizer::linearize-list", function(x_138, x_139, x_140, x_141) {
    let x_142;
    x_142 = RT["poet::apply"](RT["poet::array"], x_138);
    let x_143;
    x_143 = x_142[0];
    if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$let")))) {
      return RT["poet/compiler/linearizer::linearize-let"](x_142, x_139, x_140, x_141);
    } else {
      if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$set!")))) {
        return RT["poet/compiler/linearizer::linearize-set"](x_142, x_139, x_140, x_141);
      } else {
        if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$def")))) {
          return RT["poet/compiler/linearizer::linearize-def"](x_142, x_139, x_140, x_141);
        } else {
          if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$do")))) {
            return RT["poet/compiler/linearizer::linearize-body"](x_142["slice"](1), x_139, x_140, x_141);
          } else {
            if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$set-property!")))) {
              return RT["poet/compiler/linearizer::linearize-set-property"](x_142, x_139, x_140, x_141);
            } else {
              if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$invoke")))) {
                return RT["poet/compiler/linearizer::linearize-invoke"](x_142, x_139, x_140, x_141);
              } else {
                if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$get-property")))) {
                  return RT["poet/compiler/linearizer::linearize-get-property"](x_142, x_139, x_140, x_141);
                } else {
                  if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$fn")))) {
                    return RT["poet/compiler/linearizer::linearize-fn"](x_142, x_139, x_140, x_141);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$if")))) {
                      return RT["poet/compiler/linearizer::linearize-if"](x_142, x_139, x_140, x_141);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$while")))) {
                        return RT["poet/compiler/linearizer::linearize-while"](x_142, x_139, x_140, x_141);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$quote")))) {
                          return RT["poet/compiler/linearizer::linearize-quote"](x_142, x_139, x_140, x_141);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$try")))) {
                            return RT["poet/compiler/linearizer::linearize-try"](x_142, x_139, x_140, x_141);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_143, RT["poet::sym"]("poet::$$throw")))) {
                              return RT["poet/compiler/linearizer::linearize-throw"](x_142, x_139, x_140, x_141);
                            } else {
                              return RT["poet/compiler/linearizer::linearize-call"](x_142, x_139, x_140, x_141);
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
  RT.__def("poet/compiler/linearizer::linearize-throw", function(x_144, x_145, x_146, x_147) {
    let x_148;
    x_148 = RT["poet/compiler/linearizer::linearize-expr"](x_144[1], x_145, x_147);
    return RT["poet/compiler/linearizer::write!"](x_145, [RT["poet::keyword"]("throw"), x_148]);
  });
  RT.__def("poet/compiler/linearizer::linearize-set", function(x_149, x_150, x_151, x_152) {
    let x_153;
    x_153 = x_149[1];
    let x_154;
    x_154 = x_149[2];
    RT["poet/compiler/linearizer::linearize*"](x_154, x_150, RT["poet/compiler/linearizer::make-var-tracer"](RT["poet/compiler/linearizer::resolve"](x_153, x_152)), x_152);
    return RT["poet/compiler/linearizer::linearize*"](x_153, x_150, x_151, x_152);
  });
  RT.__def("poet/compiler/linearizer::linearize-let", function(x_155, x_156, x_157, x_158) {
    let x_159;
    x_159 = RT["poet/compiler/linearizer::extend-env"](x_158);
    let x_160;
    x_160 = x_155[1][0];
    let x_161;
    x_161 = x_155[1][1];
    let x_162;
    x_162 = x_155["slice"](2);
    let x_163;
    x_163 = RT["poet/compiler/linearizer::bind-local"](x_160, x_156, x_159, true);
    RT["poet/compiler/linearizer::linearize*"](x_161, x_156, RT["poet/compiler/linearizer::make-var-tracer"](x_163), x_158);
    return RT["poet/compiler/linearizer::linearize-body"](x_162, x_156, x_157, x_159);
  });
  RT.__def("poet/compiler/linearizer::linearize-body", function(x_164, x_165, x_166, x_167) {
    let x_168;
    x_168 = function(x_169, x_170) {
      let x_171;
      if (RT.__truthy(RT["poet::="](x_170, RT["poet::dec"](x_164["length"])))) {
        x_171 = x_166;
      } else {
        x_171 = RT["poet/compiler/linearizer::nop-tracer"];
      };
      return RT["poet/compiler/linearizer::linearize*"](x_169, x_165, x_171, x_167);
    };
    return x_164["forEach"](x_168);
  });
  RT.__def("poet/compiler/linearizer::linearize-set-property", function(x_172, x_173, x_174, x_175) {
    let x_176;
    x_176 = RT["poet/compiler/linearizer::linearize-expr"](x_172[1], x_173, x_175);
    let x_177;
    x_177 = RT["poet/compiler/linearizer::linearize-expr"](x_172[2], x_173, x_175);
    RT["poet/compiler/linearizer::linearize*"](x_172[3], x_173, RT["poet/compiler/linearizer::make-prop-tracer"](x_176, x_177), x_175);
    return RT["poet/compiler/linearizer::write!"](x_173, x_174([RT["poet::keyword"]("prop"), x_176, x_177]));
  });
  RT.__def("poet/compiler/linearizer::linearize-get-property", function(x_178, x_179, x_180, x_181) {
    let x_182;
    x_182 = RT["poet/compiler/linearizer::linearize-expr"](x_178[1], x_179, x_181);
    let x_183;
    x_183 = RT["poet/compiler/linearizer::linearize-expr"](x_178[2], x_179, x_181);
    return RT["poet/compiler/linearizer::write!"](x_179, x_180([RT["poet::keyword"]("prop"), x_182, x_183]));
  });
  RT.__def("poet/compiler/linearizer::linearize-if", function(x_184, x_185, x_186, x_187) {
    let x_188;
    x_188 = x_184[1];
    let x_189;
    x_189 = x_184[2];
    let x_190;
    x_190 = x_184[3];
    let x_191;
    x_191 = RT["poet/compiler/linearizer::linearize-expr"](x_188, x_185, x_187);
    let x_192;
    x_192 = [];
    let x_193;
    x_193 = [];
    RT["poet/compiler/linearizer::linearize*"](x_189, x_192, x_186, x_187);
    RT["poet/compiler/linearizer::linearize*"](x_190, x_193, x_186, x_187);
    return RT["poet/compiler/linearizer::write!"](x_185, [RT["poet::keyword"]("if"), x_191, x_192, x_193]);
  });
  RT.__def("poet/compiler/linearizer::linearize-fn", function(x_194, x_195, x_196, x_197) {
    let x_198;
    x_198 = RT["poet/compiler/linearizer::extend-env"](x_197);
    let x_199;
    x_199 = x_194[1];
    let x_200;
    x_200 = x_194[2];
    let x_201;
    x_201 = x_194["slice"](3);
    let x_202;
    x_202 = [];
    let x_203;
    let x_204;
    x_204 = function(x_205) {
      return RT["poet/compiler/linearizer::bind-local"](x_205, null, x_198, false);
    };
    x_203 = x_199["map"](x_204);
    let x_206;
    if (RT.__truthy(x_200)) {
      x_206 = RT["poet/compiler/linearizer::bind-local"](x_200, null, x_198, false);
    } else {
      x_206 = null;
    };
    RT["poet/compiler/linearizer::linearize-body"](x_201, x_202, RT["poet/compiler/linearizer::return-tracer"], x_198);
    return RT["poet/compiler/linearizer::write!"](x_195, x_196([RT["poet::keyword"]("fn"), x_203, x_206, x_202]));
  });
  RT.__def("poet/compiler/linearizer::linearize-while", function(x_207, x_208, x_209, x_210) {
    let x_211;
    x_211 = RT["poet/compiler/linearizer::gen-local"](x_208);
    let x_212;
    x_212 = [];
    let x_213;
    x_213 = [];
    let x_214;
    x_214 = x_207[1];
    let x_215;
    x_215 = x_207["slice"](2);
    let x_216;
    x_216 = RT["poet/compiler/linearizer::linearize-name"](x_214, x_212, x_210);
    RT["poet/compiler/linearizer::linearize-body"](x_215, x_213, RT["poet/compiler/linearizer::make-var-tracer"](x_211), x_210);
    let x_217;
    x_217 = x_212["concat"]([[RT["poet::keyword"]("if"), x_216, [[RT["poet::keyword"]("nop")]], [[RT["poet::keyword"]("break")]]]], x_213);
    let x_218;
    x_218 = [RT["poet::keyword"]("loop"), x_217];
    RT["poet/compiler/linearizer::write!"](x_208, x_218);
    return RT["poet/compiler/linearizer::write!"](x_208, x_209(x_211));
  });
  RT.__def("poet/compiler/linearizer::linearize-call", function(x_219, x_220, x_221, x_222) {
    let x_223;
    x_223 = RT["poet/compiler/linearizer::linearize-exprs"](x_219, x_220, x_222);
    let x_224;
    let x_225;
    x_225 = x_223[0];
    let x_226;
    x_226 = x_223["slice"](1);
    x_224 = [RT["poet::keyword"]("call"), x_225, x_226];
    return RT["poet/compiler/linearizer::write!"](x_220, x_221(x_224));
  });
  RT.__def("poet/compiler/linearizer::linearize-invoke", function(x_227, x_228, x_229, x_230) {
    let x_231;
    x_231 = RT["poet/compiler/linearizer::linearize-exprs"](x_227["slice"](1), x_228, x_230);
    let x_232;
    let x_233;
    let x_234;
    x_234 = x_231[0];
    let x_235;
    x_235 = x_231[1];
    x_233 = [RT["poet::keyword"]("prop"), x_234, x_235];
    let x_236;
    x_236 = x_231["slice"](2);
    x_232 = [RT["poet::keyword"]("call"), x_233, x_236];
    return RT["poet/compiler/linearizer::write!"](x_228, x_229(x_232));
  });
  RT.__def("poet/compiler/linearizer::linearize-def", function(x_237, x_238, x_239, x_240) {
    let x_241;
    x_241 = x_237[1];
    let x_242;
    x_242 = x_237[2];
    let x_243;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_240))) {
      let x_244;
      x_244 = x_241["name"];
      x_243 = [RT["poet::keyword"]("global"), x_244];
    } else {
      x_243 = RT["poet/compiler/linearizer::bind-local"](x_241, x_238, x_240, true);
    };
    let x_245;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_240))) {
      x_245 = RT["poet/compiler/linearizer::make-def-tracer"](x_243);
    } else {
      x_245 = RT["poet/compiler/linearizer::make-var-tracer"](x_243);
    };
    RT["poet/compiler/linearizer::linearize*"](x_242, x_238, x_245, x_240);
    return RT["poet/compiler/linearizer::write!"](x_238, x_239(x_243));
  });
  RT.__def("poet/compiler/linearizer::linearize-quote", function(x_246, x_247, x_248, x_249) {
    if (RT.__truthy(RT["poet::array?"](x_246[1]))) {
      let x_250;
      let x_251;
      x_251 = [];
      let x_252;
      x_252 = x_246[1][Symbol["iterator"]]();
      let x_253;
      x_253 = x_252["next"]();
      let x_254;
      for (;;) {
        let x_255;
        x_255 = RT["poet::not"](x_253["done"]);
        if (RT.__truthy(x_255)) {
          ;
        } else {
          break;
        };
        let x_256;
        x_256 = x_253["value"];
        x_253 = x_252["next"]();
        x_254 = x_251["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_256), x_247, x_249));
      };
      x_250 = x_251;
      return RT["poet/compiler/linearizer::write!"](x_247, x_248([RT["poet::keyword"]("array"), x_250]));
    } else {
      if (RT.__truthy(RT["poet::list?"](x_246[1]))) {
        let x_257;
        let x_258;
        x_258 = [];
        let x_259;
        x_259 = x_246[1][Symbol["iterator"]]();
        let x_260;
        x_260 = x_259["next"]();
        let x_261;
        for (;;) {
          let x_262;
          x_262 = RT["poet::not"](x_260["done"]);
          if (RT.__truthy(x_262)) {
            ;
          } else {
            break;
          };
          let x_263;
          x_263 = x_260["value"];
          x_260 = x_259["next"]();
          x_261 = x_258["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_263), x_247, x_249));
        };
        x_257 = x_258;
        return RT["poet/compiler/linearizer::write!"](x_247, x_248([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::list"], x_257]));
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_246[1]))) {
          return RT["poet/compiler/linearizer::write!"](x_247, x_248([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_246[1]["name"]]]]));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_246[1]))) {
            return RT["poet/compiler/linearizer::write!"](x_247, x_248([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::sym"], [[RT["poet::keyword"]("lit"), x_246[1]["name"]]]]));
          } else {
            if (RT.__truthy(RT["poet::keyword"]("else"))) {
              return RT["poet/compiler/linearizer::linearize*"](x_246[1], x_247, x_248, x_249);
            } else {
              return null;
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-try", function(x_264, x_265, x_266, x_267) {
    let x_268;
    x_268 = x_264[1];
    let x_269;
    x_269 = x_264[2];
    let x_270;
    x_270 = x_264[3];
    let x_271;
    x_271 = x_264[4];
    let x_272;
    x_272 = [];
    let x_273;
    x_273 = [];
    let x_274;
    x_274 = [];
    let x_275;
    x_275 = null;
    RT["poet/compiler/linearizer::linearize*"](x_268, x_272, x_266, x_267);
    if (RT.__truthy(x_269)) {
      let x_276;
      x_276 = RT["poet/compiler/linearizer::extend-env"](x_267);
      x_275 = RT["poet/compiler/linearizer::bind-local"](x_269, null, x_276, false);
      RT["poet/compiler/linearizer::linearize*"](x_270, x_273, x_266, x_276);
    } else {
    };
    if (RT.__truthy(x_271)) {
      RT["poet/compiler/linearizer::linearize*"](x_271, x_274, RT["poet/compiler/linearizer::nop-tracer"], x_267);
    } else {
    };
    return RT["poet/compiler/linearizer::write!"](x_265, [RT["poet::keyword"]("try"), x_272, x_275, x_273, x_274]);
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
                            if (RT.__truthy(RT["poet::keyword"]("else"))) {
                              return RT["poet::pr"](x_22[1]);
                            } else {
                              return null;
                            };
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
})(RT);
}