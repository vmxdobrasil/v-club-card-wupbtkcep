// Script to generate PWA icons (PNG) using pure Node.js Canvas / pure uncompressed PNG builder
// Outputs icons in public/icons/ for PWABuilder and TWA packaging

import fs from 'node:fs'
import path from 'node:path'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const ICONS_DIR = path.resolve(__dirname, '../public/icons')

if (!fs.existsSync(ICONS_DIR)) {
  fs.mkdirSync(ICONS_DIR, { recursive: true })
}

/**
 * Creates an RGBA buffer into a valid PNG file using pure Node.js zlib.
 * No external native dependencies needed.
 */
function createPng(width, height, rgbaBuffer) {
  // PNG signature
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10])

  // IHDR chunk
  const ihdrData = Buffer.alloc(13)
  ihdrData.writeUInt32BE(width, 0)
  ihdrData.writeUInt32BE(height, 4)
  ihdrData.writeUInt8(8, 8) // bit depth: 8
  ihdrData.writeUInt8(6, 9) // color type: 6 (RGBA)
  ihdrData.writeUInt8(0, 10) // compression method: 0
  ihdrData.writeUInt8(0, 11) // filter method: 0
  ihdrData.writeUInt8(0, 12) // interlace: 0
  const ihdrChunk = createChunk('IHDR', ihdrData)

  // Scanlines with filter byte 0 (None)
  const rowSize = width * 4
  const rawScanlines = Buffer.alloc((rowSize + 1) * height)
  for (let y = 0; y < height; y++) {
    const rowOffset = y * (rowSize + 1)
    rawScanlines[rowOffset] = 0 // filter type 0
    rgbaBuffer.copy(rawScanlines, rowOffset + 1, y * rowSize, (y + 1) * rowSize)
  }

  // IDAT chunk (compressed)
  const compressed = zlib.deflateSync(rawScanlines, { level: 9 })
  const idatChunk = createChunk('IDAT', compressed)

  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0))

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk])
}

// CRC32 table for PNG chunk checksums
const crcTable = new Uint32Array(256)
for (let n = 0; n < 256; n++) {
  let c = n
  for (let k = 0; k < 8; k++) {
    if (c & 1) c = 0xedb88320 ^ (c >>> 1)
    else c = c >>> 1
  }
  crcTable[n] = c >>> 0
}

function crc32(buffer) {
  let c = 0xffffffff
  for (let i = 0; i < buffer.length; i++) {
    c = crcTable[(c ^ buffer[i]) & 0xff] ^ (c >>> 8)
  }
  return (c ^ 0xffffffff) >>> 0
}

function createChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii')
  const length = data.length
  const lenBuf = Buffer.alloc(4)
  lenBuf.writeUInt32BE(length, 0)

  const toCrc = Buffer.concat([typeBuf, data])
  const crc = crc32(toCrc)
  const crcBuf = Buffer.alloc(4)
  crcBuf.writeUInt32BE(crc, 0)

  return Buffer.concat([lenBuf, typeBuf, data, crcBuf])
}

// Helper to fill rectangle in RGBA buffer
function fillRect(buffer, width, height, x, y, w, h, [r, g, b, a = 255]) {
  const x0 = Math.max(0, Math.floor(x))
  const y0 = Math.max(0, Math.floor(y))
  const x1 = Math.min(width, Math.ceil(x + w))
  const y1 = Math.min(height, Math.ceil(y + h))

  for (let py = y0; py < y1; py++) {
    for (let px = x0; px < x1; px++) {
      const idx = (py * width + px) * 4
      buffer[idx] = r
      buffer[idx + 1] = g
      buffer[idx + 2] = b
      buffer[idx + 3] = a
    }
  }
}

// Helper to fill rounded rectangle
function fillRoundedRect(buffer, width, height, x, y, w, h, radius, color) {
  for (let py = Math.floor(y); py < Math.ceil(y + h); py++) {
    if (py < 0 || py >= height) continue
    for (let px = Math.floor(x); px < Math.ceil(x + w); px++) {
      if (px < 0 || px >= width) continue

      let inside = true
      // Check 4 corners
      if (px < x + radius && py < y + radius) {
        const dx = px - (x + radius)
        const dy = py - (y + radius)
        if (dx * dx + dy * dy > radius * radius) inside = false
      } else if (px > x + w - radius && py < y + radius) {
        const dx = px - (x + w - radius)
        const dy = py - (y + radius)
        if (dx * dx + dy * dy > radius * radius) inside = false
      } else if (px < x + radius && py > y + h - radius) {
        const dx = px - (x + radius)
        const dy = py - (y + h - radius)
        if (dx * dx + dy * dy > radius * radius) inside = false
      } else if (px > x + w - radius && py > y + h - radius) {
        const dx = px - (x + w - radius)
        const dy = py - (y + h - radius)
        if (dx * dx + dy * dy > radius * radius) inside = false
      }

      if (inside) {
        const idx = (py * width + px) * 4
        buffer[idx] = color[0]
        buffer[idx + 1] = color[1]
        buffer[idx + 2] = color[2]
        buffer[idx + 3] = color[3] ?? 255
      }
    }
  }
}

