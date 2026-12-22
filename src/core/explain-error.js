/*
 * One plain sentence about a common error message, shown beside the original.
 * Returns "" when there is nothing certain to add. Pure.
 */
const RULES = {
  javascript: [
    [/^ReferenceError: (?:Can't find variable: )?(\S+)/, (m) => `JavaScript doesn't know the name ${m[1]}. Check its spelling and capitals, and that it is declared before this line. Text needs quotes.`],
    [/reading '([^']+)'/, (m) => `Something before .${m[1]} is undefined or null here. Print it with console.log to see where the value goes missing.`],
    [/^TypeError: (.+?) is not a function/, (m) => `${m[1]} exists but isn't a function. Check its spelling, and that a variable hasn't replaced it.`],
    [/^TypeError: Assignment to constant variable/, () => "A name made with const can't be given a new value. Use let if it needs to change."],
    [/^SyntaxError: Unexpected end of input/, () => "The code ends too early. Look for a missing }, ) or ]."],
    [/^SyntaxError: Invalid or unexpected token/, () => "Often this is a quote that is never closed."],
    [/^SyntaxError: missing \) after argument list/, () => "A call is missing its closing ), or a comma or + between two values."],
    [/^SyntaxError: Unexpected (?:token|identifier|string|number)/, () => "JavaScript met something it didn't expect here. Look just before it for a missing comma, bracket or operator."],
    [/^RangeError: Maximum call stack/, () => "A function keeps calling itself. Check that it has a case where it stops."],
  ],
  python: [
    [/^NameError: name '([^']+)'/, (m) => `Python doesn't know the name ${m[1]}. Check its spelling and capitals, and that it is defined before this line. Text needs quotes.`],
    [/^IndentationError|^TabError/, () => "Check the spaces at the start of this line. Lines in the same block need the same indent."],
    [/^SyntaxError: expected ':'/, () => "Lines that start a block, such as if, for, while and def, end with a colon."],
    [/^SyntaxError: '(.)' was never closed/, (m) => `The ${m[1]} opened here is never closed.`],
    [/^SyntaxError: unterminated string/, () => "A quote is opened here but never closed."],
    [/^SyntaxError/, () => "Python can't read this line. Look here, and at the end of the line above, for a missing bracket, quote or colon."],
    [/^IndexError/, () => "The position is past the end. The last item is at len(...) - 1."],
    [/^KeyError: (.+)/, (m) => `The dictionary has no key ${m[1]}.`],
    [/^ZeroDivisionError/, () => "Something was divided by zero. Check for an empty list or a zero before dividing."],
    [/^TypeError: can only concatenate str/, () => "Text can only be joined to text. Turn the number into text with str(...), or use an f-string."],
    [/^TypeError: .*NoneType/, () => "A value here is None. Often a function is missing its return."],
    [/^AttributeError: '([^']+)' object has no attribute '([^']+)'/, (m) => `A value of type ${m[1]} has nothing called ${m[2]}. Check the spelling, and that the value is the type you expect.`],
    [/^RecursionError/, () => "A function keeps calling itself. Check that it has a case where it stops."],
    [/^ModuleNotFoundError/, () => "Only Python's standard library is available here."],
  ],
  sql: [
    [/^no such table: (\S+)/, (m) => `This database has no table called ${m[1]}. Check the spelling, and plurals.`],
    [/^no such column: (\S+)/, (m) => `No table in this query has a column called ${m[1]}. Text values need single quotes.`],
    [/^ambiguous column name: (\S+)/, (m) => `More than one table has a column called ${m[1]}. Put the table's name in front of it.`],
    [/^near "([^"]*)": syntax error/, (m) => `SQLite stopped at ${m[1]}. Look just before it for a missing comma, a misspelled keyword or clauses in the wrong order.`],
    [/^incomplete input/, () => "The statement isn't finished. Look for an open bracket or quote."],
  ],
};

export function explainError(message, language) {
  // A Python traceback names the error on its last line.
  const text = String(message || "").trim();
  const line = language === "python" ? text.split("\n").findLast((l) => /^\w+(Error|Exception)\b/.test(l)) || text : text;
  for (const [pattern, say] of RULES[language] || []) {
    const m = pattern.exec(line);
    if (m) return say(m);
  }
  return "";
}
