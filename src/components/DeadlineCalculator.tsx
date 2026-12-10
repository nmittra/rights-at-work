import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { CLAIM_CATEGORY_LABELS } from '../lib/deadline/constants';
import { formatUkLongDate } from '../lib/deadline/dateUtils';
import { calculateTribunalDeadline } from '../lib/deadline/engine';
import { buildDeadlineIcs } from '../lib/deadline/ics';
import type { ClaimCategory, Jurisdiction } from '../lib/deadline/types';

export function DeadlineCalculator() {
  const [jurisdiction, setJurisdiction] =
    useState<Jurisdiction>('england-wales');
  const [claimCategory, setClaimCategory] =
    useState<ClaimCategory>('unfair_dismissal');
  const [incidentDate, setIncidentDate] = useState<string>('');
  const [hasStartedEc, setHasStartedEc] = useState<boolean>(false);
  const [dayA, setDayA] = useState<string>('');
  const [dayB, setDayB] = useState<string>('');

  const { result, error } = useMemo(() => {
    if (!incidentDate) {
      return { result: null, error: null };
    }
    try {
      const computed = calculateTribunalDeadline({
        jurisdiction,
        claimCategory,
        incidentDate,
        dayA: hasStartedEc && dayA ? dayA : undefined,
        dayB: hasStartedEc && dayB ? dayB : undefined,
      });
      return { result: computed, error: null };
    } catch (err) {
      return {
        result: null,
        error: err instanceof Error ? err.message : 'Check your entered dates.',
      };
    }
  }, [jurisdiction, claimCategory, incidentDate, hasStartedEc, dayA, dayB]);

  const handleDownloadIcs = () => {
    if (!result || !result.supported || !result.finalDeadline) return;
    const icsContent = buildDeadlineIcs({
      deadlineIso: result.finalDeadline,
    });
    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'personal-admin-reminder.ics';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="deadline-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2
          id="deadline-heading"
          className="text-xl font-bold text-slate-900"
        >
          1. Check your Employment Tribunal deadline
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Handles the October/November 2026 move from 3 months to 6 months, plus
          Acas Early Conciliation &ldquo;stop-the-clock&rdquo; rules. Nothing
          you enter leaves your device.
        </p>

        <form className="mt-6 space-y-5" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label
              htmlFor="jurisdiction"
              className="block text-sm font-semibold text-slate-900"
            >
              Where do you work?
            </label>
            <select
              id="jurisdiction"
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as Jurisdiction)}
              className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              <option value="england-wales">England or Wales</option>
              <option value="scotland">Scotland</option>
              <option value="northern-ireland">Northern Ireland</option>
            </select>
          </div>

          {jurisdiction !== 'northern-ireland' && (
            <>
              <div>
                <label
                  htmlFor="claim-category"
                  className="block text-sm font-semibold text-slate-900"
                >
                  What is the main issue?
                </label>
                <select
                  id="claim-category"
                  value={claimCategory}
                  onChange={(e) =>
                    setClaimCategory(e.target.value as ClaimCategory)
                  }
                  className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                >
                  {(Object.keys(CLAIM_CATEGORY_LABELS) as ClaimCategory[]).map(
                    (key) => (
                      <option key={key} value={key}>
                        {CLAIM_CATEGORY_LABELS[key]}
                      </option>
                    ),
                  )}
                </select>
              </div>

              <div>
                <label
                  htmlFor="incident-date"
                  className="block text-sm font-semibold text-slate-900"
                >
                  Date of dismissal, act, or missed payment
                </label>
                <input
                  id="incident-date"
                  type="date"
                  value={incidentDate}
                  onChange={(e) => setIncidentDate(e.target.value)}
                  className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                />
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <label className="flex min-h-[44px] cursor-pointer items-center gap-3">
                  <input
                    type="checkbox"
                    checked={hasStartedEc}
                    onChange={(e) => setHasStartedEc(e.target.checked)}
                    className="h-5 w-5 rounded border-slate-300 text-sky-700"
                  />
                  <span className="text-sm font-semibold text-slate-900">
                    I have already contacted Acas for Early Conciliation
                  </span>
                </label>

                {hasStartedEc && (
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="day-a"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Day A (date Acas received notification)
                      </label>
                      <input
                        id="day-a"
                        type="date"
                        value={dayA}
                        onChange={(e) => setDayA(e.target.value)}
                        className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="day-b"
                        className="block text-sm font-medium text-slate-800"
                      >
                        Day B (certificate issue date, if received)
                      </label>
                      <input
                        id="day-b"
                        type="date"
                        value={dayB}
                        onChange={(e) => setDayB(e.target.value)}
                        className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
                      />
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </form>

        {error && (
          <div
            role="alert"
            className="mt-6 flex items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900"
          >
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p>{error}</p>
          </div>
        )}

        {jurisdiction === 'northern-ireland' && (
          <div
            role="status"
            className="mt-6 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950"
          >
            <p className="font-semibold">Northern Ireland has separate rules</p>
            <p className="mt-1">
              Rights at Work covers England, Scotland, and Wales. For Northern
              Ireland, contact the{' '}
              <a
                href="https://www.lra.org.uk/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                Labour Relations Agency (LRA)
              </a>
              .
            </p>
          </div>
        )}

        {result && result.supported && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 space-y-4 rounded-xl border border-sky-200 bg-sky-50 p-5"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2
                className="mt-0.5 h-6 w-6 shrink-0 text-sky-700"
                aria-hidden="true"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
                  {result.ecStillOpen
                    ? 'Primary deadline (clock paused during Early Conciliation)'
                    : 'Estimated deadline to submit ET1'}
                </p>
                <p className="mt-1 text-2xl font-bold text-slate-900">
                  {formatUkLongDate(result.finalDeadline)}
                </p>
              </div>
            </div>

            <ol className="space-y-2 border-t border-sky-200 pt-4 text-sm text-slate-800">
              {result.steps.map((step, idx) => (
                <li key={idx} className="flex flex-col gap-0.5">
                  <span className="font-semibold">
                    {step.label}
                    {step.date ? ` — ${formatUkLongDate(step.date)}` : ''}
                  </span>
                  <span className="text-slate-600">{step.detail}</span>
                </li>
              ))}
            </ol>

            {result.warnings.map((warning, idx) => (
              <div
                key={idx}
                className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-950"
              >
                <AlertTriangle
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                  aria-hidden="true"
                />
                <p>{warning}</p>
              </div>
            ))}

            <button
              type="button"
              onClick={handleDownloadIcs}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 sm:w-auto"
            >
              <Calendar className="h-4 w-4" aria-hidden="true" />
              <span>Save discreet calendar reminder (.ics)</span>
            </button>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900">
          2. Talk to Acas or an adviser
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Acas provides free, impartial advice by phone (Mon&ndash;Fri, 8am&ndash;6pm).
          Note: Acas does <strong>not</strong> offer a general advisory live
          webchat.
        </p>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row">
          <a
            href="tel:03001231100"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-700 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Call Acas Helpline: 0300 123 1100</span>
          </a>

          <a
            href="https://www.acas.org.uk/early-conciliation"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50"
          >
            <span>Acas Early Conciliation</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <p className="mt-4 text-xs text-slate-600">
          <strong>Accessible options:</strong> Relay UK dial{' '}
          <code className="rounded bg-slate-100 px-1 py-0.5">
            18001 0300 123 1100
          </code>
          . BSL video relay available via InterpretersLive! on{' '}
          <a
            href="https://www.acas.org.uk/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            acas.org.uk/contact
          </a>
          . Need text chat? Try{' '}
          <a
            href="https://www.citizensadvice.org.uk/about-us/contact-us/contact-us/web-chat-service/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
          >
            Citizens Advice webchat
          </a>
          .
        </p>
      </div>
    </section>
  );
}
