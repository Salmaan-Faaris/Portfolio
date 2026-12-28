export default function MediConnectPreview({ assets }) {
  return <div className="medi-preview" role="img" aria-label="MediConnect branding with its original doctor illustration">
    <div className="medi-preview-copy"><div className="medi-preview-brand"><img src={assets.logo} alt="" loading="lazy" /><strong>MediConnect</strong></div><p>Stay connected.<br />Stay healthy.</p><span>Appointments · Online consultations</span></div>
    <img className="medi-preview-doctor" src={assets.doctor} alt="" loading="lazy" width={377} height={650} />
  </div>;
}
