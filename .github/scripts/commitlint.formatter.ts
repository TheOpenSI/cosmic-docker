import format from '@commitlint/format';
import type { FormattableReport, FormatOptions, Formatter } from '@commitlint/types';

const friendlyMessages: Record<string, string> = {
  'type-enum':
    'Use one of the allowed commit types: build, chore, ci, docs, feat, fix, init, perf, refactor, revert, style, test.',
  'type-empty':
    'Start the commit with a type, e.g. "feat: add login", or use the merged-commit format "<JIRA ticket title> [COSMIC-NNN] (#PR)".',
  'subject-empty':
    'Add a description after the type (e.g. "feat: add login") or use the merged-commit format "<JIRA ticket title> [COSMIC-NNN] (#PR)".',
  'subject-case': 'Write the description in lowercase, e.g. "feat: add login".',
  'subject-full-stop': 'Remove the trailing period from the description.',
  'scope-case': 'Write the scope in lowercase, e.g. "fix(db): ...".',
  'body-leading-blank': 'Put a blank line between the header and the body.',
  'footer-leading-blank': 'Put a blank line before the footer.',
};

const formatter: Formatter = (report: FormattableReport, options: FormatOptions) => {
  const friendlyLines: string[] = [];

  for (const result of report.results ?? []) {
    for (const problem of [...(result.errors ?? []), ...(result.warnings ?? [])]) {
      const friendly = friendlyMessages[problem.name];
      if (friendly) {
        friendlyLines.push(`✖ ${problem.name}: ${friendly}`);
      }
    }
  }

  const formatted = format(report, options);
  const hint = 'See docs/conventions/GIT.md for the commit message format.';

  if (friendlyLines.length === 0) {
    return `${formatted}\n${hint}`;
  }

  return `${friendlyLines.join('\n')}\n\n${formatted}\n${hint}`;
};

export default formatter;