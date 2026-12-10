import { useEffect, useState } from 'react';
import {
  Download,
  Lock,
  Plus,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';
import { generatePlainTextPdf } from '../lib/pdf/exportPdf';
import {
  decryptDiaryBackup,
  encryptDiaryBackup,
  type EncryptedBackupEnvelope,
} from '../lib/storage/cryptoBackup';
import {
  addDiaryEntry,
  deleteDiaryEntry,
  DIARY_CATEGORY_LABELS,
  listDiaryEntries,
  replaceAllDiaryEntries,
  type DiaryCategory,
  type DiaryEntry,
} from '../lib/storage/diaryRepo';

export function IncidentDiary() {
  const [entries, setEntries] = useState<readonly DiaryEntry[]>([]);
  const [eventDate, setEventDate] = useState<string>('');
  const [category, setCategory] = useState<DiaryCategory>('pay');
  const [summary, setSummary] = useState<string>('');
  const [witnesses, setWitnesses] = useState<string>('');
  const [passphrase, setPassphrase] = useState<string>('');
  const [statusMsg, setStatusMsg] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');

  const refresh = async () => {
    const rows = await listDiaryEntries();
    setEntries(rows);
  };

  useEffect(() => {
    void refresh();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setStatusMsg('');
    if (!eventDate || !summary.trim()) {
      setErrorMsg('Please enter both a date and what happened.');
      return;
    }
    await addDiaryEntry({
      eventDate,
      category,
      summary: summary.trim(),
      witnesses: witnesses.trim() || undefined,
    });
    setSummary('');
    setWitnesses('');
    setStatusMsg('Saved locally on this device.');
    await refresh();
  };

  const handleDelete = async (id: string) => {
    await deleteDiaryEntry(id);
    await refresh();
  };

  const handleExportPdf = async () => {
    if (entries.length === 0) return;
    const chronological = [...entries].sort((a, b) =>
      a.eventDate.localeCompare(b.eventDate),
    );
    const body = chronological
      .map((item) => {
        const wit = item.witnesses ? `\nWitnesses: ${item.witnesses}` : '';
        return `${item.eventDate} — ${DIARY_CATEGORY_LABELS[item.category]}\n${item.summary}${wit}`;
      })
      .join('\n\n----------------------------------------\n\n');

    const bytes = await generatePlainTextPdf(
      'Workplace Incident Chronology',
      body,
    );
    const blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'workplace-chronology.pdf';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleEncryptedBackup = async () => {
    setErrorMsg('');
    setStatusMsg('');
    try {
      const envelope = await encryptDiaryBackup(entries, passphrase);
      const blob = new Blob([JSON.stringify(envelope, null, 2)], {
        type: 'application/json',
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'rights-at-work-encrypted-backup.json';
      link.click();
      URL.revokeObjectURL(url);
      setStatusMsg('Encrypted backup downloaded.');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Failed to encrypt backup.',
      );
    }
  };

  const handleRestoreFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    setStatusMsg('');
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const envelope = JSON.parse(text) as EncryptedBackupEnvelope;
      const restored = await decryptDiaryBackup(envelope, passphrase);
      await replaceAllDiaryEntries(restored);
      await refresh();
      setStatusMsg(`Restored ${restored.length} entries from encrypted backup.`);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not restore backup.',
      );
    } finally {
      e.target.value = '';
    }
  };

  return (
    <section aria-labelledby="diary-heading" className="space-y-6">
      <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p>
          <strong>Stored on this device only:</strong> Clearing browser site
          data (or Safari&rsquo;s 7-day cache eviction if not installed to Home
          Screen) can erase local notes. Download an encrypted backup regularly.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 id="diary-heading" className="text-xl font-bold text-slate-900">
          Private Incident &amp; Evidence Diary
        </h2>

        <form onSubmit={handleAdd} className="mt-5 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="diary-date"
                className="block text-sm font-semibold text-slate-900"
              >
                Date of event
              </label>
              <input
                id="diary-date"
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              />
            </div>

            <div>
              <label
                htmlFor="diary-category"
                className="block text-sm font-semibold text-slate-900"
              >
                Category
              </label>
              <select
                id="diary-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as DiaryCategory)}
                className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              >
                {(Object.keys(DIARY_CATEGORY_LABELS) as DiaryCategory[]).map(
                  (key) => (
                    <option key={key} value={key}>
                      {DIARY_CATEGORY_LABELS[key]}
                    </option>
                  ),
                )}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="diary-summary"
              className="block text-sm font-semibold text-slate-900"
            >
              What happened? (stick to facts, dates, exact quotes)
            </label>
            <textarea
              id="diary-summary"
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              placeholder="e.g. Manager told me my shifts were cut to zero hours without notice."
            />
          </div>

          <div>
            <label
              htmlFor="diary-witnesses"
              className="block text-sm font-semibold text-slate-900"
            >
              Witnesses or evidence held (optional)
            </label>
            <input
              id="diary-witnesses"
              type="text"
              value={witnesses}
              onChange={(e) => setWitnesses(e.target.value)}
              className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
              placeholder="e.g. Screenshot of rota saved; Sam in warehouse heard this"
            />
          </div>

          <button
            type="submit"
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add diary entry</span>
          </button>
        </form>

        {errorMsg && (
          <p role="alert" className="mt-4 text-sm font-medium text-rose-700">
            {errorMsg}
          </p>
        )}
        {statusMsg && (
          <p role="status" className="mt-4 text-sm font-medium text-emerald-700">
            {statusMsg}
          </p>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900">
            Saved Timeline ({entries.length})
          </h3>
          {entries.length > 0 && (
            <button
              type="button"
              onClick={handleExportPdf}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Export Chronology PDF</span>
            </button>
          )}
        </div>

        {entries.length === 0 ? (
          <p className="mt-3 text-sm text-slate-600">
            No entries yet. Logging events as they happen helps if you speak to
            Acas or raise a grievance.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-sky-800">
                      {entry.eventDate} &middot;{' '}
                      {DIARY_CATEGORY_LABELS[entry.category]}
                    </p>
                    <p className="mt-1 text-sm text-slate-900">
                      {entry.summary}
                    </p>
                    {entry.witnesses && (
                      <p className="mt-1 text-xs text-slate-600">
                        Witnesses / evidence: {entry.witnesses}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(entry.id)}
                    aria-label={`Delete entry from ${entry.eventDate}`}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg text-slate-500 hover:bg-rose-50 hover:text-rose-700"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Lock className="h-5 w-5 text-slate-700" aria-hidden="true" />
          <h3 className="text-lg font-bold text-slate-900">
            Encrypted Local Backup &amp; Restore
          </h3>
        </div>
        <p className="mt-1 text-sm text-slate-600">
          Protect your diary against browser cache clearing using a passphrase
          (AES-GCM encryption happens on your device).
        </p>

        <div className="mt-4 space-y-3">
          <div>
            <label
              htmlFor="backup-passphrase"
              className="block text-sm font-semibold text-slate-900"
            >
              Passphrase (min 6 characters)
            </label>
            <input
              id="backup-passphrase"
              type="password"
              value={passphrase}
              onChange={(e) => setPassphrase(e.target.value)}
              className="mt-1 block min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleEncryptedBackup}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-800"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download encrypted backup</span>
            </button>

            <label className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50">
              <Upload className="h-4 w-4" aria-hidden="true" />
              <span>Restore from backup file</span>
              <input
                type="file"
                accept="application/json,.json"
                onChange={handleRestoreFile}
                className="sr-only"
              />
            </label>
          </div>
        </div>
      </div>
    </section>
  );
}
