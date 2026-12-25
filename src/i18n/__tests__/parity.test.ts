import fs from 'node:fs'
import path from 'node:path'
import {
  ACTIVITY_NAMES,
  PROGRAM_NAMES,
  ROLE_NAMES,
} from '@/utils/LocalizedNameUtils'
import { MASTER_NAMES } from '@/utils/MasterNames'
import ar from '../locales/ar.json'
import en from '../locales/en.json'
import es from '../locales/es.json'
import fr from '../locales/fr.json'
import hi from '../locales/hi.json'
import id from '../locales/id.json'
import ja from '../locales/ja.json'
import ru from '../locales/ru.json'
import sw from '../locales/sw.json'
import zh from '../locales/zh.json'

/** Tambahkan bahasa baru di sini; semua pemeriksaan di bawah ikut berlaku. */
const LOCALES: Record<string, unknown> = { ar, en, ru, zh, ja, fr, sw, es, hi }
const PLURAL_SUFFIX = /_(zero|one|two|few|many|other)$/

const flatten = (
  value: unknown,
  prefix = '',
  out: Record<string, unknown> = {}
) => {
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      flatten(v, prefix ? `${prefix}.${k}` : k, out)
    }
  } else {
    out[prefix] = value
  }
  return out
}

const baseKeys = (flat: Record<string, unknown>) =>
  [...new Set(Object.keys(flat).map((k) => k.replace(PLURAL_SUFFIX, '')))].sort(
    (a, b) => a.localeCompare(b)
  )

const placeholders = (value: unknown) =>
  [...String(value).matchAll(/{{\s*([^\s,}]+)[^}]*}}/g)]
    .map((m) => m[1])
    .sort((a, b) => a.localeCompare(b))

// Kata yang hanya ada di bahasa Indonesia (bukan nama diri atau istilah Inggris).
const INDONESIAN_WORDS =
  /\b(aktivitas|anda|atau|bahan|batal|belum|berhasil|dan|dari|dengan|faskes|gagal|harus|jumlah|kedaluwarsa|kembali|kota|kuantitas|lainnya|limbah|masukkan|pembuangan|penerimaan|pengeluaran|persediaan|pesanan|pilih|provinsi|rutin|silakan|stok|sudah|tambah|tanggal|tidak|untuk|yang)\b/i

const enFlat = flatten(en)
const idFlat = flatten(id)

describe.each(Object.entries(LOCALES))('locale %s', (_lang, dictionary) => {
  const flat = flatten(dictionary)

  it('has the same keys as English', () => {
    expect(baseKeys(flat)).toEqual(baseKeys(enFlat))
  })

  it('has no empty text', () => {
    const empty = Object.keys(flat).filter((k) => !String(flat[k]).trim())
    expect(empty).toEqual([])
  })

  it('keeps every placeholder well formed and equal to English', () => {
    const different = Object.keys(flat).filter((k) => {
      const source =
        enFlat[k] ??
        enFlat[k.replace(PLURAL_SUFFIX, '_other')] ??
        enFlat[k.replace(PLURAL_SUFFIX, '')]
      return (
        String(placeholders(flat[k])) !== String(placeholders(source)) ||
        /{{|}}/.test(String(flat[k]).replaceAll(/{{[^{}]+}}/g, ''))
      )
    })
    expect(different).toEqual([])
  })
})

describe('source locales', () => {
  it('Indonesian has every English key', () => {
    expect(Object.keys(enFlat).filter((k) => !(k in idFlat))).toEqual([])
  })

  it('English contains no Indonesian text', () => {
    const leaked = Object.entries(enFlat).filter(([, v]) =>
      INDONESIAN_WORDS.test(String(v))
    )
    expect(leaked).toEqual([])
  })

  it('every static key used in the code exists', () => {
    const src = path.resolve(__dirname, '../..')
    const files = fs
      .readdirSync(src, { recursive: true, encoding: 'utf8' })
      .filter((f) => /\.tsx?$/.test(f) && !/__|temporary/.test(f))
    const known = new Set(
      Object.keys(enFlat).flatMap((k) => {
        const parts = k.split('.')
        return [
          k.replace(PLURAL_SUFFIX, ''),
          ...parts.map((_, i) => parts.slice(0, i + 1).join('.')),
        ]
      })
    )
    const missing = files.flatMap((f) => {
      const code = fs.readFileSync(path.join(src, f), 'utf8')
      return [...code.matchAll(/\bt\(\s*'([^']+)'/g)]
        .map((m) => m[1])
        .filter((k) => !known.has(k))
        .map((k) => `${f}: ${k}`)
    })
    expect(missing).toEqual([])
  })
})

describe('backend name dictionaries', () => {
  const sorted = (value: object = {}) =>
    Object.keys(value).sort((a, b) => a.localeCompare(b))

  it.each(Object.keys(LOCALES))('%s covers the same names', (lang) => {
    expect(sorted(PROGRAM_NAMES[lang]?.byKey)).toEqual(
      sorted(PROGRAM_NAMES.ar.byKey)
    )
    expect(sorted(PROGRAM_NAMES[lang]?.byLabel)).toEqual(
      sorted(PROGRAM_NAMES.ar.byLabel)
    )
    expect(sorted(ROLE_NAMES[lang]?.byLabel)).toEqual(
      sorted(ROLE_NAMES.ar.byLabel)
    )
    expect(sorted(ACTIVITY_NAMES[lang])).toEqual(sorted(ACTIVITY_NAMES.ar))
    expect(sorted(MASTER_NAMES[lang])).toEqual(sorted(MASTER_NAMES.ar))
    expect(Object.values(MASTER_NAMES[lang]).every((n) => n.trim())).toBe(true)
  })

  it('has no empty or Indonesian English names', () => {
    const names = [
      ...Object.values(PROGRAM_NAMES.en.byKey ?? {}),
      ...Object.values(PROGRAM_NAMES.en.byLabel),
      ...Object.values(ROLE_NAMES.en.byLabel),
      ...Object.values(ACTIVITY_NAMES.en),
      ...Object.values(MASTER_NAMES.en),
    ]
    expect(names.filter((n) => !n.trim() || INDONESIAN_WORDS.test(n))).toEqual(
      []
    )
  })
})
