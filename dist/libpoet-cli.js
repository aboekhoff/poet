export const init = function(RT) {
// begin poet/data
(function init(RT) {
RT.__import('poet/data', 'poet', null);
if (RT.__modules) { RT.__modules['poet/data'].ready = true; }

  RT.__def("poet/data::-constructor-registry", RT["poet::new"](Set));
  RT.__def("poet/data::register-constructor", function(x_1) {
    return RT["poet/data::-constructor-registry"]["add"](x_1["name"]);
  });
  RT.__def("poet/data::constructor?", function(x_2) {
    let x_3;
    x_3 = RT["poet::sym?"](x_2);
    if (RT.__truthy(x_3)) {
      return RT["poet/data::-constructor-registry"]["has"](x_2["name"]);
    } else {
      return x_3;
    };
  });
  RT.__def("poet/data::quote?", function(x_4) {
    let x_5;
    x_5 = RT["poet::list?"](x_4);
    if (RT.__truthy(x_5)) {
      return RT["poet::="](RT["poet::$$quote"], RT["poet::first"](x_4));
    } else {
      return x_5;
    };
  });
  RT.__def("poet/data::apply-constructor", function(x_6, x_7) {
    return RT["poet::apply"](RT[x_6["name"]], x_7);
  });
  RT["poet/data::register-constructor"](RT["poet::sym"]("poet::object"));
  RT["poet/data::register-constructor"](RT["poet::sym"]("poet::record"));
  RT.__def("poet/data::deserialize", function(x_8) {
    if (RT.__truthy(RT["poet/data::quote?"](x_8))) {
      return x_8;
    } else {
      let x_9;
      let x_10;
      x_10 = RT["poet::list?"](x_8);
      if (RT.__truthy(x_10)) {
        x_9 = RT["poet/data::constructor?"](RT["poet::first"](x_8));
      } else {
        x_9 = x_10;
      };
      if (RT.__truthy(x_9)) {
        let x_11;
        let x_12;
        x_12 = [];
        let x_13;
        x_13 = x_12;
        let x_14;
        x_14 = RT["poet::rest"](x_8)[Symbol["iterator"]]();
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
            x_18 = x_13["push"](RT["poet/data::deserialize"](x_21));
          } else {
            break;
          };
        };
        x_11 = x_13;
        return RT["poet/data::apply-constructor"](RT["poet::first"](x_8), x_11);
      } else {
        if (RT.__truthy(RT["poet::list?"](x_8))) {
          let x_22;
          let x_23;
          x_23 = [];
          let x_24;
          x_24 = x_23;
          let x_25;
          x_25 = x_8[Symbol["iterator"]]();
          let x_26;
          x_26 = x_25;
          let x_27;
          x_27 = x_26["next"]();
          let x_28;
          x_28 = x_27;
          let x_29;
          for (;;) {
            let x_30;
            x_30 = RT["poet::not"](x_28["done"]);
            if (RT.__truthy(x_30)) {
              let x_31;
              x_31 = x_28["value"];
              let x_32;
              x_32 = x_31;
              x_28 = x_26["next"]();
              x_29 = x_24["push"](RT["poet/data::deserialize"](x_32));
            } else {
              break;
            };
          };
          x_22 = x_24;
          return RT["poet::apply"](RT["poet::list"], x_22);
        } else {
          if (RT.__truthy(RT["poet::array?"](x_8))) {
            let x_33;
            x_33 = [];
            let x_34;
            x_34 = x_33;
            let x_35;
            x_35 = x_8[Symbol["iterator"]]();
            let x_36;
            x_36 = x_35;
            let x_37;
            x_37 = x_36["next"]();
            let x_38;
            x_38 = x_37;
            let x_39;
            for (;;) {
              let x_40;
              x_40 = RT["poet::not"](x_38["done"]);
              if (RT.__truthy(x_40)) {
                let x_41;
                x_41 = x_38["value"];
                let x_42;
                x_42 = x_41;
                x_38 = x_36["next"]();
                x_39 = x_34["push"](RT["poet/data::deserialize"](x_42));
              } else {
                break;
              };
            };
            return x_34;
          } else {
            return x_8;
          };
        };
      };
    };
  });
  RT.__def("poet/data::serialize", function(x_43) {
  });
})(RT);// begin poet/cli/colors
(function init(RT) {
RT.__import('poet/cli/colors', 'poet', null);
if (RT.__modules) { RT.__modules['poet/cli/colors'].ready = true; }

  RT.__def("poet/cli/colors::colors", RT["poet::record"](RT["poet::keyword"]("FG_BLACK"), "\u001b[30m", RT["poet::keyword"]("FG_RED"), "\u001b[31m", RT["poet::keyword"]("FG_GREEN"), "\u001b[32m", RT["poet::keyword"]("FG_YELLOW"), "\u001b[33m", RT["poet::keyword"]("FG_BLUE"), "\u001b[34m", RT["poet::keyword"]("FG_MAGENTA"), "\u001b[35m", RT["poet::keyword"]("FG_CYAN"), "\u001b[36m", RT["poet::keyword"]("FG_WHITE"), "\u001b[36m", RT["poet::keyword"]("BG_BLACK"), "\u001b[40m", RT["poet::keyword"]("BG_RED"), "\u001b[41m", RT["poet::keyword"]("BG_GREEN"), "\u001b[42m", RT["poet::keyword"]("BG_YELLOW"), "\u001b[43m", RT["poet::keyword"]("BG_BLUE"), "\u001b[44m", RT["poet::keyword"]("BG_MAGENTA"), "\u001b[45m", RT["poet::keyword"]("BG_CYAN"), "\u001b[46m", RT["poet::keyword"]("BG_WHITE"), "\u001b[47m", RT["poet::keyword"]("RESET"), "\u001b[0m", RT["poet::keyword"]("BOLD"), "\u001b[1m", RT["poet::keyword"]("DIM"), "\u001b[2m", RT["poet::keyword"]("UNDERLINE"), "\u001b[4m", RT["poet::keyword"]("INVERT"), "\u001b[7m", RT["poet::keyword"]("FG_BRIGHT_RED"), "\u001b[91m", RT["poet::keyword"]("FG_BRIGHT_GREEN"), "\u001b[92m", RT["poet::keyword"]("FG_BRIGHT_YELLOW"), "\u001b[93m", RT["poet::keyword"]("FG_BRIGHT_BLUE"), "\u001b[94m"));
  RT.__def("poet/cli/colors::print-colored", function(x_1, x_2) {
    RT["poet::print"](x_2);
    RT["poet::print"](x_1);
    return RT["poet::print"](RT["poet/cli/colors::colors"]["RESET"]);
  });
  RT.__def("poet/cli/colors::pr-colored", function(x_3, x_4) {
    RT["poet::print"](x_4);
    RT["poet::pr"](x_3);
    return RT["poet::print"](RT["poet/cli/colors::colors"]["RESET"]);
  });
  RT.__def("poet/cli/colors::println-colored", function(x_5, x_6) {
    RT["poet::print"](x_6);
    RT["poet::print"](x_5);
    return RT["poet::println"](RT["poet/cli/colors::colors"]["RESET"]);
  });
  RT.__def("poet/cli/colors::prn-colored", function(x_7, x_8) {
    RT["poet::print"](x_8);
    RT["poet::pr"](x_7);
    return RT["poet::println"](RT["poet/cli/colors::colors"]["RESET"]);
  });
  RT.__def("poet/cli/colors::colored", function(x_9, x_10) {
    return RT["poet::str"](x_9, x_10, RT["poet/cli/colors::colors"]["RESET"]);
  });
})(RT);// begin poet/cli/cache
(function init(RT) {
RT.__import('poet/cli/cache', 'poet', null);
if (RT.__modules) { RT.__modules['poet/cli/cache'].ready = true; }

  RT.__def("poet/cli/cache::fs", require("fs"));
  RT.__def("poet/cli/cache::path", require("path"));
  RT.__def("poet/cli/cache::cache-dir", null);
  RT.__def("poet/cli/cache::cache-floor", 0);
  RT.__def("poet/cli/cache::get-mtime", function(x_1) {
    if (RT.__truthy(RT["poet/cli/cache::fs"]["existsSync"](x_1))) {
      return RT["poet/cli/cache::fs"]["statSync"](x_1)["mtimeMs"];
    } else {
      return 0;
    };
  });
  RT.__def("poet/cli/cache::get-newest-mtime", function(x_2) {
    let x_3;
    x_3 = 0;
    if (RT.__truthy(RT["poet/cli/cache::fs"]["existsSync"](x_2))) {
      let x_4;
      x_4 = [];
      let x_5;
      x_5 = x_4;
      let x_6;
      x_6 = RT["poet/cli/cache::fs"]["readdirSync"](x_2, RT["poet::object"](RT["poet::keyword"]("withFileTypes"), true))[Symbol["iterator"]]();
      let x_7;
      x_7 = x_6;
      let x_8;
      x_8 = x_7["next"]();
      let x_9;
      x_9 = x_8;
      let x_10;
      for (;;) {
        let x_11;
        x_11 = RT["poet::not"](x_9["done"]);
        if (RT.__truthy(x_11)) {
          let x_12;
          x_12 = x_9["value"];
          let x_13;
          x_13 = x_12;
          x_9 = x_7["next"]();
          let x_14;
          let x_15;
          x_15 = RT["poet/cli/cache::path"]["join"](x_2, x_13["name"]);
          if (RT.__truthy(RT["poet::not"](x_15["startsWith"](RT["poet/cli/cache::cache-dir"])))) {
            let x_16;
            if (RT.__truthy(x_13["isDirectory"]())) {
              x_16 = RT["poet/cli/cache::get-newest-mtime"](x_15);
            } else {
              x_16 = RT["poet/cli/cache::get-mtime"](x_15);
            };
            if (RT.__truthy(RT["poet::>"](x_16, x_3))) {
              x_3 = x_16;
              x_14 = x_3;
            } else {
              x_14 = null;
            };
          } else {
            x_14 = null;
          };
          x_10 = x_5["push"](x_14);
        } else {
          break;
        };
      };
    };
    return x_3;
  });
  RT.__def("poet/cli/cache::get-floor", function() {
    let x_17;
    x_17 = RT["poet/cli/cache::get-mtime"](RT["poet/cli/cache::path"]["join"](RT["__poet_home"], "dist", "libpoet.js"));
    let x_18;
    x_18 = [];
    let x_19;
    x_19 = x_18;
    let x_20;
    x_20 = RT["__load_path"][Symbol["iterator"]]();
    let x_21;
    x_21 = x_20;
    let x_22;
    x_22 = x_21["next"]();
    let x_23;
    x_23 = x_22;
    let x_24;
    for (;;) {
      let x_25;
      x_25 = RT["poet::not"](x_23["done"]);
      if (RT.__truthy(x_25)) {
        let x_26;
        x_26 = x_23["value"];
        let x_27;
        x_27 = x_26;
        x_23 = x_21["next"]();
        let x_28;
        let x_29;
        x_29 = RT["poet/cli/cache::get-newest-mtime"](x_27);
        if (RT.__truthy(RT["poet::>"](x_29, x_17))) {
          x_17 = x_29;
          x_28 = x_17;
        } else {
          x_28 = null;
        };
        x_24 = x_19["push"](x_28);
      } else {
        break;
      };
    };
    return x_17;
  });
  RT.__def("poet/cli/cache::get-artifact-path", function(x_30) {
    return RT["poet/cli/cache::path"]["join"](RT["poet/cli/cache::cache-dir"], RT["poet::str"](x_30, ".js"));
  });
  RT.__def("poet/cli/cache::write-artifact!", function(x_31, x_32) {
    RT["poet/cli/cache::fs"]["mkdirSync"](RT["poet/cli/cache::path"]["dirname"](x_31), RT["poet::object"](RT["poet::keyword"]("recursive"), true));
    let x_33;
    x_33 = RT["poet::str"](x_31, ".tmp");
    RT["poet/cli/cache::fs"]["writeFileSync"](x_33, x_32, "utf8");
    return RT["poet/cli/cache::fs"]["renameSync"](x_33, x_31);
  });
  RT.__def("poet/cli/cache::install!", function(x_34) {
    let x_35;
    x_35 = x_34["poet-cache"];
    if (RT.__truthy(RT["poet::not"](RT["poet::="](x_35, false)))) {
      let x_36;
      if (RT.__truthy(RT["poet::string?"](x_35))) {
        x_36 = x_35;
      } else {
        x_36 = ".poet-cache";
      };
      RT["poet/cli/cache::cache-dir"] = RT["poet/cli/cache::path"]["join"](x_34["project-root-dir"], x_36);
      RT["poet/cli/cache::cache-floor"] = RT["poet/cli/cache::get-floor"]();
      RT["poet/cli/cache::fs"]["mkdirSync"](RT["poet/cli/cache::cache-dir"], RT["poet::object"](RT["poet::keyword"]("recursive"), true));
      let x_37;
      x_37 = RT["poet/cli/cache::path"]["join"](RT["poet/cli/cache::cache-dir"], ".gitignore");
      if (RT.__truthy(RT["poet::not"](RT["poet/cli/cache::fs"]["existsSync"](x_37)))) {
        RT["poet/cli/cache::fs"]["writeFileSync"](x_37, "*\n", "utf8");
      };
      let x_38;
      x_38 = function(x_39) {
        let x_40;
        x_40 = RT["poet/cli/cache::get-artifact-path"](x_39);
        if (RT.__truthy(RT["poet::>"](RT["poet/cli/cache::get-mtime"](x_40), RT["poet/cli/cache::cache-floor"]))) {
          return RT["poet/cli/cache::fs"]["readFileSync"](x_40, "utf8");
        } else {
          return null;
        };
      };
      let x_41;
      x_41 = function(x_42, x_43) {
        return RT["poet/cli/cache::write-artifact!"](RT["poet/cli/cache::get-artifact-path"](x_42), x_43);
      };
      RT["__artifact_store"] = RT["poet::object"](RT["poet::keyword"]("get"), x_38, RT["poet::keyword"]("put"), x_41);
      return RT["__artifact_store"];
    } else {
      return null;
    };
  });
})(RT);// begin poet/cli
(function init(RT) {
RT.__import('poet/cli', 'poet', null);
RT.__import('poet/cli', 'poet/reader', 'reader');
RT.__import('poet/cli', 'poet/data', 'data');
RT.__import('poet/cli', 'poet/cli/colors', null);
RT.__import('poet/cli', 'poet/cli/cache', null);
if (RT.__modules) { RT.__modules['poet/cli'].ready = true; }

  RT.__def("poet/cli::fs", require("fs"));
  RT.__def("poet/cli::path", require("path"));
  RT.__def("poet/cli::node-module", require("node:module"));
  RT.__def("poet/cli::main", function(x_1) {
    let x_2;
    x_2 = RT["poet/cli::load-dot-poet"]("");
    if (RT.__truthy(RT["poet::not"](x_2))) {
      throw RT["poet::new"](Error, "unable to find .poet");
    };
    x_2["argv"] = x_1;
    if (RT.__truthy(x_2["project-root-dir"])) {
      RT["__load_path"]["push"](RT["poet/cli::path"]["join"](x_2["project-root-dir"], "poet"));
    };
    let x_3;
    let x_4;
    x_4 = x_1[2];
    if (RT.__truthy(x_4)) {
      x_3 = x_4;
    } else {
      x_3 = "";
    };
    if (RT.__truthy(RT["poet::="](x_3, ""))) {
      return RT["poet/cli::show-commands"](x_2);
    } else {
      if (RT.__truthy(x_3["startsWith"](":"))) {
        return RT["poet/cli::run-command"](x_3, x_2, x_1);
      } else {
        return RT["poet::println"]("should load and run poet file now but not implemented");
      };
    };
  });
  RT.__def("poet/cli::show-commands", function(x_5) {
    RT["poet::println"](RT["poet/cli/colors::colors"]["FG_BRIGHT_GREEN"], "available commands");
    let x_6;
    x_6 = [];
    let x_7;
    x_7 = x_6;
    let x_8;
    let x_9;
    let x_10;
    x_10 = x_5["commands"];
    if (RT.__truthy(x_10)) {
      x_9 = x_10;
    } else {
      x_9 = Object();
    };
    x_8 = Object["keys"](x_9)[Symbol["iterator"]]();
    let x_11;
    x_11 = x_8;
    let x_12;
    x_12 = x_11["next"]();
    let x_13;
    x_13 = x_12;
    let x_14;
    for (;;) {
      let x_15;
      x_15 = RT["poet::not"](x_13["done"]);
      if (RT.__truthy(x_15)) {
        let x_16;
        x_16 = x_13["value"];
        let x_17;
        x_17 = x_16;
        x_13 = x_11["next"]();
        x_14 = x_7["push"](RT["poet::println"](RT["poet/cli/colors::colors"]["FG_CYAN"], RT["poet::str"](":", x_17), RT["poet/cli/colors::colors"]["RESET"]));
      } else {
        break;
      };
    };
    return x_7;
  });
  RT.__def("poet/cli::load-dot-poet", function(x_18) {
    let x_19;
    x_19 = RT["poet/cli::find-dot-poet-dir"](x_18);
    if (RT.__truthy(x_19)) {
      let x_20;
      x_20 = RT["poet/cli::path"]["join"](x_19, ".poet");
      let x_21;
      x_21 = RT["poet/cli::fs"]["readFileSync"](x_20, "utf8");
      let x_22;
      x_22 = x_21;
      let x_23;
      x_23 = RT["poet/reader::read-all"](x_22, "dot-poet");
      let x_24;
      x_24 = x_23;
      let x_25;
      x_25 = Object["assign"](RT["poet::object"](), RT["poet/data::deserialize"](x_24[0]));
      let x_26;
      x_26 = x_25;
      x_26["project-root-dir"] = x_19;
      if (RT.__truthy(x_26["include"])) {
        let x_27;
        x_27 = [];
        let x_28;
        x_28 = x_27;
        let x_29;
        x_29 = x_26["include"][Symbol["iterator"]]();
        let x_30;
        x_30 = x_29;
        let x_31;
        x_31 = x_30["next"]();
        let x_32;
        x_32 = x_31;
        let x_33;
        for (;;) {
          let x_34;
          x_34 = RT["poet::not"](x_32["done"]);
          if (RT.__truthy(x_34)) {
            let x_35;
            x_35 = x_32["value"];
            let x_36;
            x_36 = x_35;
            x_32 = x_30["next"]();
            let x_37;
            let x_38;
            x_38 = RT["poet/cli::path"]["join"](x_19, x_36, "poet");
            x_37 = RT["__add_load_path"](x_38);
            x_33 = x_28["push"](x_37);
          } else {
            break;
          };
        };
        RT["poet::println"](RT["__load_path"]);
      };
      return x_26;
    } else {
      return null;
    };
  });
  RT.__def("poet/cli::find-dot-poet-dir", function(x_39) {
    let x_40;
    x_40 = RT["poet/cli::path"]["resolve"](x_39);
    let x_41;
    x_41 = (void 0);
    let x_42;
    x_42 = false;
    let x_43;
    for (;;) {
      let x_44;
      x_44 = RT["poet::not"](x_42);
      if (RT.__truthy(x_44)) {
        let x_45;
        x_45 = RT["poet/cli::path"]["join"](x_40, ".poet");
        if (RT.__truthy(RT["poet/cli::fs"]["existsSync"](x_45))) {
          x_41 = x_40;
          x_42 = true;
        } else {
          if (RT.__truthy(RT["poet::="](RT["poet/cli::path"]["dirname"](x_40), x_40))) {
            x_41 = null;
            x_42 = true;
          };
        };
        RT["poet::keyword"]("else");
        x_40 = RT["poet/cli::path"]["dirname"](x_40);
        x_43 = x_40;
      } else {
        break;
      };
    };
    return x_41;
  });
  RT.__def("poet/cli::run-command", function(x_46, x_47, x_48) {
    let x_49;
    x_49 = x_46["substring"](1);
    let x_50;
    x_50 = x_47["commands"][x_49];
    if (RT.__truthy(RT["poet::not"](x_50))) {
      throw RT["poet::new"](Error, RT["poet::str"]("command ", x_46, " not defined in .poet config"));
    };
    let x_51;
    x_51 = x_50["name"];
    let x_52;
    x_52 = x_51["split"]("::")[0];
    RT["poet/cli::create-local-require!"](x_47["project-root-dir"]);
    RT["poet/cli/cache::install!"](x_47);
    RT["__retrieve_module"](x_52);
    RT["poet::println"]("loaded module:       ", RT["poet/cli/colors::colors"]["FG_BRIGHT_GREEN"], x_52, RT["poet/cli/colors::colors"]["RESET"]);
    RT["poet::println"]("calling entry-point: ", RT["poet/cli/colors::colors"]["FG_BRIGHT_GREEN"], x_51, RT["poet/cli/colors::colors"]["RESET"]);
    return RT[x_51](x_47);
  });
  RT.__def("poet/cli::create-local-require!", function(x_53) {
    let x_54;
    if (RT.__truthy(x_53["endsWith"]("/"))) {
      x_54 = x_53;
    } else {
      x_54 = RT["poet::str"](x_53, "/");
    };
    globalThis["require"] = RT["poet/cli::node-module"]["createRequire"](x_54);
    return globalThis["require"];
  });
})(RT);
}