// Especially You — a tiny CLI that prints one stern warning.
// Usage: node main.ts [--shout] [--help]

const LINE =
  "Do not touch anything. Yes, that includes yourself. Especially yourself. You know why.";

const USAGE = `Usage: node main.ts [--shout] [--help]

Options:
  --shout   Print the line in uppercase.
  --help    Show this help message and exit.
`;

function renderLine(shout: boolean): string {
  return shout ? LINE.toUpperCase() : LINE;
}

function parseArgs(argv: string[]): { shout: boolean; help: boolean } {
  const flags = new Set(
    argv.filter((a) => a.startsWith("--")).map((a) => a.slice(2)),
  );
  return { shout: flags.has("shout"), help: flags.has("help") };
}

function main(): void {
  const { shout, help } = parseArgs(process.argv.slice(2));
  if (help) {
    process.stderr.write(USAGE);
    process.exit(0);
  }
  console.log(renderLine(shout));
}

main();
