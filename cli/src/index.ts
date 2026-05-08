#!/usr/bin/env bun
import {
  ASCIIFontRenderable,
  BoxRenderable,
  RGBA,
  TextRenderable,
  bold,
  createCliRenderer,
  dim,
  fg,
  t,
  type KeyEvent,
} from '@opentui/core'

const renderer = await createCliRenderer({ exitOnCtrlC: true })

const root = new BoxRenderable(renderer, {
  id: 'root',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  width: '100%',
  height: '100%',
  backgroundColor: RGBA.fromHex('#0b0f17'),
})

const card = new BoxRenderable(renderer, {
  id: 'card',
  flexDirection: 'column',
  alignItems: 'center',
  padding: 2,
  border: true,
  borderStyle: 'rounded',
  borderColor: RGBA.fromHex('#7aa2f7'),
  backgroundColor: RGBA.fromHex('#11151f'),
})

const title = new ASCIIFontRenderable(renderer, {
  id: 'title',
  text: 'LIGHTCODE',
  font: 'tiny',
  color: RGBA.fromHex('#7aa2f7'),
})

const tagline = new TextRenderable(renderer, {
  id: 'tagline',
  content: t`${bold(fg('#c0caf5')('Welcome to lightcode'))}`,
})

const subtitle = new TextRenderable(renderer, {
  id: 'subtitle',
  content: t`${dim(fg('#a9b1d6')('A Bun-powered monorepo with Hono and OpenTUI'))}`,
})

const hint = new TextRenderable(renderer, {
  id: 'hint',
  content: t`${dim('Press ')}${fg('#bb9af7')('q')}${dim(' or ')}${fg('#bb9af7')('Esc')}${dim(' to exit')}`,
})

card.add(title)
card.add(tagline)
card.add(subtitle)
card.add(hint)
root.add(card)
renderer.root.add(root)

renderer.keyInput.on('keypress', (key: KeyEvent) => {
  if (key.name === 'q' || key.name === 'escape') {
    renderer.destroy()
  }
})
