import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import DemoToast, { DEMO_MESSAGE } from '../components/DemoToast';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', budget: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (submitting || submitted) return;

    setSubmitting(true);

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setShowToast(true);
    }, 800);
  };

  const buttonLabel = submitted
    ? 'Simulación exitosa'
    : submitting
      ? 'Procesando...'
      : 'Enviar Solicitud →';

  return (
    <div className="min-h-screen bg-off-white pt-28 pb-20">
      <div className="max-w-6xl mx-auto px-6 md:px-12">

        {/* Header */}
        <div className="mb-16 text-center">
          <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block mb-4">Contacto Privado</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-6xl font-serif text-aura-dark font-normal mb-4">Agendar Cita</motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-gray-400 font-light max-w-xl mx-auto">
            Cada conversación es estrictamente confidencial. Su director de portafolio le contactará en un plazo máximo de 24 horas hábiles.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="bg-white border border-gray-100 rounded-[2px] p-8 md:p-12 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] tracking-widest text-gray-400 font-semibold uppercase mb-2">Nombre Completo *</label>
                  <input
                    required
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    disabled={submitted}
                    className="w-full border-b border-gray-200 py-3 text-sm text-aura-dark bg-transparent outline-none focus:border-aura-dark transition-colors placeholder-gray-300 font-light disabled:opacity-40 disabled:cursor-not-allowed"
                    placeholder="Su nombre"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest text-gray-400 font-semibold uppercase mb-2">Email *</label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    disabled={submitted}
                    className="w-full border-b border-gray-200 py-3 text-sm text-aura-dark bg-transparent outline-none focus:border-aura-dark transition-colors placeholder-gray-300 font-light disabled:opacity-40 disabled:cursor-not-allowed"
                    placeholder="email@privado.com"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] tracking-widest text-gray-400 font-semibold uppercase mb-2">Teléfono</label>
                  <input
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                    disabled={submitted}
                    className="w-full border-b border-gray-200 py-3 text-sm text-aura-dark bg-transparent outline-none focus:border-aura-dark transition-colors placeholder-gray-300 font-light disabled:opacity-40 disabled:cursor-not-allowed"
                    placeholder="+34 600 000 000"
                  />
                </div>
                <div>
                  <label className="block text-[10px] tracking-widest text-gray-400 font-semibold uppercase mb-2">Presupuesto Aproximado</label>
                  <select
                    value={form.budget}
                    onChange={e => setForm({ ...form, budget: e.target.value })}
                    disabled={submitted}
                    className="w-full border-b border-gray-200 py-3 text-sm text-aura-dark bg-transparent outline-none focus:border-aura-dark transition-colors font-light appearance-none cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                  >
                    <option value="">Seleccionar rango</option>
                    <option>1M – 3M €</option>
                    <option>3M – 6M €</option>
                    <option>6M – 10M €</option>
                    <option>+ 10M €</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] tracking-widest text-gray-400 font-semibold uppercase mb-2">Mensaje</label>
                <textarea
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                  rows={5}
                  disabled={submitted}
                  className="w-full border-b border-gray-200 py-3 text-sm text-aura-dark bg-transparent outline-none focus:border-aura-dark transition-colors placeholder-gray-300 font-light resize-none disabled:opacity-40 disabled:cursor-not-allowed"
                  placeholder="Describa sus preferencias y el tipo de residencia que busca..."
                />
              </div>
              <div className="flex items-center justify-between pt-4">
                <p className="text-[10px] text-gray-300 font-light max-w-xs">* Toda la información es tratada bajo estricta confidencialidad (GDPR).</p>
                <button
                  type="submit"
                  disabled={submitting || submitted}
                  className={`transition-all duration-300 py-4 px-10 text-xs font-semibold tracking-widest uppercase focus:outline-none rounded-[2px] ${
                    submitted
                      ? 'bg-aura-dark/80 text-white cursor-not-allowed'
                      : submitting
                        ? 'bg-aura-dark/70 text-white cursor-wait'
                        : 'bg-aura-dark text-white hover:bg-aura-dark/90'
                  }`}
                >
                  {buttonLabel}
                </button>
              </div>
            </form>
          </div>

          {/* Info Panel */}
          <div className="space-y-8">
            <div className="bg-white border border-gray-100 rounded-[2px] p-8">
              <h3 className="text-xl font-serif text-aura-dark mb-6">Información de Contacto</h3>
              <div className="space-y-4">
                {[
                  { icon: Mail, label: 'Email', value: 'portfolio@auraestate.com' },
                  { icon: Phone, label: 'Teléfono', value: '+34 91 000 00 00' },
                  { icon: MapPin, label: 'Sede', value: 'Calle Serrano 87, Madrid' },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-aura-dark/5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={14} className="text-aura-dark" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-[10px] tracking-widest text-gray-400 font-semibold uppercase block">{label}</span>
                      <span className="text-sm text-aura-dark font-light">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-aura-dark text-white rounded-[2px] p-8">
              <h3 className="text-xl font-serif mb-3">Horario de Atención</h3>
              <p className="text-white/60 font-light text-sm leading-relaxed">Lunes a Viernes: 9:00 – 20:00<br />Sábado: 10:00 – 15:00<br />Domingo: Solo visitas privadas con cita previa.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Toast */}
      <AnimatePresence>
        {showToast && (
          <DemoToast message={DEMO_MESSAGE} onClose={() => setShowToast(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Contact;
