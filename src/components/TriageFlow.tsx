import { useMemo, useState } from 'react';
import { ExternalLink, PhoneCall } from 'lucide-react';
import type { Jurisdiction } from '../lib/deadline/types';
import { evaluateTriage, TRIAGE_TOPIC_LABELS } from '../lib/triage/flows';
import type {
  EmploymentStatus,
  ServiceLength,
  TriageTopicId,
} from '../lib/triage/types';

export function TriageFlow() {
  const [topic, setTopic] = useState<TriageTopicId>('dismissal_probation');
  const [jurisdiction, setJurisdiction] =
    useState<Jurisdiction>('england-wales');
  const [status, setStatus] = useState<EmploymentStatus>('employee');
  const [serviceLength, setServiceLength] =
    useState<ServiceLength>('6_to_24_months');
  const [terminationDate, setTerminationDate] = useState<string>('');

  const guidance = useMemo(
    () =>
      evaluateTriage({
        topic,
        jurisdiction,
        status,
        serviceLength,
        terminationDate: terminationDate || undefined,
      }),
    [topic, jurisdiction, status, serviceLength, terminationDate],
  );

  return (
    <section aria-labelledby="triage-heading" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 id="triage-heading" className="text-xl font-bold text-slate-900">
          Situation Triage
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Answer 4 quick questions to see which rules apply and what to ask
          Acas.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label
              htmlFor="triage-topic"
              className="block text-sm font-semibold text-slate-900"
            >
              What is happening?
            </label>
            <select
              id="triage-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value as TriageTopicId)}
              className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              {(Object.keys(TRIAGE_TOPIC_LABELS) as TriageTopicId[]).map(
                (key) => (
                  <option key={key} value={key}>
                    {TRIAGE_TOPIC_LABELS[key]}
                  </option>
                ),
              )}
            </select>
          </div>

          <div>
            <label
              htmlFor="triage-jurisdiction"
              className="block text-sm font-semibold text-slate-900"
            >
              Where do you work?
            </label>
            <select
              id="triage-jurisdiction"
              value={jurisdiction}
              onChange={(e) => setJurisdiction(e.target.value as Jurisdiction)}
              className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              <option value="england-wales">England or Wales</option>
              <option value="scotland">Scotland</option>
              <option value="northern-ireland">Northern Ireland</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="triage-status"
              className="block text-sm font-semibold text-slate-900"
            >
              Your work status
            </label>
            <select
              id="triage-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as EmploymentStatus)}
              className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              <option value="employee">Employee (regular contract)</option>
              <option value="worker">Worker (casual / agency / zero-hours)</option>
              <option value="self_employed">Self-employed / contractor</option>
              <option value="unsure">Not sure</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="triage-service"
              className="block text-sm font-semibold text-slate-900"
            >
              How long have you worked there?
            </label>
            <select
              id="triage-service"
              value={serviceLength}
              onChange={(e) => setServiceLength(e.target.value as ServiceLength)}
              className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            >
              <option value="under_6_months">Under 6 months</option>
              <option value="6_to_24_months">6 months to 2 years</option>
              <option value="over_2_years">2 years or more</option>
            </select>
          </div>

          {topic === 'dismissal_probation' && (
            <div>
              <label
                htmlFor="triage-term-date"
                className="block text-sm font-semibold text-slate-900"
              >
                Last day of work (optional)
              </label>
              <input
                id="triage-term-date"
                type="date"
                value={terminationDate}
                onChange={(e) => setTerminationDate(e.target.value)}
                className="mt-2 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>
          )}
        </div>
      </div>

      <div
        role="region"
        aria-live="polite"
        className="space-y-5 rounded-2xl border border-sky-200 bg-white p-6 shadow-sm"
      >
        <div>
          <h3 className="text-lg font-bold text-slate-900">
            {guidance.headline}
          </h3>
          <p className="mt-2 text-sm text-slate-700">{guidance.summary}</p>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-900">Key protections</h4>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
            {guidance.keyPoints.map((pt, i) => (
              <li key={i}>{pt}</li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Suggested next steps
          </h4>
          <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-sm text-slate-700">
            {guidance.nextActions.map((act, i) => (
              <li key={i}>{act}</li>
            ))}
          </ol>
        </div>

        {guidance.callPrepQuestions.length > 0 && (
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <PhoneCall className="h-4 w-4 text-sky-700" aria-hidden="true" />
              <span>Questions to ask Acas (0300 123 1100)</span>
            </div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">
              {guidance.callPrepQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="border-t border-slate-200 pt-4 text-xs text-slate-600">
          <p className="font-semibold text-slate-800">
            Official Acas / statutory sources (OGL v3.0):
          </p>
          <ul className="mt-1 space-y-1">
            {guidance.sources.map((src) => (
              <li key={src.url}>
                <a
                  href={src.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-sky-700 underline hover:text-sky-900"
                >
                  <span>{src.title}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>{' '}
                <span>(verified {src.lastVerified})</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
