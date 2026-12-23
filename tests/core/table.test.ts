import { describe, expect, it } from 'vitest'

import { classifyRows, htmlToText, parseTable, suggestColumns, tablePairs } from '../../src/core/content/table.ts'

describe('Stapelimport aus Tabellen (Punkt 5)', () => {
  it('liest CSV mit Semikolon, Kopfzeile und Anführungszeichen', () => {
    const table = parseTable('﻿Land;Frage;Antwort\nPT;"Hauptstadt; Portugal";Lissabon\nFR;"Er sagte ""Bonjour""";Gruß\n')
    expect(table.delimiter).toBe(';')
    expect(table.headerRow).toBe(true)
    const choice = suggestColumns(table)
    expect(choice).toEqual({ prompt: 1, answer: 2 })
    expect(tablePairs(table, choice)).toEqual([
      { prompt: 'Hauptstadt; Portugal', answer: 'Lissabon' },
      { prompt: 'Er sagte "Bonjour"', answer: 'Gruß' },
    ])
  })

  it('liest CSV mit Komma und Umbruch im Feld, ohne Kopfzeile: erste beiden Spalten', () => {
    const table = parseTable('Notruf,112\r\n"Zwei\nZeilen",Antwort\r\n')
    expect(table.delimiter).toBe(',')
    expect(table.headerRow).toBe(false)
    expect(tablePairs(table, suggestColumns(table))).toEqual([
      { prompt: 'Notruf', answer: '112' },
      { prompt: 'Zwei Zeilen', answer: 'Antwort' },
    ])
  })

  it('liest TSV und überspringt leere erste Spalten', () => {
    const table = parseTable('\tHund\tdog\n\tKatze\tcat\n')
    expect(table.delimiter).toBe('\t')
    expect(suggestColumns(table)).toEqual({ prompt: 1, answer: 2 })
  })

  it('liest den Anki-Text-Export mit Kopfzeilen und HTML', () => {
    const text = '#separator:tab\n#html:true\n#columns:Front\tBack\tTags\nMitochondrium\tKraftwerk der <b>Zelle</b><br>Energie\tbio\n&lt;div&gt;\tTag&nbsp;für Blöcke\t\n'
    const table = parseTable(text)
    expect(table.anki).toBe(true)
    expect(table.header).toEqual(['Front', 'Back', 'Tags'])
    expect(table.headerRow).toBe(false)
    expect(tablePairs(table, suggestColumns(table))).toEqual([
      { prompt: 'Mitochondrium', answer: 'Kraftwerk der Zelle Energie' },
      { prompt: '<div>', answer: 'Tag für Blöcke' },
    ])
  })

  it('macht Text aus HTML-Entitäten', () => {
    expect(htmlToText('a&amp;b &#228; &#xe4;<br/>c')).toBe('a&b ä ä c')
  })

  it('zeigt Duplikate: gleich, andere Antwort, doppelt in der Einfügung, leer', () => {
    const rows = classifyRows(
      [
        { prompt: 'Notruf', answer: '112' },
        { prompt: 'Hauptstadt von Portugal', answer: 'Porto' },
        { prompt: 'Neu', answer: 'eins' },
        { prompt: 'Neu', answer: 'zwei' },
        { prompt: 'Leer', answer: ' ' },
      ],
      [
        { prompt: 'Notruf', answer: '112' },
        { prompt: 'Hauptstadt von Portugal', answer: 'Lissabon' },
      ],
    )
    expect(rows.map((row) => row.status)).toEqual(['same', 'other', 'new', 'repeat', 'empty'])
    expect(rows[1]?.existing).toBe('Lissabon')
  })
})

describe('Anki mit Verwaltungsspalten (Prüfung 23.12.2026)', () => {
  it('schlägt Frage und Antwort vor, nicht Kennung und Notiztyp', () => {
    const table = parseTable(
      '#separator:tab\n#html:true\n#guid column:1\n#notetype column:2\n#deck column:3\n' +
        'abc123\tBasic\tErdkunde\tHauptstadt von Peru\tLima\n' +
        'def456\tBasic\tErdkunde\tHauptstadt von Chile\tSantiago\n',
    )
    expect(table.metaColumns).toEqual([0, 1, 2])
    expect(suggestColumns(table)).toEqual({ prompt: 3, answer: 4 })
  })
})
