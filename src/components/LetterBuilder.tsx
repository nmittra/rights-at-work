import { useMemo, useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import { buildLetter, type LetterType } from '../lib/letters/builders';
import { generatePlainTextPdf } from '../lib/pdf/exportPdf';

export function LetterBuilder() {
  const [letterType, setLetterType] = useState<LetterType>('formal_grievance');
  const [senderName, setSenderName] = useState<string>('');
  const [recipientName, setRecipientName] = useState<string>('');
  const [employerName, setEmployerName] = useState<string>('');
  const [dateIso, setDateIso] = useState<string>(
    new Date().toISOString().slice(0, 10),
  );
  const [summaryOfIssue, setSummaryOfIssue] = useState<string>('');
  const [keyDatesAndFacts, setKeyDatesAndFacts] = useState<string>('');
  const [desiredOutcome, setDesiredOutcome] = useState<string>('');
  const [requestMode, setRequestMode] = useState<
    'written_reasons' | 'unpaid_wages'
  >('unpaid_wages');
  const [dismissalOrPayDate, setDismissalOrPayDate] = useState<string>('');
  const [amountOwedGbp, setAmountOwedGbp] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const built = useMemo(() => {
    if (letterType === 'formal_grievance') {
      return buildLetter({
        type: 'formal_grievance',
        senderName: senderName || '[Your Name]',
        recipientName: recipientName || 'HR / Management',
        employerName: employerName || '[Employer Name]',
        dateIso,
        summaryOfIssue: summaryOfIssue || '[Brief summary of issue]',
        keyDatesAndFacts: keyDatesAndFacts || '[Dates and factual details]',
        desiredOutcome: desiredOutcome || '[What you want to happen]',
      });
    }
    return buildLetter({
      type: 'written_reasons_or_wages',
      senderName: senderName || '[Your Name]',
      recipientName: recipientName || 'HR / Payroll',
      employerName: employerName || '[Employer Name]',
      dateIso,
      requestMode,
      dismissalOrPayDate: dismissalOrPayDate || '[Date]',
      amountOwedGbp: amountOwedGbp || undefined,
      details: keyDatesAndFacts || '[Details of hours/pay or context]',
    });
  }, [
    letterType,
    senderName,
    recipientName,
    employerName,
    dateIso,
    summaryOfIssue,
    keyDatesAndFacts,
    desiredOutcome,
    requestMode,
    dismissalOrPayDate,
    amountOwedGbp,
  ]);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(built.body);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPdf = async () => {
    const bytes = await generatePlainTextPdf(built.title, built.body);
    const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${letterType}.pdf`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="letters-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 id="letters-heading" className="text-xl font-bold text-slate-900">
          Client-Side Letter Builders
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Generated 100% in your browser. Keep letters calm, polite, and
          strictly factual.
        </p>

        <div className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="letter-type"
              className="block text-sm font-semibold text-slate-900"
            >
              Choose a template
            </label>
            <select
              id="letter-type"
              value={letterType}
              onChange={(e) => setLetterType(e.target.value as LetterType)}
              className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              <option value="formal_grievance">Formal Grievance Letter</option>
              <option value="written_reasons_or_wages">
                Written Reasons for Dismissal / Unpaid Wages Demand
              </option>
            </select>
          </div>

          {letterType === 'written_reasons_or_wages' && (
            <div>
              <label
                htmlFor="request-mode"
                className="block text-sm font-semibold text-slate-900"
              >
                Letter focus
              </label>
              <select
                id="request-mode"
                value={requestMode}
                onChange={(e) =>
                  setRequestMode(
                    e.target.value as 'written_reasons' | 'unpaid_wages',
                  )
                }
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              >
                <option value="unpaid_wages">
                  Unpaid wages / holiday pay demand
                </option>
                <option value="written_reasons">
                  Request written reasons for dismissal (s.92 ERA)
                </option>
              </select>
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sender-name"
                className="block text-sm font-semibold text-slate-900"
              >
                Your full name
              </label>
              <input
                id="sender-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="letter-date"
                className="block text-sm font-semibold text-slate-900"
              >
                Letter date
              </label>
              <input
                id="letter-date"
                type="date"
                value={dateIso}
                onChange={(e) => setDateIso(e.target.value)}
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="recipient-name"
                className="block text-sm font-semibold text-slate-900"
              >
                Recipient name / team
              </label>
              <input
                id="recipient-name"
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="e.g. HR Manager"
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="employer-name"
                className="block text-sm font-semibold text-slate-900"
              >
                Employer legal name
              </label>
              <input
                id="employer-name"
                type="text"
                value={employerName}
                onChange={(e) => setEmployerName(e.target.value)}
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>
          </div>

          {letterType === 'formal_grievance' ? (
            <>
              <div>
                <label
                  htmlFor="grievance-summary"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Short subject / summary
                </label>
                <input
                  id="grievance-summary"
                  type="text"
                  value={summaryOfIssue}
                  onChange={(e) => setSummaryOfIssue(e.target.value)}
                  className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="grievance-facts"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Key dates and facts
                </label>
                <textarea
                  id="grievance-facts"
                  rows={3}
                  value={keyDatesAndFacts}
                  onChange={(e) => setKeyDatesAndFacts(e.target.value)}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                />
              </div>

              <div>
                <label
                  htmlFor="grievance-outcome"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Outcome you are seeking
                </label>
                <input
                  id="grievance-outcome"
                  type="text"
                  value={desiredOutcome}
                  onChange={(e) => setDesiredOutcome(e.target.value)}
                  className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                />
              </div>
            </>
          ) : (
            <>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="pay-or-term-date"
                    className="block text-sm font-semibold text-slate-900"
                  >
                    {requestMode === 'written_reasons'
                      ? 'Last day of employment'
                      : 'Payday missed'}
                  </label>
                  <input
                    id="pay-or-term-date"
                    type="date"
                    value={dismissalOrPayDate}
                    onChange={(e) => setDismissalOrPayDate(e.target.value)}
                    className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                  />
                </div>
                {requestMode === 'unpaid_wages' && (
                  <div>
                    <label
                      htmlFor="amount-owed"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      Amount owed (£ gross, optional)
                    </label>
                    <input
                      id="amount-owed"
                      type="text"
                      value={amountOwedGbp}
                      onChange={(e) => setAmountOwedGbp(e.target.value)}
                      placeholder="e.g. 420.00"
                      className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                    />
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="letter-details"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Details
                </label>
                <textarea
                  id="letter-details"
                  rows={3}
                  value={keyDatesAndFacts}
                  onChange={(e) => setKeyDatesAndFacts(e.target.value)}
                  className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                />
              </div>
            </>
          )}
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900">
          Preview: {built.title}
        </h3>
        <pre className="mt-3 whitespace-pre-wrap rounded-xl border border-slate-200 bg-slate-50 p-4 font-sans text-sm text-slate-900">
          {built.body}
        </pre>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {copied ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied to clipboard' : 'Copy text'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownloadPdf}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 hover:bg-slate-50"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </section>
  );
}
