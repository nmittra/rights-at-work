import { describe, expect, it } from 'vitest';
import {
  decryptDiaryBackup,
  encryptDiaryBackup,
} from '../../src/lib/storage/cryptoBackup';
import type { DiaryEntry } from '../../src/lib/storage/diaryRepo';

describe('cryptoBackup', () => {
  const sample: readonly DiaryEntry[] = [
    {
      id: 'entry-1',
      eventDate: '2026-12-01',
      category: 'pay',
      summary: 'Payslip missing 8 hours overtime.',
      witnesses: 'Jordan (shift lead)',
      createdAt: '2026-12-10T10:00:00.000Z',
    },
  ];

  it('encrypts and decrypts diary entries with a valid passphrase', async () => {
    const envelope = await encryptDiaryBackup(sample, 'strong-pass-123');
    expect(envelope.format).toBe('rights-at-work-backup-v1');
    expect(envelope.ciphertextBase64).not.toContain('Payslip missing');

    const restored = await decryptDiaryBackup(envelope, 'strong-pass-123');
    expect(restored).toEqual(sample);
  });

  it('rejects wrong passphrases cleanly', async () => {
    const envelope = await encryptDiaryBackup(sample, 'correct-pass-99');
    await expect(
      decryptDiaryBackup(envelope, 'wrong-pass-00'),
    ).rejects.toThrow('Could not decrypt backup');
  });
});
