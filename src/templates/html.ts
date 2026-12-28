export interface Html {
  readonly html: string
}

type Value = string | number | Html | false | null | undefined | readonly Value[]

const escapes: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
}

function render(value: Value): string {
  if (value === false || value == null) return ''
  if (typeof value === 'string') return value.replace(/[&<>"']/g, (c) => escapes[c] ?? c)
  if (typeof value === 'number') return String(value)
  if ('html' in value) return value.html
  return value.map(render).join('')
}

/** Escapes every ${value}, except nested html`...` results. */
export function html(strings: TemplateStringsArray, ...values: Value[]): Html {
  return { html: strings.reduce((out, s, i) => out + render(values[i - 1]) + s) }
}
