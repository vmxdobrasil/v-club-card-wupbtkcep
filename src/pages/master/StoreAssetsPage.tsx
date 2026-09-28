import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Download,
  Copy,
  Check,
  Sparkles,
  Smartphone,
  Image as ImageIcon,
  FileText,
  ExternalLink,
} from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

interface MockupConfig {
  id: number
  title: string
  subtitle: string
  draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void
}

export default function StoreAssetsPage() {
  const { toast } = useToast()
  const [downloadingAll, setDownloadingAll] = useState(false)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const copyToClipboard = (key: string, text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    toast({
      title: 'Texto copiado!',
      description: 'Pronto para colar no Google Play Console.',
    })
    setTimeout(() => setCopiedKey(null), 2500)
  }

  // --- Canvas Helpers ---
  const roundRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number | number[],
  ) => {
    ctx.beginPath()
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r)
    } else {
      const radius = typeof r === 'number' ? r : r[0] || 0
      ctx.moveTo(x + radius, y)
      ctx.arcTo(x + w, y, x + w, y + h, radius)
      ctx.arcTo(x + w, y + h, x, y + h, radius)
      ctx.arcTo(x, y + h, x, y, radius)
      ctx.arcTo(x, y, x + w, y, radius)
      ctx.closePath()
    }
  }

  // --- Feature Graphic Canvas (1024 x 500) ---
  const generateFeatureGraphicBlob = (): Promise<Blob> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      canvas.width = 1024
      canvas.height = 500
      const ctx = canvas.getContext('2d')!

      // Gradient dark navy to deep blue
      const bgGrad = ctx.createLinearGradient(0, 0, 1024, 500)
      bgGrad.addColorStop(0, '#0F172A')
      bgGrad.addColorStop(0.4, '#1B2A6B')
      bgGrad.addColorStop(0.85, '#991B1B')
      bgGrad.addColorStop(1, '#DC2626')
      ctx.fillStyle = bgGrad
      ctx.fillRect(0, 0, 1024, 500)

      // Background ambient circles
      const circleGrad = ctx.createRadialGradient(250, 150, 20, 250, 150, 300)
      circleGrad.addColorStop(0, 'rgba(6, 182, 212, 0.25)')
      circleGrad.addColorStop(1, 'rgba(6, 182, 212, 0)')
      ctx.fillStyle = circleGrad
      ctx.fillRect(0, 0, 1024, 500)

      // Card graphic on the right
      ctx.save()
      ctx.translate(720, 260)
      ctx.rotate((12 * Math.PI) / 180)
      // Orange gradient card
      const cardGrad = ctx.createLinearGradient(-190, -110, 190, 110)
      cardGrad.addColorStop(0, '#F97316')
      cardGrad.addColorStop(0.5, '#EA580C')
      cardGrad.addColorStop(1, '#DC2626')
      ctx.fillStyle = cardGrad
      ctx.shadowColor = 'rgba(0, 0, 0, 0.5)'
      ctx.shadowBlur = 40
      ctx.shadowOffsetY = 20
      roundRect(ctx, -190, -115, 380, 230, 24)
      ctx.fill()
      ctx.shadowColor = 'transparent'

      // Smart Chip
      ctx.fillStyle = '#FBBF24'
      roundRect(ctx, -150, -60, 52, 40, 6)
      ctx.fill()

      // Card text
      ctx.fillStyle = '#FFFFFF'
      ctx.font = 'bold 24px sans-serif'
      ctx.fillText('V CLUB CARD', -150, -75)

      ctx.font = 'italic 20px cursive, sans-serif'
      ctx.fillText('Faz mais por você!', 40, -75)

      ctx.font = 'monospace 20px monospace'
      ctx.letterSpacing = '3px'
      ctx.fillText('••••  ••••  ••••  8829', -150, 35)

      ctx.font = '13px sans-serif'
      ctx.letterSpacing = '1px'
      ctx.fillText('TITULAR EXCLUSIVO', -150, 75)
      ctx.fillText('12/30', 90, 75)
      ctx.restore()

      // App Icon Box on the left
      ctx.fillStyle = '#FFFFFF'
      ctx.shadowColor = 'rgba(0,0,0,0.3)'
      ctx.shadowBlur = 20
      roundRect(ctx, 80, 70, 96, 96, 22)
      ctx.fill()
      ctx.shadowColor = 'transparent'

      // Icon inner V
      const iconGrad = ctx.createLinearGradient(80, 70, 176, 166)
      iconGrad.addColorStop(0, '#1B2A6B')
      iconGrad.addColorStop(1, '#E31B23')
      ctx.fillStyle = iconGrad
      roundRect(ctx, 84, 74, 88, 88, 18)
      ctx.fill()

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '900 48px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText('V', 128, 118)

      // Main Titles
      ctx.textAlign = 'left'
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '900 46px sans-serif'
      ctx.fillText('V CLUB CARD', 196, 118)

      ctx.font = 'italic 600 24px sans-serif'
      ctx.fillStyle = '#FCA5A5'
      ctx.fillText('Faz mais por você!', 196, 155)

      ctx.font = '500 22px sans-serif'
      ctx.fillStyle = '#E2E8F0'
      ctx.fillText('A solução private label & co-branded definitiva', 80, 230)

      // 3 Value Badges
      const badges = [
        { label: '✦ Zero Anuidade', color: '#10B981' },
        { label: '★ Cashback Real', color: '#F59E0B' },
        { label: '✓ Rede de Parceiros', color: '#38BDF8' },
      ]

      badges.forEach((b, idx) => {
        const bx = 80 + idx * 190
        const by = 280
        ctx.fillStyle = 'rgba(255, 255, 255, 0.12)'
        roundRect(ctx, bx, by, 175, 46, 23)
        ctx.fill()

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.25)'
        ctx.lineWidth = 1.5
        roundRect(ctx, bx, by, 175, 46, 23)
        ctx.stroke()

        ctx.fillStyle = b.color
        ctx.font = 'bold 16px sans-serif'
        ctx.fillText(b.label, bx + 16, by + 28)
      })

      // Bottom subtext
      ctx.fillStyle = '#94A3B8'
      ctx.font = '14px sans-serif'
      ctx.fillText(
        'Gestão Empresarial • Cobrança Asaas Integrada • Cartões Físicos & Virtuais',
        80,
        390,
      )

      canvas.toBlob((blob) => resolve(blob!), 'image/png')
    })
  }

  // --- App Icon 512x512 Canvas ---
  const generateAppIconBlob = (): Promise<Blob> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas')
      canvas.width = 512
      canvas.height = 512
      const ctx = canvas.getContext('2d')!

      // Gradient background
      const grad = ctx.createLinearGradient(0, 0, 512, 512)
      grad.addColorStop(0, '#0F172A')
      grad.addColorStop(0.5, '#1B2A6B')
      grad.addColorStop(1, '#0F172A')
      ctx.fillStyle = grad
      ctx.fillRect(0, 0, 512, 512)

      // Inner card plate
      ctx.fillStyle = '#1E293B'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.4)'
      ctx.shadowBlur = 30
      roundRect(ctx, 40, 40, 432, 432, 80)
      ctx.fill()
      ctx.shadowColor = 'transparent'

      // Diagonal brand stripes (Red & Orange)
      ctx.save()
      roundRect(ctx, 40, 40, 432, 432, 80)
      ctx.clip()

      ctx.fillStyle = '#E31B23'
      ctx.beginPath()
      ctx.moveTo(100, 472)
      ctx.lineTo(472, 100)
      ctx.lineTo(472, 220)
      ctx.lineTo(220, 472)
      ctx.closePath()
      ctx.fill()

      ctx.fillStyle = '#F97316'
      ctx.beginPath()
      ctx.moveTo(250, 472)
      ctx.lineTo(472, 250)
      ctx.lineTo(472, 330)
      ctx.lineTo(330, 472)
      ctx.closePath()
      ctx.fill()
      ctx.restore()

      // Gold Chip in top left
      ctx.fillStyle = '#F59E0B'
      roundRect(ctx, 80, 90, 75, 55, 10)
      ctx.fill()
      ctx.fillStyle = '#B45309'
      ctx.fillRect(80, 115, 75, 4)
      ctx.fillRect(115, 90, 4, 55)

      // Big crisp white V
      ctx.fillStyle = '#FFFFFF'
      ctx.font = '900 240px sans-serif'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.shadowColor = 'rgba(0, 0, 0, 0.6)'
      ctx.shadowBlur = 25
      ctx.shadowOffsetY = 10
      ctx.fillText('V', 256, 275)
      ctx.shadowColor = 'transparent'

      // Cyan accent pip at top right
      ctx.fillStyle = '#06B6D4'
      ctx.beginPath()
      ctx.arc(410, 100, 14, 0, Math.PI * 2)
      ctx.fill()

      canvas.toBlob((blob) => resolve(blob!), 'image/png')
    })
  }

  // --- Helper to draw Mockup Phone Frame (1080 x 1920) ---
  const drawPhoneShell = (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    screenDraw: (
      ctx: CanvasRenderingContext2D,
      sx: number,
      sy: number,
      sw: number,
      sh: number,
    ) => void,
  ) => {
    // Phone container geometry
    const phoneX = 80
    const phoneY = 140
    const phoneW = w - 160 // 920
    const phoneH = h - 220 // 1700
    const phoneR = 56

    // Outer Bezel / Body
    ctx.fillStyle = '#020617'
    ctx.shadowColor = 'rgba(0, 0, 0, 0.6)'
    ctx.shadowBlur = 60
    ctx.shadowOffsetY = 30
    roundRect(ctx, phoneX, phoneY, phoneW, phoneH, phoneR)
    ctx.fill()
    ctx.shadowColor = 'transparent'

    // Outer frame border highlight
    ctx.strokeStyle = '#334155'
    ctx.lineWidth = 6
    roundRect(ctx, phoneX, phoneY, phoneW, phoneH, phoneR)
    ctx.stroke()

    // Screen area
    const screenX = phoneX + 18
    const screenY = phoneY + 18
    const screenW = phoneW - 36
    const screenH = phoneH - 36
    const screenR = phoneR - 10

    ctx.save()
    roundRect(ctx, screenX, screenY, screenW, screenH, screenR)
    ctx.clip()

    // Screen Background
    ctx.fillStyle = '#0F172A'
    ctx.fillRect(screenX, screenY, screenW, screenH)

    // Status bar
    ctx.fillStyle = 'rgba(2, 6, 23, 0.7)'
    ctx.fillRect(screenX, screenY, screenW, 54)
    ctx.fillStyle = '#FFFFFF'
    ctx.font = '600 22px sans-serif'
    ctx.textAlign = 'left'
    ctx.fillText('09:41', screenX + 40, screenY + 36)
    ctx.textAlign = 'right'
    ctx.fillText('5G  100%', screenX + screenW - 40, screenY + 36)

    // Dynamic Island / Camera punch-hole
    ctx.fillStyle = '#000000'
    roundRect(ctx, screenX + screenW / 2 - 80, screenY + 12, 160, 32, 16)
    ctx.fill()

    // Inner custom screen rendering
    const contentY = screenY + 54
    const contentH = screenH - 54 - 64 // leave bottom nav bar
    screenDraw(ctx, screenX, contentY, screenW, contentH)

    // Bottom Navigation Bar
    const navY = screenY + screenH - 64
    ctx.fillStyle = '#0B1329'
    ctx.fillRect(screenX, navY, screenW, 64)
    ctx.strokeStyle = '#1E293B'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(screenX, navY)
    ctx.lineTo(screenX + screenW, navY)
    ctx.stroke()

    // Home indicator pill
    ctx.fillStyle = '#94A3B8'
    roundRect(ctx, screenX + screenW / 2 - 70, screenY + screenH - 18, 140, 6, 3)
    ctx.fill()

    ctx.restore()
  }

  // --- 8 Mockup Screen Definitions (1080 x 1920) ---
  const mockups: MockupConfig[] = [
    // 1. Onboarding & Login
    {
      id: 1,
      title: '01_login_onboarding',
      subtitle: 'Acesso seguro por perfil com autenticação instantânea',
      draw: (ctx, w, h) => {
        // Background banner
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#1E1B4B')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        // Title at top of canvas
        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('ACESSO EXCLUSIVO', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          // Brand Header in App
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 28px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('V CLUB CARD', sx + sw / 2, sy + 50)

          // Hero illustration area
          const heroGrad = ctx.createLinearGradient(sx, sy + 80, sx, sy + 460)
          heroGrad.addColorStop(0, '#1E293B')
          heroGrad.addColorStop(1, '#0F172A')
          ctx.fillStyle = heroGrad
          ctx.fillRect(sx, sy + 80, sw, 380)

          // Card Mini Display
          const miniGrad = ctx.createLinearGradient(sx + 100, sy + 140, sx + sw - 100, sy + 380)
          miniGrad.addColorStop(0, '#F97316')
          miniGrad.addColorStop(1, '#DC2626')
          ctx.fillStyle = miniGrad
          roundRect(ctx, sx + 80, sy + 130, sw - 160, 240, 24)
          ctx.fill()

          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('V CLUB CARD', sx + 120, sy + 180)
          ctx.font = 'italic 18px cursive, sans-serif'
          ctx.fillText('Faz mais por você!', sx + sw - 320, sy + 180)
          ctx.font = 'monospace 22px monospace'
          ctx.fillText('••••  ••••  ••••  1234', sx + 120, sy + 270)
          ctx.font = '14px sans-serif'
          ctx.fillText('CLIENTE V CLUB', sx + 120, sy + 320)

          // Login Form Card
          ctx.fillStyle = '#1E293B'
          roundRect(ctx, sx + 40, sy + 490, sw - 80, 520, 24)
          ctx.fill()

          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 32px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('Bem-vindo!', sx + sw / 2, sy + 560)
          ctx.fillStyle = '#94A3B8'
          ctx.font = '20px sans-serif'
          ctx.fillText('Titular, Empresa ou Parceiro', sx + sw / 2, sy + 600)

          // Email input field
          ctx.fillStyle = '#0F172A'
          roundRect(ctx, sx + 70, sy + 650, sw - 140, 70, 14)
          ctx.fill()
          ctx.fillStyle = '#94A3B8'
          ctx.font = '20px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('seu@email.com', sx + 100, sy + 694)

          // Password input field
          ctx.fillStyle = '#0F172A'
          roundRect(ctx, sx + 70, sy + 750, sw - 140, 70, 14)
          ctx.fill()
          ctx.fillStyle = '#94A3B8'
          ctx.fillText('••••••••••••', sx + 100, sy + 794)

          // Sign In button
          ctx.fillStyle = '#2563EB'
          roundRect(ctx, sx + 70, sy + 860, sw - 140, 75, 16)
          ctx.fill()
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('Entrar na Conta', sx + sw / 2, sy + 907)

          // Sub links
          ctx.fillStyle = '#60A5FA'
          ctx.font = '18px sans-serif'
          ctx.fillText('Esqueceu a senha? • Recuperação instantânea', sx + sw / 2, sy + 970)
        })
      },
    },

    // 2. Dashboard Master & Gestão Financeira
    {
      id: 2,
      title: '02_dashboard_financeiro',
      subtitle: 'Controle total de faturamento, empresas e limites',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#064E3B')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('DASHBOARD MASTER', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          // Header
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Visão Geral da Plataforma', sx + 40, sy + 50)

          // KPI Cards Grid
          const kpis = [
            { label: 'Volume Transacionado', val: 'R$ 1.284.950,00', color: '#10B981' },
            { label: 'Empresas Ativas', val: '48 Empresas', color: '#38BDF8' },
            { label: 'Cartões Emitidos', val: '12.430 Cartões', color: '#F59E0B' },
            { label: 'Taxa de Inadimplência', val: '0.84% (Excelente)', color: '#A78BFA' },
          ]

          kpis.forEach((kpi, idx) => {
            const ky = sy + 110 + idx * 135
            ctx.fillStyle = '#1E293B'
            roundRect(ctx, sx + 30, ky, sw - 60, 115, 18)
            ctx.fill()

            ctx.fillStyle = '#94A3B8'
            ctx.font = '18px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText(kpi.label, sx + 55, ky + 45)

            ctx.fillStyle = kpi.color
            ctx.font = '900 32px sans-serif'
            ctx.fillText(kpi.val, sx + 55, ky + 90)
          })

          // Mini Chart Bar Section
          const chartY = sy + 680
          ctx.fillStyle = '#1E293B'
          roundRect(ctx, sx + 30, chartY, sw - 60, 360, 20)
          ctx.fill()

          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 22px sans-serif'
          ctx.fillText('Evolução Mensal de Faturamento', sx + 55, chartY + 50)

          const bars = [40, 65, 55, 80, 95, 120, 140, 160]
          bars.forEach((bh, bIdx) => {
            const bx = sx + 70 + bIdx * 88
            const baseH = bh * 1.5
            ctx.fillStyle = '#38BDF8'
            roundRect(ctx, bx, chartY + 280 - baseH, 50, baseH, 8)
            ctx.fill()
          })
        })
      },
    },

    // 3. Cobranças Asaas (PIX / Boleto / Cartão)
    {
      id: 3,
      title: '03_cobrancas_asaas',
      subtitle: 'Emissão inteligente de PIX, boleto e cartão de crédito',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#1E3A8A')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('COBRANÇAS ASAAS', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Nova Cobrança Integrada', sx + 40, sy + 50)

          // Modal Box
          ctx.fillStyle = '#1E293B'
          roundRect(ctx, sx + 30, sy + 110, sw - 60, 940, 24)
          ctx.fill()

          // Payment Type Pills
          const types = ['PIX Instantâneo', 'Boleto Bancário', 'Cartão']
          types.forEach((t, i) => {
            const tx = sx + 50 + i * 235
            ctx.fillStyle = i === 0 ? '#10B981' : '#0F172A'
            roundRect(ctx, tx, sy + 140, 220, 55, 14)
            ctx.fill()

            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 18px sans-serif'
            ctx.textAlign = 'center'
            ctx.fillText(t, tx + 110, sy + 175)
          })

          // Form fields simulated
          const fields = [
            { label: 'Valor da Cobrança', val: 'R$ 450,00' },
            { label: 'Nome do Titular', val: 'Carlos Eduardo Silva' },
            { label: 'CPF / CNPJ', val: '123.456.789-00' },
            { label: 'Vencimento', val: '15/04/2026' },
            { label: 'Descrição da Fatura', val: 'Fatura Mensal V CLUB CARD' },
          ]

          fields.forEach((f, idx) => {
            const fy = sy + 230 + idx * 110
            ctx.fillStyle = '#94A3B8'
            ctx.font = '16px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText(f.label, sx + 60, fy + 24)

            ctx.fillStyle = '#0F172A'
            roundRect(ctx, sx + 50, fy + 35, sw - 100, 60, 12)
            ctx.fill()

            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 20px sans-serif'
            ctx.fillText(f.val, sx + 75, fy + 72)
          })

          // QR Code simulation box
          ctx.fillStyle = '#FFFFFF'
          roundRect(ctx, sx + 50, sy + 810, sw - 100, 120, 16)
          ctx.fill()

          ctx.fillStyle = '#0F172A'
          ctx.font = 'bold 22px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('Gerar Link de Pagamento & QR Code PIX', sx + sw / 2, sy + 875)
        })
      },
    },

    // 4. Catálogo de Produtos dos Parceiros
    {
      id: 4,
      title: '04_catalogo_produtos',
      subtitle: 'Vitrine digital com ofertas exclusivas dos parceiros',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#7C2D12')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('CATÁLOGO DE PRODUTOS', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Lojas & Ofertas Credenciadas', sx + 40, sy + 50)

          // 2x2 Product Cards
          const items = [
            { name: 'Smartphone Pro Max', price: 'R$ 3.899,00', cash: '10% Cashback' },
            { name: 'Notebook Ultrabook', price: 'R$ 4.450,00', cash: '8% Cashback' },
            { name: 'Smartwatch Esportivo', price: 'R$ 680,00', cash: '15% Cashback' },
            { name: 'Fone Bluetooth Noise', price: 'R$ 420,00', cash: '12% Cashback' },
          ]

          items.forEach((item, idx) => {
            const row = Math.floor(idx / 2)
            const col = idx % 2
            const cardX = sx + 35 + col * 370
            const cardY = sy + 110 + row * 430

            ctx.fillStyle = '#1E293B'
            roundRect(ctx, cardX, cardY, 350, 400, 20)
            ctx.fill()

            // Product placeholder image area (orange card style)
            const imgGrad = ctx.createLinearGradient(cardX, cardY, cardX + 350, cardY + 200)
            imgGrad.addColorStop(0, '#F97316')
            imgGrad.addColorStop(1, '#EA580C')
            ctx.fillStyle = imgGrad
            roundRect(ctx, cardX + 15, cardY + 15, 320, 190, 16)
            ctx.fill()

            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 20px sans-serif'
            ctx.textAlign = 'center'
            ctx.fillText('V CLUB PARCEIRO', cardX + 175, cardY + 115)

            // Content
            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 20px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText(item.name, cardX + 25, cardY + 250)

            ctx.fillStyle = '#10B981'
            ctx.font = '900 24px sans-serif'
            ctx.fillText(item.price, cardX + 25, cardY + 295)

            // Cashback badge
            ctx.fillStyle = 'rgba(249, 115, 22, 0.2)'
            roundRect(ctx, cardX + 25, cardY + 325, 180, 40, 10)
            ctx.fill()
            ctx.fillStyle = '#F97316'
            ctx.font = 'bold 16px sans-serif'
            ctx.fillText(item.cash, cardX + 45, cardY + 350)
          })
        })
      },
    },

    // 5. Benefícios e Comunicação com Titulares
    {
      id: 5,
      title: '05_beneficios_comunicacao',
      subtitle: 'Clube de vantagens completo e notificações diretas',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#4C1D95')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('CLUBE DE BENEFÍCIOS', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Benefícios & Notificações', sx + 40, sy + 50)

          const benefits = [
            {
              title: 'Zero Anuidade Garantida',
              desc: 'Sem tarifas ocultas nem taxas anuais surpresa',
            },
            {
              title: 'Cashback em Todas as Compras',
              desc: 'Saldo creditado automaticamente na fatura',
            },
            {
              title: 'Descontos de até 40% na Rede',
              desc: 'Em postos, supermercados, farmácias e lojas',
            },
            {
              title: 'Assistência 24h & Notificações',
              desc: 'Avisos imediatos de compra por push e WhatsApp',
            },
            { title: 'Parcelamento Inteligente', desc: 'Flexibilidade de parcelas sem burocracia' },
          ]

          benefits.forEach((b, idx) => {
            const by = sy + 110 + idx * 180
            ctx.fillStyle = '#1E293B'
            roundRect(ctx, sx + 30, by, sw - 60, 155, 20)
            ctx.fill()

            // Icon circle
            ctx.fillStyle = '#8B5CF6'
            ctx.beginPath()
            ctx.arc(sx + 85, by + 78, 32, 0, Math.PI * 2)
            ctx.fill()

            ctx.fillStyle = '#FFFFFF'
            ctx.font = '900 24px sans-serif'
            ctx.textAlign = 'center'
            ctx.fillText('★', sx + 85, by + 86)

            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 22px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText(b.title, sx + 140, by + 65)

            ctx.fillStyle = '#94A3B8'
            ctx.font = '18px sans-serif'
            ctx.fillText(b.desc, sx + 140, by + 105)
          })
        })
      },
    },

    // 6. Gestão de Titulares com Cartão V CLUB CARD
    {
      id: 6,
      title: '06_gestao_titulares',
      subtitle: 'Controle de emissão física e digital com layout icônico',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#9A3412')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('CARTÃO DO TITULAR', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Cartão Virtual Ativo', sx + 40, sy + 50)

          // Big Orange Card in Spotlight
          const cX = sx + 40
          const cY = sy + 120
          const cW = sw - 80
          const cH = 460

          const cardGrad = ctx.createLinearGradient(cX, cY, cX + cW, cY + cH)
          cardGrad.addColorStop(0, '#F97316')
          cardGrad.addColorStop(0.5, '#EA580C')
          cardGrad.addColorStop(1, '#DC2626')
          ctx.fillStyle = cardGrad
          ctx.shadowColor = 'rgba(234, 88, 12, 0.4)'
          ctx.shadowBlur = 40
          ctx.shadowOffsetY = 20
          roundRect(ctx, cX, cY, cW, cH, 30)
          ctx.fill()
          ctx.shadowColor = 'transparent'

          // Gold Chip
          ctx.fillStyle = '#FBBF24'
          roundRect(ctx, cX + 50, cY + 60, 80, 60, 10)
          ctx.fill()

          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 36px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('V CLUB CARD', cX + 50, cY + 180)

          ctx.font = 'italic 26px cursive, sans-serif'
          ctx.textAlign = 'right'
          ctx.fillText('Faz mais por você!', cX + cW - 50, cY + 80)

          ctx.font = 'monospace 32px monospace'
          ctx.textAlign = 'left'
          ctx.letterSpacing = '4px'
          ctx.fillText('5482  9012  3341  7789', cX + 50, cY + 280)

          ctx.font = '18px sans-serif'
          ctx.fillText('MARCOS VINICIUS ALMEIDA', cX + 50, cY + 360)
          ctx.fillText('VAL: 10/31', cX + 50, cY + 400)
          ctx.fillText('CVV: •••', cX + cW - 160, cY + 400)

          // Limit Info Card below
          const infoY = sy + 620
          ctx.fillStyle = '#1E293B'
          roundRect(ctx, sx + 40, infoY, sw - 80, 420, 24)
          ctx.fill()

          ctx.fillStyle = '#94A3B8'
          ctx.font = '20px sans-serif'
          ctx.fillText('Limite Disponível', sx + 70, infoY + 60)

          ctx.fillStyle = '#10B981'
          ctx.font = '900 48px sans-serif'
          ctx.fillText('R$ 8.500,00', sx + 70, infoY + 120)

          // Progress Bar
          ctx.fillStyle = '#0F172A'
          roundRect(ctx, sx + 70, infoY + 160, sw - 140, 20, 10)
          ctx.fill()
          ctx.fillStyle = '#F97316'
          roundRect(ctx, sx + 70, infoY + 160, (sw - 140) * 0.35, 20, 10)
          ctx.fill()

          // Quick Action buttons
          ctx.fillStyle = '#2563EB'
          roundRect(ctx, sx + 70, infoY + 230, (sw - 160) / 2, 70, 16)
          ctx.fill()
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 20px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('Bloquear Cartão', sx + 70 + (sw - 160) / 4, infoY + 273)

          ctx.fillStyle = '#059669'
          roundRect(ctx, sx + 90 + (sw - 160) / 2, infoY + 230, (sw - 160) / 2, 70, 16)
          ctx.fill()
          ctx.fillStyle = '#FFFFFF'
          ctx.fillText('Ver Fatura', sx + 90 + (sw - 160) * 0.75, infoY + 273)
        })
      },
    },

    // 7. Histórico de Transações e Extrato Inteligente
    {
      id: 7,
      title: '07_historico_transacoes',
      subtitle: 'Extrato detalhado em tempo real com categorização',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#1E293B')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('EXTRATO & TRANSAÇÕES', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Histórico em Tempo Real', sx + 40, sy + 50)

          const txs = [
            {
              store: 'Supermercado Central',
              val: '- R$ 324,50',
              date: 'Hoje, 14:22',
              cash: '+ R$ 9,73',
            },
            {
              store: 'Posto Estrela Combustível',
              val: '- R$ 180,00',
              date: 'Hoje, 09:15',
              cash: '+ R$ 5,40',
            },
            {
              store: 'Farmácia & Drogaria Vida',
              val: '- R$ 89,90',
              date: 'Ontem, 19:40',
              cash: '+ R$ 4,50',
            },
            {
              store: 'Pagamento de Fatura PIX',
              val: '+ R$ 1.500,00',
              date: '10 Abr',
              cash: 'Confirmado',
            },
            {
              store: 'Restaurante & Grill Plaza',
              val: '- R$ 145,00',
              date: '08 Abr',
              cash: '+ R$ 7,25',
            },
            {
              store: 'Livraria & Papelaria Alpha',
              val: '- R$ 62,30',
              date: '05 Abr',
              cash: '+ R$ 3,11',
            },
          ]

          txs.forEach((tx, idx) => {
            const ty = sy + 110 + idx * 150
            ctx.fillStyle = '#1E293B'
            roundRect(ctx, sx + 30, ty, sw - 60, 130, 18)
            ctx.fill()

            ctx.fillStyle = '#FFFFFF'
            ctx.font = 'bold 22px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText(tx.store, sx + 60, ty + 50)

            ctx.fillStyle = '#94A3B8'
            ctx.font = '16px sans-serif'
            ctx.fillText(tx.date, sx + 60, ty + 90)

            ctx.textAlign = 'right'
            ctx.font = '900 24px sans-serif'
            ctx.fillStyle = tx.val.startsWith('+') ? '#10B981' : '#F87171'
            ctx.fillText(tx.val, sx + sw - 60, ty + 50)

            ctx.fillStyle = '#F97316'
            ctx.font = 'bold 16px sans-serif'
            ctx.fillText(tx.cash, sx + sw - 60, ty + 90)
          })
        })
      },
    },

    // 8. Segurança e Privacidade (LGPD & Criptografia)
    {
      id: 8,
      title: '08_seguranca_privacidade',
      subtitle: 'Conformidade com a LGPD e criptografia bancária',
      draw: (ctx, w, h) => {
        const bg = ctx.createLinearGradient(0, 0, w, h)
        bg.addColorStop(0, '#0F172A')
        bg.addColorStop(1, '#065F46')
        ctx.fillStyle = bg
        ctx.fillRect(0, 0, w, h)

        ctx.fillStyle = '#FFFFFF'
        ctx.font = '900 48px sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText('SEGURANÇA & PRIVACIDADE', w / 2, 80)

        drawPhoneShell(ctx, w, h, (ctx, sx, sy, sw, sh) => {
          ctx.fillStyle = '#1E293B'
          ctx.fillRect(sx, sy, sw, 80)
          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 24px sans-serif'
          ctx.textAlign = 'left'
          ctx.fillText('Privacidade & Proteção de Dados', sx + 40, sy + 50)

          // Big Shield Emblem
          ctx.fillStyle = '#10B981'
          roundRect(ctx, sx + sw / 2 - 70, sy + 130, 140, 140, 70)
          ctx.fill()

          ctx.fillStyle = '#FFFFFF'
          ctx.font = '900 70px sans-serif'
          ctx.textAlign = 'center'
          ctx.fillText('🛡', sx + sw / 2, sy + 225)

          ctx.fillStyle = '#FFFFFF'
          ctx.font = 'bold 30px sans-serif'
          ctx.fillText('Padrão Bancário de Segurança', sx + sw / 2, sy + 320)
          ctx.fillStyle = '#94A3B8'
          ctx.font = '18px sans-serif'
          ctx.fillText('Seus dados protegidos 24 horas por dia', sx + sw / 2, sy + 360)

          const seals = [
            {
              title: 'Conformidade LGPD',
              desc: 'Tratamento de dados estritamente transparente e consentido',
            },
            {
              title: 'Criptografia Ponta a Ponta',
              desc: 'Protocolo TLS 1.3 avançado e proteção de chaves',
            },
            {
              title: 'Auditoria de Acessos',
              desc: 'Monitoramento ativo contra acessos não autorizados',
            },
            {
              title: 'Integração Segura Asaas',
              desc: 'Liquidação homologada pelas normas do Banco Central',
            },
          ]

          seals.forEach((seal, idx) => {
            const syPos = sy + 410 + idx * 155
            ctx.fillStyle = '#1E293B'
            roundRect(ctx, sx + 30, syPos, sw - 60, 135, 18)
            ctx.fill()

            ctx.fillStyle = '#10B981'
            ctx.font = 'bold 22px sans-serif'
            ctx.textAlign = 'left'
            ctx.fillText('✓  ' + seal.title, sx + 60, syPos + 50)

            ctx.fillStyle = '#CBD5E1'
            ctx.font = '17px sans-serif'
            ctx.fillText(seal.desc, sx + 60, syPos + 95)
          })
        })
      },
    },
  ]

  // --- Downloads ---
  const downloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = filename
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    setTimeout(() => URL.revokeObjectURL(url), 2000)
  }

  const handleDownloadFeature = async () => {
    const blob = await generateFeatureGraphicBlob()
    downloadBlob(blob, 'feature-graphic-1024x500.png')
    toast({ title: 'Download iniciado', description: 'Feature graphic 1024x500 baixado.' })
  }

  const handleDownloadIcon = async () => {
    const blob = await generateAppIconBlob()
    downloadBlob(blob, 'icon-512x512.png')
    toast({ title: 'Download iniciado', description: 'Ícone de alta resolução 512x512 baixado.' })
  }

  const handleDownloadMockup = (mockup: MockupConfig) => {
    const canvas = document.createElement('canvas')
    canvas.width = 1080
    canvas.height = 1920
    const ctx = canvas.getContext('2d')!
    mockup.draw(ctx, 1080, 1920)
    canvas.toBlob((blob) => {
      if (blob) {
        downloadBlob(blob, `screenshot-${mockup.id}-${mockup.title}.png`)
        toast({ title: 'Download iniciado', description: `Screenshot #${mockup.id} baixado.` })
      }
    }, 'image/png')
  }

  const handleDownloadAll = async () => {
    setDownloadingAll(true)
    toast({
      title: 'Gerando pacote completo...',
      description: 'Renderizando e baixando os 10 arquivos em PNG (1 banner, 1 ícone e 8 telas).',
    })

    try {
      // 1. Feature
      const feat = await generateFeatureGraphicBlob()
      downloadBlob(feat, '00_feature_graphic_1024x500.png')
      await new Promise((r) => setTimeout(r, 400))

      // 2. Icon
      const icon = await generateAppIconBlob()
      downloadBlob(icon, '00_app_icon_512x512.png')
      await new Promise((r) => setTimeout(r, 400))

      // 3. 8 Mockups
      for (const m of mockups) {
        const c = document.createElement('canvas')
        c.width = 1080
        c.height = 1920
        const ctx = c.getContext('2d')!
        m.draw(ctx, 1080, 1920)
        await new Promise<void>((res) => {
          c.toBlob((b) => {
            if (b) downloadBlob(b, `screenshot_0${m.id}_${m.title}.png`)
            setTimeout(res, 400)
          }, 'image/png')
        })
      }

      toast({
        title: 'Pronto!',
        description: 'Todos os 10 recursos para o Google Play Store foram baixados.',
      })
    } catch {
      toast({
        variant: 'destructive',
        title: 'Erro no download',
        description: 'Houve uma falha ao gerar algumas imagens.',
      })
    } finally {
      setDownloadingAll(false)
    }
  }

  // --- Store Texts in pt-BR ---
  const storeTexts = {
    title: 'V CLUB CARD',
    shortDesc: 'O cartão de crédito private label que faz mais por você e pela sua empresa.',
    fullDesc: `V CLUB CARD — O cartão de crédito que faz mais por você!

O V CLUB CARD é a solução definitiva em cartões de crédito private label e co-branded para conectar titulares, empresas emissoras e redes de parceiros comerciais em uma única plataforma financeira inteligente.

Com o V CLUB CARD, sua rotina de pagamentos fica muito mais simples, vantajosa e segura.

✦ PARA VOCÊ, TITULAR:
• Zero anuidade e total transparência nas faturas mensais.
• Cartão físico contactless e cartão virtual dinâmico para compras online imediatas.
• Cashback real acumulado a cada transação realizada nos estabelecimentos credenciados.
• Descontos e condições exclusivas de parcelamento na rede parceira.
• Acompanhamento em tempo real de limites, extratos e vencimentos.
• Pagamento facilitado da fatura com PIX instantâneo ou código de barras de boleto bancário.
• Bloqueio e desbloqueio preventivo direto no aplicativo.

✦ PARA EMPRESAS EMISSORAS:
• Fidelização sólida e aumento expressivo no tíquete médio dos clientes.
• Gestão centralizada de lotes, concessão de limites e análise simplificada.
• Liquidação financeira automatizada com integração completa ao gateway bancário Asaas.
• Redução drástica da inadimplência com régua automatizada de cobrança multicanal.
• Painel analítico de performance, faturamento e fluxo de recebíveis.

✦ PARA LOJISTAS E PARCEIROS CREDENCIADOS:
• Vitrine digital de produtos e catálogos interativos para os titulares.
• Acesso a uma base qualificada e engajada de consumidores.
• Divisão de recebíveis (split) com taxas competitivas e agilidade no repasse.

✦ SEGURANÇA E PRIVACIDADE DE PADRÃO BANCÁRIO:
• Conformidade estrita com a Lei Geral de Proteção de Dados (LGPD - Lei nº 13.709/2018).
• Criptografia de ponta a ponta em trânsito e repouso (TLS 1.3).
• Autenticação blindada e canais oficiais de suporte para recuperação segura de credenciais.

Baixe agora o V CLUB CARD e transforme a sua experiência de compras e gestão de crédito!`,
  }

  return (
    <div className="space-y-8 max-w-7xl mx-auto pb-12">
      {/* Top Header Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 p-6 md:p-8 rounded-2xl text-white shadow-xl border border-slate-800">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Badge className="bg-red-600 hover:bg-red-600 text-white font-semibold">
              Google Play & TWA Ready
            </Badge>
            <Badge variant="outline" className="text-blue-300 border-blue-500/40">
              Resolução Nativa 2D
            </Badge>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">Recursos da Google Play Store</h1>
          <p className="text-slate-300 text-sm md:text-base max-w-2xl">
            Gere e baixe diretamente no seu navegador todos os banners, ícones de 512px e as 8 telas
            em proporção 9:16 (1080x1920) exigidas pelo Google Play Console, além dos textos prontos
            da loja.
          </p>
        </div>
        <Button
          onClick={handleDownloadAll}
          disabled={downloadingAll}
          size="lg"
          className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shrink-0 h-14 px-6 text-base font-bold"
        >
          <Download className="mr-2 h-5 w-5" />
          {downloadingAll ? 'Baixando Tudo...' : 'Baixar Todas as 10 Imagens'}
        </Button>
      </div>

      <Tabs defaultValue="visuals" className="space-y-6">
        <TabsList className="bg-slate-100 p-1 border">
          <TabsTrigger value="visuals" className="flex items-center gap-2">
            <ImageIcon className="w-4 h-4" /> Recursos Gráficos (10 arquivos PNG)
          </TabsTrigger>
          <TabsTrigger value="texts" className="flex items-center gap-2">
            <FileText className="w-4 h-4" /> Textos Oficiais para a Ficha da Loja
          </TabsTrigger>
        </TabsList>

        {/* Tab 1: Visuals */}
        <TabsContent value="visuals" className="space-y-8">
          {/* Main Key Assets */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Feature Graphic */}
            <Card className="border-slate-200 shadow-sm flex flex-col justify-between">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Banner Feature Graphic</CardTitle>
                    <CardDescription>
                      Obrigatório: 1024 x 500 px (PNG sem canal alfa problemático)
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">1024x500</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-[1024/500] w-full rounded-xl bg-gradient-to-r from-slate-900 via-blue-900 to-red-900 p-4 flex items-center justify-between text-white relative overflow-hidden shadow-inner">
                  <div className="space-y-1 z-10">
                    <span className="font-extrabold text-xl md:text-2xl tracking-tight block">
                      V CLUB CARD
                    </span>
                    <span className="text-xs italic text-red-200 block">Faz mais por você!</span>
                    <span className="text-[10px] text-slate-300 block pt-1">
                      Zero Anuidade • Cashback • Rede Parceira
                    </span>
                  </div>
                  <div className="w-28 h-18 bg-orange-500/90 rounded-lg transform rotate-12 flex items-center justify-center text-[10px] font-bold shadow-md">
                    CARTÃO V CLUB
                  </div>
                </div>
                <Button
                  onClick={handleDownloadFeature}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                >
                  <Download className="w-4 h-4 mr-2" /> Baixar Banner 1024x500 (PNG)
                </Button>
              </CardContent>
            </Card>

            {/* App Icon 512x512 */}
            <Card className="border-slate-200 shadow-sm flex flex-col justify-between">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="text-lg">Ícone de Alta Resolução</CardTitle>
                    <CardDescription>
                      Obrigatório: 512 x 512 px (PNG 32-bit até 1MB)
                    </CardDescription>
                  </div>
                  <Badge variant="secondary">512x512</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="w-32 h-32 mx-auto rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 border-2 border-slate-700 flex flex-col items-center justify-center relative shadow-lg">
                  <span className="font-black text-6xl text-white">V</span>
                  <div className="absolute top-2 right-2 w-3 h-3 bg-cyan-400 rounded-full" />
                  <div className="absolute bottom-2 left-2 w-5 h-4 bg-amber-400 rounded-sm" />
                </div>
                <Button
                  onClick={handleDownloadIcon}
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white"
                >
                  <Download className="w-4 h-4 mr-2" /> Baixar Ícone 512x512 (PNG)
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* 8 Phone Screenshots */}
          <div className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">
                8 Capturas de Celular (1080 x 1920 • Proporção 9:16)
              </h2>
              <p className="text-slate-500 text-sm">
                Mockups de smartphones com as telas deste projeto (login, dashboard, Asaas,
                catálogo, benefícios, titular, histórico e segurança).
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockups.map((m) => (
                <Card
                  key={m.id}
                  className="overflow-hidden border-slate-200 flex flex-col justify-between hover:shadow-md transition-shadow"
                >
                  <CardHeader className="p-4 pb-2">
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="font-mono text-xs">
                        #{m.id}
                      </Badge>
                      <span className="text-xs text-slate-400 font-mono">1080x1920</span>
                    </div>
                    <CardTitle className="text-sm font-bold line-clamp-1 mt-1">{m.title}</CardTitle>
                    <CardDescription className="text-xs line-clamp-2">{m.subtitle}</CardDescription>
                  </CardHeader>
                  <CardContent className="p-4 pt-2 space-y-3">
                    {/* Visual Preview Box */}
                    <div className="aspect-[9/16] w-full max-h-56 mx-auto rounded-lg bg-slate-900 border border-slate-700 p-2 flex flex-col justify-between text-white text-center shadow-inner relative overflow-hidden">
                      <div className="w-16 h-2 bg-slate-800 mx-auto rounded-full" />
                      <div className="space-y-1">
                        <Smartphone className="w-6 h-6 mx-auto text-blue-400 opacity-80" />
                        <span className="text-[11px] font-bold block text-slate-200">
                          {m.title.replace(/^\d+_/, '')}
                        </span>
                      </div>
                      <div className="w-12 h-1 bg-slate-700 mx-auto rounded-full" />
                    </div>

                    <Button
                      size="sm"
                      onClick={() => handleDownloadMockup(m)}
                      className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs h-9"
                    >
                      <Download className="w-3.5 h-3.5 mr-1.5" /> Baixar 1080x1920
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        {/* Tab 2: Texts */}
        <TabsContent value="texts" className="space-y-6">
          {/* Title */}
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-base">Título do App na Google Play</CardTitle>
                <CardDescription>
                  Limite máximo: 30 caracteres ({storeTexts.title.length}/30)
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard('title', storeTexts.title)}
              >
                {copiedKey === 'title' ? (
                  <Check className="w-4 h-4 mr-1 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 mr-1" />
                )}
                Copiar
              </Button>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-slate-50 border rounded-lg font-mono text-sm font-semibold">
                {storeTexts.title}
              </div>
            </CardContent>
          </Card>

          {/* Short Description */}
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-base">Breve Descrição</CardTitle>
                <CardDescription>
                  Limite máximo: 80 caracteres ({storeTexts.shortDesc.length}/80)
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard('short', storeTexts.shortDesc)}
              >
                {copiedKey === 'short' ? (
                  <Check className="w-4 h-4 mr-1 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 mr-1" />
                )}
                Copiar
              </Button>
            </CardHeader>
            <CardContent>
              <div className="p-3 bg-slate-50 border rounded-lg text-sm text-slate-800">
                {storeTexts.shortDesc}
              </div>
            </CardContent>
          </Card>

          {/* Full Description */}
          <Card className="border-slate-200">
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <div>
                <CardTitle className="text-base">Descrição Completa</CardTitle>
                <CardDescription>
                  Limite máximo: 4.000 caracteres ({storeTexts.fullDesc.length}/4000)
                </CardDescription>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => copyToClipboard('full', storeTexts.fullDesc)}
              >
                {copiedKey === 'full' ? (
                  <Check className="w-4 h-4 mr-1 text-emerald-600" />
                ) : (
                  <Copy className="w-4 h-4 mr-1" />
                )}
                Copiar Descrição Completa
              </Button>
            </CardHeader>
            <CardContent>
              <pre className="p-4 bg-slate-50 border rounded-lg text-xs md:text-sm text-slate-800 whitespace-pre-wrap font-sans leading-relaxed max-h-[500px] overflow-y-auto">
                {storeTexts.fullDesc}
              </pre>
            </CardContent>
          </Card>

          {/* Additional Console Checklist */}
          <Card className="border-blue-200 bg-blue-50/50">
            <CardHeader>
              <CardTitle className="text-base text-blue-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" /> Checklist Rápido para o Google Play
                Console
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-blue-950">
              <p>
                • <strong>ID do Pacote (Package Name):</strong>{' '}
                <code className="bg-white px-2 py-0.5 rounded border text-blue-700">
                  com.vclubcard.app
                </code>
              </p>
              <p>
                • <strong>URL da Política de Privacidade:</strong>{' '}
                <code className="bg-white px-2 py-0.5 rounded border text-blue-700">
                  https://seu-dominio/politica-de-privacidade
                </code>
              </p>
              <p>
                • <strong>URL dos Termos de Uso:</strong>{' '}
                <code className="bg-white px-2 py-0.5 rounded border text-blue-700">
                  https://seu-dominio/termos-de-uso
                </code>
              </p>
              <p>
                • <strong>Categoria do App:</strong> Finanças (Finance) / Negócios
              </p>
              <p>
                • <strong>E-mail de Contato da Loja:</strong> suporte@vclubcard.com.br
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
