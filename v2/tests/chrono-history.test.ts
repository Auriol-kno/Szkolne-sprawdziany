import { test, expect } from 'bun:test'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import hist from '../content/hist/data.js'

test('CHRONO zachowuje kolejność i nazwy tematów historii oraz 50 kart na temat', () => {
  const script = readFileSync(new URL('../../app/chrono/history.js', import.meta.url), 'utf8')
  const bank: [string, string[][]][] = runInNewContext(script + '\nhistoryBank')
  expect(Array.from(bank, row => row[0])).toEqual(Object.values(hist.CHAPTERS))
  for (const [, cards] of bank) expect(cards.length).toBe(50)
  expect(new Set(bank.flatMap(([, cards]) => cards.map(row => row[1].trim().toLowerCase()))).size).toBe(1500)
})
