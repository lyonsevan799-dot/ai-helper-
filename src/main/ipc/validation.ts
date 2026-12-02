import { z } from 'zod';

export const noInputSchema = z.undefined();

export function parseNoInput(input: unknown): void {
  noInputSchema.parse(input);
}
