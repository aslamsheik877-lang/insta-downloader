import Link from '@/components/IntentLink'
import { GitHubIcon } from '@/components/icons'
import { LanguagePicker } from '@/components/LanguagePicker'
import { siteConfig } from '@/config/site'
import { fill, LOCALE_LABELS, LOCALES, type Locale } from '@/lib/i18n'
import { contentFor } from '@/lib/localeContent'
import { isLocalizedPath, localePath } from '@/lib/localeRoutes'

export function SiteFooter({
  locale = 'en',
  path = '/',
}: {
  locale?: Locale
  /** The page this sits on, as its English path. */
  path?: string
}) {
  const { footer } = contentFor(locale).copy
  const languagesPath = isLocalizedPath(path) ? path : '/'
  return (
    <footer className='mt-16 border-t border-white/[0.08] pt-8 text-sm text-white/60 sm:mt-24 lg:mx-[max(-4rem,(100%-100vw)/2+1rem)]'>
      <div className='flex flex-col items-center gap-x-8 gap-y-4 sm:flex-row sm:justify-between'>
        <div className='flex flex-wrap items-center justify-center gap-x-5 gap-y-2'>
          <span className='text-center sm:text-start sm:whitespace-nowrap'>
            {footer.builtBy}{' '}
            <a
              href={siteConfig.author.url}
              target='_blank'
              rel='noopener noreferrer'
              className='font-medium whitespace-nowrap text-cyan-300 underline underline-offset-2 transition-colors hover:text-cyan-200'
            >
              {siteConfig.author.name}
            </a>
          </span>
          {siteConfig.links.github ? (
            <a
              href={siteConfig.links.github}
              target='_blank'
              rel='noopener noreferrer'
              className='inline-flex items-center gap-1.5 whitespace-nowrap text-white/70 transition-colors hover:text-white'
            >
              <GitHubIcon className='h-4 w-4' />
              GitHub
            </a>
          ) : null}
          <LanguagePicker />
        </div>

        <div className='flex flex-wrap items-center justify-center gap-x-5 gap-y-2'>
          <Link href={localePath(locale, '/privacy')} className='whitespace-nowrap text-white/70 transition-colors hover:text-white'>
            {footer.privacy}
          </Link>
          <Link href={localePath(locale, '/terms')} className='whitespace-nowrap text-white/70 transition-colors hover:text-white'>
            {footer.terms}
          </Link>
        </div>
      </div>

      <nav
        aria-label={footer.languages}
        className='mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs'
      >
        {LOCALES.map((target) => (
          <a
            key={target}
            href={localePath(target, languagesPath)}
            lang={target}
            hrefLang={target}
            aria-current={target === locale ? 'true' : undefined}
            className='text-white/60 underline underline-offset-2 transition-colors hover:text-white/80 aria-[current]:text-white aria-[current]:no-underline'
          >
            {LOCALE_LABELS[target]}
          </a>
        ))}
      </nav>

      {/* Both lines stay: the address has to be readable as text (not only
          behind a link), and the disclaimer has to sit on the page carrying the
          platform logos, not only in /terms. The merchant-of-record sentence
          that used to follow the address is gone with the subscription — there
          is no seller and no processor now, and naming one that no longer
          handles our payments is exactly the kind of stale claim a reviewer
          reads as false information. */}
      <p className='mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-white/50'>
        {footer.questions}{' '}
        <a
          href={`mailto:${siteConfig.supportEmail}`}
          className='text-white/60 underline underline-offset-2 transition-colors hover:text-white/80'
        >
          {siteConfig.supportEmail}
        </a>
        .
      </p>
      <p className='mx-auto mt-2 max-w-2xl text-center text-xs leading-relaxed text-white/50'>
        {fill(footer.disclaimer, { site: siteConfig.name })}
      </p>
    </footer>
  )
}
