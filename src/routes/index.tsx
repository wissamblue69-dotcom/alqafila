'use client'

import { createFileRoute } from '@tanstack/react-router'
import { useState, useEffect, useRef } from 'react'

export const Route = createFileRoute('/')({
  component: QafilaLanding,
})

// ─── Header ────────────────────────────────────────────────────────────────────
function Header() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[#0B0F19]/80 border-b border-[#1E2943] transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-tr from-[#D4AF37] to-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/10">
            <i className="fa-solid fa-compass-drafting text-[#0B0F19] text-lg font-bold" />
          </div>
          <div>
            <span className="text-xl font-black tracking-wider text-white">الـقــافــلــة</span>
            <span className="block text-[9px] text-[#D4AF37] tracking-widest uppercase -mt-1">Al-Qafila System</span>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#hero" className="text-white hover:text-[#D4AF37] transition-colors">الرئيسية</a>
          <a href="#architecture" className="text-[#94A3B8] hover:text-white transition-colors">العمارة الدلالية</a>
          <a href="#gate-demo" className="text-[#94A3B8] hover:text-white transition-colors">تجربة البوابة</a>
          <a href="#calculator" className="text-[#94A3B8] hover:text-white transition-colors">تقدير خط الأساس</a>
          <a href="#agent" className="text-[#94A3B8] hover:text-white transition-colors">محادثة توضيحية</a>
          <a href="/social-dashboard" className="flex items-center gap-1.5 text-[#94A3B8] hover:text-[#D4AF37] transition-colors">
            <i className="fa-brands fa-buffer text-xs" />
            لوحة التواصل التجريبية
          </a>
        </nav>

        <a
          href="#contact"
          className="px-5 py-2.5 bg-[#D4AF37] hover:bg-[#AA8C2C] text-[#0B0F19] font-semibold rounded-lg text-sm transition-all duration-300 shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20"
        >
          تواصل بشأن المشروع
        </a>
      </div>
    </header>
  )
}