// Color palette
const NAVY = [15, 23, 42] // #0F172A
const DEEP_BLUE = [27, 42, 107] // #1B2A6B
const RED = [227, 27, 35] // #E31B23
const ORANGE = [249, 115, 22] // #F97316
const CYAN = [6, 182, 212] // #06B6D4
const WHITE = [255, 255, 255]

/**
 * Draws the V CLUB CARD iconic emblem:
 * Navy background with stylish diagonal brand blocks (Navy, Red, Orange, Cyan)
 * and bold modern geometric "V" in center.
 */
function drawVClubEmblem(width, height, isMaskable = false) {
  const buffer = Buffer.alloc(width * height * 4)

  // Safe area padding for maskable icons (min 20% safe zone margin)
  const padding = isMaskable ? Math.round(width * 0.12) : 0
  const activeW = width - padding * 2
  const activeH = height - padding * 2
  const originX = padding
  const originY = padding

  // 1. Base gradient background
  for (let y = 0; y < height; y++) {
    const t = y / height
    const r = Math.round(DEEP_BLUE[0] * (1 - t) + NAVY[0] * t)
    const g = Math.round(DEEP_BLUE[1] * (1 - t) + NAVY[1] * t)
    const b = Math.round(DEEP_BLUE[2] * (1 - t) + NAVY[2] * t)
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4
      buffer[idx] = r
      buffer[idx + 1] = g
      buffer[idx + 2] = b
      buffer[idx + 3] = 255
    }
  }

  // 2. Brand accent card shape in center
  const cardRadius = Math.round(activeW * 0.12)
  const cardInset = Math.round(activeW * 0.08)
  const cardX = originX + cardInset
  const cardY = originY + cardInset
  const cardW = activeW - cardInset * 2
  const cardH = activeH - cardInset * 2

  // Subtle accent glows / angled stripes on card
  fillRoundedRect(buffer, width, height, cardX, cardY, cardW, cardH, cardRadius, [20, 30, 75, 255])

  // Decorative diagonal bar 1: Red (#E31B23)
  const barThickness = Math.round(cardW * 0.14)
  for (let py = cardY; py < cardY + cardH; py++) {
    for (let px = cardX; px < cardX + cardW; px++) {
      // angled coordinate
      const diag = px * 0.7 + py * 0.7
      const centerDiag1 = cardX * 0.7 + (cardY + cardH * 0.75) * 0.7
      if (Math.abs(diag - centerDiag1) < barThickness / 2) {
        const idx = (py * width + px) * 4
        buffer[idx] = RED[0]
        buffer[idx + 1] = RED[1]
        buffer[idx + 2] = RED[2]
        buffer[idx + 3] = 255
      }
      const centerDiag2 = cardX * 0.7 + (cardY + cardH * 0.88) * 0.7
      if (Math.abs(diag - centerDiag2) < barThickness / 3.5) {
        const idx = (py * width + px) * 4
        buffer[idx] = ORANGE[0]
        buffer[idx + 1] = ORANGE[1]
        buffer[idx + 2] = ORANGE[2]
        buffer[idx + 3] = 255
      }
    }
  }

  // 3. Central bold Geometric "V"
  // Draw crisp thick geometric V
  const vCenterX = width / 2
  const vTop = originY + activeH * 0.28
  const vBottom = originY + activeH * 0.74
  const vHalfSpan = activeW * 0.24
  const vThickness = activeW * 0.088

  for (let py = Math.floor(vTop); py <= Math.ceil(vBottom); py++) {
    const progress = (py - vTop) / (vBottom - vTop) // 0 at top, 1 at bottom
    if (progress < 0 || progress > 1) continue

    // Left branch center X at this Y: from (vCenterX - vHalfSpan) down to (vCenterX)
    const leftBranchX = (vCenterX - vHalfSpan) * (1 - progress) + vCenterX * progress
    // Right branch center X at this Y: from (vCenterX + vHalfSpan) down to (vCenterX)
    const rightBranchX = (vCenterX + vHalfSpan) * (1 - progress) + vCenterX * progress

    for (let px = 0; px < width; px++) {
      const distLeft = Math.abs(px - leftBranchX)
      const distRight = Math.abs(px - rightBranchX)

      if (distLeft < vThickness / 2 || distRight < vThickness / 2) {
        const idx = (py * width + px) * 4
        // Draw crisp white with top-edge subtle cyan highlight
        if (progress < 0.15 && distLeft < vThickness / 2) {
          buffer[idx] = CYAN[0]
          buffer[idx + 1] = CYAN[1]
          buffer[idx + 2] = CYAN[2]
          buffer[idx + 3] = 255
        } else {
          buffer[idx] = WHITE[0]
          buffer[idx + 1] = WHITE[1]
          buffer[idx + 2] = WHITE[2]
          buffer[idx + 3] = 255
        }
      }
    }
  }

  // Golden smart-chip simulation on top left
  const chipW = Math.round(activeW * 0.16)
  const chipH = Math.round(activeH * 0.13)
  const chipX = cardX + Math.round(cardW * 0.1)
  const chipY = cardY + Math.round(cardH * 0.12)
  fillRoundedRect(buffer, width, height, chipX, chipY, chipW, chipH, 4, [245, 190, 60, 255])
  // Chip inner grid
  fillRect(
    buffer,
    width,
    height,
    chipX + 2,
    chipY + chipH / 2 - 1,
    chipW - 4,
    2,
    [180, 130, 20, 255],
  )
  fillRect(
    buffer,
    width,
    height,
    chipX + chipW / 2 - 1,
    chipY + 2,
    2,
    chipH - 4,
    [180, 130, 20, 255],
  )

  return buffer
}

