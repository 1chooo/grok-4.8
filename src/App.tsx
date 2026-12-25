import promisesData from '../data/promises.json'
import { Anomalies } from './components/Anomalies'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Scoreboard } from './components/Scoreboard'
import { SiteHeader } from './components/SiteHeader'
import { SpecDrift } from './components/SpecDrift'
import { Timeline } from './components/Timeline'
import { useHoldCounter } from './hooks/useHoldCounter'
import { useLocale } from './hooks/useLocale'
import type { PromisesData } from './types'

const data = promisesData as PromisesData

export default function App() {
  const { locale, toggle } = useLocale()
  const { count, hold, toast } = useHoldCounter(locale)

  return (
    <div id="top" className="min-h-screen">
      <SiteHeader locale={locale} onToggleLocale={toggle} />
      <main>
        <Hero
          data={data}
          locale={locale}
          holdCount={count}
          onHold={hold}
          toast={toast}
        />
        <SpecDrift items={data.spec_drift} locale={locale} />
        <Scoreboard people={data.people} locale={locale} />
        <Anomalies
          anomalies={data.anomalies}
          events={data.events}
          locale={locale}
        />
        <Timeline events={data.events} people={data.people} locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  )
}
