(line_comment) @comment @spell

(function) @function

(command) @function.macro

(variable) @variable

((variable) @constant
  (#match? @constant "^\\\\[cqs]_"))

(property) @property

(parameter) @variable.parameter

(number) @number

[
  (space)
  (character)
] @character.special

[
  "="
  "+"
  "-"
  "*"
  "/"
  "<"
  ">"
  "|"
  "&"
  "!"
  "?"
  "^"
] @operator

[
  ","
  ";"
] @punctuation.delimiter

[
  "{"
  "}"
  "["
  "]"
  "("
  ")"
] @punctuation.bracket
