import { useEffect, useState } from 'react'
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
import { t } from './i18n'
import type { PromisesData } from './types'

type DashTab = 'overview' | 'log'

const data = promisesData as PromisesData

export default function App() {
  const { locale, setLocale, locales } = useLocale()
  const { count, hold, toast } = useHoldCounter()
  const { enabled: snowEnabled, toggle: toggleSnow } = useSnow()
  const [dashTab, setDashTab] = useState<DashTab>('overview')

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#mission-log') setDashTab('log')
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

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
        <div className="dash" data-tab={dashTab}>
          <div className="dash-shell">
            <div className="dash-tabs" role="tablist" aria-label={t('overview', locale)}>
              <button
                type="button"
                role="tab"
                className="dash-tab"
                data-active={dashTab === 'overview'}
                aria-selected={dashTab === 'overview'}
                onClick={() => setDashTab('overview')}
              >
                {t('overview', locale)}
              </button>
              <button
                type="button"
                role="tab"
                className="dash-tab"
                data-active={dashTab === 'log'}
                aria-selected={dashTab === 'log'}
                onClick={() => setDashTab('log')}
              >
                {t('missionLog', locale)}
              </button>
            </div>
          </div>
          <div className="dash-pane-overview">
            <SpecDrift items={data.spec_drift} locale={locale} />
            <Scoreboard people={data.people} locale={locale} />
            <Anomalies
              anomalies={data.anomalies}
              events={data.events}
              locale={locale}
            />
          </div>
          <div className="dash-pane-log">
            <Timeline events={data.events} people={data.people} locale={locale} />
          </div>
        </div>
      </main>
      <Footer locale={locale} />
    </div>
  )
}
