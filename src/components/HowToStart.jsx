import { useState } from 'react'
import { useLang } from '../contexts/LanguageContext'

// Paste your Google Apps Script Web App URL in .env as VITE_GOOGLE_SCRIPT_URL
const GOOGLE_SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL || ''

const EMPTY_FORM = {
  name: '',
  firstYear: '',
  status: '',
  maritalStatus: '',
  coupleReturn: '',
  childCare: '',
  tuition: '',
  medicalExpenses: '',
  investmentIncome: '',
  rrspFhsa: '',
  charitableDonations: '',
  disabilities: '',
  notes: '',
  email: '',
  phone: '',
}

const MARRIED_VALUES_EN = ['Married', 'Common-law']

export default function HowToStart() {
  const { t, lang } = useLang()
  const h = t.howToStart
  const f = h.form

  const [open, setOpen] = useState(false)
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')

  const marriedValues = [f.maritalOptions[1], f.maritalOptions[2]] // Married, Common-law
  const isMarried = marriedValues.includes(form.maritalStatus)

  function validate() {
    const e = {}
    const yesNoFields = ['firstYear', 'childCare', 'tuition', 'medicalExpenses', 'investmentIncome', 'rrspFhsa', 'charitableDonations', 'disabilities']
    if (!form.name.trim()) e.name = f.required
    if (!form.email.trim()) e.email = f.required
    if (!form.status) e.status = f.required
    if (!form.maritalStatus) e.maritalStatus = f.required
    if (isMarried && !form.coupleReturn) e.coupleReturn = f.required
    yesNoFields.forEach((field) => { if (!form[field]) e[field] = f.required })
    return e
  }

  function handleChange(name, value) {
    setForm((p) => {
      const next = { ...p, [name]: value }
      // Reset coupleReturn if marital status changes away from married/common-law
      if (name === 'maritalStatus') {
        const newMarried = [f.maritalOptions[1], f.maritalOptions[2]].includes(value)
        if (!newMarried) next.coupleReturn = ''
      }
      return next
    })
    if (errors[name]) setErrors((p) => ({ ...p, [name]: undefined }))
  }

  async function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }

    if (!GOOGLE_SCRIPT_URL) {
      console.error('Missing VITE_GOOGLE_SCRIPT_URL in .env')
      setStatus('error')
      return
    }

    setStatus('submitting')
    try {
      const payload = {
        name: form.name,
        firstYear: form.firstYear,
        status: form.status,
        maritalStatus: form.maritalStatus,
        coupleReturn: isMarried ? form.coupleReturn : 'N/A',
        childCare: form.childCare,
        tuition: form.tuition,
        medicalExpenses: form.medicalExpenses,
        investmentIncome: form.investmentIncome,
        rrspFhsa: form.rrspFhsa,
        charitableDonations: form.charitableDonations,
        disabilities: form.disabilities,
        notes: form.notes || 'None',
        email: form.email,
        phone: form.phone || 'Not provided',
      }

      // text/plain avoids CORS preflight; Apps Script still receives JSON in postData.contents
      const res = await fetch(GOOGLE_SCRIPT_URL, {
        method: 'POST',
        redirect: 'follow',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })

      const text = await res.text()
      let data = null
      try { data = JSON.parse(text) } catch { /* redirect body may be empty */ }

      if (data?.result === 'error') throw new Error(data.message || 'Submit failed')
      // If JSON can't be read (redirect/CORS quirk) but request completed, treat as ok —
      // real write success is verified in the Google Sheet.
      if (data && data.result && data.result !== 'success' && data.result !== 'ok') {
        throw new Error('Submit failed')
      }

      setStatus('success')
      setForm(EMPTY_FORM)
    } catch (err) {
      console.error('Form submit failed:', err)
      setStatus('error')
    }
  }

  function closeModal() {
    setOpen(false)
    setStatus('idle')
    setErrors({})
    setForm(EMPTY_FORM)
  }

  return (
    <section id="howToStart" className="py-20 bg-white">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="text-maple-red font-semibold text-sm uppercase tracking-widest">Get Started</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-navy mt-2">{h.title}</h2>
          <div className="w-16 h-1 bg-maple-red mx-auto mt-4 rounded-full" />
        </div>

        {/* Steps */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {h.steps.map((step) => (
            <div key={step.num} className="flex gap-4 p-5 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="shrink-0 w-12 h-12 rounded-xl bg-maple-red flex items-center justify-center text-white font-extrabold text-sm">
                {step.num}
              </div>
              <div>
                <div className="font-bold text-navy mb-1">{step.title}</div>
                <div className="text-gray-500 text-sm leading-relaxed">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setOpen(true)}
            className="bg-maple-red hover:bg-maple-dark text-white font-bold px-8 py-4 rounded-xl text-lg transition-all hover:scale-105 shadow-lg shadow-maple-red/30"
          >
            {h.formBtn}
          </button>
        </div>
      </div>

      {/* Modal */}
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-10">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 px-14 py-6 flex items-center justify-between rounded-t-2xl">
              <h3 className="text-xl font-bold text-navy">{f.title}</h3>
              <button onClick={closeModal} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">&times;</button>
            </div>

            <div className="px-14 py-10">
              {status === 'success' ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="text-xl font-bold text-navy mb-2">{f.successTitle}</h4>
                  <p className="text-gray-600">{f.successMsg}</p>
                  <button onClick={closeModal} className="mt-6 bg-maple-red text-white px-6 py-2 rounded-xl font-semibold hover:bg-maple-dark transition-colors">
                    Close
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">

                  {/* 1. Full Name */}
                  <Field label={`1. ${f.name}`} error={errors.name}>
                    <input
                      name="name"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={inputCls(errors.name)}
                    />
                  </Field>

                  {/* 2. First year filing */}
                  <Field label={`2. ${f.firstYear}`} error={errors.firstYear}>
                    <YesNo value={form.firstYear} onChange={(v) => handleChange('firstYear', v)} yes={f.yes} no={f.no} />
                  </Field>

                  {/* 3. Employment status */}
                  <Field label={`3. ${f.status}`} error={errors.status}>
                    <select
                      value={form.status}
                      onChange={(e) => handleChange('status', e.target.value)}
                      className={inputCls(errors.status)}
                    >
                      <option value="">{f.selectPlaceholder}</option>
                      {f.statusOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>

                  {/* 4. Marital status + conditional couple return */}
                  <Field label={`4. ${f.maritalStatus}`} error={errors.maritalStatus}>
                    <select
                      value={form.maritalStatus}
                      onChange={(e) => handleChange('maritalStatus', e.target.value)}
                      className={inputCls(errors.maritalStatus)}
                    >
                      <option value="">{f.selectPlaceholder}</option>
                      {f.maritalOptions.map((o) => <option key={o} value={o}>{o}</option>)}
                    </select>
                  </Field>
                  {isMarried && (
                    <Field label={f.coupleReturn} error={errors.coupleReturn} indent>
                      <YesNo value={form.coupleReturn} onChange={(v) => handleChange('coupleReturn', v)} yes={f.yes} no={f.no} />
                    </Field>
                  )}

                  {/* 5–10. Yes/No questions */}
                  {[
                    { key: 'childCare',          num: 5,  label: f.childCare },
                    { key: 'tuition',            num: 6,  label: f.tuition },
                    { key: 'medicalExpenses',     num: 7,  label: f.medicalExpenses },
                    { key: 'investmentIncome',    num: 8,  label: f.investmentIncome },
                    { key: 'rrspFhsa',            num: 9,  label: f.rrspFhsa },
                    { key: 'charitableDonations', num: 10, label: f.charitableDonations },
                    { key: 'disabilities',        num: 11, label: f.disabilities },
                  ].map(({ key, num, label }) => (
                    <Field key={key} label={`${num}. ${label}`} error={errors[key]}>
                      <YesNo value={form[key]} onChange={(v) => handleChange(key, v)} yes={f.yes} no={f.no} />
                    </Field>
                  ))}

                  {/* 11. Additional notes */}
                  <Field label={`12. ${f.notes}`}>
                    <textarea
                      value={form.notes}
                      onChange={(e) => handleChange('notes', e.target.value)}
                      rows={4}
                      placeholder={f.notesPlaceholder}
                      className={inputCls()}
                    />
                  </Field>

                  {/* Contact information */}
                  <div className="border-t border-gray-100 pt-5">
                    <p className="text-sm font-semibold text-navy mb-4">{f.contactSection}</p>
                    <div className="space-y-4">
                      <Field label={f.email} error={errors.email}>
                        <input
                          type="email"
                          value={form.email}
                          onChange={(e) => handleChange('email', e.target.value)}
                          placeholder={f.emailPlaceholder}
                          className={inputCls(errors.email)}
                        />
                      </Field>
                      <Field label={<>{f.phone} <span className="text-gray-400 font-normal">(optional)</span></>}>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => handleChange('phone', e.target.value)}
                          placeholder={f.phonePlaceholder}
                          className={inputCls()}
                        />
                      </Field>
                    </div>
                  </div>

                  {status === 'error' && (
                    <p className="text-red-600 text-sm">{f.errorMsg}</p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-maple-red hover:bg-maple-dark disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-colors"
                  >
                    {status === 'submitting' ? f.submitting : f.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

function Field({ label, error, indent = false, children }) {
  return (
    <div className={indent ? 'ml-4 pl-4 border-l-2 border-maple-red/30' : ''}>
      <label className="block text-sm font-medium text-gray-700 mb-2 leading-snug">{label}</label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  )
}

function YesNo({ value, onChange, yes, no }) {
  return (
    <div className="flex gap-3">
      {[yes, no].map((opt) => (
        <button
          key={opt}
          type="button"
          onClick={() => onChange(opt)}
          className={`flex-1 py-2 rounded-lg border-2 text-sm font-semibold transition-colors ${
            value === opt
              ? 'border-maple-red bg-maple-red text-white'
              : 'border-gray-200 text-gray-600 hover:border-maple-red/50'
          }`}
        >
          {opt}
        </button>
      ))}
    </div>
  )
}

function inputCls(error) {
  return `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-maple-red/40 transition-colors ${
    error ? 'border-red-400 bg-red-50' : 'border-gray-300 focus:border-maple-red'
  }`
}
