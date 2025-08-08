import * as readlineSync from "readline-sync";
import { Parser } from "nearley";
import grammar from "./parser/Grammar";
import { Stmt } from './ast/AST';
import { State } from './interpreter/State';


console.log("Quero :: REPL");

var state = new State();
while (true) {
  const parser = new Parser(grammar.ParserRules as any, grammar.ParserStart as any, { lexer: grammar.Lexer as any });
  const input = readlineSync.question('> ');
    try {
        // Parse user input
        parser.feed(input);
        // Print result
        const nodes: Stmt[] = parser.results;

        switch (nodes.length) {
            case 0: {
                console.log("Parse failed!!");
                break;
            }
            case 1: {
                const node = nodes[0];
                state = node.evaluate(state);
                console.log(`\n${state.toString()}`);
                break;
            }
            default: {
                console.log("Warning!! Grammar is ambiguous, multiple parse results.\n");
                nodes.map((node) => console.log(node.toString()));
                break;
            }
        }

    } catch (parseError) {
        console.log(parseError);
    }

}
