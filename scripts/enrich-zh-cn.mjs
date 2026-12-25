import { readFileSync, writeFileSync } from 'node:fs'
import * as OpenCC from 'opencc-js'

const converter = OpenCC.Converter({ from: 'tw', to: 'cn' })
const path = new URL('../data/promises.json', import.meta.url)
const data = JSON.parse(readFileSync(path, 'utf8'))

function c(text) {
  return converter(text)
}

data.latest_promise.window_text_zh_cn = c(data.latest_promise.window_text_zh)

for (const item of data.spec_drift) {
  item.label_zh_cn = c(item.label_zh)
  item.detail_zh_cn = c(item.detail_zh)
}

for (const person of data.people) {
  person.display_zh_cn = c(person.display_zh)
  person.role_zh_cn = c(person.role_zh)
  person.bio_zh_cn = c(person.bio_zh)
  person.scoreboard.note_zh_cn = c(person.scoreboard.note_zh)
}

for (const anomaly of data.anomalies) {
  anomaly.title_zh_cn = c(anomaly.title_zh)
}

for (const event of data.events) {
  event.note_zh_cn = c(event.note_zh)
}

writeFileSync(path, `${JSON.stringify(data, null, 2)}\n`)
console.log('enriched promises.json with zh_cn fields')
