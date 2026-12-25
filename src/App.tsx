import promisesData from '../data/promises.json'
import { Anomalies } from './components/Anomalies'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Scoreboard } from './components/Scoreboard'
import { SiteHeader } from './components/SiteHeader'
import { Snowdrift } from './components/Snowdrift'
import { Snowfall } from './components/Snowfall'
import { SpecDrift } from './components/SpecDrift'
import { Timeline } from './components/Timeline'
import { useHoldCounter } from './hooks/useHoldCounter'
import { useLocale } from './hooks/useLocale'
import { useSnow } from './hooks/useSnow'
import type { PromisesData } from './types'

const data = promisesData as PromisesData

export default function App() {
  const { locale, setLocale, locales } = useLocale()
  const { count, hold, toast } = useHoldCounter()
  const { enabled: snowEnabled, toggle: toggleSnow } = useSnow()

  return (
    <div id="top" className="min-h-screen pb-[calc(4.75rem+env(safe-area-inset-bottom))]">
      <Snowfall enabled={snowEnabled} />
      <Snowdrift enabled={snowEnabled} />
      <SiteHeader
        locale={locale}
        locales={locales}
        onSetLocale={setLocale}
        snowEnabled={snowEnabled}
        onToggleSnow={toggleSnow}
      />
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
