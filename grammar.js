/**
 * @file LaTeX expl3 grammar for tree-sitter
 * @author Christian Clason
 * @license MIT
 *
 * Parses what is between `\ExplSyntaxOn` and `\ExplSyntaxOff`, where `_` and
 * `:` are letters and spaces are ignored. The kind of a command is clear from
 * its spelling alone, so the grammar knows no names. It also doesn't attach
 * arguments to functions; their number is in the part after the colon.
 *
 * No input is an error: a group that isn't closed ends with the text and has no
 * `end` field, and a brace that closes nothing is a `stray` node.
 */

/// <reference types="tree-sitter-cli/dsl" />
// @ts-check

// `@` is a letter in packages, and `@@` stands for the module in `.dtx` files
const LETTER = "a-zA-Z@_";
// NUL is here because it would be an error elsewhere
const SPACE = "\\x00 \\t\\r\\n\\f\\v\\u00a0\\ufeff";
const PUNCTUATION = [..."=,.;!?()[]<>+-*/|&$^'`\""];

// Everything that doesn't start another token, including `_`, `:` and `@`
const PLAIN = `[^${SPACE}\\\\{}%#~${PUNCTUATION.join("").replace(/[\[\]^&|-]/g, "\\$&")}0-9]`;

export default grammar({
  name: "expl3",

  extras: ($) => [new RustRegex(`[${SPACE}]+`), $.line_comment],

  rules: {
    source_file: ($) => repeat(choice($._item, $.stray)),

    _item: ($) =>
      choice(
        $.function,
        $.variable,
        $.command,
        $.property,
        $.curly_group,
        $.parameter,
        $.space,
        $.character,
        $.number,
        $.word,
        ...PUNCTUATION,
      ),

    curly_group: ($) =>
      prec.right(
        seq(
          field("begin", "{"),
          repeat($._item),
          optional(field("end", "}")),
        ),
      ),

    // `\module_name:nnTF`, and `\::n` in the kernel
    function: (_) => new RustRegex(`\\\\[${LETTER}]*:[${LETTER}:]*`),

    // Local and global variables, constants, quarks and scan marks
    variable: (_) => new RustRegex(`\\\\[lgcqs]_[${LETTER}]+`),

    // Everything else, with a backslash at the end of the text
    command: (_) =>
      new RustRegex(`\\\\([${LETTER}]+|\\^\\^[^${SPACE}\\\\{}%]|[^${LETTER}:])?`),

    // `.tl_set:N` in `\keys_define:nn`
    property: (_) => /\.[a-z_]+:[a-zA-Z]*/,

    parameter: (_) => /#+[1-9]?/,

    space: (_) => "~",

    // `^^M` and `^^7f`
    character: (_) =>
      new RustRegex(`\\^\\^([0-9a-f]{2}|[^${SPACE}\\\\{}%])`),

    number: (_) => /[0-9]+(\.[0-9]+)?/,

    // With hyphens inside, as in the key `parse-numbers`
    word: (_) =>
      new RustRegex(`${PLAIN}(${PLAIN}|[0-9])*(-+(${PLAIN}|[0-9])+)*`),

    line_comment: (_) => /%[^\r\n]*/,

    stray: (_) => "}",
  },
});