// ─── Hero ───────────────────────────────────────────────────────────────────────
function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden pt-20 pb-32 flex items-center min-h-[90vh]">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-right">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E2943]/80 border border-[#1E2943] text-xs text-[#D4AF37]">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              نموذج تجريبي موثق لإدارة سياق الوكلاء والأصول الرقمية
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-tight">
              معمارية القافلة <br />
              <span className="gold-gradient-text">لتوثيق الأصول وسياق الوكلاء</span>
            </h1>

            <p className="text-lg text-[#94A3B8] max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              القافلة مشروع تجريبي يوثّق تنظيم الأصول ومصادر المعرفة وسياق الوكلاء. تعرض هذه الصفحة المفاهيم وحالة التنفيذ كما تظهر في مستودعات المشروع، ولا تمثل خدمة تشغيلية مكتملة.
            </p>
            <p className="text-sm text-[#94A3B8]">
              إعداد العمارة والتوثيق: المهندس وسام حاج محمد (Wissam Hajj Mohammad).
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a
                href="#calculator"
                className="w-full sm:w-auto px-8 py-4 bg-[#D4AF37] hover:bg-[#AA8C2C] text-[#0B0F19] font-bold rounded-lg transition-all shadow-lg shadow-amber-500/10 text-center flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-chart-line" />
                قدّر أثر الوقت المهدور
              </a>
              <a
                href="#agent"
                className="w-full sm:w-auto px-8 py-4 bg-[#161D30] hover:bg-[#1E2943] text-white font-semibold rounded-lg border border-[#1E2943] transition-all text-center flex items-center justify-center gap-2"
              >
                <i className="fa-solid fa-comments" />
                شاهد المحاكاة المحلية
              </a>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-[#1E2943]/50 max-w-lg mx-auto lg:mx-0">
              <div>
                <span className="block text-3xl font-bold text-white">/health</span>
                <span className="text-xs text-[#94A3B8]">نقطة صحة في خدمة FastAPI</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-white">DRY</span>
                <span className="text-xs text-[#94A3B8]">بوابة تحقق محلية تجريبية</span>
              </div>
              <div>
                <span className="block text-3xl font-bold text-white">SHA</span>
                <span className="text-xs text-[#94A3B8]">بصمة ومصدر لكل أصل</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto w-full max-w-[400px] aspect-square rounded-2xl bg-gradient-to-br from-[#161D30] to-[#0B0F19] p-1 border border-[#1E2943] shadow-2xl">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-[#D4AF37]/10 to-transparent pointer-events-none" />
              <div className="w-full h-full rounded-xl bg-[#0B0F19] flex flex-col justify-between p-6 overflow-hidden relative">
                <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

                <div className="flex items-center justify-between border-b border-[#1E2943] pb-4 relative z-10">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37]" />
                    <span className="text-xs font-semibold tracking-wider text-[#D4AF37]">AL-QAFILA CONCEPT</span>
                  </div>
                  <span className="text-[10px] text-[#94A3B8]">STATIC DEMO UI</span>
                </div>

                <div className="my-auto flex flex-col items-center justify-center relative z-10 space-y-4">
                  <div className="w-28 h-28 rounded-full border-2 border-dashed border-[#D4AF37]/30 flex items-center justify-center relative animate-[spin_20s_linear_infinite]">
                    <div className="w-20 h-20 rounded-full border border-[#D4AF37]/50 flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
                        <i className="fa-solid fa-dharmachakra text-[#D4AF37] text-2xl" />
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <span className="block text-sm font-bold tracking-widest text-white">AL-QAFILA DEMO</span>
                    <span className="text-[10px] text-[#94A3B8]">عرض مفاهيمي — لا توجد خدمة متصلة</span>
                  </div>
                </div>

                <div className="border-t border-[#1E2943] pt-4 text-[10px] text-[#94A3B8] flex justify-between relative z-10">
                  <span>STATUS: STATIC DEMO</span>
                  <span>MODE: LOCAL UI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Architecture ───────────────────────────────────────────────────────────────
function ArchitectureSection() {
  const protocols = [
    {
      icon: 'fa-shield-halved',
      title: 'بوابة حوكمة الأحداث',
      status: 'تجربة محلية قابلة للاختبار',
      desc: 'تتحقق من مخطط الحدث والمصدر وحقول provenance والبصمات، وتحجز المدخلات غير المطابقة في وضع dry-run محلي.',
      source: 'https://github.com/wissamblue69-dotcom/qafila-systems-architecture',
    },
    {
      icon: 'fa-server',
      title: 'خدمة AlQFILA',
      status: 'MVP محلي قيد الربط',
      desc: 'تضيف هذه التجربة نقطة FastAPI لتقييم دفعات أحداث عبر البوابة عند تهيئة QAFILA_GATE_ROOT. لا تخزّن الأحداث ولا تنفذ كتابة أو اتصالًا خارجيًا.',
      source: 'https://github.com/wissamblue69-dotcom/AlQFILA',
    },
    {
      icon: 'fa-window-maximize',
      title: 'واجهة القافلة',
      status: 'نموذج عرض',
      desc: 'تتضمن تقديرًا محليًا لخط أساس الوقت، وردودًا توضيحية ثابتة، ولوحة اجتماعية تجريبية. لا يوجد اتصال فعلي بنموذج ذكاء اصطناعي أو بمنصات التواصل.',
      source: 'https://github.com/wissamblue69-dotcom/alqafila',
    },
  ]

  return (
    <section id="architecture" className="py-24 bg-[#0B0F19] border-t border-[#1E2943] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
            <h2 className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">مكوّنات موثقة وحالاتها</h2>
          <h3 className="text-3xl sm:text-4xl font-black">العمارة الدلالية والبروتوكولات</h3>
            <p className="text-[#94A3B8]">
            هذه الواجهة تعرض مكوّنات من سجل القافلة كما هي حاليًا: بعضُها مواصفات، وبعضُها هياكل تجريبية. نعرض الحالة والمصدر بدل تقديم وعود أداء أو جاهزية إنتاجية غير مثبتة.
          </p>
          <a href="/caravan-asset-register.json" target="_blank" rel="noreferrer" className="inline-flex text-xs text-[#D4AF37] hover:text-white">عرض سجل الأصول العام ↗</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {protocols.map((p) => (
            <div
              key={p.title}
              className="p-8 rounded-xl bg-[#161D30] border border-[#1E2943] hover:border-[#D4AF37]/30 transition-all duration-300 group"
            >
              <div className="w-12 h-12 rounded-lg bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] mb-6 group-hover:scale-110 transition-transform">
                <i className={`fa-solid ${p.icon} text-xl`} />
              </div>
              <h4 className="text-xl font-bold text-white mb-3">{p.title}</h4>
              <span className="inline-flex mb-3 text-[10px] text-[#D4AF37] border border-[#D4AF37]/30 rounded px-2 py-1">{p.status}</span>
              <p className="text-sm text-[#94A3B8] leading-relaxed">{p.desc}</p>
              <a href={p.source} target="_blank" rel="noreferrer" className="inline-flex mt-5 text-xs text-[#D4AF37] hover:text-white">فتح مصدر GitHub ↗</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Local decision-gate demo ───────────────────────────────────────────────────
type GateDemoExample = {
  fixture_id: string
  operation: string
  event: Record<string, unknown>
}

type GateDemoDecision = {
  fixture_id: string
  status: 'allow' | 'hold'
  hold_reason: string | null
  payload_hash: string | null
  receipt_hash: string
  policy_version: string
  message: string | null
}

function GateDemoSection() {
  const [eventDraft, setEventDraft] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [decision, setDecision] = useState<GateDemoDecision | null>(null)
  const [policyVersion, setPolicyVersion] = useState('')
  const [networkEgress, setNetworkEgress] = useState('')

  async function loadExample(kind: 'valid' | 'held') {
    setIsLoading(true)
    setError('')
    setDecision(null)
    try {
      const response = await fetch('/api/v1/examples')
      const body = await response.json()
      if (!response.ok) throw new Error(body.detail || body.title || 'تعذر تحميل العينة.')
      const example = body[kind] as GateDemoExample | undefined
      if (!example?.event) throw new Error('استجابة العينات لا تطابق العقد المتوقع.')
      setEventDraft(JSON.stringify(example, null, 2))
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'تعذر الاتصال بخدمة التجربة المحلية.')
    } finally {
      setIsLoading(false)
    }
  }

  async function evaluateEvent() {
    setError('')
    setDecision(null)
    let parsed: Record<string, unknown>
    try {
      const value: unknown = JSON.parse(eventDraft)
      if (!value || typeof value !== 'object' || Array.isArray(value)) {
        throw new Error('يجب أن يكون الإدخال كائن JSON.')
      }
      parsed = value as Record<string, unknown>
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'صيغة JSON غير صالحة.')
      return
    }

    const candidate = parsed.event
    const event = candidate && typeof candidate === 'object' && !Array.isArray(candidate)
      ? candidate as Record<string, unknown>
      : parsed
    const fixtureId = typeof parsed.fixture_id === 'string'
      ? parsed.fixture_id
      : typeof event.event_id === 'string' ? event.event_id : 'interactive-event'
    const operation = typeof parsed.operation === 'string' ? parsed.operation : 'validate'

    setIsLoading(true)
    try {
      const response = await fetch('/api/v1/decision-batches', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: [{ fixture_id: fixtureId, event, operation }] }),
      })
      const body = await response.json()
      if (!response.ok) throw new Error(body.detail || body.title || 'تعذر تقييم الحدث.')
      const firstDecision = body.decisions?.[0] as GateDemoDecision | undefined
      if (!firstDecision) throw new Error('لم تُرجع البوابة قرارًا للحدث.')
      setDecision(firstDecision)
      setPolicyVersion(body.policy_version)
      setNetworkEgress(body.network_egress)
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'تعذر الاتصال بخدمة التجربة المحلية.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <section id="gate-demo" className="py-24 bg-[#0B0F19] border-t border-[#1E2943]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <h2 className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">مسار MVP محلي</h2>
          <h3 className="text-3xl sm:text-4xl font-black">من سجل الحدث إلى قرار البوابة</h3>
          <p className="text-[#94A3B8] leading-relaxed">
            حمّل fixture من مستودع المعمارية، أرسله إلى API، وشاهد قرار السياسة وسبب الحجب وإيصال التحقق. هذه بيئة dry-run محلية؛ لا تحفظ الأحداث ولا تنفذ عمليات كتابة.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-[#161D30] rounded-xl border border-[#1E2943] p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#1E2943] pb-4">
              <h4 className="font-bold text-white">مدخل الحدث</h4>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => loadExample('valid')} disabled={isLoading} className="min-h-11 px-3 py-2 rounded-lg border border-[#D4AF37]/40 text-[#D4AF37] hover:bg-[#D4AF37]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] disabled:opacity-50">
                  تحميل مثال صالح
                </button>
                <button type="button" onClick={() => loadExample('held')} disabled={isLoading} className="min-h-11 px-3 py-2 rounded-lg border border-[#1E2943] text-white hover:bg-[#1E2943] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] disabled:opacity-50">
                  تحميل مثال يُحجز
                </button>
              </div>
            </div>
            <label htmlFor="gate-event-json" className="block text-sm text-[#CBD5E1]">كائن الحدث أو fixture بصيغة JSON</label>
            <textarea
              id="gate-event-json"
              value={eventDraft}
              onChange={(event) => setEventDraft(event.target.value)}
              rows={15}
              spellCheck={false}
              dir="ltr"
              aria-describedby="gate-event-help"
              className="w-full rounded-lg border border-[#334155] bg-[#0B0F19] p-4 font-mono text-xs leading-6 text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
              placeholder={'حمّل أحد الأمثلة من المستودع أو الصق JSON لحدث تجريبي.'}
            />
            <p id="gate-event-help" className="text-xs text-[#94A3B8]">لا تضع أسرارًا أو بيانات شخصية في هذا النموذج المحلي.</p>
            {error && <p role="alert" className="rounded-lg border border-red-400/40 bg-red-950/30 p-3 text-sm text-red-200">{error}</p>}
            <button type="button" onClick={evaluateEvent} disabled={isLoading || !eventDraft.trim()} className="min-h-11 w-full rounded-lg bg-[#D4AF37] px-5 py-3 font-bold text-[#0B0F19] hover:bg-[#AA8C2C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:cursor-not-allowed disabled:opacity-50">
              {isLoading ? 'جارٍ التحقق...' : 'أرسل إلى بوابة القرار'}
            </button>
          </div>

          <div className="bg-[#161D30] rounded-xl border border-[#1E2943] p-6 space-y-5" aria-live="polite">
            <div className="flex items-center justify-between border-b border-[#1E2943] pb-4">
              <h4 className="font-bold text-white">نتيجة API والبوابة</h4>
              <span className="rounded border border-[#1E2943] px-2 py-1 font-mono text-[10px] text-[#CBD5E1]">POST /api/v1/decision-batches</span>
            </div>
            {!decision ? (
              <div className="rounded-lg border border-dashed border-[#334155] p-8 text-center text-sm leading-7 text-[#94A3B8]">
                ستظهر هنا نتيجة البوابة بعد إرسال حدث. نتيجة `hold` استجابة سياسة متوقعة، وليست فشلًا في اتصال API.
              </div>
            ) : (
              <div className="space-y-4">
                <div className={`rounded-lg border p-4 ${decision.status === 'allow' ? 'border-emerald-500/40 bg-emerald-950/30' : 'border-amber-500/40 bg-amber-950/30'}`}>
                  <p className="text-xs text-[#CBD5E1]">قرار السياسة</p>
                  <p className={`mt-1 text-2xl font-black ${decision.status === 'allow' ? 'text-emerald-300' : 'text-amber-200'}`}>
                    {decision.status === 'allow' ? 'مقبول — allow' : 'محجوز — hold'}
                  </p>
                  {decision.hold_reason && <p className="mt-2 text-sm text-white">{decision.hold_reason}: {decision.message}</p>}
                </div>
                <dl className="space-y-3 text-xs">
                  <div><dt className="text-[#94A3B8]">المعرّف</dt><dd dir="ltr" className="mt-1 break-all font-mono text-white">{decision.fixture_id}</dd></div>
                  <div><dt className="text-[#94A3B8]">نسخة السياسة / الخروج الشبكي</dt><dd dir="ltr" className="mt-1 font-mono text-white">{policyVersion} / {networkEgress}</dd></div>
                  <div><dt className="text-[#94A3B8]">بصمة الإيصال</dt><dd dir="ltr" className="mt-1 break-all font-mono text-white">{decision.receipt_hash}</dd></div>
                </dl>
              </div>
            )}
            <p className="border-t border-[#1E2943] pt-4 text-xs leading-6 text-[#94A3B8]">
              وضع التجربة لا يكتب إلى قاعدة بيانات أو منصة خارجية. نجاح هذا المسار يثبت هذا المثال فقط، ولا يثبت الجاهزية الإنتاجية أو أداءً تجاريًا.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── ROI Calculator ─────────────────────────────────────────────────────────────
function CalculatorSection() {
  const [avgSalary, setAvgSalary] = useState(1200)
  const [teamSize, setTeamSize] = useState(5)
  const [wasteHours, setWasteHours] = useState(10)
  const baselineHours = Math.round(wasteHours * teamSize * 4.33)
  const hourRate = avgSalary / 160
  const baselineValue = Math.round(baselineHours * hourRate)

  return (
    <section id="calculator" className="py-24 bg-gradient-to-b from-[#0B0F19] to-[#161D30] border-t border-[#1E2943] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">محرك الجدوى الاقتصادية</h2>
            <h3 className="text-3xl sm:text-4xl font-black">              قدّر تكلفة الوقت المهدور قبل أي Pilot</h3>
            <p className="text-[#94A3B8] leading-relaxed">
              أدخل افتراضاتك الحالية للحصول على خط أساس تقريبي لقيمة الوقت المهدور. هذه ليست حاسبة ROI ولا وعدًا بالتوفير؛ القرار يحتاج Pilot وقياسًا قبل وبعد.
            </p>
            <div className="p-4 rounded-lg bg-[#0B0F19] border border-[#1E2943] space-y-3">
              {[
                'خط أساس قابل للمقارنة قبل وبعد التجربة',
                'تقدير أولي لا يُستخدم كضمان مالي أو استثماري',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3 text-sm text-white">
                  <i className="fa-solid fa-circle-check text-[#D4AF37]" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#0B0F19] p-8 rounded-xl border border-[#1E2943] shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37]" />
            <div className="flex items-center justify-between border-b border-[#1E2943] pb-4">
              <h4 className="font-bold text-lg text-white">تقدير خط أساس الوقت</h4>
              <span className="text-[10px] text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/10 font-mono">تقدير توضيحي</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'متوسط رواتب الفريق الشهري ($)', value: avgSalary, setter: setAvgSalary },
                { label: 'عدد أفراد الفريق المتأثرين', value: teamSize, setter: setTeamSize },
                { label: 'ساعات الهدر اليدوية الأسبوعية / للفرد', value: wasteHours, setter: setWasteHours },

              ].map(({ label, value, setter }) => (
                <div key={label} className="space-y-2">
                  <label className="block text-xs font-semibold text-[#94A3B8]">{label}</label>
                  <input
                    type="number"
                    value={value}
                    onChange={(e) => setter(parseFloat(e.target.value) || 0)}
                    className="w-full bg-[#161D30] border border-[#1E2943] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
                  />
                </div>
              ))}
            </div>

            <div className="bg-[#161D30] p-6 rounded-lg border border-[#1E2943] space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-3 bg-[#0B0F19] rounded-lg border border-[#1E2943]">
                  <span className="block text-xs text-[#94A3B8]">ساعات هدر مقدرة شهرياً</span>
                  <span className="text-xl font-bold text-[#D4AF37]">{baselineHours.toLocaleString()} ساعة</span>
                </div>
                <div className="p-3 bg-[#0B0F19] rounded-lg border border-[#1E2943]">
                  <span className="block text-xs text-[#94A3B8]">قيمة وقت مهدور تقديرية / شهر</span>
                  <span className="text-xl font-bold text-emerald-500">${baselineValue.toLocaleString()}</span>
                </div>
                <div className="p-3 bg-[#0B0F19] rounded-lg border border-[#1E2943]">
                  <span className="block text-xs text-[#94A3B8]">تكلفة ساعة الفريق المقدرة</span>
                  <span className="text-xl font-bold text-blue-400">${hourRate.toLocaleString(undefined, { maximumFractionDigits: 2 })}</span>
                </div>
              </div>
              <div className="pt-4 border-t border-[#1E2943]/50 text-xs text-[#94A3B8] text-center">
                النتيجة تقدير أولي مبني على مدخلاتك، وليست توقعًا للعائد أو مدة الاسترداد. نقيس الأثر الحقيقي داخل Pilot محدد.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Chat Agent ─────────────────────────────────────────────────────────────────
const PREDEFINED: Record<string, string> = {
  'كيف تضمن القافلة عدم هذيان الذكاء الاصطناعي؟':
    'لا نقدم ضمانًا بصفر أخطاء. المسار المقترح هو ربط المخرج بمصدره، وتصنيفه، ثم مراجعته قبل اعتماده. هذه الواجهة محاكاة؛ ويحتاج كل Pilot إلى اختبارات خاصة ببيانات العميل.',
  'ما هي الفوائد التشغيلية للـ RAG وبحيرة الذاكرة؟':
    'يمكن لـRAG تحسين الوصول إلى سياق موثق عندما تُدار المصادر والفهارس جيدًا. الأثر الفعلي يعتمد على البيانات والإعدادات والاختبار، لذلك نبدأ بخط أساس ونقارن قبل وبعد.',
  'ما حالة بروتوكول 963 في العرض الحالي؟':
    'يظهر هذا المصطلح في مواد القافلة بوصفه مفهومًا إبداعيًا/فلسفيًا، وليس معيار أداء مثبتًا في هذه الواجهة. لا نستخدمه كضابط أمني أو كادعاء تقني دون تعريف واختبار مستقل.',
}

interface ChatMessage {
  text: string
  isUser: boolean
}

function AgentSection() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      text: 'أهلاً بك في العرض التجريبي للقافلة. أنا وكيل توضيحي أساعدك على فهم مسار الأصول والـPilot، ولا أقدم ضمانات أداء أو تسعيرًا نهائيًا.',
      isUser: false,
    },
  ])
  const [input, setInput] = useState('')
  const chatRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight
  }, [messages])

  const appendMessage = (text: string, isUser: boolean) =>
    setMessages((prev) => [...prev, { text, isUser }])

  const getReply = (text: string) => {
    if (PREDEFINED[text]) return PREDEFINED[text]
    if (text.includes('سعر') || text.includes('تكلفة'))
      return 'التكلفة لا تُستنتج من هذه المحاكاة. نحدد نطاق Pilot ومخرجاته ثم نرسل عرضًا يراجعه الطرفان قبل أي التزام.'
    if (text.includes('دمشق') || text.includes('البحصة'))
      return 'يمكن مناقشة بيئة التشغيل المحلية أو السحابية بعد تحديد المتطلبات والامتثال والبيانات. لا نفترض جاهزية أو توافقًا كاملًا قبل الفحص.'
    return 'يمكن صياغة هذا كاحتياج أولي ضمن هذا العرض، ثم تحديد المصدر والبيانات ونطاق التجربة. لا تُرسل معلومات سرية هنا؛ استخدم نموذج التواصل لطلب مراجعة أولية.'
  }

  const sendMessage = (text?: string) => {
    const msg = text ?? input.trim()
    if (!msg) return
    appendMessage(msg, true)
    setInput('')
    setTimeout(() => appendMessage(getReply(msg), false), 800)
  }

  const quickButtons = [
    'كيف تضمن القافلة عدم هذيان الذكاء الاصطناعي؟',
    'ما هي الفوائد التشغيلية للـ RAG وبحيرة الذاكرة؟',
    'ما حالة بروتوكول 963 في العرض الحالي؟',
  ]

  const quickLabels = ['المصدر والمراجعة', 'فوائد RAG المشروطة', 'حالة بروتوكول 963']

  return (
    <section id="agent" className="py-24 bg-[#0B0F19] border-t border-[#1E2943] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <h2 className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">مساعد تفاعلي تجريبي</h2>
          <h3 className="text-3xl sm:text-4xl font-black">جرّب المحادثة التوضيحية</h3>
          <p className="text-[#94A3B8]">
            هذه محاكاة محلية بردود محددة مسبقًا. لا تستخدم نموذجًا متصلًا ولا تحفظ المحادثة أو ترسلها إلى خدمة خارجية.
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-[#161D30] rounded-xl border border-[#1E2943] overflow-hidden shadow-2xl flex flex-col h-[500px]">
          <div className="bg-[#0B0F19] px-6 py-4 border-b border-[#1E2943] flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-[#D4AF37]" />
              <div>
                <span className="block text-sm font-bold text-white">محادثة توضيحية للقافلة</span>
                    <span className="text-[9px] text-[#D4AF37]">محاكاة توضيحية — ليست خدمة حية</span>
              </div>
            </div>
            <span className="text-xs text-[#94A3B8] font-mono">LOCAL DEMO — NO API</span>
          </div>

          <div ref={chatRef} className="flex-1 p-6 overflow-y-auto space-y-4 text-sm scrollbar-thin">
            {messages.map((msg, i) => (
              <div key={i} className={`flex items-start gap-3 ${msg.isUser ? 'flex-row-reverse' : ''}`}>
                <div
                  className={`w-8 h-8 rounded flex items-center justify-center text-xs flex-shrink-0 mt-1 ${
                    msg.isUser ? 'bg-[#D4AF37] text-[#0B0F19]' : 'bg-[#D4AF37]/10 text-[#D4AF37]'
                  }`}
                >
                  <i className={`fa-solid ${msg.isUser ? 'fa-user' : 'fa-robot'}`} />
                </div>
                <div
                  className={`p-4 rounded-lg max-w-[80%] leading-relaxed ${
                    msg.isUser
                      ? 'bg-[#D4AF37] text-[#0B0F19] font-semibold'
                      : 'bg-[#0B0F19] border border-[#1E2943] text-white'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 bg-[#0B0F19]/50 border-t border-[#1E2943] flex flex-wrap gap-2 justify-center">
            {quickButtons.map((q, i) => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                className="text-xs px-3 py-1.5 rounded-full bg-[#0B0F19] hover:bg-[#1E2943] border border-[#1E2943] text-[#D4AF37] transition-all"
              >
                {quickLabels[i]}
              </button>
            ))}
          </div>

          <div className="p-4 bg-[#0B0F19] border-t border-[#1E2943] flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="اكتب سؤالك التقني للوكيل هنا..."
              className="flex-1 bg-[#161D30] border border-[#1E2943] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] text-sm"
            />
            <button
              onClick={() => sendMessage()}
              className="px-5 bg-[#D4AF37] hover:bg-[#AA8C2C] text-[#0B0F19] font-bold rounded-lg transition-all flex items-center justify-center"
            >
              <i className="fa-solid fa-paper-plane" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Contact Form ───────────────────────────────────────────────────────────────
function encode(data: Record<string, string>) {
  return Object.entries(data)
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join('&')
}

function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [fields, setFields] = useState({
    'client-name': '',
    'client-phone': '',
    'client-company': '',
    'target-mod': 'architecture',
    'client-note': '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setFields({ ...fields, [e.target.name]: e.target.value })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitError('')
    try {
      const response = await fetch('/qafila-lead.html', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({ 'form-name': 'qafila-lead', 'bot-field': '', ...fields }),
      })
      if (!response.ok) throw new Error('form submission failed')
      setSubmitted(true)
    } catch {
      setSubmitError('تعذر إرسال الطلب الآن. تحقق من الاتصال وحاول مرة أخرى، ولا ترسل أسرارًا أو مفاتيح عبر النموذج.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClass =
    'w-full bg-[#161D30] border border-[#1E2943] rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] text-sm'

  return (
    <section id="contact" className="py-24 bg-gradient-to-t from-[#0B0F19] to-[#161D30] border-t border-[#1E2943] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-12">
          <h2 className="text-xs font-bold tracking-widest text-[#D4AF37] uppercase">نموذج تواصل أولي</h2>
          <h3 className="text-3xl font-black">صف احتياجك أو ملاحظتك عن المشروع</h3>
            <p className="text-[#94A3B8]">
            أرسل وصفًا عامًا لطلب مراجعة أولية. تعتمد متابعة الطلب على إعدادات النموذج؛ لا ترسل أسرارًا أو مفاتيح وصول أو بيانات حساسة.
          </p>
        </div>

        <div className="bg-[#0B0F19] p-8 rounded-xl border border-[#1E2943] shadow-2xl relative">
          {submitted ? (
            <div className="flex flex-col items-center justify-center p-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500 flex items-center justify-center text-emerald-500 text-3xl">
                <i className="fa-solid fa-circle-check" />
              </div>
              <div className="space-y-2">
                  <h4 className="text-2xl font-black text-white">استجاب نموذج التواصل لطلبك</h4>
                  <p className="text-[#94A3B8] max-w-md mx-auto">
                  قبل نظام النموذج الإرسال. تعتمد متابعة الطلب على إعدادات النشر وترتيبات صاحب المشروع.
                </p>
              </div>
              <button
                onClick={() => { setSubmitted(false); setSubmitError(''); setFields({ 'client-name': '', 'client-phone': '', 'client-company': '', 'target-mod': 'architecture', 'client-note': '' }) }}
                className="px-6 py-2 bg-[#161D30] hover:bg-[#1E2943] border border-[#1E2943] text-white text-sm rounded-lg transition-all"
              >
                تقديم طلب آخر
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <input type="hidden" name="form-name" value="qafila-lead" />
              <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#94A3B8]">الاسم الكامل / الصفة الوظيفية</label>
                  <input
                    type="text"
                    name="client-name"
                    required
                    value={fields['client-name']}
                    onChange={handleChange}
                    placeholder="مثال: د. مازن - رئيس قسم هندسة النظم"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#94A3B8]">رقم الهاتف أو الواتساب</label>
                  <input
                    type="tel"
                    name="client-phone"
                    required
                    value={fields['client-phone']}
                    onChange={handleChange}
                    placeholder="مثال: 09XXXXXXXX"
                    className={`${inputClass} text-left`}
                    dir="ltr"
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#94A3B8]">المنشأة أو قطاع العمل</label>
                  <input
                    type="text"
                    name="client-company"
                    required
                    value={fields['client-company']}
                    onChange={handleChange}
                    placeholder="مثال: شركة برمجيات أو مؤسسة تعليمية"
                    className={inputClass}
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold text-[#94A3B8]">مكوّن المشروع محل الاستفسار</label>
                  <select name="target-mod" value={fields['target-mod']} onChange={handleChange} className={inputClass}>
                    <option value="architecture">المعمارية وبوابة الحوكمة</option>
                    <option value="runtime">خدمة FastAPI التأسيسية</option>
                    <option value="web-demo">واجهة القافلة التجريبية</option>
                    <option value="other">موضوع آخر</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold text-[#94A3B8]">وصف موجز للمشكلة أو الاحتياج الحالي</label>
                <textarea
                  name="client-note"
                  rows={4}
                  value={fields['client-note']}
                  onChange={handleChange}
                  placeholder="اكتب وصفًا عامًا لما تريد مراجعته أو مناقشته..."
                  className={inputClass}
                />
              </div>

              {submitError && <p role="alert" className="text-sm text-red-300 border border-red-400/30 bg-red-400/10 rounded-lg px-4 py-3">{submitError}</p>}

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#D4AF37] hover:bg-[#AA8C2C] disabled:opacity-60 disabled:cursor-not-allowed text-[#0B0F19] font-bold rounded-lg transition-all shadow-lg shadow-amber-500/10 hover:shadow-amber-500/25 flex items-center justify-center gap-2"
              >
                <i className={`fa-solid ${isSubmitting ? 'fa-spinner fa-spin' : 'fa-paper-plane'}`} />
                {isSubmitting ? 'جارٍ إرسال الطلب...' : 'إرسال طلب مراجعة أولية'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

// ─── Footer ─────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer className="bg-[#0B0F19] border-t border-[#1E2943] py-12 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6 relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-6 h-6 rounded bg-[#D4AF37]/10 flex items-center justify-center text-[#D4AF37] text-xs">
            <i className="fa-solid fa-compass-drafting" />
          </div>
          <span className="text-sm font-bold text-white tracking-wider">الـقــافــلــة</span>
        </div>

        <p className="text-xs text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
          تُعرض هذه الصفحة بوصفها واجهة تجريبية لأصول منظومة القافلة. يُنسب التوثيق المعماري في مستودع المرجع إلى{' '}
          <strong className="text-white">Wissam Hajj Mohammad</strong>. حالة الملكية والترخيص لكل أصل تُراجع في سجل Provenance؛ لا تُفهم هذه الصفحة وحدها كإثبات تسجيل قانوني أو كترخيص للاستخدام.
        </p>

        <div className="text-[10px] text-[#94A3B8] pt-4 border-t border-[#1E2943]/30 max-w-md mx-auto">
          &copy; 2026 منظومة القافلة. الحالة الحالية: نموذج تجريبي؛ راجع المصادر وحالة الأصول قبل إعادة الاستخدام.
        </div>
      </div>
    </footer>
  )
}

// ─── Main Page ──────────────────────────────────────────────────────────────────
function QafilaLanding() {
  return (
    <>
      <Header />
      <HeroSection />
      <ArchitectureSection />
      <GateDemoSection />
      <CalculatorSection />
      <AgentSection />
      <ContactSection />
      <Footer />
    </>
  )
}
