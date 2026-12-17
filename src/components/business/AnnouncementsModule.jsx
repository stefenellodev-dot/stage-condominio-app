import React, { useState, useEffect } from 'react';
import { supabase } from '../../lib/supabase';
import { useAuth } from '../../context/AuthContext';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useTranslation } from '../../context/I18nContext';
import { ROLES } from '../../constants/roles';
import { styles } from '../../styles/theme';

export default function AnnouncementsModule() {
  const { profile, isAdmin, isSuperadmin } = useAuth();
  const isMobile = useIsMobile();
  const { t } = useTranslation();
  const [tab, setTab] = useState('circulares');
  const [companies, setCompanies] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState('');
  const [condos, setCondos] = useState([]);
  const [selectedCondo, setSelectedCondo] = useState('');
  const [announcements, setAnnouncements] = useState([]);
  const [emergencyPlan, setEmergencyPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showNewForm, setShowNewForm] = useState(false);
  const [showBroadcast, setShowBroadcast] = useState(false);
  const [newAnn, setNewAnn] = useState({
    title: '',
    content: '',
    category: 'administrativo',
    priority: 'normal',
    requires_acknowledgement: true,
  });
  const [broadcastForm, setBroadcastForm] = useState({
    alert_type: 'incendio',
    severity: 'critical',
    title: '',
    instructions: '',
  });
  const [saving, setSaving] = useState(false);

  const canCreate = isAdmin || isSuperadmin;
  const canBroadcast = isAdmin || isSuperadmin || profile?.role === ROLES.CONCIERGE;

  useEffect(() => {
    if (!profile) return;
    (async () => {
      const isPrivileged = isAdmin || isSuperadmin || profile?.role === ROLES.CONCIERGE;
      if (isPrivileged) {
        const { data } = await supabase
          .from('management_companies')
          .select('id, legal_name, fantasy_name')
          .is('deleted_at', null)
          .order('legal_name');
        setCompanies(data || []);
        if (data && data.length) setSelectedCompany(data[0].id);
      }
      // Load condos: privileged via company, regular via units
      if (isPrivileged) {
        // will be loaded by selectedCompany effect
      } else {
        let condoId = profile?.condominium_id;
        if (!condoId) {
          const { data: units } = await supabase
            .from('units')
            .select('condominium_id')
            .eq('owner_id', profile.id)
            .limit(1);
          if (units && units.length) condoId = units[0].condominium_id;
        }
        if (condoId) {
          const { data: condo } = await supabase
            .from('condominiums')
            .select('id, name, rut, management_company_id')
            .eq('id', condoId)
            .is('deleted_at', null)
            .maybeSingle();
          if (condo) {
            setCondos([condo]);
            setSelectedCondo(condo.id);
          }
        }
      }
    })();
  }, [profile]);

  useEffect(() => {
    if (!selectedCompany) return;
    if (!(isAdmin || isSuperadmin || profile?.role === ROLES.CONCIERGE)) return;
    (async () => {
      const { data } = await supabase
        .from('condominiums')
        .select('id, name, rut, management_company_id')
        .eq('management_company_id', selectedCompany)
        .is('deleted_at', null)
        .order('name');
      setCondos(data || []);
      if (data && data.length && !selectedCondo) setSelectedCondo(data[0].id);
    })();
  }, [selectedCompany]);

  useEffect(() => {
    if (selectedCondo) {
      loadAnnouncements();
      loadEmergencyPlan();
    }
  }, [selectedCondo]);

  const loadCondos = async () => {};

  const loadAnnouncements = async () => {
    setLoading(true);
    const { data } = await supabase
      .from('community_announcements')
      .select('*, announcement_read_receipts(user_id, read_at)')
      .eq('condominium_id', selectedCondo)
      .eq('status', 'published')
      .order('published_at', { ascending: false });
    setAnnouncements(data || []);
    setLoading(false);
  };

  const loadEmergencyPlan = async () => {
    const { data } = await supabase
      .from('emergency_plans')
      .select('*')
      .eq('condominium_id', selectedCondo)
      .eq('status', 'active')
      .maybeSingle();
    setEmergencyPlan(data);
  };

  const handleCreateAnnouncement = async e => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from('community_announcements').insert({
      condominium_id: selectedCondo,
      title: newAnn.title,
      content: newAnn.content,
      category: newAnn.category,
      priority: newAnn.priority,
      requires_acknowledgement: newAnn.requires_acknowledgement,
      published_by: profile.id,
    });
    setSaving(false);
    if (error) {
      alert(error.message);
      return;
    }
    setShowNewForm(false);
    setNewAnn({
      title: '',
      content: '',
      category: 'administrativo',
      priority: 'normal',
      requires_acknowledgement: true,
    });
    loadAnnouncements();
  };

  const handleAcknowledge = async announcementId => {
    const { error } = await supabase.from('announcement_read_receipts').insert({
      announcement_id: announcementId,
      user_id: profile.id,
    });
    if (error) {
      alert(error.message);
      return;
    }
    loadAnnouncements();
  };

  const handleBroadcast = async e => {
    e.preventDefault();
    setSaving(true);
    const { error } = await supabase.from('emergency_broadcasts').insert({
      condominium_id: selectedCondo,
      alert_type: broadcastForm.alert_type,
      severity: broadcastForm.severity,
      title: broadcastForm.title,
      instructions: broadcastForm.instructions,
      triggered_by: profile.id,
    });
    setSaving(false);
    if (error) {
      alert(error.message);
      return;
    }
    setShowBroadcast(false);
    setBroadcastForm({ alert_type: 'incendio', severity: 'critical', title: '', instructions: '' });
  };

  const hasRead = ann => ann.announcement_read_receipts?.some(r => r.user_id === profile.id);

  const categoryColors = {
    corte_suministro: 'var(--danger)',
    mantencion: 'var(--warning)',
    asamblea: 'var(--primary)',
    convivencia: 'var(--success)',
    financiero: 'var(--primary)',
    seguridad: 'var(--danger)',
    administrativo: 'var(--text-dim)',
    urgente: 'var(--danger-text)',
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          gap: '12px',
          marginBottom: '16px',
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {companies.length > 1 && (
          <select
            value={selectedCompany}
            onChange={e => setSelectedCompany(e.target.value)}
            style={styles.select}
          >
            {companies.map(c => (
              <option key={c.id} value={c.id}>
                {c.fantasy_name || c.legal_name}
              </option>
            ))}
          </select>
        )}
        {condos.length > 1 && (
          <select
            value={selectedCondo}
            onChange={e => setSelectedCondo(e.target.value)}
            style={styles.select}
          >
            {condos.map(c => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        )}
        {condos.length === 1 && (
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>
            {condos[0].name}
          </span>
        )}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={() => setTab('circulares')}
            style={{
              ...styles.buttonAction,
              backgroundColor: tab === 'circulares' ? 'var(--primary)' : 'var(--bg-surface)',
              color: tab === 'circulares' ? '#fff' : 'var(--text-main)',
            }}
          >
            📢 {t('announcements.tab_circulares')}
          </button>
          <button
            onClick={() => setTab('emergencia')}
            style={{
              ...styles.buttonAction,
              backgroundColor: tab === 'emergencia' ? 'var(--primary)' : 'var(--bg-surface)',
              color: tab === 'emergencia' ? '#fff' : 'var(--text-main)',
            }}
          >
            🚨 {t('announcements.tab_emergencia')}
          </button>
        </div>
        {canCreate && tab === 'circulares' && (
          <button
            onClick={() => setShowNewForm(true)}
            style={{ ...styles.button, marginLeft: 'auto' }}
          >
            + {t('announcements.new_button')}
          </button>
        )}
        {canBroadcast && (
          <button
            onClick={() => setShowBroadcast(true)}
            style={{
              ...styles.button,
              backgroundColor: 'var(--danger)',
              marginLeft: canCreate && tab === 'circulares' ? '0' : 'auto',
            }}
          >
            🚨 {t('announcements.broadcast_button')}
          </button>
        )}
      </div>

      {tab === 'circulares' && (
        <div>
          {loading ? (
            <div style={{ color: 'var(--text-dim)', padding: '24px', textAlign: 'center' }}>
              {t('announcements.loading')}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {announcements.length === 0 && (
                <div style={{ color: 'var(--text-dim)', padding: '24px', textAlign: 'center' }}>
                  {t('announcements.no_announcements')}
                </div>
              )}
              {announcements.map(a => (
                <div
                  key={a.id}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                    padding: '16px',
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      marginBottom: '8px',
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: '11px',
                          fontWeight: '700',
                          textTransform: 'uppercase',
                          color: categoryColors[a.category] || 'var(--text-secondary)',
                          marginRight: '8px',
                        }}
                      >
                        {t(`announcements.category.${a.category}`) || a.category.replace('_', ' ')}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
                        {t(`announcements.priority.${a.priority}`) || a.priority.toUpperCase()}
                      </span>
                    </div>
                    <span style={{ fontSize: '11px', color: 'var(--text-dim)' }}>
                      {new Date(a.published_at).toLocaleDateString('es-CL')}
                    </span>
                  </div>
                  <h3 style={{ margin: '0 0 8px', fontSize: '16px', color: 'var(--text-main)' }}>
                    {a.title}
                  </h3>
                  <p
                    style={{
                      margin: '0 0 12px',
                      fontSize: '13px',
                      color: 'var(--text-secondary)',
                      lineHeight: '1.5',
                    }}
                  >
                    {a.content}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      gap: '8px',
                    }}
                  >
                    <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                      {a.requires_acknowledgement && (
                        <span>
                          {a.announcement_read_receipts?.length || 0}{' '}
                          {t('announcements.read_count')}
                        </span>
                      )}
                    </div>
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {a.attachment_url && (
                        <button
                          style={styles.buttonAction}
                          onClick={() => alert('Descarga: ' + a.attachment_url)}
                        >
                          📎 {t('announcements.attachment')}
                        </button>
                      )}
                      {a.requires_acknowledgement &&
                        !hasRead(a) &&
                        profile?.role === ROLES.USER && (
                          <button
                            onClick={() => handleAcknowledge(a.id)}
                            style={{ ...styles.button, padding: '6px 12px', fontSize: '12px' }}
                          >
                            ✓ {t('announcements.read_confirmation')}
                          </button>
                        )}
                      {a.requires_acknowledgement && hasRead(a) && (
                        <span
                          style={{
                            fontSize: '12px',
                            color: 'var(--success-text)',
                            fontWeight: '600',
                          }}
                        >
                          ✓ {t('announcements.read_confirmed')}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'emergencia' && (
        <div>
          {!emergencyPlan ? (
            <div style={{ color: 'var(--text-dim)', padding: '24px', textAlign: 'center' }}>
              {t('announcements.no_emergency_plan')}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 12px', color: 'var(--text-main)' }}>
                  📋 {t('announcements.emergency_plan.title')} — {emergencyPlan.version}
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '10px',
                    fontSize: '13px',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.valid_year')}:
                    </strong>{' '}
                    {emergencyPlan.valid_year}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.approval_date')}:
                    </strong>{' '}
                    {emergencyPlan.approval_date}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.bomberos_folio')}:
                    </strong>{' '}
                    {emergencyPlan.bomberos_approval_folio}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.bomberos_unit')}:
                    </strong>{' '}
                    {emergencyPlan.bomberos_unit}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.carabineros_folio')}:
                    </strong>{' '}
                    {emergencyPlan.carabineros_approval_folio}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.carabineros_unit')}:
                    </strong>{' '}
                    {emergencyPlan.carabineros_unit}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.next_drill')}:
                    </strong>{' '}
                    {emergencyPlan.next_drill_deadline}
                  </div>
                  <div>
                    <strong style={{ color: 'var(--text-secondary)' }}>
                      {t('announcements.emergency_plan.last_drill')}:
                    </strong>{' '}
                    {emergencyPlan.last_drill_date || 'N/A'}
                  </div>
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 12px', color: 'var(--text-main)' }}>
                  🔧 {t('announcements.emergency_plan.infrastructure')}
                </h3>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
                    gap: '8px',
                    fontSize: '13px',
                  }}
                >
                  {Object.entries(emergencyPlan.equipment_status || {}).map(([k, v]) => (
                    <div
                      key={k}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        padding: '6px 0',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <span style={{ color: 'var(--text-secondary)' }}>
                        {t(`announcements.emergency_plan.equipment_status.${k}`) ||
                          k.replace(/_/g, ' ')}
                      </span>
                      <span
                        style={{
                          fontWeight: '600',
                          color: v.includes('operativ')
                            ? 'var(--success-text)'
                            : 'var(--warning-text)',
                        }}
                      >
                        {v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 12px', color: 'var(--text-main)' }}>
                  📞 {t('announcements.emergency_plan.emergency_contacts')}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(emergencyPlan.emergency_contacts || []).map((c, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 0',
                        borderBottom: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div>
                        <div
                          style={{ fontWeight: '600', fontSize: '13px', color: 'var(--text-main)' }}
                        >
                          {c.entity}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-dim)' }}>
                          {t('announcements.emergency_plan.priority')} {c.priority}
                        </div>
                      </div>
                      <a
                        href={`tel:${c.phone}`}
                        style={{
                          ...styles.buttonAction,
                          textDecoration: 'none',
                          backgroundColor: 'var(--success)',
                          color: 'var(--text-main)',
                        }}
                      >
                        📞 {c.phone}
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <div
                style={{
                  backgroundColor: 'var(--bg-card)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                }}
              >
                <h3 style={{ margin: '0 0 12px', color: 'var(--text-main)' }}>
                  📍 {t('announcements.emergency_plan.assembly_points')}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {(emergencyPlan.assembly_points || []).map((p, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '8px 0',
                        borderBottom: '1px solid var(--border-subtle)',
                        fontSize: '13px',
                      }}
                    >
                      <strong style={{ color: 'var(--text-main)' }}>{p.zone}</strong>
                      <div style={{ color: 'var(--text-secondary)' }}>{p.location}</div>
                      <div style={{ color: 'var(--text-dim)', fontSize: '12px' }}>
                        {t('announcements.emergency_plan.capacity')}: {p.capacity}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Modal Nueva Circular */}
      {showNewForm && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '600px',
              width: '100%',
              padding: '20px',
              maxHeight: '90vh',
              overflow: 'auto',
            }}
          >
            <h3 style={{ margin: '0 0 16px', color: 'var(--text-main)' }}>
              {t('announcements.new_title')}
            </h3>
            <form onSubmit={handleCreateAnnouncement}>
              <input
                placeholder={t('announcements.form_title')}
                value={newAnn.title}
                onChange={e => setNewAnn({ ...newAnn, title: e.target.value })}
                style={{ ...styles.input, marginBottom: '8px' }}
                required
              />
              <textarea
                placeholder={t('announcements.form_content')}
                value={newAnn.content}
                onChange={e => setNewAnn({ ...newAnn, content: e.target.value })}
                style={{ ...styles.input, minHeight: '100px', marginBottom: '8px' }}
                required
              />
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <select
                  value={newAnn.category}
                  onChange={e => setNewAnn({ ...newAnn, category: e.target.value })}
                  style={styles.select}
                >
                  <option value="administrativo">
                    {t('announcements.category.administrativo')}
                  </option>
                  <option value="mantencion">{t('announcements.category.mantencion')}</option>
                  <option value="corte_suministro">
                    {t('announcements.category.corte_suministro')}
                  </option>
                  <option value="convivencia">{t('announcements.category.convivencia')}</option>
                  <option value="financiero">{t('announcements.category.financiero')}</option>
                  <option value="seguridad">{t('announcements.category.seguridad')}</option>
                  <option value="asamblea">{t('announcements.category.asamblea')}</option>
                  <option value="urgente">{t('announcements.category.urgente')}</option>
                </select>
                <select
                  value={newAnn.priority}
                  onChange={e => setNewAnn({ ...newAnn, priority: e.target.value })}
                  style={styles.select}
                >
                  <option value="normal">{t('announcements.priority.normal')}</option>
                  <option value="high">{t('announcements.priority.high')}</option>
                  <option value="critical">{t('announcements.priority.critical')}</option>
                </select>
              </div>
              <label
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '12px',
                  fontSize: '13px',
                  color: 'var(--text-secondary)',
                }}
              >
                <input
                  type="checkbox"
                  checked={newAnn.requires_acknowledgement}
                  onChange={e =>
                    setNewAnn({ ...newAnn, requires_acknowledgement: e.target.checked })
                  }
                />
                {t('announcements.form_acknowledgement')}
              </label>
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  style={styles.buttonAction}
                >
                  {t('announcements.button_cancel')}
                </button>
                <button type="submit" disabled={saving} style={styles.button}>
                  {saving ? t('announcements.publishing') : t('announcements.button_publish')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Broadcast Emergencia */}
      {showBroadcast && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px',
          }}
        >
          <div
            style={{
              backgroundColor: 'var(--bg-card)',
              borderRadius: 'var(--radius-lg)',
              maxWidth: '500px',
              width: '100%',
              padding: '20px',
            }}
          >
            <h3 style={{ margin: '0 0 16px', color: 'var(--danger)' }}>
              🚨 {t('announcements.broadcast_title')}
            </h3>
            <form onSubmit={handleBroadcast}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <select
                  value={broadcastForm.alert_type}
                  onChange={e => setBroadcastForm({ ...broadcastForm, alert_type: e.target.value })}
                  style={styles.select}
                >
                  <option value="incendio">{t('announcements.alert_types.incendio')}</option>
                  <option value="fuga_gas">{t('announcements.alert_types.fuga_gas')}</option>
                  <option value="sismo">{t('announcements.alert_types.sismo')}</option>
                  <option value="falla_ascensor_atrapamiento">
                    {t('announcements.alert_types.falla_ascensor_atrapamiento')}
                  </option>
                  <option value="corte_electrico">
                    {t('announcements.alert_types.corte_electrico')}
                  </option>
                  <option value="inundacion">{t('announcements.alert_types.inundacion')}</option>
                  <option value="amenaza_seguridad">
                    {t('announcements.alert_types.amenaza_seguridad')}
                  </option>
                  <option value="otro">{t('announcements.alert_types.otro')}</option>
                </select>
                <select
                  value={broadcastForm.severity}
                  onChange={e => setBroadcastForm({ ...broadcastForm, severity: e.target.value })}
                  style={styles.select}
                >
                  <option value="warning">{t('announcements.severities.warning')}</option>
                  <option value="critical">{t('announcements.severities.critical')}</option>
                  <option value="evacuate">{t('announcements.severities.evacuate')}</option>
                </select>
              </div>
              <input
                placeholder={t('announcements.form_title')}
                value={broadcastForm.title}
                onChange={e => setBroadcastForm({ ...broadcastForm, title: e.target.value })}
                style={{ ...styles.input, marginBottom: '8px' }}
                required
              />
              <textarea
                placeholder={t('announcements.form_instructions')}
                value={broadcastForm.instructions}
                onChange={e => setBroadcastForm({ ...broadcastForm, instructions: e.target.value })}
                style={{ ...styles.input, minHeight: '80px', marginBottom: '12px' }}
                required
              />
              <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => setShowBroadcast(false)}
                  style={styles.buttonAction}
                >
                  {t('announcements.button_cancel')}
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{ ...styles.button, backgroundColor: 'var(--danger)' }}
                >
                  {saving
                    ? t('announcements.sending')
                    : `🚨 ${t('announcements.button_send_alert')}`}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
