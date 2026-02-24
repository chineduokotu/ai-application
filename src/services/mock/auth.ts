import { wait } from './navigationDelay';

export type AuthProvider = 'google' | 'apple' | 'continue';

const MOCK_AUTH_DELAY_MS = 900;

export async function mockSignIn(_provider: AuthProvider): Promise<void> {
  await wait(MOCK_AUTH_DELAY_MS);
}
