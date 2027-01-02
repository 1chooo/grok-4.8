import { useEffect, useState } from 'react'
import promisesData from '../data/promises.json'
import trackRecordData from '../data/track-record.json'
import { Anomalies } from './components/Anomalies'
import { Footer } from './components/Footer'
import { Hero } from './components/Hero'
import { Scoreboard } from './components/Scoreboard'
import { SiteHeader } from './components/SiteHeader'
import { Snowdrift } from './components/Snowdrift'
import { Snowfall } from './components/Snowfall'
import { SpecDrift } from './components/SpecDrift'
import { Timeline } from './components/Timeline'
import { TrackRecord } from './components/TrackRecord'
import { useHoldCounter } from './hooks/useHoldCounter'
import { useLocale } from './hooks/useLocale'
import { useSnow } from './hooks/useSnow'
import { t } from './i18n'
import type { PromisesData, TrackRecordData } from './types'

type DashTab = 'overview' | 'history' | 'log'

const data = promisesData as PromisesData
const trackRecord = trackRecordData as TrackRecordData

export default function App() {
  const { locale, setLocale, locales } = useLocale()
  const { count, hold, toast } = useHoldCounter(data.status === 'landed_as_grok_5')
  const { enabled: snowEnabled, toggle: toggleSnow } = useSnow()
  const [dashTab, setDashTab] = useState<DashTab>('overview')

  function selectDashTab(next: DashTab) {
    setDashTab(next)
    const dash = document.querySelector('.dash')
    if (!dash) return
    const top = dash.getBoundingClientRect().top + window.scrollY - 69
    if (window.scrollY > top + 8) {
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#mission-log') setDashTab('log')
      if (window.location.hash === '#track-record') setDashTab('history')
    }
    syncHash()
    window.addEventListener('hashchange', syncHash)
    return () => window.removeEventListener('hashchange', syncHash)
  }, [])

  return (
    <div id="top" className="min-h-screen pb-[calc(6.6rem+env(safe-area-inset-bottom))]">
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
          <div className="dash-tabs-wrap">
            <div className="dash-shell">
              <div className="dash-tabs" role="tablist" aria-label={t('overview', locale)}>
                <button
                  type="button"
                  role="tab"
                  className="dash-tab"
                  data-active={dashTab === 'overview'}
                  aria-selected={dashTab === 'overview'}
                  onClick={() => selectDashTab('overview')}
                >
                  {t('overview', locale)}
                </button>
                <button
                  type="button"
                  role="tab"
                  className="dash-tab"
                  data-active={dashTab === 'history'}
                  aria-selected={dashTab === 'history'}
                  onClick={() => selectDashTab('history')}
                >
                  {t('historyTab', locale)}
                </button>
                <button
                  type="button"
                  role="tab"
                  className="dash-tab"
                  data-active={dashTab === 'log'}
                  aria-selected={dashTab === 'log'}
                  onClick={() => selectDashTab('log')}
                >
                  {t('logTab', locale)}
                </button>
              </div>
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
          <div className="dash-pane-history">
            <TrackRecord data={trackRecord} locale={locale} />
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
