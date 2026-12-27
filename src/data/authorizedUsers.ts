export type UserRole = 'super_admin' | 'user';

export interface EncryptedUserRecord {
  id: string;
  name: string;
  username: string;
  role: UserRole;
  active: boolean;
  /** 16-byte random hex salt */
  salt: string;
  /** PBKDF2-HMAC-SHA256 (100,000 iterations, 32-byte key) hex digest */
  passwordHash: string;
  createdAt: string;
  createdBy: string;
}

export const PBKDF2_ITERATIONS = 100_000;

/**
 * 项目内置加密授权账号清单（仅存随机盐值 + PBKDF2-HMAC-SHA256 哈希，不存任何明文密码）。
 * 可直接部署至 Vercel / 静态托管环境运行，无需独立后端服务器。
 * 超级管理员在「账号管理」中新增账号后，可点击「复制加密配置」覆盖此数组并推送 GitHub 同步全员。
 */
export const BUILT_IN_AUTHORIZED_USERS: EncryptedUserRecord[] = [
  {
    id: 'usr-super-zhou',
    name: '周正杨',
    username: '17600950805',
    role: 'super_admin',
    active: true,
    salt: '3b04ff5ce7abe0c204f34e1d77faf81f',
    passwordHash: '5e96b6078013608bbf6eca9012a15e08cd7d1f5a5eadc922a02fbb4aad0730e6',
    createdAt: '2026-12-26T00:00:00.000Z',
    createdBy: '系统初始化',
  },
  {
    id: 'usr-ma',
    name: '马俊杰',
    username: '13911513719',
    role: 'user',
    active: true,
    salt: 'be0e734f55326b4409de69615528e160',
    passwordHash: '61cf39da2017687bae52eb7813a374e945c1b27d6a2c909355101730b8b4023a',
    createdAt: '2026-12-26T00:00:00.000Z',
    createdBy: '周正杨',
  },
  {
    id: 'usr-wanghb',
    name: '王洪博',
    username: '18001173869',
    role: 'user',
    active: true,
    salt: 'cb7ec0b6b0407f32dd72c121fe6835a6',
    passwordHash: '492b4eb7f9ef21c32a48c95e5aa410e9acaa7c1588a9a949f7bd48a39da20bf1',
    createdAt: '2026-12-26T00:00:00.000Z',
    createdBy: '周正杨',
  },
  {
    id: 'usr-wangg',
    name: '王刚',
    username: '18610066729',
    role: 'user',
    active: true,
    salt: 'f0100383065172f4ca17ea6bab594350',
    passwordHash: '409e516222e3a8df0d52b88239994c285cddc639346566ff85c405ce81f3a83e',
    createdAt: '2026-12-26T00:00:00.000Z',
    createdBy: '周正杨',
  },
  {
    id: 'usr-lim',
    name: '李明',
    username: '18611088682',
    role: 'user',
    active: true,
    salt: 'e55f4ef4e2aceccc74a6b7af5365abe5',
    passwordHash: 'e105a55773f85d34d658ac864a2199f0fb71e6e47c5f77241cc2187d1c0d8f6a',
    createdAt: '2026-12-26T00:00:00.000Z',
    createdBy: '周正杨',
  },
];

function bytesToHex(bytes: Uint8Array): string {
  let out = '';
  for (let i = 0; i < bytes.length; i += 1) {
    out += bytes[i].toString(16).padStart(2, '0');
  }
  return out;
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  const out = new Uint8Array(clean.length / 2);
  for (let i = 0; i < out.length; i += 1) {
    out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
  }
  return out;
}

export function generateSaltHex(): string {
  const buf = new Uint8Array(16);
  if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
    crypto.getRandomValues(buf);
  } else {
    for (let i = 0; i < buf.length; i += 1) {
      buf[i] = Math.floor(Math.random() * 256);
    }
  }
  return bytesToHex(buf);
}

// Pure-JS SHA-256 + HMAC-SHA256 + PBKDF2 fallback (used only if crypto.subtle is unavailable on plain HTTP)
const SHA256_K = new Uint32Array([
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
]);

