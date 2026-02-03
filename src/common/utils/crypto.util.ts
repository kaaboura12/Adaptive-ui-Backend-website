import * as crypto from 'crypto';

export class CryptoUtil {
  private static readonly API_KEY_PREFIX = 'ak_live_';
  private static readonly API_KEY_LENGTH = 32;

  static generateApiKey(): string {
    const randomBytes = crypto.randomBytes(this.API_KEY_LENGTH);
    const key = randomBytes.toString('hex');
    return `${this.API_KEY_PREFIX}${key}`;
  }

  static hashApiKey(apiKey: string): string {
    return crypto.createHash('sha256').update(apiKey).digest('hex');
  }

  static verifyApiKey(plainKey: string, hashedKey: string): boolean {
    const hash = this.hashApiKey(plainKey);
    return crypto.timingSafeEqual(Buffer.from(hash), Buffer.from(hashedKey));
  }

  static generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }
}
