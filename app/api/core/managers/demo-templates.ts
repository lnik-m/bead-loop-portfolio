import type { Template } from '../collections/template'

type DemoTemplate = Pick<Template, 'title' | 'type' | 'schema'>
type Palette = Record<string, string>

// Each character is a bead, a space is an empty cell
const paint = (rows: string[], palette: Palette): Template['schema'] =>
  rows.map(row => [...row].map(bead => palette[bead] ?? ''))

const HEART: DemoTemplate = {
  title: 'Heart',
  type: 'loom',
  schema: paint(
    [
      '.............',
      '..RRR...RRR..',
      '.RPPRR.RRRRR.',
      'RRPRRRRRRRRRD',
      'RPRRRRRRRRRRD',
      'RRRRRRRRRRRRD',
      '.RRRRRRRRRRD.',
      '..RRRRRRRRD..',
      '...RRRRRRD...',
      '....RRRRD....',
      '.....RRD.....',
      '......D......',
      '.............'
    ],
    {
      '.': '#FFE3EC',
      R: '#E8336D',
      D: '#A81848',
      P: '#FF9DBB'
    }
  )
}

const WAVE: DemoTemplate = {
  title: 'Wave',
  type: 'peyote',
  schema: paint(
    [
      'FFFFFFFFFFFFFF',
      'LFFFFFLLFFFFFL',
      'LLLFFFLLLLFFFL',
      'LLLFLLLLLLFLLL',
      'SSLLLLLSSLLLLL',
      'SSLLLSSSSLLLSS',
      'SSSSLSSSSSSLSS',
      'BSSSSSBBSSSSSB',
      'BBBSSSBBBBSSSB',
      'BBBSBBBBBBSBBB',
      'NNBBBBBNNBBBBB',
      'NNBBBNNNNBBBNN',
      'NNNNBNNNNNNBNN',
      'NNNNNNNNNNNNNN'
    ],
    {
      N: '#1B2A6B',
      B: '#2F5FC4',
      S: '#3FA7DC',
      L: '#9ADCEB',
      F: '#F4FBFF'
    }
  )
}

// In the cross technique even rows are one bead shorter than odd ones
const FLOWER: DemoTemplate = {
  title: 'Flower',
  type: 'cross',
  schema: paint(
    [
      '............ ',
      '...PP...PP...',
      '.PPPP..PPPP. ',
      '.PPPPP.PPPPP.',
      '.PPPPPPPPPP. ',
      '.PPPPD.DPPPP.',
      '.PPPDYYDPPP. ',
      '..PPDYYYDPP..',
      '....YYYY.... ',
      '..PPDYYYDPP..',
      '.PPPDYYDPPP. ',
      '.PPPPD.DPPPP.',
      '.PPPPPPPPPP. ',
      '.PPPPP.PPPPP.',
      '.PPPP..PPPP. ',
      '...PP...PP...',
      '............ '
    ],
    {
      '.': '#E3F4EA',
      P: '#A67BEB',
      D: '#6A3FB8',
      Y: '#FFC93C'
    }
  )
}

export const DEMO_TEMPLATES: DemoTemplate[] = [HEART, WAVE, FLOWER]
