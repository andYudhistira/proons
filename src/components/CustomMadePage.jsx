import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { customColorSwatches, customFabricPreferences, customOptions, customSteps, customOrderSummary, customOrderUrl, minimumCustomQuantity, maximumCustomColors, deliveryDateToday, toggleCustomChoice, validateCustomStep } from '../customOrder';
import { collections } from '../materials';
import ResponsiveImage from './ResponsiveImage';
import { navigate } from '../routes';

function Choices({ name, label, hint, note, options, value, onChange, onClear, multiple = false, maxChoices = Infinity, error, swatches = [], imageVariant = 'swatch' }) {
  const swatchesByLabel = new Map(swatches.map(swatch => [swatch.label, swatch]));
  const imageOptions = options.filter(option => swatchesByLabel.has(option));
  const collectionOptions = options.filter(option => collections.some(product => product.label === option));
  const textOptions = options.filter(option => !swatchesByLabel.has(option) && !collectionOptions.includes(option));
  const renderOption = option => {
    const swatch = swatchesByLabel.get(option);
    const color = collections.find(product => product.label === option);
    return <label className={`custom-choice${swatch ? ` custom-${imageVariant}-choice` : ''}`} key={option}>
      <input type={multiple ? 'checkbox' : 'radio'} name={name} value={option} checked={multiple ? value.includes(option) : value === option} disabled={multiple && value.length >= maxChoices && !value.includes(option)} onChange={() => onChange(multiple ? toggleCustomChoice(value, option) : option)}/>
      {swatch && <ResponsiveImage src={swatch.image} sizes="64px" alt=""/>}
      {color && <span className="custom-color-chip" style={{ '--color-body': color.chip.body, '--color-trim': color.chip.trim }} aria-hidden="true"/>}<span>{option}</span>
    </label>;
  };
  return <fieldset className="custom-question" tabIndex={-1} aria-invalid={error ? true : undefined} aria-describedby={`${name}-hint${note ? ` ${name}-note` : ''}${error ? ` ${name}-error` : ''}`}>
    <legend>{label}</legend><p className="custom-field-hint" id={`${name}-hint`}>{hint || (multiple ? 'Choose all that apply.' : 'Choose one.')}</p>
    {collectionOptions.length > 0 && <div className="custom-options">{collectionOptions.map(renderOption)}</div>}
    {imageOptions.length > 0 && <div className={`custom-options custom-${imageVariant}-grid`}>{imageOptions.map(renderOption)}</div>}
    {note && <p className="custom-field-hint" id={`${name}-note`}>{note}</p>}
    {textOptions.length > 0 && <div className="custom-options">{textOptions.map(renderOption)}</div>}
    {onClear && value && <button className="custom-clear-choice" type="button" onClick={onClear}>Clear selection</button>}
    {error && <p className="custom-field-error" id={`${name}-error`}>{error}</p>}
  </fieldset>;
}

