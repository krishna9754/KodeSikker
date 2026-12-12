import type { CodeChallenge } from '../types';

export interface CodeIssue {
  title: string;
  hint: string;
}

export interface ValidationResult {
  passed: boolean;
  issues: CodeIssue[];
  scorePercent: number;
  passedCount: number;
  totalCount: number;
}

export function validateKotlinChallenge(code: string, challenge: CodeChallenge): ValidationResult {
  const trimmed = code.trim();
  const issues: CodeIssue[] = [];

  if (trimmed.length < 10) {
    return {
      passed: false,
      issues: [
        {
          title: 'Code bahut chhota hai!',
          hint: 'Editor me solution code likho ya starter code ko complete karo. Hint button se madad le sakte ho!',
        },
      ],
      scorePercent: 0,
      passedCount: 0,
      totalCount: challenge.rules.length,
    };
  }

  // Basic bracket balance sanity check
  const openBraces = (trimmed.match(/\{/g) || []).length;
  const closeBraces = (trimmed.match(/\}/g) || []).length;
  if (openBraces !== closeBraces) {
    issues.push({
      title: 'Curly Braces `{ }` mismatch!',
      hint: `Aapke code me ${openBraces} opening '{' hain aur ${closeBraces} closing '}' hain. Har '{' ka closing '}' zaroor lagao.`,
    });
  }

  const openParens = (trimmed.match(/\(/g) || []).length;
  const closeParens = (trimmed.match(/\)/g) || []).length;
  if (openParens !== closeParens) {
    issues.push({
      title: 'Parentheses `( )` mismatch!',
      hint: `Aapke code me ${openParens} '(' aur ${closeParens} ')' hain. Bracket check karo — yahi common syntax error hota hai!`,
    });
  }

  let passedCount = 0;

  for (const rule of challenge.rules) {
    const regex = new RegExp(rule.pattern, rule.flags || 'i');
    const matched = regex.test(trimmed);
    const ok = rule.mustExist ? matched : !matched;
    if (ok) {
      passedCount++;
    } else {
      issues.push({
        title: rule.errorTitle,
        hint: rule.errorHint,
      });
    }
  }

  const totalCount = challenge.rules.length;
  const scorePercent = totalCount > 0 ? Math.round((passedCount / totalCount) * 100) : 100;
  const passed = issues.length === 0;

  return { passed, issues, scorePercent, passedCount, totalCount };
}
