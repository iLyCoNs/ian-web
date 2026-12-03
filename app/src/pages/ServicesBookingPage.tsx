import React, { useState } from 'react';
import { BracketButton } from '../components/BracketButton';
import { buildWhatsappUrl, siteConfig } from '../config/siteConfig';
import { servicePackages } from '../data/portfolio';
import type { LanguageCode } from '../types';

interface ServicesBookingPageProps {
  lang: LanguageCode;
  mode: 'servicios' | 'agendar';
  presetServiceId?: string;
}

export function ServicesBookingPage({
  lang,
  mode,
  presetServiceId,
}: ServicesBookingPageProps) {
  const [selectedServiceId, setSelectedServiceId] = useState(
    presetServiceId || servicePackages[0].id
  );
  const [artistName, setArtistName] = useState('');
  const [contactPhoneOrIg, setContactPhoneOrIg] = useState('');
  const [shootDate, setShootDate] = useState('');
  const [cityRegion, setCityRegion] = useState('Puerto Montt, Región de Los Lagos');
  const [budgetRange, setBudgetRange] = useState('A definir / Cotizar');
  const [referenceLink, setReferenceLink] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);
  const [webhookStatus, setWebhookStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const activePackage =
    servicePackages.find((p) => p.id === selectedServiceId) ?? servicePackages[0];

  const composeBriefText = () => {
    const pkgName = lang === 'es' ? activePackage.nameEs : activePackage.nameEn;
    return [
      `SOLICITUD DE AGENDAMIENTO — ${siteConfig.brand.fullName}`,
      `Servicio: ${pkgName}`,
      `Artista / Proyecto: ${artistName || 'Por definir'}`,
      `Contacto (IG / Tel): ${contactPhoneOrIg || 'Por definir'}`,
      `Fecha tentativa: ${shootDate || 'Flexible'}`,
      `Ciudad / Región: ${cityRegion}`,
      `Presupuesto estimado: ${budgetRange}`,
      referenceLink ? `Referencia / Maqueta: ${referenceLink}` : null,
      notes ? `Idea / Locación: ${notes}` : null,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(composeBriefText());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const message = composeBriefText();

    if (siteConfig.contact.bookingWebhookUrl) {
      try {
        setWebhookStatus('sending');
        const res = await fetch(siteConfig.contact.bookingWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service: activePackage.nameEs,
            artistName,
            contactPhoneOrIg,
            shootDate,
            cityRegion,
            budgetRange,
            referenceLink,
            notes,
          }),
        });
        setWebhookStatus(res.ok ? 'sent' : 'error');
      } catch {
        setWebhookStatus('error');
      }
    }

    window.open(buildWhatsappUrl(message), '_blank', 'noopener,noreferrer');
  };

  const emailSubject = encodeURIComponent(
    `[AGENDAMIENTO] ${activePackage.nameEs} — ${artistName || 'Nuevo Proyecto'}`
  );
  const emailBody = encodeURIComponent(composeBriefText());

  return (
    <main className="editorial-page">
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 11, fontWeight: 700, color: '#3ffbbf', marginBottom: 8 }}>
          [ {siteConfig.brand.fullName} · {siteConfig.brand.subtitle.toUpperCase()} · {mode === 'servicios' ? (lang === 'es' ? 'PACKS DE PRODUCCIÓN' : 'PRODUCTION PACKAGES') : (lang === 'es' ? 'AGENDA TU RODAJE O SESIÓN' : 'BOOK YOUR SHOOT')} ]
        </div>
        <h1 className="typography-heading-bold">
          {mode === 'servicios'
            ? lang === 'es'
              ? 'PACKS &'
              : 'SERVICES &'
            : lang === 'es'
            ? 'AGENDAR'
            : 'BOOKING'}
          <br />
          {mode === 'servicios'
            ? lang === 'es'
              ? 'FORMATOS'
              : 'FORMATS'
            : lang === 'es'
            ? 'SESIÓN'
            : 'SYSTEM'}
        </h1>
      </div>

      {/* Service packages grid */}
      <section className="editorial-grid-2" style={{ marginBottom: 44 }}>
        {servicePackages.map((pkg) => {
          const isSelected = pkg.id === selectedServiceId;
          return (
            <article
              key={pkg.id}
              className="pack-card"
              style={{
                borderColor: isSelected ? '#3ffbbf' : undefined,
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="pack-card__index">{pkg.index}</span>
                  <span style={{ fontSize: 10, fontWeight: 700, opacity: 0.72 }}>
                    {lang === 'es' ? pkg.typeTagEs : pkg.typeTagEn}
                  </span>
                </div>
                <h2 className="typography-sub-heading-uppercase" style={{ fontSize: 22, margin: '0 0 8px' }}>
                  {lang === 'es' ? pkg.nameEs : pkg.nameEn}
                </h2>
                <p style={{ fontSize: 12, opacity: 0.78, margin: '0 0 14px', lineHeight: 1.4 }}>
                  {lang === 'es' ? pkg.idealForEs : pkg.idealForEn}
                </p>

                <ul style={{ margin: 0, paddingLeft: 16, display: 'flex', flexDirection: 'column', gap: 6, fontSize: 12, opacity: 0.9 }}>
                  {(lang === 'es' ? pkg.deliverablesEs : pkg.deliverablesEn).map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
                <span style={{ fontSize: 10, fontWeight: 700, color: '#3ffbbf' }}>
                  {lang === 'es' ? pkg.turnaroundEs : pkg.turnaroundEn}
                </span>
                <BracketButton
                  label={isSelected ? (lang === 'es' ? 'SELECCIONADO' : 'SELECTED') : (lang === 'es' ? 'SELECCIONAR' : 'SELECT')}
                  isCurrent={isSelected}
                  cursorText="SELECT"
                  onClick={() => {
                    setSelectedServiceId(pkg.id);
                    document.getElementById('booking-form-anchor')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                />
              </div>
            </article>
          );
        })}
      </section>

      {/* Interactive Booking Form */}
      <section
        id="booking-form-anchor"
        style={{
          borderTop: '1px solid rgba(255,255,255,0.22)',
          paddingTop: 32,
        }}
      >
        <div className="editorial-grid-2">
          <div>
            <div style={{ fontSize: 11, fontWeight: 700, color: '#ff2c7d', marginBottom: 8 }}>
              [ {lang === 'es' ? 'RESERVA DIRECTA · CHILE' : 'DIRECT BOOKING · CHILE'} ]
            </div>
            <h2 className="typography-heading-bold" style={{ fontSize: 'clamp(32px, 4vw, 56px)', marginBottom: 16 }}>
              {lang === 'es' ? 'BLOQUEA' : 'LOCK'}
              <br />
              <span className="typography-body-light">{lang === 'es' ? 'TU FECHA' : 'YOUR DATE'}</span>
            </h2>
            <p style={{ fontSize: 13, lineHeight: 1.55, opacity: 0.84, maxWidth: 480 }}>
              {lang === 'es'
                ? 'Completa los datos clave de tu lanzamiento. Al enviar se genera un briefing profesional listo para confirmar disponibilidad, scouting y presupuesto por WhatsApp o correo electrónico.'
                : 'Fill in your release details below. Submitting builds a structured production brief ready to lock dates, scouting and budget via WhatsApp or email.'}
            </p>

            <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 460 }}>
              <div className="ruled-row">
                <span>BOOKING INSTAGRAM DM</span>
                <span>{siteConfig.brand.igHandle.toUpperCase()}</span>
              </div>
              <div className="ruled-row">
                <span>{lang === 'es' ? 'WHATSAPP BOOKING' : 'WHATSAPP BOOKING'}</span>
                <span>{siteConfig.contact.whatsappDisplay}</span>
              </div>
              <div className="ruled-row">
                <span>{lang === 'es' ? 'CORREO OFICIAL' : 'OFFICIAL EMAIL'}</span>
                <span>{siteConfig.contact.bookingEmail}</span>
              </div>
              <div className="ruled-row">
                <span>{lang === 'es' ? 'COBERTURA' : 'COVERAGE'}</span>
                <span>PUERTO MONTT · LOS LAGOS · SANTIAGO · CHILE</span>
              </div>
            </div>
          </div>

          <form className="booking-form" onSubmit={handleSubmit}>
            <div className="booking-field">
              <label className="booking-label" htmlFor="booking-service">
                {lang === 'es' ? '01 // Formato o Pack' : '01 // Format or Package'}
              </label>
              <select
                id="booking-service"
                className="booking-select"
                value={selectedServiceId}
                onChange={(e) => setSelectedServiceId(e.target.value)}
              >
                {servicePackages.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.index} {lang === 'es' ? pkg.nameEs : pkg.nameEn}
                  </option>
                ))}
              </select>
            </div>

            <div className="editorial-grid-2" style={{ gap: 12 }}>
              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-artist">
                  {lang === 'es' ? '02 // Artista / Sello / Marca' : '02 // Artist / Label / Brand'}
                </label>
                <input
                  id="booking-artist"
                  className="booking-input"
                  type="text"
                  required
                  placeholder={lang === 'es' ? 'Ej: Nombre artístico o sello' : 'Artist or label name'}
                  value={artistName}
                  onChange={(e) => setArtistName(e.target.value)}
                />
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-contact">
                  {lang === 'es' ? '03 // Instagram o WhatsApp' : '03 // Instagram or WhatsApp'}
                </label>
                <input
                  id="booking-contact"
                  className="booking-input"
                  type="text"
                  required
                  placeholder="@usuario / +56 9..."
                  value={contactPhoneOrIg}
                  onChange={(e) => setContactPhoneOrIg(e.target.value)}
                />
              </div>
            </div>

            <div className="editorial-grid-2" style={{ gap: 12 }}>
              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-date">
                  {lang === 'es' ? '04 // Fecha tentativa' : '04 // Target Shoot Date'}
                </label>
                <input
                  id="booking-date"
                  className="booking-input"
                  type="date"
                  value={shootDate}
                  onChange={(e) => setShootDate(e.target.value)}
                />
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-city">
                  {lang === 'es' ? '05 // Comuna / Ciudad' : '05 // City / Region'}
                </label>
                <select
                  id="booking-city"
                  className="booking-select"
                  value={cityRegion}
                  onChange={(e) => setCityRegion(e.target.value)}
                >
                  <option value="Puerto Montt, Región de Los Lagos">Puerto Montt, Región de Los Lagos</option>
                  <option value="Sur de Chile (Osorno / Valdivia / Chiloé)">Sur de Chile (Osorno / Valdivia / Chiloé)</option>
                  <option value="Santiago, RM">Santiago, RM</option>
                  <option value="Valparaíso / Viña del Mar">Valparaíso / Viña del Mar</option>
                  <option value="Giras / Otro lugar de Chile">Giras / Otro lugar de Chile</option>
                </select>
              </div>
            </div>

            <div className="editorial-grid-2" style={{ gap: 12 }}>
              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-budget">
                  {lang === 'es' ? '06 // Presupuesto referencial' : '06 // Target Budget'}
                </label>
                <select
                  id="booking-budget"
                  className="booking-select"
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                >
                  <option value="A definir / Cotizar">{lang === 'es' ? 'A definir / Cotizar' : 'Open / Request Quote'}</option>
                  <option value="Sesión Foto / Cover Art">Sesión Foto / Cover Art</option>
                  <option value="Visualizer / Studio Session">Visualizer / Studio Session</option>
                  <option value="Videoclip Producción Completa">Videoclip Producción Completa</option>
                </select>
              </div>

              <div className="booking-field">
                <label className="booking-label" htmlFor="booking-ref">
                  {lang === 'es' ? '07 // Link maqueta o referencia' : '07 // Demo / Reference Link'}
                </label>
                <input
                  id="booking-ref"
                  className="booking-input"
                  type="url"
                  placeholder="https://youtube.com/... o Drive"
                  value={referenceLink}
                  onChange={(e) => setReferenceLink(e.target.value)}
                />
              </div>
            </div>

            <div className="booking-field">
              <label className="booking-label" htmlFor="booking-notes">
                {lang === 'es' ? '08 // Concepto, locación o detalles técnicos' : '08 // Concept & Notes'}
              </label>
              <textarea
                id="booking-notes"
                className="booking-textarea"
                rows={3}
                placeholder={
                  lang === 'es'
                    ? 'Cuéntanos la estética del tema, horario (día/noche), autos, bailarines o locación ideal...'
                    : 'Describe mood, day/night schedule, vehicles, cast or desired locations...'
                }
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 6 }}>
              <button type="submit" className="cta-solid" data-hover-text="WHATSAPP">
                {lang === 'es' ? 'ENVIAR AGENDAMIENTO POR WHATSAPP →' : 'SEND BOOKING VIA WHATSAPP →'}
              </button>

              <a
                className="cta-outline"
                data-hover-text="DM IG"
                href={siteConfig.contact.instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {lang === 'es' ? 'DM @SHOTBYDOLCEE' : 'DM @SHOTBYDOLCEE'}
              </a>

              <a
                className="cta-outline"
                data-hover-text="EMAIL"
                href={`mailto:${siteConfig.contact.bookingEmail}?subject=${emailSubject}&body=${emailBody}`}
              >
                {lang === 'es' ? 'ENVIAR POR CORREO' : 'SEND VIA EMAIL'}
              </a>

              <button type="button" className="cta-outline" data-hover-text="COPY" onClick={handleCopyBrief}>
                {copied
                  ? lang === 'es'
                    ? 'BRIEF COPIADO ✓'
                    : 'BRIEF COPIED ✓'
                  : lang === 'es'
                  ? 'COPIAR BRIEFING'
                  : 'COPY BRIEF'}
              </button>
            </div>

            {webhookStatus === 'sent' && (
              <div style={{ fontSize: 11, color: '#3ffbbf', fontWeight: 700 }}>
                [ RESERVA REGISTRADA EN SISTEMA ]
              </div>
            )}
          </form>
        </div>
      </section>
    </main>
  );
}
