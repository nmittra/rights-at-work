import type { DiaryEntry } from './diaryRepo';

export interface EncryptedBackupEnvelope {
  readonly format: 'rights-at-work-backup-v1';
  readonly saltBase64: string;
  readonly ivBase64: string;
  readonly ciphertextBase64: string;
  readonly exportedAt: string;
}

function toBase64(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary);
}

function fromBase64(b64: string): Uint8Array {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function deriveAesKey(
  passphrase: string,
  salt: Uint8Array,
): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey(
    'raw',
    enc.encode(passphrase),
    'PBKDF2',
    false,
    ['deriveKey'],
  );
  return crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: salt as BufferSource,
      iterations: 150_000,
      hash: 'SHA-256',
    },
    keyMaterial,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt'],
  );
}

export async function encryptDiaryBackup(
  entries: readonly DiaryEntry[],
  passphrase: string,
): Promise<EncryptedBackupEnvelope> {
  if (passphrase.trim().length < 6) {
    throw new Error('Passphrase must be at least 6 characters.');
  }

  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveAesKey(passphrase, salt);
  const payload = new TextEncoder().encode(JSON.stringify(entries));

  const ciphertext = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    key,
    payload,
  );

  return {
    format: 'rights-at-work-backup-v1',
    saltBase64: toBase64(salt),
    ivBase64: toBase64(iv),
    ciphertextBase64: toBase64(new Uint8Array(ciphertext)),
    exportedAt: new Date().toISOString(),
  };
}

export async function decryptDiaryBackup(
  envelope: EncryptedBackupEnvelope,
  passphrase: string,
): Promise<readonly DiaryEntry[]> {
  if (envelope.format !== 'rights-at-work-backup-v1') {
    throw new Error('Unsupported backup file format.');
  }

  const salt = fromBase64(envelope.saltBase64);
  const iv = fromBase64(envelope.ivBase64);
  const ciphertext = fromBase64(envelope.ciphertextBase64);
  const key = await deriveAesKey(passphrase, salt);

  try {
    const plaintext = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: iv as BufferSource },
      key,
      ciphertext as BufferSource,
    );
    const parsed: unknown = JSON.parse(new TextDecoder().decode(plaintext));
    if (!Array.isArray(parsed)) {
      throw new Error('Corrupted backup payload.');
    }
    return parsed as DiaryEntry[];
  } catch {
    throw new Error('Could not decrypt backup. Check your passphrase.');
  }
}