function sha256Fallback(data: Uint8Array): Uint8Array {
  const bitLen = data.length * 8;
  const padLen = ((55 - (data.length % 64)) + 64) % 64;
  const totalLen = data.length + 1 + padLen + 8;
  const msg = new Uint8Array(totalLen);
  msg.set(data);
  msg[data.length] = 0x80;
  const view = new DataView(msg.buffer);
  view.setUint32(totalLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(totalLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;

  const w = new Uint32Array(64);
  for (let offset = 0; offset < totalLen; offset += 64) {
    for (let i = 0; i < 16; i += 1) {
      w[i] = view.getUint32(offset + i * 4, false);
    }
    for (let i = 16; i < 64; i += 1) {
      const s0 = ((w[i - 15] >>> 7) | (w[i - 15] << 25)) ^ ((w[i - 15] >>> 18) | (w[i - 15] << 14)) ^ (w[i - 15] >>> 3);
      const s1 = ((w[i - 2] >>> 17) | (w[i - 2] << 15)) ^ ((w[i - 2] >>> 19) | (w[i - 2] << 13)) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h0;
    let b = h1;
    let c = h2;
    let d = h3;
    let e = h4;
    let f = h5;
    let g = h6;
    let h = h7;

    for (let i = 0; i < 64; i += 1) {
      const S1 = ((e >>> 6) | (e << 26)) ^ ((e >>> 11) | (e << 21)) ^ ((e >>> 25) | (e << 7));
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + SHA256_K[i] + w[i]) >>> 0;
      const S0 = ((a >>> 2) | (a << 30)) ^ ((a >>> 13) | (a << 19)) ^ ((a >>> 22) | (a << 10));
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;

      h = g;
      g = f;
      f = e;
      e = (d + temp1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (temp1 + temp2) >>> 0;
    }

    h0 = (h0 + a) >>> 0;
    h1 = (h1 + b) >>> 0;
    h2 = (h2 + c) >>> 0;
    h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0;
    h5 = (h5 + f) >>> 0;
    h6 = (h6 + g) >>> 0;
    h7 = (h7 + h) >>> 0;
  }

  const out = new Uint8Array(32);
  const outView = new DataView(out.buffer);
  outView.setUint32(0, h0, false);
  outView.setUint32(4, h1, false);
  outView.setUint32(8, h2, false);
  outView.setUint32(12, h3, false);
  outView.setUint32(16, h4, false);
  outView.setUint32(20, h5, false);
  outView.setUint32(24, h6, false);
  outView.setUint32(28, h7, false);
  return out;
}

function hmacSha256Fallback(key: Uint8Array, message: Uint8Array): Uint8Array {
  const k = key.length > 64 ? sha256Fallback(key) : key;
  const ipad = new Uint8Array(64 + message.length);
  const opad = new Uint8Array(64 + 32);
  for (let i = 0; i < 64; i += 1) {
    const b = i < k.length ? k[i] : 0;
    ipad[i] = b ^ 0x36;
    opad[i] = b ^ 0x5c;
  }
  ipad.set(message, 64);
  const inner = sha256Fallback(ipad);
  opad.set(inner, 64);
  return sha256Fallback(opad);
}

function pbkdf2Sha256Fallback(password: Uint8Array, salt: Uint8Array, iterations: number): Uint8Array {
  const saltBlock = new Uint8Array(salt.length + 4);
  saltBlock.set(salt);
  saltBlock[salt.length + 3] = 1; // Block index 1 (32-byte key fits in 1 SHA-256 block)
  let u = hmacSha256Fallback(password, saltBlock);
  const dk = new Uint8Array(u);
  for (let i = 1; i < iterations; i += 1) {
    u = hmacSha256Fallback(password, u);
    for (let j = 0; j < 32; j += 1) {
      dk[j] ^= u[j];
    }
  }
  return dk;
}

export async function hashPasswordAsync(
  password: string,
  saltHex?: string
): Promise<{ salt: string; passwordHash: string }> {
  const salt = saltHex ?? generateSaltHex();
  const encoder = new TextEncoder();
  const pwdBytes = encoder.encode(password);
  const saltBytes = hexToBytes(salt);

  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const keyMaterial = await crypto.subtle.importKey('raw', pwdBytes, 'PBKDF2', false, [
      'deriveBits',
    ]);
    const bits = await crypto.subtle.deriveBits(
      {
        name: 'PBKDF2',
        salt: saltBytes.buffer as ArrayBuffer,
        iterations: PBKDF2_ITERATIONS,
        hash: 'SHA-256',
      },
      keyMaterial,
      256
    );
    return {
      salt,
      passwordHash: bytesToHex(new Uint8Array(bits)),
    };
  }

  const dk = pbkdf2Sha256Fallback(pwdBytes, saltBytes, PBKDF2_ITERATIONS);
  return {
    salt,
    passwordHash: bytesToHex(dk),
  };
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i += 1) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

export async function verifyPasswordAsync(
  password: string,
  saltHex: string,
  expectedHashHex: string
): Promise<boolean> {
  try {
    const { passwordHash } = await hashPasswordAsync(password, saltHex);
    return timingSafeEqualHex(passwordHash, expectedHashHex);
  } catch {
    return false;
  }
}
