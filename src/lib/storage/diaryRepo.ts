import Dexie, { type Table } from 'dexie';

export type DiaryCategory =
  | 'dismissal'
  | 'pay'
  | 'harassment'
  | 'health_safety'
  | 'other';

export interface DiaryEntry {
  readonly id: string;
  readonly eventDate: string;
  readonly category: DiaryCategory;
  readonly summary: string;
  readonly witnesses?: string;
  readonly createdAt: string;
}

class RightsAtWorkDb extends Dexie {
  diaryEntries!: Table<DiaryEntry, string>;

  constructor() {
    super('rights_at_work_local');
    this.version(1).stores({
      diaryEntries: 'id, eventDate, category, createdAt',
    });
  }
}

const db = new RightsAtWorkDb();

export const DIARY_CATEGORY_LABELS: Readonly<Record<DiaryCategory, string>> = {
  dismissal: 'Dismissal / Disciplinary',
  pay: 'Pay / Holiday / Rotas',
  harassment: 'Bullying / Discrimination',
  health_safety: 'Health & Safety / Sickness',
  other: 'Other workplace event',
};

export async function listDiaryEntries(): Promise<readonly DiaryEntry[]> {
  const rows = await db.diaryEntries.orderBy('eventDate').reverse().toArray();
  return rows;
}

export async function addDiaryEntry(
  input: Omit<DiaryEntry, 'id' | 'createdAt'>,
): Promise<DiaryEntry> {
  const entry: DiaryEntry = {
    ...input,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  await db.diaryEntries.add(entry);
  return entry;
}

export async function deleteDiaryEntry(id: string): Promise<void> {
  await db.diaryEntries.delete(id);
}

export async function replaceAllDiaryEntries(
  entries: readonly DiaryEntry[],
): Promise<void> {
  await db.transaction('rw', db.diaryEntries, async () => {
    await db.diaryEntries.clear();
    await db.diaryEntries.bulkAdd([...entries]);
  });
}
