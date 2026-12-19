import { SITE_URL } from '~/utils/site'

export type SeoPage = 'home' | 'privacy' | 'terms'

/**
 * Keeps the document title, description, canonical and social tags in sync with
 * the active page and language. hreflang alternates are added in app.vue.
 */
export function usePageSeo(page: SeoPage) {
  const { t, locale } = useI18n()
  const route = useRoute()

  const url = computed(() => `${SITE_URL}${route.path === '/' ? '' : route.path}`)

  useSeoMeta({
    title: () => t(`seo.${page}.title`),
    description: () => t(`seo.${page}.desc`),
    ogTitle: () => t(`seo.${page}.title`),
    ogDescription: () => t(`seo.${page}.desc`),
    ogUrl: url,
    ogLocale: () => (locale.value === 'id' ? 'id_ID' : 'en_US'),
    ogLocaleAlternate: () => [locale.value === 'id' ? 'en_US' : 'id_ID'],
    twitterTitle: () => t(`seo.${page}.title`),
    twitterDescription: () => t(`seo.${page}.desc`),
  })

  useHead(() => ({
    link: [{ rel: 'canonical', href: url.value }],
  }))
}
