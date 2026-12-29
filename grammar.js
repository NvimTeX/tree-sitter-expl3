/**
 * @file LaTeX expl3 grammar for tree-sitter
 * @author Christian Clason
 * @license MIT
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

export default grammar({
  name: "expl3",

  rules: {
    // NOTE: add the actual grammar rules
    source_file: $ => "hello"
  }
});