export default function CustomMadePage({ draft, setDraft, step, setStep }) {
  const [errors, setErrors] = useState({});
  const [minimumDate, setMinimumDate] = useState('');
  useEffect(() => {
    const update = () => setMinimumDate(deliveryDateToday());
    update();
    const timer = setInterval(update, 60000);
    return () => clearInterval(timer);
  }, []);
  const panel = useRef(null), title = useRef(null), firstRender = useRef(true), focusError = useRef(false);
  const change = (key, value) => {
    setDraft(current => ({ ...current, [key]: value }));
    setErrors(current => { const next = { ...current }; delete next[key]; return next; });
  };
  useLayoutEffect(() => {
    title.current?.focus({ preventScroll: true });
    if (!firstRender.current) panel.current?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' });
    firstRender.current = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const animation = panel.current.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 300, easing: 'cubic-bezier(.22,1,.36,1)' });
    return () => animation.cancel();
  }, [step]);
  useEffect(() => { if (focusError.current) { focusError.current = false; panel.current?.querySelector('[aria-invalid="true"]')?.focus({ preventScroll: false }); } }, [errors]);
  const go = next => { setErrors({}); setStep(next); };
  const next = event => {
    event.preventDefault();
    const invalid = validateCustomStep(step, draft);
    if (Object.keys(invalid).length) { focusError.current = true; setErrors(invalid); return; }
    go(step + 1);
  };
  const field = (name, label, { optional = false, multiline = false, hint, ...props } = {}) => <div className="custom-field">
    <label htmlFor={`custom-${name}`}>{label}{optional && <span> (optional)</span>}</label>
    {hint && <p className="custom-field-hint" id={`${name}-hint`}>{hint}</p>}
    {React.createElement(multiline ? 'textarea' : 'input', {
      id: `custom-${name}`, name, value: draft[name], onChange: event => change(name, event.target.value),
      maxLength: multiline ? 800 : 200, 'aria-required': !optional, 'aria-invalid': errors[name] ? true : undefined,
      'aria-describedby': [hint ? `${name}-hint` : '', errors[name] ? `${name}-error` : ''].filter(Boolean).join(' ') || undefined,
      ...props,
    })}
    {errors[name] && <p className="custom-field-error" id={`${name}-error`}>{errors[name]}</p>}
  </div>;
  const checkHandoff = event => {
    const invalid = [0, 1, 2, 3].find(index => Object.keys(validateCustomStep(index, draft)).length);
    if (invalid === undefined) return;
    event.preventDefault();
    go(invalid);
    setErrors(validateCustomStep(invalid, draft));
  };
  const allValid = [0, 1, 2, 3].every(index => !Object.keys(validateCustomStep(index, draft)).length);
  return <main className="custom-made-page" lang="en" aria-labelledby="custom-heading">
    <nav className="product-breadcrumb" aria-label="Breadcrumb"><a href="/products">Products</a><span aria-hidden="true">/</span><span>Custom Made</span></nav>
    <div className="custom-layout">
      <aside className="custom-intro"><h1 id="custom-heading">Custom Made</h1><p>Let’s make an apron that feels like you.</p><p className="custom-intro-note">Share your preferences. We’ll help confirm the materials, colors, and details together.</p><span className="custom-minimum">Custom orders from {minimumCustomQuantity} pcs</span></aside>
      <section className="custom-panel" ref={panel} aria-labelledby="custom-step-title">
        <ol className="custom-step-list" aria-label="Your custom brief">{customSteps.map((label, index) => <li key={label}><button type="button" disabled={index > step} aria-current={index === step ? 'step' : undefined} onClick={() => go(index)}><span>{String(index + 1).padStart(2, '0')}</span><span>{label}</span></button></li>)}</ol>
        <div className="custom-progress" role="progressbar" aria-label="Custom brief progress" aria-valuemin={1} aria-valuemax={5} aria-valuenow={step + 1} aria-valuetext={`Step ${step + 1} of 5: ${customSteps[step]}`}><span style={{ width: `${(step + 1) * 20}%` }}/></div>
        <p className="custom-step-count">STEP {String(step + 1).padStart(2, '0')} / 05</p><h2 id="custom-step-title" ref={title} tabIndex={-1}>{['What are we making?', 'Make it your own.', 'Tell us a little more.', 'How can we reach you?', 'Your custom brief.'][step]}</h2>
        {step < 4 ? <form noValidate onSubmit={next}>
          {Object.keys(errors).length > 0 && <p className="custom-error-summary" role="alert">Please check the highlighted fields before continuing.</p>}
          {step === 0 && <>
            <Choices name="style" label="Apron style" options={customOptions.style} value={draft.style} onChange={value => change('style', value)} error={errors.style}/>
          </>}
          {step === 1 && <>
            <Choices name="colors" label="Color preferences" hint={`Choose up to ${maximumCustomColors} colors.`} note="Colors shown on screen may vary from the actual fabric." options={customOptions.colors} swatches={customColorSwatches} value={draft.colors} onChange={value => change('colors', value)} multiple maxChoices={maximumCustomColors} error={errors.colors}/>
            <Choices name="additionalFabrics" label="Additional fabric preferences" hint="Optional. Choose one." options={customOptions.additionalFabrics} swatches={customFabricPreferences} imageVariant="fabric" value={draft.additionalFabrics[0] || ''} onChange={value => change('additionalFabrics', [value])} onClear={() => change('additionalFabrics', [])} error={errors.additionalFabrics}/>
            {field('trim', 'Strap / trim colors', { optional: true, placeholder: 'Match the apron, contrasting colors, or help me choose' })}
            <Choices name="branding" label="Logo & finishing preferences" options={customOptions.branding} value={draft.branding} onChange={value => change('branding', value)} multiple error={errors.branding}/>
          </>}
          {step === 2 && <>
            {field('quantity', 'How many aprons?', { type: 'number', inputMode: 'numeric', min: minimumCustomQuantity, step: 1, hint: `Custom orders start at ${minimumCustomQuantity} pieces.` })}
            {field('date', 'Preferred delivery date', { type: 'date', min: minimumDate || undefined, onFocus: () => setMinimumDate(deliveryDateToday()), optional: true, hint: 'Production takes approximately 3 weeks after payment and design confirmation. Leave blank if you’re flexible. We’ll confirm the timeline with your quote.' })}
            {field('notes', 'Anything else we should know?', { optional: true, multiline: true, rows: 5, placeholder: 'Tell us about your team, project, sizing, or design references.' })}
          </>}
          {step === 3 && <>
            {field('name', 'Full name', { autoComplete: 'name', maxLength: 100 })}
            {field('company', 'Business / team name', { optional: true, autoComplete: 'organization', maxLength: 120 })}
            {field('phone', 'WhatsApp number', { type: 'tel', autoComplete: 'tel', maxLength: 25, placeholder: '+62…', hint: 'Please include your country code.' })}
            {field('email', 'Email address', { optional: true, type: 'email', autoComplete: 'email', maxLength: 254 })}
            {field('city', 'Delivery city', { autoComplete: 'address-level2', maxLength: 100 })}
            <p className="custom-handoff-note">You’ll review your brief before opening WhatsApp. We’ll use these details to discuss your custom order.</p>
          </>}
          <div className="custom-actions"><button className="custom-back" type="button" onClick={() => step ? go(step - 1) : navigate('/products')}>← {step ? 'Back' : 'Products'}</button><button className="custom-next" type="submit">{step === 3 ? 'Review my brief' : 'Continue'} <span aria-hidden="true">→</span></button></div>
        </form> : <>
          <p className="custom-review-intro">Looking good? Send this brief to PROONS and let’s work out the details together.</p>
          <div className="custom-review">{customOrderSummary(draft).map(section => <section key={section.title}><div className="custom-review-heading"><h3>{section.title}</h3><button onClick={() => go(section.step)} aria-label={`Edit ${section.title.toLowerCase()}`}>Edit ↗</button></div><dl>{section.rows.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl></section>)}</div>
          <p className="custom-handoff-note">This is a consultation request. Available options, pricing, and the production timeline will be confirmed with PROONS. WhatsApp opens with your brief ready to send.</p>
          <div className="custom-actions"><button className="custom-back" onClick={() => go(3)}>← Back</button>{allValid ? <a className="custom-next" href={customOrderUrl(draft)} onClick={checkHandoff} target="_blank" rel="noopener noreferrer">Continue to WhatsApp <span aria-hidden="true">↗</span></a> : <button className="custom-next" onClick={() => go([0, 1, 2, 3].find(index => Object.keys(validateCustomStep(index, draft)).length))}>Complete your brief →</button>}</div>
        </>}
      </section>
    </div>
  </main>;
}
