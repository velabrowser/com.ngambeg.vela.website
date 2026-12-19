import { messages } from './messages'

type NestedMessage = { [key: string]: NestedMessage | string }

/** vue-i18n reads dots as nested paths, so the flat message keys are expanded once. */
function unflatten(flat: Record<string, string>): NestedMessage {
  const out: NestedMessage = {}
  for (const [key, value] of Object.entries(flat)) {
    const parts = key.split('.')
    const last = parts.pop()!
    let node = out
    for (const part of parts) {
      const child = node[part]
      node = typeof child === 'object' ? child : (node[part] = {})
    }
    // vue-i18n treats '@' as linked-message syntax; escape it (emails, handles).
    node[last] = value.replaceAll('@', "{'@'}")
  }
  return out
}

export default defineI18nConfig(() => ({
  legacy: false,
  fallbackLocale: 'en',
  messages: { en: unflatten(messages.en), id: unflatten(messages.id) },
}))
