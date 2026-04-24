export const EEvent = {
  ShareProduct: 'ShareProduct',
  TakeWithProduct: 'TakeWithProduct',
} as const

export function eventAppMetrica(_event: string, _payload: Record<string, unknown>): void {
  /* веб: без AppMetrica */
}