/**
 * Draws shortcut icon for Asaas / Cobranças (dollar / card / qr style)
 */
function drawShortcutIcon(type) {
  const size = 96
  const buffer = Buffer.alloc(size * size * 4)

  // Gradient background
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4
      if (type === 'charges') {
        // Emerald / Dark Blue
        buffer[idx] = 16
        buffer[idx + 1] = 185
        buffer[idx + 2] = 129
      } else {
        // Orange / Red
        buffer[idx] = 234
        buffer[idx + 1] = 88
        buffer[idx + 2] = 12
      }
      buffer[idx + 3] = 255
    }
  }

  // Rounded icon frame
  fillRoundedRect(buffer, size, size, 8, 8, 80, 80, 18, [15, 23, 42, 255])

  if (type === 'charges') {
    // Stylized "R$" or credit card symbol
    fillRoundedRect(buffer, size, size, 22, 32, 52, 34, 6, [16, 185, 129, 255])
    fillRect(buffer, size, size, 22, 40, 52, 6, [15, 23, 42, 255])
    fillRoundedRect(buffer, size, size, 28, 52, 14, 8, 2, [255, 255, 255, 255])
  } else {
    // Stylized User + Plus symbol
    // Head circle
    const cx = 48
    const cy = 36
    const r = 12
    for (let py = 0; py < size; py++) {
      for (let px = 0; px < size; px++) {
        const dx = px - cx
        const dy = py - cy
        if (dx * dx + dy * dy <= r * r) {
          const idx = (py * size + px) * 4
          buffer[idx] = 255
          buffer[idx + 1] = 255
          buffer[idx + 2] = 255
          buffer[idx + 3] = 255
        }
      }
    }
    // Body arc
    fillRoundedRect(buffer, size, size, 26, 54, 44, 22, 10, [255, 255, 255, 255])
    // Plus badge
    fillRoundedRect(buffer, size, size, 56, 50, 20, 20, 10, [249, 115, 22, 255])
    fillRect(buffer, size, size, 64, 53, 4, 14, [255, 255, 255, 255])
    fillRect(buffer, size, size, 59, 58, 14, 4, [255, 255, 255, 255])
  }

  return buffer
}

function generate() {
  console.log('Generating PWA icons...')

  const targets = [
    { name: 'icon-192x192.png', size: 192, maskable: false },
    { name: 'icon-512x512.png', size: 512, maskable: false },
    { name: 'icon-maskable-192x192.png', size: 192, maskable: true },
    { name: 'icon-maskable-512x512.png', size: 512, maskable: true },
  ]

  for (const t of targets) {
    const raw = drawVClubEmblem(t.size, t.size, t.maskable)
    const png = createPng(t.size, t.size, raw)
    const outPath = path.join(ICONS_DIR, t.name)
    fs.writeFileSync(outPath, png)
    console.log(`✓ Generated ${t.name} (${t.size}x${t.size})`)
  }

  // Also write public/icon.png and public/apple-touch-icon.png for compatibility
  const rootIconRaw = drawVClubEmblem(512, 512, false)
  const rootIconPng = createPng(512, 512, rootIconRaw)
  fs.writeFileSync(path.resolve(__dirname, '../public/icon.png'), rootIconPng)
  fs.writeFileSync(path.resolve(__dirname, '../public/apple-touch-icon.png'), rootIconPng)

  // Shortcut icons 96x96
  const shortcut1 = drawShortcutIcon('charges')
  fs.writeFileSync(path.join(ICONS_DIR, 'shortcut-asaas.png'), createPng(96, 96, shortcut1))
  console.log('✓ Generated shortcut-asaas.png (96x96)')

  const shortcut2 = drawShortcutIcon('holder')
  fs.writeFileSync(path.join(ICONS_DIR, 'shortcut-holder.png'), createPng(96, 96, shortcut2))
  console.log('✓ Generated shortcut-holder.png (96x96)')

  console.log('All PWA icons successfully generated in public/icons/')
}

generate()
