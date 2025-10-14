import { describe, it, expect } from 'vitest';
import { decodeTx } from './txDecoder';

describe('decodeTx', () => {
  it('decodes ERC20 transfer', () => {
    const transferTx = {
      to: "0xTokenAddress",
      value: "0",
      data: "0xa9059cbb000000000000000000000000bBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB000000000000000000000000000000000000000000000000000000000000000a"
    };
    const result = decodeTx(transferTx);
    expect(result.type).toBe('transfer');
    expect(result.description).toContain('Send');
  });

  it('decodes ERC20 approve', () => {
    const approveTx = {
      to: "0xTokenAddress",
      value: "0",
      data: "0x095ea7b3000000000000000000000000bBbBBBBbbBBBbbbBbbBbbbbBBbBbbbbBbBbbBBbB0000000000000000000000000000000000000000000000000000000000000064"
    };
    const result = decodeTx(approveTx);
    expect(result.type).toBe('approve');
    expect(result.description).toContain('Approve');
  });

  it('handles unknown tx', () => {
    const unknownTx = {
      to: "0xTokenAddress",
      value: "0",
      data: "0x12345678"
    };
    const result = decodeTx(unknownTx);
    expect(result.type).toBe('unknown');
  });
});
