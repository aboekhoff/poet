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
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defmacro*"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?form:sym?"), RT["poet::sym"]("?hygiene-tag:sym?"), RT["poet::sym"]("?calling-env:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$defmacro"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("macro-module-name")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?form"), RT["poet::sym"]("?hygiene-tag"), RT["poet::sym"]("?calling-env")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("raw"), RT["poet::sym"]("calling-env")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("env"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-lexical-env-from-module"), RT["poet::sym"]("macro-module-name"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tag"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::make-tag"), RT["poet::sym"]("env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("tagged"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("raw"), RT["poet::sym"]("tag"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformed"), RT["poet::list"](RT["poet::sym"]("transformer"), RT["poet::sym"]("tagged"), RT["poet::sym"]("tag"), RT["poet::sym"]("calling-env"))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("retagged"), RT["poet::list"](RT["poet::sym"]("poet/expander/env::apply-tag"), RT["poet::sym"]("transformed"), RT["poet::sym"]("tag"))), RT["poet::sym"]("retagged"))))]);
  };
  RT["__defmacro"]("poet::defmacro*", x_2);
  let x_3;
  x_3 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defmacro"), RT["poet::sym"]("?name:sym?"), [RT["poet::sym"]("?forms"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("defmacro*"), RT["poet::sym"]("?name"), [RT["poet::sym"]("raw-forms"), RT["poet::sym"]("_tag"), RT["poet::sym"]("_env")], RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?forms"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("apply"), RT["poet::sym"]("transformer"), RT["poet::list"](RT["poet::sym"]("rest"), RT["poet::sym"]("raw-forms"))))]);
  };
  RT["__defmacro"]("poet::defmacro", x_3);
  let x_4;
  x_4 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("$$quote"), RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quote", x_4);
  let x_5;
  x_5 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else")), RT["poet::list"](RT["poet::sym"]("$$if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?else"))]);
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
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("let"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?val")], RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::let", x_8);
  let x_9;
  x_9 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], null, RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::fn", x_9);
  let x_10;
  x_10 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?rest:sym?")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], RT["poet::sym"]("?rest"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::sym"]("?xs:sym?"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$fn"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")], null, RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::fn*", x_10);
  let x_11;
  x_11 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$while"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::while", x_11);
  let x_12;
  x_12 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("...")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?params"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::list"](RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?params:sym?"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam:sym?")), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn*"), [RT["poet::sym"]("?params"), RT["poet::sym"]("..."), RT["poet::keyword"](""), RT["poet::sym"]("?restparam")], RT["poet::sym"]("?body"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name:sym?")), RT["poet::list"](RT["poet::sym"]("$$def"), RT["poet::sym"]("?name"), (void 0))]);
  };
  RT["__defmacro"]("poet::def", x_12);
  let x_13;
  x_13 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?prop")), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), [RT["poet::sym"]("?args"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"]("$$invoke"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?method"), RT["poet::sym"]("?args"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::.", x_13);
  let x_14;
  x_14 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"]("$$get-property"), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"](".."), RT["poet::list"](RT["poet::sym"](".."), RT["poet::sym"]("?obj"), RT["poet::sym"]("?key")), RT["poet::sym"]("?more"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::..", x_14);
  let x_15;
  x_15 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("$$set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?loc"), RT["poet::sym"]("?val")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::set!", x_15);
  let x_16;
  x_16 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("_"), null, RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("try"), RT["poet::sym"]("?expr"), RT["poet::keyword"]("catch"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::keyword"]("finally"), RT["poet::sym"]("?finally-expr")), RT["poet::list"](RT["poet::sym"]("$$try"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?err"), RT["poet::sym"]("?err-expr"), RT["poet::sym"]("?finally-expr"))]);
  };
  RT["__defmacro"]("poet::try", x_16);
  let x_17;
  x_17 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("throw!"), RT["poet::sym"]("err")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::sym"]("err"))]);
  };
  RT["__defmacro"]("poet::throw!", x_17);
  let x_18;
  x_18 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("$$throw"), RT["poet::list"](RT["poet::sym"]("new"), RT["poet::sym"]("js::Error"), RT["poet::sym"]("?msg")))]);
  };
  RT["__defmacro"]("poet::panic!", x_18);
  let x_19;
  x_19 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("cond")), null, RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::keyword"]("else"), RT["poet::sym"]("?expr")), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), null), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("cond"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::cond", x_19);
  let x_20;
  x_20 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case"), RT["poet::sym"]("?expr"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?expr")], RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("tmp"), RT["poet::sym"]("clauses"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case", x_20);
  let x_21;
  x_21 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr")), null, RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?default")), RT["poet::sym"]("?default"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test"), RT["poet::sym"]("?then"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::list"](RT["poet::sym"]("="), RT["poet::sym"]("?expr"), RT["poet::sym"]("?test")), RT["poet::sym"]("?then"), RT["poet::list"](RT["poet::sym"]("case*"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::case*", x_21);
  let x_22;
  x_22 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("or")), false, RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("or"), RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))))]);
  };
  RT["__defmacro"]("poet::or", x_22);
  let x_23;
  x_23 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("and")), true, RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?x"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("tmp"), RT["poet::sym"]("?x")], RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("tmp"), RT["poet::list"](RT["poet::sym"]("and"), RT["poet::sym"]("?xs"), RT["poet::sym"]("...")), RT["poet::sym"]("tmp")))]);
  };
  RT["__defmacro"]("poet::and", x_23);
  let x_24;
  x_24 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("?test"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), null)]);
  };
  RT["__defmacro"]("poet::when", x_24);
  let x_25;
  x_25 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?test"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("when"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("?test")), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))]);
  };
  RT["__defmacro"]("poet::when-not", x_25);
  RT.__def("poet::inc", function(x_26) {
    return RT["poet::+"](x_26, 1);
  });
  RT.__def("poet::dec", function(x_27) {
    return RT["poet::-"](x_27, 1);
  });
  let x_28;
  x_28 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inc!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("inc"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::inc!", x_28);
  let x_29;
  x_29 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("dec!"), RT["poet::sym"]("x")), RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("x"), RT["poet::list"](RT["poet::sym"]("dec"), RT["poet::sym"]("x")))]);
  };
  RT["__defmacro"]("poet::dec!", x_29);
  RT.__def("poet::*release-build*", false);
  let x_30;
  x_30 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("assert"), RT["poet::sym"]("?expr"), RT["poet::sym"]("?msg")), RT["poet::list"](RT["poet::sym"]("if"), RT["poet::sym"]("*release-build*"), null, RT["poet::list"](RT["poet::sym"]("when-not"), RT["poet::sym"]("?expr"), RT["poet::list"](RT["poet::sym"]("panic!"), RT["poet::sym"]("?msg"))))]);
  };
  RT["__defmacro"]("poet::assert!", x_30);
  let x_31;
  x_31 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("for"), [], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("out"), [], RT["poet::sym"]("iter"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::sym"]("?coll"), RT["poet::sym"]("js::Symbol.iterator"), []), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))], RT["poet::list"](RT["poet::sym"]("while"), RT["poet::list"](RT["poet::sym"]("not"), RT["poet::sym"]("cur.done")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("?var"), RT["poet::sym"]("cur.value")], RT["poet::list"](RT["poet::sym"]("set!"), RT["poet::sym"]("cur"), RT["poet::list"](RT["poet::sym"](".next"), RT["poet::sym"]("iter"))), RT["poet::list"](RT["poet::sym"](".push"), RT["poet::sym"]("out"), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::sym"]("?body"), RT["poet::sym"]("..."))))), RT["poet::sym"]("out")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll"), RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?var"), RT["poet::sym"]("?coll")], RT["poet::list"](RT["poet::sym"]("for"), [RT["poet::sym"]("?more"), RT["poet::sym"]("...")], RT["poet::sym"]("?body"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::for", x_31);
  let x_32;
  x_32 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("inspect-form"), RT["poet::sym"]("?form")), RT["poet::list"](RT["poet::sym"]("let"), [RT["poet::sym"]("quoted"), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?form")), RT["poet::sym"]("value"), RT["poet::sym"]("?form")], RT["poet::list"](RT["poet::sym"]("print"), "[inspect-form] "), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[92m"), RT["poet::list"](RT["poet::sym"]("pr"), RT["poet::sym"]("quoted")), RT["poet::list"](RT["poet::sym"]("println"), "\u001b[93m "), RT["poet::list"](RT["poet::sym"]("prn"), RT["poet::sym"]("value")), RT["poet::list"](RT["poet::sym"]("print"), "\u001b[0m"), RT["poet::sym"]("value"))]);
  };
  RT["__defmacro"]("poet::inspect-form", x_32);
  let x_33;
  x_33 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), (void 0))), RT["poet::list"](RT["poet::sym"]("defgeneric"), RT["poet::sym"]("?name"), RT["poet::sym"]("?default-impl")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("make-generic-fn*"), RT["poet::list"](RT["poet::sym"]("."), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("?name")), "name"), RT["poet::sym"]("?default-impl")))]);
  };
  RT["__defmacro"]("poet::defgeneric", x_33);
  let x_34;
  x_34 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic-fn*"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl"), RT["poet::sym"]("more"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("do"), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("type"), RT["poet::sym"]("impl")), RT["poet::list"](RT["poet::sym"]("extend-generic"), RT["poet::sym"]("gfn"), RT["poet::sym"]("more"), RT["poet::sym"]("...")))]);
  };
  RT["__defmacro"]("poet::extend-generic", x_34);
  RT.__def("poet::-str", function(...x_35) {
    return x_35["join"]("");
  });
  RT.__def("poet::jsfn", function(x_36, x_37) {
    let x_38;
    x_38 = RT["poet::-str"]("return function(", x_36["join"](", "), ") {", x_37, "}");
    let x_39;
    x_39 = Function(x_38);
    return x_39();
  });
  let x_40;
  x_40 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("def-jsfn"), RT["poet::sym"]("?name:sym?"), RT["poet::sym"]("?args"), RT["poet::sym"]("?body")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("jsfn"), RT["poet::sym"]("?args"), RT["poet::list"](RT["poet::sym"](".trim"), RT["poet::sym"]("?body"))))]);
  };
  RT["__defmacro"]("poet::def-jsfn", x_40);
  let x_41;
  x_41 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("quasiquote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::sym"]("?x"))]);
  };
  RT["__defmacro"]("poet::quasiquote", x_41);
  let x_42;
  x_42 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:quasiquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::quasiquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:inc"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote?"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x"))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")])), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?xs"), RT["poet::sym"]("..."))), RT["poet::list"](RT["poet::sym"]("apply"), RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"](".apply"), RT["poet::sym"]("js::Array.prototype.concat"), [], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]))), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x:sym?")), RT["poet::list"](RT["poet::sym"]("quote"), RT["poet::sym"]("?x")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("_"), RT["poet::sym"]("?x")), RT["poet::sym"]("?x")]);
  };
  RT["__defmacro"]("poet::-quasiquote-lvl", x_42);
  let x_43;
  x_43 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq"), RT["poet::sym"]("?n"), [RT["poet::sym"]("?xs"), RT["poet::sym"]("...")]), [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?xs")), RT["poet::sym"]("...")]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq", x_43);
  let x_44;
  x_44 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet", [RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), 0, RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), RT["poet::sym"]("?x"), RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::list"](RT["poet::sym"]("?_:unquote-splicing?"), RT["poet::sym"]("?x"))), [RT["poet::list"](RT["poet::sym"]("list"), RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet::sym"]("poet::unquote-splicing")), RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n:dec"), RT["poet::sym"]("?x")))], RT["poet::list"](RT["poet::sym"]("-quasiquote-seq*"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x")), [RT["poet::list"](RT["poet::sym"]("-quasiquote-lvl"), RT["poet::sym"]("?n"), RT["poet::sym"]("?x"))]]);
  };
  RT["__defmacro"]("poet::-quasiquote-seq*", x_44);
  RT.__def("poet::quasiquote?", function(x_45) {
    return RT["poet::="](x_45, RT["poet::sym"]("poet::quasiquote"));
  });
  RT.__def("poet::unquote?", function(x_46) {
    return RT["poet::="](x_46, RT["poet::sym"]("poet::unquote"));
  });
  RT.__def("poet::unquote-splicing?", function(x_47) {
    return RT["poet::="](x_47, RT["poet::sym"]("poet::unquote-splicing"));
  });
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
  RT.__def("poet::array", function(...x_48) {
    return x_48;
  });
  RT.__def("poet::array?", function(x_49) {
    return RT["poet::instance?"](x_49, Array);
  });
  RT.__def("poet::string?", function(x_50) {
    return RT["poet::=="](RT["poet::typeof"](x_50), "string");
  });
  RT.__def("poet::number?", function(x_51) {
    return RT["poet::=="](RT["poet::typeof"](x_51), "number");
  });
  RT.__def("poet::bool?", function(x_52) {
    return RT["poet::=="](RT["poet::typeof"](x_52), "boolean");
  });
  RT.__def("poet::fn?", function(x_53) {
    return RT["poet::=="](RT["poet::typeof"](x_53), "function");
  });
  RT.__def("poet::nil?", function(x_54) {
    return RT["poet::=="](x_54, null);
  });
  RT.__def("poet::void?", function(x_55) {
    return RT["poet::=="](x_55, (void 0));
  });
  RT.__def("poet::true?", function(x_56) {
    return RT["poet::=="](x_56, true);
  });
  RT.__def("poet::false?", function(x_57) {
    return RT["poet::=="](x_57, false);
  });
  RT.__def("poet::sym", function(x_58) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_58)))) {
        throw RT["poet::new"](Error, "sym name must be a string");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::sym"]))) {
      this["name"] = x_58;
      return RT["poet::this"];
    } else {
      return RT["poet::new"](RT["poet::sym"], x_58);
    };
  });
  RT.__def("poet::sym?", function(x_59) {
    return RT["poet::instance?"](x_59, RT["poet::sym"]);
  });
  RT.__def("poet::-keyword-interns", Object());
  RT.__def("poet::keyword", function(x_60) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_60)))) {
        throw RT["poet::new"](Error, "keyword name must be a string");
      } else {
      };
    };
    if (RT.__truthy(RT["poet::in-object?"](x_60, RT["poet::-keyword-interns"]))) {
      return RT["poet::-keyword-interns"][x_60];
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::instance?"](this, RT["poet::keyword"])))) {
        return RT["poet::new"](RT["poet::keyword"], x_60);
      } else {
        if (RT.__truthy(true)) {
          RT["poet::-keyword-interns"][x_60] = this;
          this["name"] = x_60;
          return this;
        } else {
          return null;
        };
      };
    };
  });
  RT.__def("poet::keyword?", function(x_61) {
    return RT["poet::instance?"](x_61, RT["poet::keyword"]);
  });
  RT.__def("poet::-record-symbol", Symbol("poet-record"));
  RT.__def("poet::-object-symbol", Symbol("poet-object"));
  RT.__def("poet::record", function(...x_62) {
    let x_63;
    x_63 = Object();
    x_63[RT["poet::-record-symbol"]] = true;
    let x_64;
    x_64 = 0;
    let x_65;
    for (;;) {
      let x_66;
      x_66 = RT["poet::<"](x_64, x_62["length"]);
      if (RT.__truthy(x_66)) {
        ;
      } else {
        break;
      };
      let x_67;
      x_67 = RT["poet::->name*"](x_62[x_64]);
      let x_68;
      x_68 = x_62[RT["poet::inc"](x_64)];
      x_64 = RT["poet::+"](x_64, 2);
      x_63[x_67] = x_68;
      x_65 = x_63[x_67];
    };
    Object["freeze"](x_63);
    return x_63;
  });
  RT.__def("poet::object", function(...x_69) {
    let x_70;
    x_70 = Object();
    x_70[RT["poet::-object-symbol"]] = true;
    let x_71;
    x_71 = 0;
    let x_72;
    for (;;) {
      let x_73;
      x_73 = RT["poet::<"](x_71, x_69["length"]);
      if (RT.__truthy(x_73)) {
        ;
      } else {
        break;
      };
      let x_74;
      x_74 = RT["poet::->name*"](x_69[x_71]);
      let x_75;
      x_75 = x_69[RT["poet::inc"](x_71)];
      x_71 = RT["poet::+"](x_71, 2);
      x_70[x_74] = x_75;
      x_72 = x_70[x_74];
    };
    return x_70;
  });
  RT.__def("poet::object?", function(x_76) {
    let x_77;
    x_77 = RT["poet::instance?"](x_76, Object);
    if (RT.__truthy(x_77)) {
      return RT["poet::in-object?"](RT["poet::-object-symbol"], x_76);
    } else {
      return x_77;
    };
  });
  RT.__def("poet::record?", function(x_78) {
    let x_79;
    x_79 = RT["poet::instance?"](x_78, Object);
    if (RT.__truthy(x_79)) {
      return RT["poet::in-object?"](RT["poet::-record-symbol"], x_78);
    } else {
      return x_79;
    };
  });
  RT.__def("poet::range", function(x_80, x_81, x_82) {
    let x_83;
    x_83 = arguments["length"];
    if (RT.__truthy(RT["poet::=="](x_83, 0))) {
      return RT["poet::panic"]("range takes at least 1 argument but got 0");
    } else {
      if (RT.__truthy(RT["poet::=="](x_83, 1))) {
        return RT["poet::range*"](0, x_80, 1);
      } else {
        if (RT.__truthy(RT["poet::=="](x_83, 2))) {
          let x_84;
          if (RT.__truthy(RT["poet::<="](x_80, x_81))) {
            x_84 = 1;
          } else {
            x_84 = -1;
          };
          return RT["poet::range*"](x_80, x_81, x_84);
        } else {
          if (RT.__truthy(RT["poet::=="](x_83, 3))) {
            return RT["poet::range*"](x_80, x_81, x_82);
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
  RT.__def("poet::range*", function(x_85, x_86, x_87) {
    if (RT.__truthy(RT["poet::<="](x_85, x_86))) {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::>"](x_87, 0)))) {
          throw RT["poet::new"](Error, "start is lower than end but called with step zero or negative step");
        } else {
        };
      };
    } else {
      if (RT.__truthy(RT["poet::*release-build*"])) {
      } else {
        if (RT.__truthy(RT["poet::not"](RT["poet::<"](x_87, 0)))) {
          throw RT["poet::new"](Error, "start is greater than end but called with positive or zero step");
        } else {
        };
      };
    };
    let x_88;
    x_88 = Object();
    x_88[Symbol["iterator"]] = function() {
      let x_89;
      x_89 = x_85;
      let x_90;
      x_90 = function() {
        let x_91;
        if (RT.__truthy(RT["poet::>"](x_87, 0))) {
          x_91 = RT["poet::>="](x_89, x_86);
        } else {
          x_91 = RT["poet::<="](x_89, x_86);
        };
        if (RT.__truthy(x_91)) {
          return RT["poet::record"]("value", (void 0), "done", true);
        } else {
          let x_92;
          x_92 = x_89;
          x_89 = RT["poet::+"](x_89, x_87);
          return RT["poet::record"]("value", x_92, "done", false);
        };
      };
      return RT["poet::record"]("next", x_90);
    };
    return x_88;
  });
  RT.__def("poet::->name*", function(x_93) {
    if (RT.__truthy(RT["poet::string?"](x_93))) {
      return x_93;
    } else {
      if (RT.__truthy(RT["poet::keyword?"](x_93))) {
        return x_93["name"];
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
  RT.__def("poet::make-generic-fn*", function(x_94, x_95) {
    let x_96;
    x_96 = Symbol(x_94);
    let x_97;
    x_97 = function(x_98, ...x_99) {
      let x_100;
      x_100 = x_97[RT["poet::generic-default-symbol"]];
      let x_101;
      if (RT.__truthy(RT["poet::void?"](x_98))) {
        let x_102;
        x_102 = x_97[RT["poet::generic-void-symbol"]];
        if (RT.__truthy(x_102)) {
          x_101 = x_102;
        } else {
          x_101 = x_100;
        };
      } else {
        if (RT.__truthy(RT["poet::nil?"](x_98))) {
          let x_103;
          x_103 = x_97[RT["poet::generic-nil-symbol"]];
          if (RT.__truthy(x_103)) {
            x_101 = x_103;
          } else {
            x_101 = x_100;
          };
        } else {
          if (RT.__truthy(true)) {
            let x_104;
            x_104 = x_98["constructor"][x_96];
            if (RT.__truthy(x_104)) {
              x_101 = x_104;
            } else {
              x_101 = x_100;
            };
          } else {
            x_101 = null;
          };
        };
      };
      if (RT.__truthy(RT["poet::not"](x_101))) {
        throw RT["poet::new"](Error, RT["poet::-str"]("no implementation found for generic function: ", x_94));
      } else {
      };
      return RT["poet::apply"](x_101, x_98, x_99);
    };
    x_97[RT["poet::generic-default-symbol"]] = x_95;
    x_97[RT["poet::generic-unique-symbol"]] = x_96;
    return x_97;
  });
  RT.__def("poet::extend-generic-fn*", function(x_105, x_106, x_107) {
    if (RT.__truthy(RT["poet::void?"](x_106))) {
      x_105[RT["poet::generic-void-symbol"]] = x_107;
    } else {
      if (RT.__truthy(RT["poet::nil?"](x_106))) {
        x_105[RT["poet::generic-nil-symbol"]] = x_107;
      } else {
        if (RT.__truthy(RT["poet::in-object?"](RT["poet::generic-alias-symbol"], x_106))) {
          RT["poet::extend-generic-fn*"](x_105, x_106[RT["poet::generic-alias-symbol"]], x_107);
        } else {
          x_106[x_105[RT["poet::generic-unique-symbol"]]] = x_107;
        };
      };
    };
    return null;
  });
  RT.__def("poet::set-generic-alias", function(x_108, x_109) {
    x_108[RT["poet::generic-alias-symbol"]] = x_109;
    return x_108[RT["poet::generic-alias-symbol"]];
  });
  RT.__def("poet::set-generic-default!", function(x_110, x_111) {
    x_110[RT["poet::generic-default-symbol"]] = x_111;
    return x_110[RT["poet::generic-default-symbol"]];
  });
  RT.__def("poet::->name", RT["poet::make-generic-fn*"](RT["poet::sym"]("->name")["name"], (void 0)));
  RT.__def("poet::empty?", RT["poet::make-generic-fn*"](RT["poet::sym"]("empty?")["name"], (void 0)));
  RT.__def("poet::dup", RT["poet::make-generic-fn*"](RT["poet::sym"]("dup")["name"], (void 0)));
  RT.__def("poet::len", RT["poet::make-generic-fn*"](RT["poet::sym"]("len")["name"], (void 0)));
  RT.__def("poet::first", RT["poet::make-generic-fn*"](RT["poet::sym"]("first")["name"], (void 0)));
  RT.__def("poet::rest", RT["poet::make-generic-fn*"](RT["poet::sym"]("rest")["name"], (void 0)));
  let x_112;
  x_112 = function(x_113) {
    return JSON["stringify"](x_113);
  };
  RT.__def("poet::stringify", RT["poet::make-generic-fn*"](RT["poet::sym"]("stringify")["name"], x_112));
  let x_114;
  x_114 = function(x_115, x_116, x_117) {
    return RT["poet::=="](x_115, x_116);
  };
  RT.__def("poet::=", RT["poet::make-generic-fn*"](RT["poet::sym"]("=")["name"], x_114));
  RT.__def("poet::not=", function(x_118, x_119) {
    return RT["poet::not"](RT["poet::="](x_118, x_119));
  });
  RT.__def("poet::List", function(x_120, x_121) {
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::List"]))) {
      this["size"] = x_120;
      this["nodes"] = x_121;
      return this;
    } else {
      return RT["poet::new"](RT["poet::List"], x_120, x_121);
    };
  });
  RT.__def("poet::ListNode", function(x_122, x_123) {
    if (RT.__truthy(RT["poet::instance?"](this, RT["poet::ListNode"]))) {
      this["head"] = x_122;
      this["tail"] = x_123;
      return this;
    } else {
      return RT["poet::new"](RT["poet::ListNode"], x_122, x_123);
    };
  });
  RT.__def("poet::cons", function(x_124, x_125) {
    return RT["poet::List"](RT["poet::inc"](x_125["size"]), RT["poet::ListNode"](x_124, x_125["nodes"]));
  });
  RT["poet::List"]["prototype"][Symbol["iterator"]] = function() {
    let x_126;
    x_126 = this["nodes"];
    let x_127;
    x_127 = function() {
      if (RT.__truthy(RT["poet::nil?"](x_126))) {
        return RT["poet::record"]("done", true);
      } else {
        let x_128;
        x_128 = x_126["head"];
        x_126 = x_126["tail"];
        return RT["poet::record"]("value", x_128, "done", false);
      };
    };
    return RT["poet::record"]("next", x_127);
  };
  RT.__def("poet::array->list", function(x_129) {
    let x_130;
    x_130 = RT["poet::List"](0, null);
    let x_131;
    x_131 = RT["poet::dec"](x_129["length"]);
    let x_132;
    for (;;) {
      let x_133;
      x_133 = RT["poet::>="](x_131, 0);
      if (RT.__truthy(x_133)) {
        ;
      } else {
        break;
      };
      x_130 = RT["poet::cons"](x_129[x_131], x_130);
      x_131 = RT["poet::dec"](x_131);
      x_132 = x_131;
    };
    return x_130;
  });
  RT.__def("poet::list", function(...x_134) {
    return RT["poet::array->list"](x_134);
  });
  RT.__def("poet::list?", function(x_135) {
    return RT["poet::instance?"](x_135, RT["poet::List"]);
  });
  RT["poet::set-generic-alias"](RT["poet::list"], RT["poet::List"]);
  RT.__def("poet::array", function(...x_136) {
    return x_136;
  });
  RT.__def("poet::array?", function(x_137) {
    return Array["isArray"](x_137);
  });
  let x_138;
  x_138 = function(x_139) {
    return x_139["slice"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Array, x_138);
  let x_140;
  x_140 = function(x_141) {
    return RT["poet::new"](Map, Array["from"](x_141));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Map, x_140);
  let x_142;
  x_142 = function(x_143) {
    return RT["poet::new"](Set, Array["from"](x_143));
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Set, x_142);
  let x_144;
  x_144 = function(x_145) {
    return Object["assign"](Object(), x_145);
  };
  RT["poet::extend-generic-fn*"](RT["poet::dup"], Object, x_144);
  let x_146;
  x_146 = function(x_147) {
    return x_147;
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], String, x_146);
  let x_148;
  x_148 = function(x_149) {
    return x_149["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::sym"], x_148);
  let x_150;
  x_150 = function(x_151) {
    return x_151["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::->name"], RT["poet::keyword"], x_150);
  let x_152;
  x_152 = function(x_153) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], null, x_152);
  let x_154;
  x_154 = function(x_155) {
    return true;
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], (void 0), x_154);
  let x_156;
  x_156 = function(x_157) {
    return RT["poet::=="](x_157, "");
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], String, x_156);
  let x_158;
  x_158 = function(x_159) {
    return RT["poet::=="](x_159["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Array, x_158);
  let x_160;
  x_160 = function(x_161) {
    return RT["poet::=="](x_161["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], RT["poet::List"], x_160);
  let x_162;
  x_162 = function(x_163) {
    return RT["poet::=="](x_163["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Map, x_162);
  let x_164;
  x_164 = function(x_165) {
    return RT["poet::=="](x_165["size"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Set, x_164);
  let x_166;
  x_166 = function(x_167) {
    return RT["poet::=="](Object["keys"](x_167)["length"], 0);
  };
  RT["poet::extend-generic-fn*"](RT["poet::empty?"], Object, x_166);
  let x_168;
  x_168 = function(x_169) {
    return x_169["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], String, x_168);
  let x_170;
  x_170 = function(x_171) {
    return x_171["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Array, x_170);
  let x_172;
  x_172 = function(x_173) {
    return x_173["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], RT["poet::List"], x_172);
  let x_174;
  x_174 = function(x_175) {
    return x_175["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Map, x_174);
  let x_176;
  x_176 = function(x_177) {
    return x_177["size"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Set, x_176);
  let x_178;
  x_178 = function(x_179) {
    return Object["keys"](x_179)["length"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::len"], Object, x_178);
  let x_180;
  x_180 = function(x_181) {
    return x_181[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], String, x_180);
  let x_182;
  x_182 = function(x_183) {
    return x_183[0];
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], Array, x_182);
  let x_184;
  x_184 = function(x_185) {
    let x_186;
    x_186 = x_185["nodes"];
    if (RT.__truthy(x_186)) {
      return x_185["nodes"]["head"];
    } else {
      return x_186;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::first"], RT["poet::List"], x_184);
  let x_187;
  x_187 = function(x_188) {
    return x_188["substring"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], String, x_187);
  let x_189;
  x_189 = function(x_190) {
    return x_190["slice"](1);
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], Array, x_189);
  let x_191;
  x_191 = function(x_192) {
    if (RT.__truthy(RT["poet::="](0, x_192["size"]))) {
      return x_192;
    } else {
      return RT["poet::List"](RT["poet::dec"](x_192["size"]), x_192["nodes"]["tail"]);
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::rest"], RT["poet::List"], x_191);
  RT.__def("poet::circular-stringify-token", "<circular>");
  RT.__def("poet::-stringifier", function(x_193) {
    return function(x_194, x_195) {
      let x_196;
      x_196 = x_195;
      if (RT.__truthy(x_196)) {
        x_195 = x_196;
      } else {
        x_195 = RT["poet::new"](Set);
      };
      if (RT.__truthy(x_195["has"](x_194))) {
        return RT["poet::circular-stringify-token"];
      } else {
        x_195["add"](x_194);
        let x_197;
        x_197 = x_193(x_194, x_195);
        x_195["delete"](x_194);
        return x_197;
      };
    };
  });
  let x_198;
  x_198 = function(x_199, x_200) {
    let x_201;
    let x_202;
    x_202 = [];
    let x_203;
    x_203 = Object["keys"](x_199)[Symbol["iterator"]]();
    let x_204;
    x_204 = x_203["next"]();
    let x_205;
    for (;;) {
      let x_206;
      x_206 = RT["poet::not"](x_204["done"]);
      if (RT.__truthy(x_206)) {
        ;
      } else {
        break;
      };
      let x_207;
      x_207 = x_204["value"];
      x_204 = x_203["next"]();
      x_205 = x_202["push"](RT["poet::-str"](":", x_207, " ", RT["poet::stringify"](x_199[x_207], x_200)));
    };
    x_201 = x_202;
    return RT["poet::-str"]("{", x_201["join"](" "), "}");
  };
  RT.__def("poet::-stringify-object", RT["poet::-stringifier"](x_198));
  let x_208;
  x_208 = function(x_209, x_210) {
    if (RT.__truthy(RT["poet::instance?"](x_209, Object))) {
      return RT["poet::-stringify-object"](x_209, x_210);
    } else {
      return JSON["stringify"](x_209);
    };
  };
  RT["poet::set-generic-default!"](RT["poet::stringify"], x_208);
  let x_211;
  x_211 = function(x_212, x_213) {
    return "#nil";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], null, x_211);
  let x_214;
  x_214 = function(x_215, x_216) {
    return "#void";
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], (void 0), x_214);
  let x_217;
  x_217 = function(x_218, x_219) {
    if (RT.__truthy(x_218)) {
      return "#t";
    } else {
      return "#f";
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Boolean, x_217);
  let x_220;
  x_220 = function(x_221, x_222) {
    return x_221["toString"]();
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Number, x_220);
  let x_223;
  x_223 = function(x_224, x_225) {
    return RT["poet::str"]("#<js::Symbol ", x_224["toString"]());
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Symbol, x_223);
  let x_226;
  x_226 = function(x_227, x_228) {
    return x_227["name"];
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::sym"], x_226);
  let x_229;
  x_229 = function(x_230, x_231) {
    return RT["poet::str"](":", x_230["name"]);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::keyword"], x_229);
  let x_232;
  x_232 = function(x_233, x_234) {
    return JSON["stringify"](x_233);
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], String, x_232);
  let x_235;
  x_235 = function(x_236, x_237) {
    let x_238;
    let x_239;
    x_239 = [];
    let x_240;
    x_240 = x_236[Symbol["iterator"]]();
    let x_241;
    x_241 = x_240["next"]();
    let x_242;
    for (;;) {
      let x_243;
      x_243 = RT["poet::not"](x_241["done"]);
      if (RT.__truthy(x_243)) {
        ;
      } else {
        break;
      };
      let x_244;
      x_244 = x_241["value"];
      x_241 = x_240["next"]();
      x_242 = x_239["push"](RT["poet::stringify"](x_244, x_237));
    };
    x_238 = x_239;
    return RT["poet::-str"]("[", x_238["join"](" "), "]");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Array, RT["poet::-stringifier"](x_235));
  let x_245;
  x_245 = function(x_246, x_247) {
    let x_248;
    let x_249;
    x_249 = [];
    let x_250;
    x_250 = x_246[Symbol["iterator"]]();
    let x_251;
    x_251 = x_250["next"]();
    let x_252;
    for (;;) {
      let x_253;
      x_253 = RT["poet::not"](x_251["done"]);
      if (RT.__truthy(x_253)) {
        ;
      } else {
        break;
      };
      let x_254;
      x_254 = x_251["value"];
      x_251 = x_250["next"]();
      x_252 = x_249["push"](RT["poet::stringify"](x_254, x_247));
    };
    x_248 = x_249;
    return RT["poet::-str"]("(", x_248["join"](" "), ")");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], RT["poet::List"], RT["poet::-stringifier"](x_245));
  let x_255;
  x_255 = function(x_256, x_257) {
    let x_258;
    let x_259;
    x_259 = [];
    let x_260;
    x_260 = x_256["entries"]()[Symbol["iterator"]]();
    let x_261;
    x_261 = x_260["next"]();
    let x_262;
    for (;;) {
      let x_263;
      x_263 = RT["poet::not"](x_261["done"]);
      if (RT.__truthy(x_263)) {
        ;
      } else {
        break;
      };
      let x_264;
      x_264 = x_261["value"];
      x_261 = x_260["next"]();
      x_262 = x_259["push"](RT["poet::stringify"](x_264, x_257));
    };
    x_258 = x_259;
    return RT["poet::-str"]("#<js::Map ", x_258["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Map, RT["poet::-stringifier"](x_255));
  let x_265;
  x_265 = function(x_266, x_267) {
    let x_268;
    let x_269;
    x_269 = [];
    let x_270;
    x_270 = x_266["values"]()[Symbol["iterator"]]();
    let x_271;
    x_271 = x_270["next"]();
    let x_272;
    for (;;) {
      let x_273;
      x_273 = RT["poet::not"](x_271["done"]);
      if (RT.__truthy(x_273)) {
        ;
      } else {
        break;
      };
      let x_274;
      x_274 = x_271["value"];
      x_271 = x_270["next"]();
      x_272 = x_269["push"](RT["poet::stringify"](x_274, x_267));
    };
    x_268 = x_269;
    return RT["poet::-str"]("#<js::Set ", x_268["join"](" "), ">");
  };
  RT["poet::extend-generic-fn*"](RT["poet::stringify"], Set, RT["poet::-stringifier"](x_265));
  RT.__def("poet::str", function(...x_275) {
    let x_276;
    let x_277;
    x_277 = [];
    let x_278;
    x_278 = x_275[Symbol["iterator"]]();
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
      let x_283;
      if (RT.__truthy(RT["poet::string?"](x_282))) {
        x_283 = x_282;
      } else {
        x_283 = RT["poet::stringify"](x_282);
      };
      x_280 = x_277["push"](x_283);
    };
    x_276 = x_277;
    return x_276["join"]("");
  });
  RT.__def("poet::pr", function(...x_284) {
    let x_285;
    let x_286;
    x_286 = [];
    let x_287;
    x_287 = x_284[Symbol["iterator"]]();
    let x_288;
    x_288 = x_287["next"]();
    let x_289;
    for (;;) {
      let x_290;
      x_290 = RT["poet::not"](x_288["done"]);
      if (RT.__truthy(x_290)) {
        ;
      } else {
        break;
      };
      let x_291;
      x_291 = x_288["value"];
      x_288 = x_287["next"]();
      x_289 = x_286["push"](RT["poet::stringify"](x_291));
    };
    x_285 = x_286;
    return RT["poet::*out*"](x_285["join"](" "));
  });
  RT.__def("poet::prn", function(...x_292) {
    RT["poet::apply"](RT["poet::pr"], x_292);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::print", function(...x_293) {
    return RT["poet::*out*"](RT["poet::apply"](RT["poet::str"], x_293));
  });
  RT.__def("poet::println", function(...x_294) {
    RT["poet::apply"](RT["poet::print"], x_294);
    return RT["poet::*out*"]("\n");
  });
  RT.__def("poet::pr-str", function(...x_295) {
    let x_296;
    x_296 = function() {
      return RT["poet::apply"](RT["poet::pr"], x_295);
    };
    return RT["poet::with-out-string"](x_296);
  });
  RT.__def("poet::with-out-string", function(x_297) {
    let x_298;
    x_298 = RT["poet::*out*"];
    let x_299;
    x_299 = [];
    RT["poet::*out*"] = function(x_300) {
      return x_299["push"](x_300);
    };
    try {
      x_297();
    } catch (x_301) {
      throw x_301;
    } finally {
      RT["poet::*out*"] = x_298;
    };
    return x_299["join"]("");
  });
  RT.__def("poet::-has-pair?", function(x_302, x_303, x_304) {
    let x_305;
    x_305 = false;
    let x_306;
    x_306 = [];
    let x_307;
    x_307 = x_304[Symbol["iterator"]]();
    let x_308;
    x_308 = x_307["next"]();
    let x_309;
    for (;;) {
      let x_310;
      x_310 = RT["poet::not"](x_308["done"]);
      if (RT.__truthy(x_310)) {
        ;
      } else {
        break;
      };
      let x_311;
      x_311 = x_308["value"];
      x_308 = x_307["next"]();
      let x_312;
      let x_313;
      let x_314;
      x_314 = RT["poet::=="](x_311[0], x_302);
      if (RT.__truthy(x_314)) {
        x_313 = RT["poet::=="](x_311[1], x_303);
      } else {
        x_313 = x_314;
      };
      if (RT.__truthy(x_313)) {
        x_305 = true;
        x_312 = x_305;
      } else {
        x_312 = null;
      };
      x_309 = x_306["push"](x_312);
    };
    return x_305;
  });
  RT.__def("poet::-iterable-compare", function(x_315, x_316, x_317) {
    let x_318;
    x_318 = x_317;
    if (RT.__truthy(x_318)) {
      x_317 = x_318;
    } else {
      x_317 = [];
    };
    x_317["push"]([x_315, x_316]);
    let x_319;
    x_319 = x_315[Symbol["iterator"]]();
    let x_320;
    x_320 = x_316[Symbol["iterator"]]();
    let x_321;
    x_321 = x_319["next"]();
    let x_322;
    x_322 = x_320["next"]();
    let x_323;
    x_323 = true;
    let x_324;
    for (;;) {
      let x_325;
      let x_326;
      x_326 = x_323;
      if (RT.__truthy(x_326)) {
        let x_327;
        x_327 = RT["poet::="](x_321["done"], false);
        if (RT.__truthy(x_327)) {
          x_325 = RT["poet::="](x_322["done"], false);
        } else {
          x_325 = x_327;
        };
      } else {
        x_325 = x_326;
      };
      if (RT.__truthy(x_325)) {
        ;
      } else {
        break;
      };
      x_323 = RT["poet::="](x_321["value"], x_322["value"], x_317);
      x_321 = x_319["next"]();
      x_322 = x_320["next"]();
      x_324 = x_317["pop"]();
    };
    let x_328;
    x_328 = x_323;
    if (RT.__truthy(x_328)) {
      let x_329;
      x_329 = RT["poet::="](x_321["done"], true);
      if (RT.__truthy(x_329)) {
        return RT["poet::="](x_322["done"], true);
      } else {
        return x_329;
      };
    } else {
      return x_328;
    };
  });
  let x_330;
  x_330 = function(x_331, x_332) {
    let x_333;
    x_333 = RT["poet::instance?"](x_332, RT["poet::sym"]);
    if (RT.__truthy(x_333)) {
      return RT["poet::=="](x_331["name"], x_332["name"]);
    } else {
      return x_333;
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::sym"], x_330);
  let x_334;
  x_334 = function(x_335, x_336, x_337) {
    let x_338;
    x_338 = x_337;
    if (RT.__truthy(x_338)) {
      x_337 = x_338;
    } else {
      x_337 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::array?"](x_336)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_335["length"], x_336["length"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_335, x_336, x_337))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_335, x_336, x_337);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], Array, x_334);
  let x_339;
  x_339 = function(x_340, x_341, x_342) {
    let x_343;
    x_343 = x_342;
    if (RT.__truthy(x_343)) {
      x_342 = x_343;
    } else {
      x_342 = [];
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::list?"](x_341)))) {
      return false;
    } else {
      if (RT.__truthy(RT["poet::not="](x_340["size"], x_341["size"]))) {
        return false;
      } else {
        if (RT.__truthy(RT["poet::-has-pair?"](x_340, x_341, x_342))) {
          return true;
        } else {
          return RT["poet::-iterable-compare"](x_340, x_341, x_342);
        };
      };
    };
  };
  RT["poet::extend-generic-fn*"](RT["poet::="], RT["poet::List"], x_339);
  RT.__def("poet::interleave", function(x_344, x_345) {
    let x_346;
    x_346 = [];
    let x_347;
    x_347 = Math["max"](RT["poet::len"](x_344), RT["poet::len"](x_345));
    let x_348;
    x_348 = x_344[Symbol["iterator"]]();
    let x_349;
    x_349 = x_345[Symbol["iterator"]]();
    let x_350;
    x_350 = x_348["next"]()["value"];
    let x_351;
    x_351 = x_349["next"]()["value"];
    let x_352;
    x_352 = [];
    let x_353;
    x_353 = RT["poet::range"](0, x_347)[Symbol["iterator"]]();
    let x_354;
    x_354 = x_353["next"]();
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
      x_357 = x_354["value"];
      x_354 = x_353["next"]();
      let x_358;
      x_346["push"](x_350);
      x_346["push"](x_351);
      x_350 = x_348["next"]()["value"];
      x_351 = x_349["next"]()["value"];
      x_358 = x_351;
      x_355 = x_352["push"](x_358);
    };
    return x_346;
  });
  RT.__def("poet::macroexpand", function(x_359, x_360) {
    let x_361;
    x_361 = RT["__current_module"];
    let x_362;
    let x_363;
    x_363 = x_360;
    if (RT.__truthy(x_363)) {
      x_362 = x_363;
    } else {
      x_362 = x_361;
    };
    RT["__set_current_module"](x_362);
    try {
      let x_364;
      x_364 = RT["poet/expander/env::make-lexical-env-from-module"](RT["__current_module"]);
      return RT["poet/expander::expand"](x_359, x_364);
    } catch (x_365) {
      throw x_365;
    } finally {
      RT["__set_current_module"](x_361);
    };
  });
  RT["__retrieve_module"] = function(x_366) {
    let x_367;
    x_367 = RT["__modules"][x_366];
    let x_368;
    let x_369;
    x_369 = RT["poet::not"](x_367);
    if (RT.__truthy(x_369)) {
      x_368 = x_369;
    } else {
      let x_370;
      x_370 = RT["poet::not"](x_367["loading"]);
      if (RT.__truthy(x_370)) {
        x_368 = RT["poet::not"](x_367["ready"]);
      } else {
        x_368 = x_370;
      };
    };
    if (RT.__truthy(x_368)) {
      RT["__load_module"](x_366);
    } else {
    };
    return RT["__modules"][x_366];
  };
  let x_371;
  x_371 = RT["__import"];
  if (RT.__truthy(x_371)) {
    RT["__import"] = x_371;
  } else {
    RT["__import"] = function(x_372, x_373, x_374) {
      RT["__ensure_module"](x_372);
      let x_375;
      x_375 = RT["poet::record"]("name", x_373, "prefix", x_374);
      return RT["__modules"][x_372]["imports"]["set"](x_373, x_375);
    };
  };
  let x_376;
  x_376 = RT["__load_resource"];
  if (RT.__truthy(x_376)) {
    RT["__load_resource"] = x_376;
  } else {
    RT["__load_resource"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_resource");
    };
  };
  let x_377;
  x_377 = RT["__load_poet_file"];
  if (RT.__truthy(x_377)) {
    RT["__load_poet_file"] = x_377;
  } else {
    RT["__load_poet_file"] = function() {
      throw RT["poet::new"](Error, "platform harness must set load_poet_file");
    };
  };
  let x_378;
  x_378 = RT["__load_path"];
  if (RT.__truthy(x_378)) {
    RT["__load_path"] = x_378;
  } else {
    RT["__load_path"] = [];
  };
  RT["__add_load_path"] = function(x_379) {
    if (RT.__truthy(RT["poet::="](RT["__load_path"]["indexOf"](x_379), -1))) {
      return RT["__load_path"]["push"](x_379);
    } else {
      return null;
    };
  };
  RT["__set_current_module"] = function(x_380) {
    if (RT.__truthy(RT["poet::*release-build*"])) {
    } else {
      if (RT.__truthy(RT["poet::not"](RT["poet::string?"](x_380)))) {
        throw RT["poet::new"](Error, "__current_module must be a string");
      } else {
      };
    };
    RT["__current_module"] = x_380;
    return RT["__current_module"];
  };
  RT["__load_module"] = function(x_381) {
    try {
      let x_382;
      x_382 = RT["__ensure_module"](x_381);
      x_382["loading"] = true;
      let x_383;
      x_383 = RT["__load_poet_file"](x_381);
      let x_384;
      x_384 = RT["poet/reader::make-reader"](x_383, RT["poet::str"](x_381, ".poet"));
      let x_385;
      x_385 = RT["poet/reader::read-form"](x_384);
      RT["__process_module_header"](x_385, x_381);
      RT["__set_current_module"](x_381);
      RT["poet/compiler::compile-and-eval"](RT["poet/reader::read-all*"](x_384), x_381, RT);
      x_382["ready"] = true;
      return x_382["ready"];
    } catch (x_386) {
      throw x_386;
    } finally {
      RT["__modules"][x_381]["loading"] = false;
    };
  };
  RT["__process_module_header"] = function(x_387, x_388) {
    let x_389;
    x_389 = RT["poet::first"](RT["poet::rest"](x_387));
    if (RT.__truthy(RT["poet::not="](x_388, x_389["name"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("expected ", x_388, ".poet to define ", x_388, " but found ", x_389));
    } else {
    };
    let x_390;
    x_390 = RT["__ensure_module"](x_388);
    let x_391;
    x_391 = RT["poet::rest"](RT["poet::rest"](x_387));
    let x_392;
    x_392 = [];
    let x_393;
    x_393 = x_391[Symbol["iterator"]]();
    let x_394;
    x_394 = x_393["next"]();
    let x_395;
    for (;;) {
      let x_396;
      x_396 = RT["poet::not"](x_394["done"]);
      if (RT.__truthy(x_396)) {
        ;
      } else {
        break;
      };
      let x_397;
      x_397 = x_394["value"];
      x_394 = x_393["next"]();
      let x_398;
      let x_399;
      x_399 = RT["poet::apply"](RT["poet::array"], x_397);
      let x_400;
      x_400 = x_399[0];
      if (RT.__truthy(RT["poet::="](x_400, RT["poet::keyword"]("use")))) {
        let x_401;
        x_401 = x_399[1]["name"];
        RT["__retrieve_module"](x_401);
        let x_402;
        if (RT.__truthy(RT["poet::="](x_399[2], RT["poet::keyword"]("prefix")))) {
          x_402 = RT["poet::record"]("name", x_401, "prefix", x_399[3]["name"]);
        } else {
          x_402 = RT["poet::record"]("name", x_401, "prefix", null);
        };
        x_398 = x_390["imports"]["set"](x_401, x_402);
      } else {
        throw RT["poet::new"](Error, RT["poet::str"]("unsupported module header clause: ", x_397));
      };
      x_395 = x_392["push"](x_398);
    };
    return x_390;
  };
  RT["__bootstrapped"] = true;
})(RT);// begin poet/metadata
(function init(RT) {
RT.__import('poet/metadata', 'poet', null);
if (RT.__modules) { RT.__modules['poet/metadata'].ready = true; }

  RT.__def("poet/metadata::-metadata", RT["poet::new"](Map));
  RT.__def("poet/metadata::ensure-meta-store", function(x_1) {
    if (RT.__truthy(RT["poet::not"](RT["poet/metadata::-metadata"]["has"](x_1)))) {
      return RT["poet/metadata::-metadata"]["set"](x_1, RT["poet::new"](WeakMap));
    } else {
      return null;
    };
  });
  RT.__def("poet/metadata::get-meta", function(x_2, x_3) {
    let x_4;
    x_4 = RT["poet/metadata::-metadata"]["get"](x_2);
    if (RT.__truthy(RT["poet::not"](x_4))) {
      throw RT["poet::new"](Error, RT["poet::str"]("metadata store ", RT["poet/metadata::store-key"], " not found"));
    } else {
    };
    return x_4["get"](x_3);
  });
  RT.__def("poet/metadata::set-meta!", function(x_5, x_6, x_7) {
    RT["poet/metadata::ensure-meta-store"](x_5);
    RT["poet/metadata::-metadata"]["get"](x_5)["set"](x_6, x_7);
    return x_6;
  });
})(RT);// begin poet/generic
(function init(RT) {
RT.__import('poet/generic', 'poet', null);
if (RT.__modules) { RT.__modules['poet/generic'].ready = true; }

})(RT);// begin poet/reader
(function init(RT) {
RT.__import('poet/reader', 'poet', null);
if (RT.__modules) { RT.__modules['poet/reader'].ready = true; }

  RT.__def("poet/reader::make-reader", function(x_1, x_2) {
    let x_3;
    x_3 = RT["poet::object"]("line", 0, "column", 0, "origin", x_2);
    return RT["poet::object"]("input", x_1, "offset", 0, "position", x_3);
  });
  RT.__def("poet/reader::whitespace-regex", RegExp("\\s"));
  RT.__def("poet/reader::int-regex", RegExp("^(\\+|\\-)?\\d+$"));
  RT.__def("poet/reader::float-regex", RegExp("^(\\+|\\-)?\\d+\\.\\d+"));
  RT.__def("poet/reader::hex-regex", RegExp("([A-Fa-f0-9])+"));
  RT.__def("poet/reader::terminal-set", RT["poet::new"](Set, [" ", "\n", "\t", "\r", "\f", "(", ")", "[", "]", "{", "}", "'", ";", ",", "`"]));
  RT.__def("poet/reader::terminal?", function(x_4) {
    return RT["poet/reader::terminal-set"]["has"](x_4);
  });
  RT.__def("poet/reader::read-or-die", function(x_5, x_6) {
    return function(x_7) {
      let x_8;
      x_8 = x_7["input"]["substring"](x_7["offset"], RT["poet::+"](x_7["offset"], x_5["length"]));
      if (RT.__truthy(RT["poet::not"](RT["poet::="](x_8, x_5)))) {
        throw RT["poet::new"](Error, RT["poet::str"]("expected to read ", x_5, " but found ", x_8, " at ", x_7["position"]));
      } else {
      };
      let x_9;
      x_9 = RT["poet::+"](x_7["offset"], x_5["length"]);
      let x_10;
      let x_11;
      x_11 = RT["poet::>="](x_9, x_7["input"]["length"]);
      if (RT.__truthy(x_11)) {
        x_10 = x_11;
      } else {
        x_10 = RT["poet/reader::terminal?"](x_7["input"][x_9]);
      };
      if (RT.__truthy(RT["poet::not"](x_10))) {
        throw RT["poet::new"](Error, RT["poet::str"]("expected to read ", x_5, " but found ", x_7["input"]["substring"](x_7["offset"], RT["poet::+"](x_7["offset"], RT["poet::inc"](x_5["length"])))));
      } else {
      };
      x_7["offset"] = RT["poet::+"](x_7["offset"], x_5["length"]);
      return x_6;
    };
  });
  RT.__def("poet/reader::read-regex", function(x_12) {
    let x_13;
    x_13 = RT["poet::dup"](x_12["position"]);
    let x_14;
    x_14 = [];
    let x_15;
    x_15 = false;
    RT["poet/reader::get-char"](x_12);
    let x_16;
    for (;;) {
      let x_17;
      x_17 = RT["poet::not"](x_15);
      if (RT.__truthy(x_17)) {
        ;
      } else {
        break;
      };
      let x_18;
      x_18 = RT["poet/reader::get-char"](x_12);
      if (RT.__truthy(RT["poet::="](x_18, "#void"))) {
        throw RT["poet::new"](Error, RT["poet::str"]("unclosed regex literal starting at ", x_13));
      } else {
        if (RT.__truthy(RT["poet::="](x_18, "/"))) {
          x_15 = true;
          x_16 = x_15;
        } else {
          if (RT.__truthy(RT["poet::="](x_18, "\\"))) {
            let x_19;
            x_19 = RT["poet/reader::peek-char"](x_12);
            if (RT.__truthy(RT["poet::="](x_19, "/"))) {
              RT["poet/reader::get-char"](x_12);
              x_16 = x_14["push"]("/");
            } else {
              x_16 = x_14["push"]("\\");
            };
          } else {
            x_16 = x_14["push"](x_18);
          };
        };
      };
    };
    return RT["poet::list"](RT["poet::sym"]("js::RegExp"), x_14["join"](""));
  });
  RT.__def("poet/reader::apply-log-macro", function(x_20) {
    let x_21;
    x_21 = RT["poet/reader::read-form"](x_20);
    return RT["poet::list"](RT["poet::sym"]("poet::inspect-form"), x_21);
  });
  let x_22;
  x_22 = function() {
    return true;
  };
  let x_23;
  x_23 = function() {
    return false;
  };
  let x_24;
  x_24 = function() {
    return null;
  };
  let x_25;
  x_25 = function() {
    return (void 0);
  };
  let x_26;
  x_26 = function(x_27) {
    let x_28;
    x_28 = RT["poet/reader::read-form"](x_27);
    let x_29;
    x_29 = RT["poet/reader::read-form"](x_27);
    return RT["poet::list"](RT["poet::sym"]("poet::set-meta!"), RT["poet::keyword"]("doc"), x_29, x_28);
  };
  let x_30;
  x_30 = function(x_31) {
    RT["poet/reader::unget-char"](x_31);
    return RT["poet/reader::read-regex"](x_31);
  };
  let x_32;
  x_32 = function(x_33) {
    RT["poet/reader::unget-char"](x_33);
    return RT["poet/reader::read-object"](x_33);
  };
  RT.__def("poet/reader::reader-macros", RT["poet::record"]("t", x_22, "f", x_23, "nil", x_24, "void", x_25, "doc", x_26, "p", RT["poet/reader::apply-log-macro"], "/", x_30, "{", x_32));
  RT.__def("poet/reader::-build-macro-trie", function() {
    let x_34;
    x_34 = RT["poet::object"]();
    let x_35;
    x_35 = [];
    let x_36;
    x_36 = Object["keys"](RT["poet/reader::reader-macros"])[Symbol["iterator"]]();
    let x_37;
    x_37 = x_36["next"]();
    let x_38;
    for (;;) {
      let x_39;
      x_39 = RT["poet::not"](x_37["done"]);
      if (RT.__truthy(x_39)) {
        ;
      } else {
        break;
      };
      let x_40;
      x_40 = x_37["value"];
      x_37 = x_36["next"]();
      let x_41;
      let x_42;
      x_42 = x_34;
      let x_43;
      x_43 = [];
      let x_44;
      x_44 = x_40[Symbol["iterator"]]();
      let x_45;
      x_45 = x_44["next"]();
      let x_46;
      for (;;) {
        let x_47;
        x_47 = RT["poet::not"](x_45["done"]);
        if (RT.__truthy(x_47)) {
          ;
        } else {
          break;
        };
        let x_48;
        x_48 = x_45["value"];
        x_45 = x_44["next"]();
        let x_49;
        let x_50;
        x_50 = x_42[x_48];
        if (RT.__truthy(x_50)) {
          x_42[x_48] = x_50;
        } else {
          x_42[x_48] = RT["poet::object"]();
        };
        x_42 = x_42[x_48];
        x_49 = x_42;
        x_46 = x_43["push"](x_49);
      };
      x_42["key"] = x_40;
      x_41 = x_42["key"];
      x_38 = x_35["push"](x_41);
    };
    return x_34;
  });
  RT.__def("poet/reader::-macro-trie", RT["poet/reader::-build-macro-trie"](RT["poet/reader::reader-macros"]));
  RT.__def("poet/reader::peek-char", function(x_51) {
    return x_51["input"][x_51["offset"]];
  });
  RT.__def("poet/reader::unget-char", function(x_52) {
    x_52["offset"] = RT["poet::dec"](x_52["offset"]);
    return x_52["offset"];
  });
  RT.__def("poet/reader::get-char", function(x_53) {
    let x_54;
    x_54 = RT["poet/reader::peek-char"](x_53);
    x_53["offset"] = RT["poet::inc"](x_53["offset"]);
    RT["poet/reader::update-position"](x_53, x_54);
    return x_54;
  });
  RT.__def("poet/reader::update-position", function(x_55, x_56) {
    if (RT.__truthy(RT["poet::="](x_56, "\n"))) {
      x_55["position"]["line"] = RT["poet::inc"](x_55["position"]["line"]);
      x_55["position"]["column"] = 0;
      return x_55["position"]["column"];
    } else {
      x_55["position"]["column"] = RT["poet::inc"](x_55["position"]["column"]);
      return x_55["position"]["column"];
    };
  });
  RT.__def("poet/reader::whitespace?", function(x_57) {
    return RT["poet/reader::whitespace-regex"]["test"](x_57);
  });
  RT.__def("poet/reader::comment-start?", function(x_58) {
    return RT["poet::="](x_58, ";");
  });
  RT.__def("poet/reader::newline?", function(x_59) {
    return RT["poet::="](x_59, "\n");
  });
  RT.__def("poet/reader::eof?", function(x_60) {
    return RT["poet::>="](x_60["offset"], x_60["input"]["length"]);
  });
  RT.__def("poet/reader::skip-comment", function(x_61) {
    RT["poet/reader::get-char"](x_61);
    let x_62;
    for (;;) {
      let x_63;
      let x_64;
      let x_65;
      x_65 = RT["poet/reader::eof?"](x_61);
      if (RT.__truthy(x_65)) {
        x_64 = x_65;
      } else {
        x_64 = RT["poet/reader::newline?"](RT["poet/reader::peek-char"](x_61));
      };
      x_63 = RT["poet::not"](x_64);
      if (RT.__truthy(x_63)) {
        ;
      } else {
        break;
      };
      x_62 = RT["poet/reader::get-char"](x_61);
    };
    return x_62;
  });
  RT.__def("poet/reader::skip-whitespace", function(x_66) {
    let x_67;
    x_67 = true;
    let x_68;
    for (;;) {
      if (RT.__truthy(x_67)) {
        ;
      } else {
        break;
      };
      let x_69;
      x_69 = RT["poet/reader::peek-char"](x_66);
      if (RT.__truthy(RT["poet/reader::whitespace?"](x_69))) {
        x_68 = RT["poet/reader::get-char"](x_66);
      } else {
        if (RT.__truthy(RT["poet/reader::comment-start?"](x_69))) {
          x_68 = RT["poet/reader::skip-comment"](x_66);
        } else {
          x_67 = false;
          x_68 = x_67;
        };
      };
    };
    return x_68;
  });
  RT.__def("poet/reader::mismatched-delimiter-error", function(x_70, x_71) {
    throw RT["poet::new"](Error, RT["poet::str"]("mismatched delimiter ", x_70, " at: ", x_71));
  });
  RT.__def("poet/reader::unclosed-delimiter-error", function(x_72, x_73) {
    throw RT["poet::new"](Error, RT["poet::str"]("unclosed ", x_72, " starting at: ", x_73));
  });
  RT.__def("poet/reader::read-all", function(x_74, x_75) {
    let x_76;
    x_76 = RT["poet/reader::make-reader"](x_74, x_75);
    return RT["poet/reader::read-all*"](x_76);
  });
  RT.__def("poet/reader::read-all*", function(x_77) {
    let x_78;
    x_78 = [];
    RT["poet/reader::skip-whitespace"](x_77);
    let x_79;
    for (;;) {
      let x_80;
      x_80 = RT["poet::not"](RT["poet/reader::eof?"](x_77));
      if (RT.__truthy(x_80)) {
        ;
      } else {
        break;
      };
      x_78["push"](RT["poet/reader::read-form"](x_77));
      x_79 = RT["poet/reader::skip-whitespace"](x_77);
    };
    return x_78;
  });
  RT.__def("poet/reader::read-form", function(x_81) {
    RT["poet/reader::skip-whitespace"](x_81);
    let x_82;
    x_82 = RT["poet::dup"](x_81["position"]);
    let x_83;
    x_83 = RT["poet/reader::peek-char"](x_81);
    if (RT.__truthy(RT["poet::="](x_83, (void 0)))) {
      return null;
    } else {
      if (RT.__truthy(RT["poet::="](x_83, "#"))) {
        return RT["poet/reader::read-macro"](x_81);
      } else {
        if (RT.__truthy(RT["poet::="](x_83, "\""))) {
          return RT["poet/reader::read-string"](x_81);
        } else {
          if (RT.__truthy(RT["poet::="](x_83, "("))) {
            return RT["poet/reader::read-list"](x_81);
          } else {
            if (RT.__truthy(RT["poet::="](x_83, "["))) {
              return RT["poet/reader::read-array"](x_81);
            } else {
              if (RT.__truthy(RT["poet::="](x_83, "{"))) {
                return RT["poet/reader::read-record"](x_81);
              } else {
                if (RT.__truthy(RT["poet::="](x_83, "'"))) {
                  return RT["poet/reader::read-quote"](x_81);
                } else {
                  if (RT.__truthy(RT["poet::="](x_83, "`"))) {
                    return RT["poet/reader::read-quasiquote"](x_81);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_83, ","))) {
                      return RT["poet/reader::read-unquote"](x_81);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_83, ")"))) {
                        return RT["poet/reader::mismatched-delimiter-error"](")", x_82);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_83, "]"))) {
                          return RT["poet/reader::mismatched-delimiter-error"]("]", x_82);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_83, "}"))) {
                            return RT["poet/reader::mismatched-delimiter-error"]("}", x_82);
                          } else {
                            return RT["poet/reader::read-atom"](x_81);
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
  RT.__def("poet/reader::read-macro", function(x_84) {
    let x_85;
    x_85 = RT["poet::dup"](x_84["position"]);
    RT["poet/reader::get-char"](x_84);
    let x_86;
    x_86 = "";
    let x_87;
    x_87 = RT["poet/reader::-macro-trie"];
    let x_88;
    x_88 = true;
    let x_89;
    for (;;) {
      if (RT.__truthy(x_88)) {
        ;
      } else {
        break;
      };
      let x_90;
      x_90 = RT["poet/reader::peek-char"](x_84);
      if (RT.__truthy(x_87[x_90])) {
        RT["poet/reader::get-char"](x_84);
        x_86 = RT["poet::str"](x_86, x_90);
        x_87 = x_87[x_90];
        x_89 = x_87;
      } else {
        x_88 = false;
        x_89 = x_88;
      };
    };
    if (RT.__truthy(RT["poet::not"](x_87["key"]))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_86, " ", x_85));
    } else {
    };
    let x_91;
    x_91 = RT["poet/reader::reader-macros"][x_86];
    if (RT.__truthy(RT["poet::not"](x_91))) {
      throw RT["poet::new"](Error, RT["poet::str"]("no reader macro found for string ", x_86, " ", x_85));
    } else {
    };
    return x_91(x_84);
  });
  RT.__def("poet/reader::escape-string-char", function(x_92, x_93) {
    let x_94;
    x_94 = x_92;
    if (RT.__truthy(RT["poet::="](x_94, "\\"))) {
      return "\\";
    } else {
      if (RT.__truthy(RT["poet::="](x_94, "\""))) {
        return "\"";
      } else {
        if (RT.__truthy(RT["poet::="](x_94, "f"))) {
          return "\f";
        } else {
          if (RT.__truthy(RT["poet::="](x_94, "t"))) {
            return "\t";
          } else {
            if (RT.__truthy(RT["poet::="](x_94, "n"))) {
              return "\n";
            } else {
              if (RT.__truthy(RT["poet::="](x_94, "r"))) {
                return "\r";
              } else {
                if (RT.__truthy(RT["poet::="](x_94, "b"))) {
                  return "\b";
                } else {
                  if (RT.__truthy(RT["poet::="](x_94, "x"))) {
                    let x_95;
                    x_95 = RT["poet/reader::get-char"](x_93);
                    let x_96;
                    x_96 = RT["poet/reader::get-char"](x_93);
                    let x_97;
                    x_97 = [x_95, x_96]["join"]("");
                    let x_98;
                    x_98 = parseInt(x_97, 16);
                    return String["fromCharCode"](x_98);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_94, "u"))) {
                      let x_99;
                      x_99 = RT["poet/reader::get-char"](x_93);
                      let x_100;
                      x_100 = RT["poet/reader::get-char"](x_93);
                      let x_101;
                      x_101 = RT["poet/reader::get-char"](x_93);
                      let x_102;
                      x_102 = RT["poet/reader::get-char"](x_93);
                      let x_103;
                      x_103 = [x_99, x_100, x_101, x_102]["join"]("");
                      let x_104;
                      x_104 = parseInt(x_103, 16);
                    } else {
                      throw RT["poet::new"](Error, RT["poet::str"]("unrecognized escape char ", x_92));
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
  RT.__def("poet/reader::read-string", function(x_105) {
    let x_106;
    x_106 = RT["poet::dup"](x_105["position"]);
    let x_107;
    x_107 = [];
    RT["poet/reader::get-char"](x_105);
    let x_108;
    for (;;) {
      let x_109;
      let x_110;
      let x_111;
      x_111 = RT["poet/reader::eof?"](x_105);
      if (RT.__truthy(x_111)) {
        x_110 = x_111;
      } else {
        x_110 = RT["poet::="](RT["poet/reader::peek-char"](x_105), "\"");
      };
      x_109 = RT["poet::not"](x_110);
      if (RT.__truthy(x_109)) {
        ;
      } else {
        break;
      };
      let x_112;
      x_112 = RT["poet/reader::get-char"](x_105);
      if (RT.__truthy(RT["poet::not="](x_112, "\\"))) {
        x_108 = x_107["push"](x_112);
      } else {
        x_108 = x_107["push"](RT["poet/reader::escape-string-char"](RT["poet/reader::get-char"](x_105), x_105));
      };
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](RT["poet/reader::peek-char"](x_105), "\"")))) {
      throw RT["poet::new"](Error, RT["poet::str"]("unclosed string literal at ", x_106));
    } else {
    };
    RT["poet/reader::get-char"](x_105);
    return x_107["join"]("");
  });
  RT.__def("poet/reader::read-list", function(x_113) {
    return RT["poet::apply"](RT["poet::list"], RT["poet/reader::read-sequence"](x_113, "(", ")"));
  });
  RT.__def("poet/reader::read-array", function(x_114) {
    return RT["poet/reader::read-sequence"](x_114, "[", "]");
  });
  RT.__def("poet/reader::read-record", function(x_115) {
    let x_116;
    x_116 = RT["poet/reader::read-sequence"](x_115, "{", "}");
    return RT["poet::apply"](RT["poet::record"], x_116);
  });
  RT.__def("poet/reader::read-object", function(x_117) {
    let x_118;
    x_118 = RT["poet/reader::read-sequence"](x_117, "{", "}");
    return RT["poet::apply"](RT["poet::object"], x_118);
  });
  RT.__def("poet/reader::read-sequence", function(x_119, x_120, x_121) {
    let x_122;
    x_122 = RT["poet::dup"](x_119["position"]);
    let x_123;
    x_123 = [];
    RT["poet/reader::get-char"](x_119);
    RT["poet/reader::skip-whitespace"](x_119);
    let x_124;
    for (;;) {
      let x_125;
      let x_126;
      let x_127;
      x_127 = RT["poet/reader::eof?"](x_119);
      if (RT.__truthy(x_127)) {
        x_126 = x_127;
      } else {
        x_126 = RT["poet::="](x_121, RT["poet/reader::peek-char"](x_119));
      };
      x_125 = RT["poet::not"](x_126);
      if (RT.__truthy(x_125)) {
        ;
      } else {
        break;
      };
      x_123["push"](RT["poet/reader::read-form"](x_119));
      x_124 = RT["poet/reader::skip-whitespace"](x_119);
    };
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_121, RT["poet/reader::peek-char"](x_119))))) {
      RT["poet/reader::unclosed-delimiter-error"](x_120, x_122);
    } else {
    };
    RT["poet/reader::get-char"](x_119);
    return x_123;
  });
  RT.__def("poet/reader::read-quote", function(x_128) {
    RT["poet/reader::get-char"](x_128);
    return RT["poet::list"](RT["poet::sym"]("poet::$$quote"), RT["poet/reader::read-form"](x_128));
  });
  RT.__def("poet/reader::read-quasiquote", function(x_129) {
    RT["poet/reader::get-char"](x_129);
    return RT["poet::list"](RT["poet::sym"]("poet::quasiquote"), RT["poet/reader::read-form"](x_129));
  });
  RT.__def("poet/reader::read-unquote", function(x_130) {
    RT["poet/reader::get-char"](x_130);
    if (RT.__truthy(RT["poet::="](RT["poet/reader::peek-char"](x_130), "@"))) {
      RT["poet/reader::get-char"](x_130);
      return RT["poet::list"](RT["poet::sym"]("poet::unquote-splicing"), RT["poet/reader::read-form"](x_130));
    } else {
      return RT["poet::list"](RT["poet::sym"]("poet::unquote"), RT["poet/reader::read-form"](x_130));
    };
  });
  RT.__def("poet/reader::read-atom", function(x_131) {
    let x_132;
    x_132 = [];
    let x_133;
    for (;;) {
      let x_134;
      let x_135;
      let x_136;
      x_136 = RT["poet/reader::eof?"](x_131);
      if (RT.__truthy(x_136)) {
        x_135 = x_136;
      } else {
        x_135 = RT["poet/reader::terminal?"](RT["poet/reader::peek-char"](x_131));
      };
      x_134 = RT["poet::not"](x_135);
      if (RT.__truthy(x_134)) {
        ;
      } else {
        break;
      };
      x_133 = x_132["push"](RT["poet/reader::get-char"](x_131));
    };
    return RT["poet/reader::parse-atom"](x_132["join"](""));
  });
  RT.__def("poet/reader::parse-atom", function(x_137) {
    if (RT.__truthy(RT["poet/reader::float-regex"]["test"](x_137))) {
      return parseFloat(x_137);
    } else {
      if (RT.__truthy(RT["poet/reader::int-regex"]["test"](x_137))) {
        return parseInt(x_137, 10);
      } else {
        if (RT.__truthy(x_137["startsWith"](":"))) {
          return RT["poet::keyword"](x_137["slice"](1));
        } else {
          return RT["poet::sym"](x_137);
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
          if (RT.__truthy(RT["poet::record?"](x_3))) {
            return RT["poet/expander::expand-record"](x_3, x_4);
          } else {
            if (RT.__truthy(RT["poet::object?"](x_3))) {
              return RT["poet/expander::expand-object"](x_3, x_4);
            } else {
              return x_3;
            };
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
              if (RT.__truthy(RT["poet::="](x_78, RT["poet::sym"]("poet::$$defmacro")))) {
                return RT["poet/expander::expand-defmacro"](x_74, x_77, x_76);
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
  RT.__def("poet/expander::expand-object", function(x_127, x_128) {
    let x_129;
    x_129 = Object["keys"](x_127);
    let x_130;
    let x_131;
    x_131 = [];
    let x_132;
    x_132 = Object["values"](x_127)[Symbol["iterator"]]();
    let x_133;
    x_133 = x_132["next"]();
    let x_134;
    for (;;) {
      let x_135;
      x_135 = RT["poet::not"](x_133["done"]);
      if (RT.__truthy(x_135)) {
        ;
      } else {
        break;
      };
      let x_136;
      x_136 = x_133["value"];
      x_133 = x_132["next"]();
      x_134 = x_131["push"](RT["poet/expander::expand"](x_136, x_128));
    };
    x_130 = x_131;
    return RT["poet::apply"](RT["poet::object"], RT["poet::interleave"](x_129, x_130));
  });
  RT.__def("poet/expander::expand-record", function(x_137, x_138) {
    let x_139;
    x_139 = Object["keys"](x_137);
    let x_140;
    let x_141;
    x_141 = [];
    let x_142;
    x_142 = Object["values"](x_137)[Symbol["iterator"]]();
    let x_143;
    x_143 = x_142["next"]();
    let x_144;
    for (;;) {
      let x_145;
      x_145 = RT["poet::not"](x_143["done"]);
      if (RT.__truthy(x_145)) {
        ;
      } else {
        break;
      };
      let x_146;
      x_146 = x_143["value"];
      x_143 = x_142["next"]();
      x_144 = x_141["push"](RT["poet/expander::expand"](x_146, x_138));
    };
    x_140 = x_141;
    RT["poet::interleave"](x_139, x_140);
    return RT["poet::apply"](RT["poet::record"], RT["poet::interleave"](x_139, x_140));
  });
  RT.__def("poet/expander::expand-def", function(x_147, x_148, x_149) {
    let x_150;
    x_150 = RT["poet/expander/env::bind"](x_148[0], x_149);
    let x_151;
    x_151 = RT["poet::list"](x_147, x_150, RT["poet/expander::expand"](x_148[1], x_149));
    return x_151;
  });
  RT.__def("poet/expander::expand-fn", function(x_152, x_153, x_154) {
    let x_155;
    x_155 = RT["poet/expander/env::extend"](x_154);
    let x_156;
    x_156 = x_153[0];
    let x_157;
    x_157 = x_153[1];
    let x_158;
    let x_159;
    x_159 = [];
    let x_160;
    x_160 = x_156[Symbol["iterator"]]();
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
      x_162 = x_159["push"](RT["poet/expander/env::bind"](x_164, x_155));
    };
    x_158 = x_159;
    let x_165;
    if (RT.__truthy(x_157)) {
      x_165 = RT["poet/expander/env::bind"](x_157, x_155);
    } else {
      x_165 = null;
    };
    return RT["poet::apply"](RT["poet::list"], x_152, x_158, x_165, RT["poet/expander::expand-body"](x_153["slice"](2), x_155));
  });
  RT.__def("poet/expander::expand-let", function(x_166, x_167, x_168) {
    let x_169;
    x_169 = RT["poet/expander/env::extend"](x_168);
    let x_170;
    x_170 = x_167[0][0];
    let x_171;
    x_171 = RT["poet/expander::expand"](x_167[0][1], x_168);
    let x_172;
    x_172 = RT["poet/expander/env::bind"](x_170, x_169);
    return RT["poet::apply"](RT["poet::list"], x_166, [x_172, x_171], RT["poet/expander::expand-body"](x_167["slice"](1), x_169));
  });
  RT.__def("poet/expander::expand-defsyntax", function(x_173, x_174, x_175) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_175)))) {
      throw RT["poet::new"](Error, "defsyntax is only allowed at top level");
    } else {
    };
    let x_176;
    x_176 = RT["poet/expander/env::resolve"](x_174[0], x_175);
    let x_177;
    x_177 = x_174["slice"](1);
    return RT["poet::list"](RT["poet::list"](RT["poet::sym"]("poet::$$get-property"), RT["poet::sym"]("js::RT"), "__defmacro"), x_176["name"], RT["poet::list"](RT["poet::sym"]("poet::$$fn"), [], null, RT["poet::list"](RT["poet::sym"]("poet/expander/syntax::make-syntax-rules-macro"), x_175["name"], RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_177))));
  });
  RT.__def("poet/expander::expand-defmacro", function(x_178, x_179, x_180) {
    if (RT.__truthy(RT["poet::not"](RT["poet/expander/env::top-level?"](x_180)))) {
      throw RT["poet::new"](Error, "defmacro is only allowed at top level");
    } else {
    };
    let x_181;
    x_181 = RT["poet/expander/env::resolve"](x_179[0], x_180);
    let x_182;
    x_182 = x_179[1];
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$get-property")], [RT["poet::sym"]("js::RT")], ["__defmacro"]]))], [x_181["name"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("poet::$$fn")], [Array["prototype"]["concat"]["apply"]([], [])], [null], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet/expander::expand"](x_182, x_180)], [x_180["name"]]]))]]))]]));
  });
  RT.__def("poet/expander::expand-try", function(x_183, x_184, x_185) {
    let x_186;
    x_186 = RT["poet/expander/env::extend"](x_185);
    if (RT.__truthy(x_184[1])) {
      RT["poet/expander/env::bind"](x_184[1], x_186);
    } else {
    };
    return RT["poet::list"](x_183, RT["poet/expander::expand"](x_184[0], x_185), x_184[1], RT["poet/expander::expand"](x_184[2], x_186), RT["poet/expander::expand"](x_184[3], x_185));
  });
})(RT);// begin poet/expander/env
(function init(RT) {
RT.__import('poet/expander/env', 'poet', null);
if (RT.__modules) { RT.__modules['poet/expander/env'].ready = true; }

  RT.__def("poet/expander/env::next-tag-id", 1);
  RT.__def("poet/expander/env::uids", RT["poet::new"](Map));
  RT.__def("poet/expander/env::tag-metadata", RT["poet::new"](Map));
  RT.__def("poet/expander/env::lexical-tag", function(x_1, x_2) {
    return RT["poet::record"]("env", x_1, "id", x_2);
  });
  RT.__def("poet/expander/env::lexical-env", function(x_3, x_4, x_5) {
    return RT["poet::record"]("name", x_3, "bindings", x_4, "parent", x_5);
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
            let x_108;
            x_108 = RT["poet::record"]("value", x_102);
            return x_103["set"](x_101[1], x_108);
          } else {
            if (RT.__truthy(RT["poet::not"](x_103["has"](x_101[1])))) {
              x_103["set"](x_101[1], []);
            } else {
            };
            let x_109;
            x_109 = RT["poet::record"]("value", x_102);
            return x_103["get"](x_101[1])["push"](x_109);
          };
        } else {
          if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("list")))) {
            let x_110;
            x_110 = RT["poet::list?"](x_102);
            if (RT.__truthy(x_110)) {
              return RT["poet/expander/syntax::try-pattern"](x_101[1], RT["poet::apply"](RT["poet::array"], x_102), x_103, x_104);
            } else {
              return x_110;
            };
          } else {
            if (RT.__truthy(RT["poet::="](x_106, RT["poet::keyword"]("array")))) {
              let x_111;
              x_111 = RT["poet::array?"](x_102);
              if (RT.__truthy(x_111)) {
                return RT["poet/expander/syntax::try-pattern"](x_101[1], x_102, x_103, x_104);
              } else {
                return x_111;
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
  RT.__def("poet/expander/syntax::try-seq-pattern", function(x_112, x_113, x_114, x_115, x_116, x_117) {
    if (RT.__truthy(RT["poet::="](x_116, x_112["length"]))) {
      return RT["poet::="](x_117, x_113["length"]);
    } else {
      if (RT.__truthy(RT["poet::="](RT["poet::keyword"]("many"), x_112[x_116][0]))) {
        let x_118;
        x_118 = RT["poet/expander/syntax::try-many-pattern"](x_112[x_116], x_113, x_114, x_115, x_116, x_117);
        return RT["poet/expander/syntax::try-seq-pattern"](x_112, x_113, x_114, x_115, RT["poet::inc"](x_116), x_118);
      } else {
        if (RT.__truthy(RT["poet::>="](x_117, x_113["length"]))) {
          return false;
        } else {
          if (RT.__truthy(RT["poet/expander/syntax::try-pattern"](x_112[x_116], x_113[x_117], x_114, x_115))) {
            return RT["poet/expander/syntax::try-seq-pattern"](x_112, x_113, x_114, x_115, RT["poet::inc"](x_116), RT["poet::inc"](x_117));
          } else {
            return null;
          };
        };
      };
    };
  });
  RT.__def("poet/expander/syntax::try-many-pattern", function(x_119, x_120, x_121, x_122, x_123) {
    let x_124;
    x_124 = x_119[1];
    let x_125;
    x_125 = x_119[2];
    let x_126;
    x_126 = [];
    let x_127;
    x_127 = x_125[Symbol["iterator"]]();
    let x_128;
    x_128 = x_127["next"]();
    let x_129;
    for (;;) {
      let x_130;
      x_130 = RT["poet::not"](x_128["done"]);
      if (RT.__truthy(x_130)) {
        ;
      } else {
        break;
      };
      let x_131;
      x_131 = x_128["value"];
      x_128 = x_127["next"]();
      x_129 = x_126["push"](x_121["set"](x_131, []));
    };
    return RT["poet/expander/syntax::try-many-pattern*"](x_124, x_120, x_121, x_122, x_123);
  });
  RT.__def("poet/expander/syntax::try-many-pattern*", function(x_132, x_133, x_134, x_135, x_136) {
    let x_137;
    let x_138;
    x_138 = RT["poet::<"](x_136, x_133["length"]);
    if (RT.__truthy(x_138)) {
      x_137 = RT["poet/expander/syntax::try-pattern"](x_132, x_133[x_136], x_134, RT["poet::inc"](x_135));
    } else {
      x_137 = x_138;
    };
    if (RT.__truthy(x_137)) {
      return RT["poet/expander/syntax::try-many-pattern*"](x_132, x_133, x_134, x_135, RT["poet::inc"](x_136));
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
  RT.__def("poet/match::split-predicated-sym", function(x_9) {
    let x_10;
    x_10 = x_9["name"]["split"](":");
    let x_11;
    x_11 = RT["poet/expander/env::apply-tag"](RT["poet::sym"](x_10[0]), RT["poet/match::tag"]);
    let x_12;
    x_12 = RT["poet/expander/env::apply-tag"](RT["poet::sym"](x_10[1]), RT["poet/match::tag"]);
    return [x_11, x_12];
  });
  RT.__def("poet/match::target-var", RT["poet::sym"]("target"));
  RT.__def("poet/match::success-var", RT["poet::sym"]("success"));
  RT.__def("poet/match::result-var", RT["poet::sym"]("result"));
  RT.__def("poet/match::wrap-success", function(x_13) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("do")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::success-var"]], [true]]))], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("set!")], [RT["poet/match::result-var"]], [x_13]]))]]));
  });
  RT.__def("poet/match::wrap-clause", function(x_14) {
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when-not")], [RT["poet/match::success-var"]], [x_14]]));
  });
  RT.__def("poet/match::wrap-clauses", function(x_15, x_16) {
    let x_17;
    let x_18;
    x_18 = [];
    let x_19;
    x_19 = x_16[Symbol["iterator"]]();
    let x_20;
    x_20 = x_19["next"]();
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
      x_23 = x_20["value"];
      x_20 = x_19["next"]();
      x_21 = x_18["push"](RT["poet/match::wrap-clause"](x_23));
    };
    x_17 = x_18;
    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [Array["prototype"]["concat"]["apply"]([], [[RT["poet/match::success-var"]], [false], [RT["poet/match::result-var"]], [null], [RT["poet/match::target-var"]], [x_15]])], x_17, [RT["poet/match::result-var"]]]));
  });
  RT.__def("poet/match::lit?", function(x_24) {
    let x_25;
    x_25 = RT["poet::keyword?"](x_24);
    if (RT.__truthy(x_25)) {
      return x_25;
    } else {
      let x_26;
      x_26 = RT["poet::string?"](x_24);
      if (RT.__truthy(x_26)) {
        return x_26;
      } else {
        let x_27;
        x_27 = RT["poet::number?"](x_24);
        if (RT.__truthy(x_27)) {
          return x_27;
        } else {
          let x_28;
          x_28 = RT["poet::bool?"](x_24);
          if (RT.__truthy(x_28)) {
            return x_28;
          } else {
            let x_29;
            x_29 = RT["poet::nil?"](x_24);
            if (RT.__truthy(x_29)) {
              return x_29;
            } else {
              return RT["poet::void?"](x_24);
            };
          };
        };
      };
    };
  });
  RT.__def("poet/match::compile-pattern", function(x_30, x_31, x_32, x_33) {
    if (RT.__truthy(RT["poet/match::lit?"](x_30))) {
      let x_34;
      x_34 = RT["poet::record"]("type", RT["poet::keyword"]("test="), "value", RT["poet::keyword"]("pat"), "target", x_33, "path", x_31);
      return [x_34];
    } else {
      if (RT.__truthy(RT["poet/match::predicated-sym?"](x_30))) {
        let x_35;
        x_35 = RT["poet/match::split-predicated-sym"](x_30, x_32);
        let x_36;
        x_36 = RT["poet::record"]("type", RT["poet::keyword"]("predicate"), "sym", x_35[1], "target", x_33, "path", x_31);
        return RT["poet/match::acat"]([x_36], RT["poet/match::compile-pattern"](x_35[0], x_31, x_32));
      } else {
        if (RT.__truthy(RT["poet::sym?"](x_30))) {
          let x_37;
          x_37 = RT["poet::record"]("type", RT["poet::keyword"]("bind"), "sym", x_30, "target", x_33, "path", x_31);
          return [x_37];
        } else {
          if (RT.__truthy(RT["poet/match::variadic-array?"](x_30))) {
            return RT["poet/match::compile-variadic-array"](x_30, x_31, x_32, x_33);
          } else {
            if (RT.__truthy(RT["poet::array?"](x_30))) {
              return RT["poet/match::compile-fixed-length-array"](x_30, x_31, x_32, x_33);
            } else {
              if (RT.__truthy(RT["poet::list?"](x_30))) {
                return RT["poet/match::compile-list-pattern"](x_30, x_31, x_32, x_33);
              } else {
                throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in compile-pattern on ", x_30));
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
    x_58 = RT["poet::record"]("type", RT["poet::keyword"]("check-type"), "value", RT["poet::sym"]("js::Array"), "target", x_55, "path", x_53);
    let x_59;
    x_59 = RT["poet::record"]("type", RT["poet::keyword"]("check>="), "value", x_57, "target", x_55, "path", Array["prototype"]["concat"]["apply"]([], [x_53, [RT["poet::keyword"]("length")]]));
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
    x_69 = RT["poet::record"]("type", RT["poet::keyword"]("bind-slice"), "sym", x_67, "index", x_57, "target", x_55, "path", x_53);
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
    x_77 = RT["poet::record"]("type", RT["poet::keyword"]("check-type"), "value", RT["poet::sym"]("js::Array"), "target", x_75, "path", x_73);
    let x_78;
    x_78 = RT["poet::record"]("type", RT["poet::keyword"]("check="), "value", x_76, "target", x_75, "path", Array["prototype"]["concat"]["apply"]([], [x_73, [RT["poet::keyword"]("length")]]));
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
  let x_96;
  x_96 = function() {
    let x_97;
    x_97 = function(x_98) {
      let x_99;
      x_99 = function(x_100, x_101, x_102) {
        let x_103;
        x_103 = RT["poet::first"](RT["poet::rest"](x_100));
        let x_104;
        x_104 = RT["poet::apply"](RT["poet::array"], RT["poet::rest"](RT["poet::rest"](x_100)));
        let x_105;
        x_105 = [];
        let x_106;
        x_106 = 0;
        let x_107;
        for (;;) {
          let x_108;
          x_108 = RT["poet::<"](x_106, x_104["length"]);
          if (RT.__truthy(x_108)) {
            ;
          } else {
            break;
          };
          let x_109;
          x_109 = x_104[x_106];
          let x_110;
          x_110 = x_104[RT["poet::+"](x_106, 1)];
          let x_111;
          x_111 = x_104[RT["poet::+"](x_106, 2)];
          let x_112;
          x_112 = x_104[RT["poet::+"](x_106, 3)];
          let x_113;
          x_113 = x_104[RT["poet::+"](x_106, 4)];
          if (RT.__truthy(RT["poet::="](x_110, RT["poet::keyword"]("=")))) {
            x_106 = RT["poet::+"](x_106, 3);
            let x_114;
            x_114 = RT["poet::record"]("pattern", RT["poet/match::acat"](RT["poet/match::compile-pattern"](x_109, [], x_101, RT["poet/match::target-var"])), "success", x_111);
            x_107 = x_105["push"](x_114);
          } else {
            let x_115;
            let x_116;
            x_116 = RT["poet::="](x_110, RT["poet::keyword"]("where"));
            if (RT.__truthy(x_116)) {
              x_115 = RT["poet::="](x_112, RT["poet::keyword"]("="));
            } else {
              x_115 = x_116;
            };
            if (RT.__truthy(x_115)) {
              x_106 = RT["poet::+"](x_106, 5);
              let x_117;
              let x_118;
              x_118 = RT["poet::record"]("type", RT["poet::keyword"]("where"), "expr", x_111);
              x_117 = RT["poet::record"]("pattern", RT["poet/match::acat"](RT["poet/match::compile-pattern"](x_109, [], x_101, RT["poet/match::target-var"]), x_118), "success", x_113);
              x_107 = x_105["push"](x_117);
            } else {
              throw RT["poet::new"](Error, RT["poet::str"]("unable to parse match clauses ", x_104));
            };
          };
        };
        let x_119;
        let x_120;
        x_120 = [];
        let x_121;
        x_121 = x_105[Symbol["iterator"]]();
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
          x_123 = x_120["push"](RT["poet/match::nodes->syntax"](x_125["pattern"], RT["poet/match::wrap-success"](x_125["success"])));
        };
        x_119 = x_120;
        return RT["poet/match::wrap-clauses"](x_103, x_119);
      };
      return function(x_126, x_127) {
        let x_128;
        x_128 = RT["poet/expander/env::make-lexical-env-from-module"](x_98);
        let x_129;
        x_129 = RT["poet/expander/env::make-tag"](x_128);
        let x_130;
        x_130 = RT["poet/expander/env::apply-tag"](x_126, x_129);
        let x_131;
        x_131 = x_99(x_130, x_129, x_127);
        let x_132;
        x_132 = RT["poet/expander/env::apply-tag"](x_131, x_129);
        return x_132;
      };
    };
    return x_97("poet/match");
  };
  RT["__defmacro"]("poet/match::match", x_96);
  let x_133;
  x_133 = function() {
    return RT["poet/expander/syntax::make-syntax-rules-macro"]("poet/match", [RT["poet::list"](RT["poet::sym"]("defn"), RT["poet::sym"]("?name"), RT["poet::sym"]("?pats"), RT["poet::sym"]("...")), RT["poet::list"](RT["poet::sym"]("def"), RT["poet::sym"]("?name"), RT["poet::list"](RT["poet::sym"]("fn"), [RT["poet::keyword"](""), RT["poet::sym"]("args")], RT["poet::list"](RT["poet::sym"]("match"), RT["poet::sym"]("args"), RT["poet::sym"]("?pats"), RT["poet::sym"]("..."))))]);
  };
  RT["__defmacro"]("poet/match::defn", x_133);
  RT.__def("poet/match::nodes->syntax", function(x_134, x_135) {
    if (RT.__truthy(RT["poet::empty?"](x_134))) {
      return x_135;
    } else {
      let x_136;
      x_136 = RT["poet::first"](x_134);
      let x_137;
      x_137 = RT["poet/match::nodes->syntax"](RT["poet::rest"](x_134), x_135);
      let x_138;
      x_138 = x_136["type"];
      if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("bind")))) {
        return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [Array["prototype"]["concat"]["apply"]([], [[x_136["sym"]], [RT["poet/match::project"](x_136["target"], x_136["path"])]])], [x_137]]));
      } else {
        if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("bind-slice")))) {
          return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("let")], [Array["prototype"]["concat"]["apply"]([], [[x_136["sym"]], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](".slice")], [RT["poet/match::project"](x_136["target"], x_136["path"])], [x_136["index"]]]))]])], [x_137]]));
        } else {
          if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("check=")))) {
            return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("=")], [RT["poet/match::project"](x_136["target"], x_136["path"])], [x_136["value"]]]))], [x_137]]));
          } else {
            if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("check>=")))) {
              return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"](">=")], [RT["poet/match::project"](x_136["target"], x_136["path"])], [x_136["value"]]]))], [x_137]]));
            } else {
              if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("check-type")))) {
                return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("instance?")], [RT["poet/match::project"](x_136["target"], x_136["path"])], [x_136["value"]]]))], [x_137]]));
              } else {
                if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("predicate")))) {
                  return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[x_136["sym"]], [RT["poet/match::project"](x_136["target"], x_136["path"])]]))], [x_137]]));
                } else {
                  if (RT.__truthy(RT["poet::="](x_138, RT["poet::keyword"]("where")))) {
                    return RT["poet::apply"](RT["poet::list"], Array["prototype"]["concat"]["apply"]([], [[RT["poet::sym"]("when")], [x_136["expr"]], [x_137]]));
                  } else {
                    throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in nodes->syntax on node ", x_136));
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
RT.__import('poet/compiler', 'poet/reader', null);
RT.__import('poet/compiler', 'poet/compiler/linearizer', 'l');
RT.__import('poet/compiler', 'poet/compiler/emitter', 'e');
if (RT.__modules) { RT.__modules['poet/compiler'].ready = true; }

  RT.__def("poet/compiler::*log-emitted-js*", false);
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
    if (RT.__truthy(RT["poet/compiler::*log-emitted-js*"])) {
      RT["poet::println"](x_24);
    } else {
    };
    return x_24;
  });
  RT.__def("poet/compiler::compile-and-eval", function(x_25, x_26, x_27) {
    let x_28;
    x_28 = RT["poet/compiler::compile-top-level"](x_25, x_26);
    if (RT.__truthy(RT["poet/compiler::*log-emitted-js*"])) {
      RT["poet::println"](x_28);
    } else {
    };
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

  RT.__def("poet/compiler/linearizer::local-env", function(x_1, x_2) {
    return RT["poet::record"]("bindings", x_1, "parent", x_2);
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
          if (RT.__truthy(RT["poet::record?"](x_39))) {
            return RT["poet/compiler/linearizer::linearize-record"](x_39, x_40, x_41, x_42);
          } else {
            if (RT.__truthy(RT["poet::object?"](x_39))) {
              return RT["poet/compiler/linearizer::linearize-object"](x_39, x_40, x_41, x_42);
            } else {
              return RT["poet/compiler/linearizer::linearize-literal"](x_39, x_40, x_41, x_42);
            };
          };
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
              if (RT.__truthy(RT["poet::record?"](x_43))) {
                return RT["poet/compiler/linearizer::linearize-name"](x_43, x_44, x_45);
              } else {
                if (RT.__truthy(RT["poet::object?"](x_43))) {
                  return RT["poet/compiler/linearizer::linearize-name"](x_43, x_44, x_45);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("fallthrough in linearize-expr on ", x_43));
                };
              };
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
              if (RT.__truthy(RT["poet::record?"](x_62))) {
                return RT["poet/compiler/linearizer::linearize-quoted-record-expr"](x_62, x_63, x_64);
              } else {
                if (RT.__truthy(RT["poet::object?"](x_62))) {
                  return RT["poet/compiler/linearizer::linearize-quoted-object-expr"](x_62, x_63, x_64);
                } else {
                  throw RT["poet::new"](Error, RT["poet::str"]("unquotable form: ", x_62));
                };
              };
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
  RT.__def("poet/compiler/linearizer::linearize-object*", function(x_140, x_141, x_142, x_143, x_144) {
    let x_145;
    x_145 = Object["keys"](x_140);
    let x_146;
    let x_147;
    x_147 = [];
    let x_148;
    x_148 = x_145[Symbol["iterator"]]();
    let x_149;
    x_149 = x_148["next"]();
    let x_150;
    for (;;) {
      let x_151;
      x_151 = RT["poet::not"](x_149["done"]);
      if (RT.__truthy(x_151)) {
        ;
      } else {
        break;
      };
      let x_152;
      x_152 = x_149["value"];
      x_149 = x_148["next"]();
      x_150 = x_147["push"](RT["poet/compiler/linearizer::linearize-expr"](x_140[x_152], x_141, x_143));
    };
    x_146 = x_147;
    let x_153;
    let x_154;
    x_154 = [];
    let x_155;
    x_155 = x_145[Symbol["iterator"]]();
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
      x_157 = x_154["push"]([RT["poet::keyword"]("lit"), x_159]);
    };
    x_153 = x_154;
    let x_160;
    x_160 = x_142([RT["poet::keyword"]("call"), x_144, RT["poet::interleave"](x_153, x_146)]);
    return RT["poet/compiler/linearizer::write!"](x_141, x_160);
  });
  RT.__def("poet/compiler/linearizer::linearize-quoted-object-expr*", function(x_161, x_162, x_163, x_164) {
    let x_165;
    x_165 = Object["keys"](x_161);
    let x_166;
    let x_167;
    x_167 = [];
    let x_168;
    x_168 = x_165[Symbol["iterator"]]();
    let x_169;
    x_169 = x_168["next"]();
    let x_170;
    for (;;) {
      let x_171;
      x_171 = RT["poet::not"](x_169["done"]);
      if (RT.__truthy(x_171)) {
        ;
      } else {
        break;
      };
      let x_172;
      x_172 = x_169["value"];
      x_169 = x_168["next"]();
      x_170 = x_167["push"](RT["poet/compiler/linearizer::linearize-quote-expr"](x_161[x_172], x_162, x_163));
    };
    x_166 = x_167;
    let x_173;
    let x_174;
    x_174 = [];
    let x_175;
    x_175 = x_165[Symbol["iterator"]]();
    let x_176;
    x_176 = x_175["next"]();
    let x_177;
    for (;;) {
      let x_178;
      x_178 = RT["poet::not"](x_176["done"]);
      if (RT.__truthy(x_178)) {
        ;
      } else {
        break;
      };
      let x_179;
      x_179 = x_176["value"];
      x_176 = x_175["next"]();
      x_177 = x_174["push"]([RT["poet::keyword"]("lit"), x_179]);
    };
    x_173 = x_174;
    let x_180;
    x_180 = RT["poet::interleave"](x_173, x_166);
    return [RT["poet::keyword"]("call"), x_164, x_180];
  });
  RT.__def("poet/compiler/linearizer::linearize-quoted-object-expr", function(x_181, x_182, x_183) {
    return RT["poet/compiler/linearizer::linearize-quoted-object-expr*"](x_181, x_182, x_183, [RT["poet::keyword"]("global"), "poet::object"]);
  });
  RT.__def("poet/compiler/linearizer::linearize-quoted-record-expr", function(x_184, x_185, x_186) {
    return RT["poet/compiler/linearizer::linearize-quoted-object-expr*"](x_184, x_185, x_186, [RT["poet::keyword"]("global"), "poet::record"]);
  });
  RT.__def("poet/compiler/linearizer::linearize-quoted-object", function(x_187, x_188, x_189, x_190) {
    return RT["poet/compiler/linearizer::write!"](x_188, x_189(RT["poet/compiler/linearizer::linearize-quoted-object-expr"](x_187, x_188, x_190)));
  });
  RT.__def("poet/compiler/linearizer::linearize-quoted-record", function(x_191, x_192, x_193, x_194) {
    return RT["poet/compiler/linearizer::write!"](x_192, x_193(RT["poet/compiler/linearizer::linearize-quoted-record-expr"](x_191, x_192, x_194)));
  });
  RT.__def("poet/compiler/linearizer::linearize-object", function(x_195, x_196, x_197, x_198) {
    return RT["poet/compiler/linearizer::linearize-object*"](x_195, x_196, x_197, x_198, [RT["poet::keyword"]("global"), "poet::object"]);
  });
  RT.__def("poet/compiler/linearizer::linearize-record", function(x_199, x_200, x_201, x_202) {
    return RT["poet/compiler/linearizer::linearize-object*"](x_199, x_200, x_201, x_202, [RT["poet::keyword"]("global"), "poet::record"]);
  });
  RT.__def("poet/compiler/linearizer::linearize-list", function(x_203, x_204, x_205, x_206) {
    let x_207;
    x_207 = RT["poet::apply"](RT["poet::array"], x_203);
    let x_208;
    x_208 = x_207[0];
    if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$let")))) {
      return RT["poet/compiler/linearizer::linearize-let"](x_207, x_204, x_205, x_206);
    } else {
      if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$set!")))) {
        return RT["poet/compiler/linearizer::linearize-set"](x_207, x_204, x_205, x_206);
      } else {
        if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$def")))) {
          return RT["poet/compiler/linearizer::linearize-def"](x_207, x_204, x_205, x_206);
        } else {
          if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$do")))) {
            return RT["poet/compiler/linearizer::linearize-body"](x_207["slice"](1), x_204, x_205, x_206);
          } else {
            if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$set-property!")))) {
              return RT["poet/compiler/linearizer::linearize-set-property"](x_207, x_204, x_205, x_206);
            } else {
              if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$invoke")))) {
                return RT["poet/compiler/linearizer::linearize-invoke"](x_207, x_204, x_205, x_206);
              } else {
                if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$get-property")))) {
                  return RT["poet/compiler/linearizer::linearize-get-property"](x_207, x_204, x_205, x_206);
                } else {
                  if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$fn")))) {
                    return RT["poet/compiler/linearizer::linearize-fn"](x_207, x_204, x_205, x_206);
                  } else {
                    if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$if")))) {
                      return RT["poet/compiler/linearizer::linearize-if"](x_207, x_204, x_205, x_206);
                    } else {
                      if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$while")))) {
                        return RT["poet/compiler/linearizer::linearize-while"](x_207, x_204, x_205, x_206);
                      } else {
                        if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$quote")))) {
                          return RT["poet/compiler/linearizer::linearize-quote"](x_207, x_204, x_205, x_206);
                        } else {
                          if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$try")))) {
                            return RT["poet/compiler/linearizer::linearize-try"](x_207, x_204, x_205, x_206);
                          } else {
                            if (RT.__truthy(RT["poet::="](x_208, RT["poet::sym"]("poet::$$throw")))) {
                              return RT["poet/compiler/linearizer::linearize-throw"](x_207, x_204, x_205, x_206);
                            } else {
                              return RT["poet/compiler/linearizer::linearize-call"](x_207, x_204, x_205, x_206);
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
  RT.__def("poet/compiler/linearizer::linearize-throw", function(x_209, x_210, x_211, x_212) {
    let x_213;
    x_213 = RT["poet/compiler/linearizer::linearize-expr"](x_209[1], x_210, x_212);
    return RT["poet/compiler/linearizer::write!"](x_210, [RT["poet::keyword"]("throw"), x_213]);
  });
  RT.__def("poet/compiler/linearizer::linearize-set", function(x_214, x_215, x_216, x_217) {
    let x_218;
    x_218 = x_214[1];
    let x_219;
    x_219 = x_214[2];
    RT["poet/compiler/linearizer::linearize*"](x_219, x_215, RT["poet/compiler/linearizer::make-var-tracer"](RT["poet/compiler/linearizer::resolve"](x_218, x_217)), x_217);
    return RT["poet/compiler/linearizer::linearize*"](x_218, x_215, x_216, x_217);
  });
  RT.__def("poet/compiler/linearizer::linearize-let", function(x_220, x_221, x_222, x_223) {
    let x_224;
    x_224 = RT["poet/compiler/linearizer::extend-env"](x_223);
    let x_225;
    x_225 = x_220[1][0];
    let x_226;
    x_226 = x_220[1][1];
    let x_227;
    x_227 = x_220["slice"](2);
    let x_228;
    x_228 = RT["poet/compiler/linearizer::bind-local"](x_225, x_221, x_224, true);
    RT["poet/compiler/linearizer::linearize*"](x_226, x_221, RT["poet/compiler/linearizer::make-var-tracer"](x_228), x_223);
    return RT["poet/compiler/linearizer::linearize-body"](x_227, x_221, x_222, x_224);
  });
  RT.__def("poet/compiler/linearizer::linearize-body", function(x_229, x_230, x_231, x_232) {
    let x_233;
    x_233 = function(x_234, x_235) {
      let x_236;
      if (RT.__truthy(RT["poet::="](x_235, RT["poet::dec"](x_229["length"])))) {
        x_236 = x_231;
      } else {
        x_236 = RT["poet/compiler/linearizer::nop-tracer"];
      };
      return RT["poet/compiler/linearizer::linearize*"](x_234, x_230, x_236, x_232);
    };
    return x_229["forEach"](x_233);
  });
  RT.__def("poet/compiler/linearizer::linearize-set-property", function(x_237, x_238, x_239, x_240) {
    let x_241;
    x_241 = RT["poet/compiler/linearizer::linearize-expr"](x_237[1], x_238, x_240);
    let x_242;
    x_242 = RT["poet/compiler/linearizer::linearize-expr"](x_237[2], x_238, x_240);
    RT["poet/compiler/linearizer::linearize*"](x_237[3], x_238, RT["poet/compiler/linearizer::make-prop-tracer"](x_241, x_242), x_240);
    return RT["poet/compiler/linearizer::write!"](x_238, x_239([RT["poet::keyword"]("prop"), x_241, x_242]));
  });
  RT.__def("poet/compiler/linearizer::linearize-get-property", function(x_243, x_244, x_245, x_246) {
    let x_247;
    x_247 = RT["poet/compiler/linearizer::linearize-expr"](x_243[1], x_244, x_246);
    let x_248;
    x_248 = RT["poet/compiler/linearizer::linearize-expr"](x_243[2], x_244, x_246);
    return RT["poet/compiler/linearizer::write!"](x_244, x_245([RT["poet::keyword"]("prop"), x_247, x_248]));
  });
  RT.__def("poet/compiler/linearizer::linearize-if", function(x_249, x_250, x_251, x_252) {
    let x_253;
    x_253 = x_249[1];
    let x_254;
    x_254 = x_249[2];
    let x_255;
    x_255 = x_249[3];
    let x_256;
    x_256 = RT["poet/compiler/linearizer::linearize-expr"](x_253, x_250, x_252);
    let x_257;
    x_257 = [];
    let x_258;
    x_258 = [];
    RT["poet/compiler/linearizer::linearize*"](x_254, x_257, x_251, x_252);
    RT["poet/compiler/linearizer::linearize*"](x_255, x_258, x_251, x_252);
    return RT["poet/compiler/linearizer::write!"](x_250, [RT["poet::keyword"]("if"), x_256, x_257, x_258]);
  });
  RT.__def("poet/compiler/linearizer::linearize-fn", function(x_259, x_260, x_261, x_262) {
    let x_263;
    x_263 = RT["poet/compiler/linearizer::extend-env"](x_262);
    let x_264;
    x_264 = x_259[1];
    let x_265;
    x_265 = x_259[2];
    let x_266;
    x_266 = x_259["slice"](3);
    let x_267;
    x_267 = [];
    let x_268;
    let x_269;
    x_269 = function(x_270) {
      return RT["poet/compiler/linearizer::bind-local"](x_270, null, x_263, false);
    };
    x_268 = x_264["map"](x_269);
    let x_271;
    if (RT.__truthy(x_265)) {
      x_271 = RT["poet/compiler/linearizer::bind-local"](x_265, null, x_263, false);
    } else {
      x_271 = null;
    };
    RT["poet/compiler/linearizer::linearize-body"](x_266, x_267, RT["poet/compiler/linearizer::return-tracer"], x_263);
    return RT["poet/compiler/linearizer::write!"](x_260, x_261([RT["poet::keyword"]("fn"), x_268, x_271, x_267]));
  });
  RT.__def("poet/compiler/linearizer::linearize-while", function(x_272, x_273, x_274, x_275) {
    let x_276;
    x_276 = RT["poet/compiler/linearizer::gen-local"](x_273);
    let x_277;
    x_277 = [];
    let x_278;
    x_278 = [];
    let x_279;
    x_279 = x_272[1];
    let x_280;
    x_280 = x_272["slice"](2);
    let x_281;
    x_281 = RT["poet/compiler/linearizer::linearize-name"](x_279, x_277, x_275);
    RT["poet/compiler/linearizer::linearize-body"](x_280, x_278, RT["poet/compiler/linearizer::make-var-tracer"](x_276), x_275);
    let x_282;
    x_282 = x_277["concat"]([[RT["poet::keyword"]("if"), x_281, [[RT["poet::keyword"]("nop")]], [[RT["poet::keyword"]("break")]]]], x_278);
    let x_283;
    x_283 = [RT["poet::keyword"]("loop"), x_282];
    RT["poet/compiler/linearizer::write!"](x_273, x_283);
    return RT["poet/compiler/linearizer::write!"](x_273, x_274(x_276));
  });
  RT.__def("poet/compiler/linearizer::linearize-call", function(x_284, x_285, x_286, x_287) {
    let x_288;
    x_288 = RT["poet/compiler/linearizer::linearize-exprs"](x_284, x_285, x_287);
    let x_289;
    let x_290;
    x_290 = x_288[0];
    let x_291;
    x_291 = x_288["slice"](1);
    x_289 = [RT["poet::keyword"]("call"), x_290, x_291];
    return RT["poet/compiler/linearizer::write!"](x_285, x_286(x_289));
  });
  RT.__def("poet/compiler/linearizer::linearize-invoke", function(x_292, x_293, x_294, x_295) {
    let x_296;
    x_296 = RT["poet/compiler/linearizer::linearize-exprs"](x_292["slice"](1), x_293, x_295);
    let x_297;
    let x_298;
    let x_299;
    x_299 = x_296[0];
    let x_300;
    x_300 = x_296[1];
    x_298 = [RT["poet::keyword"]("prop"), x_299, x_300];
    let x_301;
    x_301 = x_296["slice"](2);
    x_297 = [RT["poet::keyword"]("call"), x_298, x_301];
    return RT["poet/compiler/linearizer::write!"](x_293, x_294(x_297));
  });
  RT.__def("poet/compiler/linearizer::linearize-def", function(x_302, x_303, x_304, x_305) {
    let x_306;
    x_306 = x_302[1];
    let x_307;
    x_307 = x_302[2];
    let x_308;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_305))) {
      let x_309;
      x_309 = x_306["name"];
      x_308 = [RT["poet::keyword"]("global"), x_309];
    } else {
      x_308 = RT["poet/compiler/linearizer::bind-local"](x_306, x_303, x_305, true);
    };
    let x_310;
    if (RT.__truthy(RT["poet/compiler/linearizer::top-level?"](x_305))) {
      x_310 = RT["poet/compiler/linearizer::make-def-tracer"](x_308);
    } else {
      x_310 = RT["poet/compiler/linearizer::make-var-tracer"](x_308);
    };
    RT["poet/compiler/linearizer::linearize*"](x_307, x_303, x_310, x_305);
    return RT["poet/compiler/linearizer::write!"](x_303, x_304(x_308));
  });
  RT.__def("poet/compiler/linearizer::linearize-quote", function(x_311, x_312, x_313, x_314) {
    if (RT.__truthy(RT["poet::array?"](x_311[1]))) {
      let x_315;
      let x_316;
      x_316 = [];
      let x_317;
      x_317 = x_311[1][Symbol["iterator"]]();
      let x_318;
      x_318 = x_317["next"]();
      let x_319;
      for (;;) {
        let x_320;
        x_320 = RT["poet::not"](x_318["done"]);
        if (RT.__truthy(x_320)) {
          ;
        } else {
          break;
        };
        let x_321;
        x_321 = x_318["value"];
        x_318 = x_317["next"]();
        x_319 = x_316["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_321), x_312, x_314));
      };
      x_315 = x_316;
      return RT["poet/compiler/linearizer::write!"](x_312, x_313([RT["poet::keyword"]("array"), x_315]));
    } else {
      if (RT.__truthy(RT["poet::list?"](x_311[1]))) {
        let x_322;
        let x_323;
        x_323 = [];
        let x_324;
        x_324 = x_311[1][Symbol["iterator"]]();
        let x_325;
        x_325 = x_324["next"]();
        let x_326;
        for (;;) {
          let x_327;
          x_327 = RT["poet::not"](x_325["done"]);
          if (RT.__truthy(x_327)) {
            ;
          } else {
            break;
          };
          let x_328;
          x_328 = x_325["value"];
          x_325 = x_324["next"]();
          x_326 = x_323["push"](RT["poet/compiler/linearizer::linearize-expr"](RT["poet::list"](RT["poet::sym"]("poet::$$quote"), x_328), x_312, x_314));
        };
        x_322 = x_323;
        return RT["poet/compiler/linearizer::write!"](x_312, x_313([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::list"], x_322]));
      } else {
        if (RT.__truthy(RT["poet::keyword?"](x_311[1]))) {
          return RT["poet/compiler/linearizer::write!"](x_312, x_313([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::keyword"], [[RT["poet::keyword"]("lit"), x_311[1]["name"]]]]));
        } else {
          if (RT.__truthy(RT["poet::sym?"](x_311[1]))) {
            return RT["poet/compiler/linearizer::write!"](x_312, x_313([RT["poet::keyword"]("call"), [RT["poet::keyword"]("global"), "poet::sym"], [[RT["poet::keyword"]("lit"), x_311[1]["name"]]]]));
          } else {
            if (RT.__truthy(RT["poet::object?"](x_311[1]))) {
              return RT["poet/compiler/linearizer::write!"](x_312, x_313(RT["poet/compiler/linearizer::linearize-quoted-object"](x_311[1], x_312, x_313, x_314)));
            } else {
              if (RT.__truthy(RT["poet::record?"](x_311[1]))) {
                return RT["poet/compiler/linearizer::write!"](x_312, x_313(RT["poet/compiler/linearizer::linearize-quoted-record"](x_311[1], x_312, x_313, x_314)));
              } else {
                return RT["poet/compiler/linearizer::linearize*"](x_311[1], x_312, x_313, x_314);
              };
            };
          };
        };
      };
    };
  });
  RT.__def("poet/compiler/linearizer::linearize-try", function(x_329, x_330, x_331, x_332) {
    let x_333;
    x_333 = x_329[1];
    let x_334;
    x_334 = x_329[2];
    let x_335;
    x_335 = x_329[3];
    let x_336;
    x_336 = x_329[4];
    let x_337;
    x_337 = [];
    let x_338;
    x_338 = [];
    let x_339;
    x_339 = [];
    let x_340;
    x_340 = null;
    RT["poet/compiler/linearizer::linearize*"](x_333, x_337, x_331, x_332);
    if (RT.__truthy(x_334)) {
      let x_341;
      x_341 = RT["poet/compiler/linearizer::extend-env"](x_332);
      x_340 = RT["poet/compiler/linearizer::bind-local"](x_334, null, x_341, false);
      RT["poet/compiler/linearizer::linearize*"](x_335, x_338, x_331, x_341);
    } else {
    };
    if (RT.__truthy(x_336)) {
      RT["poet/compiler/linearizer::linearize*"](x_336, x_339, RT["poet/compiler/linearizer::nop-tracer"], x_332);
    } else {
    };
    return RT["poet/compiler/linearizer::write!"](x_330, [RT["poet::keyword"]("try"), x_337, x_340, x_338, x_339]);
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
})(RT);
}