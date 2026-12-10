export type LetterType = 'formal_grievance' | 'written_reasons_or_wages';

export interface FormalGrievanceInput {
  readonly type: 'formal_grievance';
  readonly senderName: string;
  readonly recipientName: string;
  readonly employerName: string;
  readonly dateIso: string;
  readonly summaryOfIssue: string;
  readonly keyDatesAndFacts: string;
  readonly desiredOutcome: string;
}

export interface WagesOrReasonsInput {
  readonly type: 'written_reasons_or_wages';
  readonly senderName: string;
  readonly recipientName: string;
  readonly employerName: string;
  readonly dateIso: string;
  readonly requestMode: 'written_reasons' | 'unpaid_wages';
  readonly dismissalOrPayDate: string;
  readonly amountOwedGbp?: string;
  readonly details: string;
}

export type LetterInput = FormalGrievanceInput | WagesOrReasonsInput;

export interface BuiltLetter {
  readonly title: string;
  readonly body: string;
}

export function buildLetter(input: LetterInput): BuiltLetter {
  if (input.type === 'formal_grievance') {
    const body = [
      `${input.senderName}`,
      `Date: ${input.dateIso}`,
      '',
      `To: ${input.recipientName || 'HR / Management'}`,
      `${input.employerName}`,
      '',
      `Subject: Formal Grievance — ${input.summaryOfIssue}`,
      '',
      `Dear ${input.recipientName || 'Sir or Madam'},`,
      '',
      `I am writing to raise a formal grievance in line with the company's grievance procedure and the Acas Code of Practice on Disciplinary and Grievance Procedures.`,
      '',
      `Summary of concern:`,
      `${input.summaryOfIssue}`,
      '',
      `Key dates and facts:`,
      `${input.keyDatesAndFacts}`,
      '',
      `Outcome I am seeking:`,
      `${input.desiredOutcome}`,
      '',
      `I would welcome the opportunity to discuss this at a formal grievance meeting at a mutually convenient time, and I confirm I would like to be accompanied if I choose to bring a colleague or trade union representative.`,
      '',
      `Yours sincerely,`,
      '',
      `${input.senderName}`,
    ].join('\n');

    return {
      title: 'Formal Grievance Letter',
      body,
    };
  }

  if (input.requestMode === 'written_reasons') {
    const body = [
      `${input.senderName}`,
      `Date: ${input.dateIso}`,
      '',
      `To: ${input.recipientName || 'HR / Management'}`,
      `${input.employerName}`,
      '',
      `Subject: Request for Written Statement of Reasons for Dismissal`,
      '',
      `Dear ${input.recipientName || 'Sir or Madam'},`,
      '',
      `Following the termination of my employment on ${input.dismissalOrPayDate}, I am writing to request a written statement setting out the reasons for my dismissal.`,
      '',
      input.details ? `Additional context:\n${input.details}\n` : '',
      `Under section 92 of the Employment Rights Act 1996, where an eligible employee requests written reasons for dismissal, the employer must provide a written statement within 14 days of the request.`,
      '',
      `Please send this written statement to me within 14 days.`,
      '',
      `Yours sincerely,`,
      '',
      `${input.senderName}`,
    ]
      .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
      .join('\n');

    return {
      title: 'Request for Written Reasons for Dismissal',
      body,
    };
  }

  const amountLine = input.amountOwedGbp
    ? `Total amount believed owed: £${input.amountOwedGbp} (gross)`
    : '';

  const body = [
    `${input.senderName}`,
    `Date: ${input.dateIso}`,
    '',
    `To: ${input.recipientName || 'Payroll / HR'}`,
    `${input.employerName}`,
    '',
    `Subject: Unpaid Wages / Holiday Pay — Request for Payment`,
    '',
    `Dear ${input.recipientName || 'Sir or Madam'},`,
    '',
    `I am writing regarding an underpayment / unlawful deduction from my pay that was due on ${input.dismissalOrPayDate}.`,
    '',
    amountLine,
    `Details:`,
    `${input.details}`,
    '',
    `Please investigate this and arrange payment of the outstanding amount within 14 days, or provide a full written breakdown if you disagree with these figures.`,
    '',
    `Yours sincerely,`,
    '',
    `${input.senderName}`,
  ]
    .filter((line, idx, arr) => !(line === '' && arr[idx - 1] === ''))
    .join('\n');

  return {
    title: 'Unpaid Wages Demand Letter',
    body,
  };
}
