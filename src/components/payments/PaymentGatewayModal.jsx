import React, { useState } from 'react';
import Modal from '../ui/Modal';
import { paymentGatewayService } from '../../services/paymentGatewayService';
import { useIsMobile } from '../../hooks/useMediaQuery';
import { useTranslation } from '../../context/I18nContext';

export function PaymentGatewayModal({ isOpen, onClose, transactionData, onSuccess }) {
  const isMobile = useIsMobile();
  const { t } = useTranslation();
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !transactionData) return null;

  const formatCLP = amount => '$' + Math.round(amount || 0).toLocaleString('es-CL');

  const handleSimulate = async shouldApprove => {
    try {
      setProcessing(true);
      setErrorMsg('');
      await new Promise(r => setTimeout(r, 1000));
      const res = await paymentGatewayService.processSandboxPayment({
        buyOrder: transactionData.buy_order,
        shouldApprove,
        cardLastDigits: '8842',
      });
      if (res.status === 'authorized') {
        setResult('authorized');
        setTimeout(() => {
          onSuccess();
          onClose();
        }, 1800);
      } else {
        setResult('failed');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Error en comunicación con la pasarela.');
    } finally {
      setProcessing(false);
    }
  };

  return (
    <Modal open={isOpen} onClose={onClose} title={t('payments.modal_title')}>
      {result === 'authorized' ? (
        <div style={{ textAlign: 'center', padding: '24px 10px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>✅</div>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: '800',
              color: 'var(--success-text)',
              margin: '0 0 6px',
            }}
          >
            {t('payments.payment_approved')}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '0 0 14px' }}>
            {t('payments.payment_approved_desc')}
          </p>
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              padding: '10px',
              borderRadius: '8px',
              fontSize: '12px',
              display: 'inline-block',
            }}
          >
            {t('payments.order')}: <strong>{transactionData.buy_order}</strong>
          </div>
        </div>
      ) : result === 'failed' ? (
        <div style={{ textAlign: 'center', padding: '24px 10px' }}>
          <div style={{ fontSize: '48px', marginBottom: '8px' }}>❌</div>
          <h3
            style={{
              fontSize: '18px',
              fontWeight: '800',
              color: 'var(--danger-text)',
              margin: '0 0 6px',
            }}
          >
            {t('payments.payment_rejected')}
          </h3>
          <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '0 0 16px' }}>
            {t('payments.payment_rejected_desc')}
          </p>
          <button
            onClick={() => setResult(null)}
            style={{
              padding: '8px 18px',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-main)',
              border: 'none',
              borderRadius: '6px',
              fontWeight: '700',
              cursor: 'pointer',
            }}
          >
            {t('payments.retry_payment')}
          </button>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--text-main)',
              borderRadius: '8px',
              padding: '12px 16px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div
                style={{
                  fontSize: '11px',
                  textTransform: 'uppercase',
                  letterSpacing: '1px',
                  opacity: 0.9,
                }}
              >
                {t('payments.sandbox_simulator')}
              </div>
              <strong style={{ fontSize: '15px' }}>{t('payments.webpay_fintoc')}</strong>
            </div>
            <span style={{ fontSize: '20px' }}>🔒 256-bit</span>
          </div>
          {errorMsg && (
            <div
              style={{
                backgroundColor: 'var(--danger-bg)',
                color: 'var(--danger-text)',
                padding: '8px 12px',
                borderRadius: '6px',
                fontSize: '12.5px',
              }}
            >
              {errorMsg}
            </div>
          )}
          <div
            style={{
              backgroundColor: 'var(--bg-surface)',
              border: '1px solid var(--border-subtle)',
              borderRadius: '8px',
              padding: '14px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '6px',
                fontSize: '13px',
              }}
            >
              <span style={{ color: 'var(--text-dim)' }}>{t('payments.condominium')}: </span>
              <strong>{transactionData.condo_name}</strong>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '6px',
                fontSize: '13px',
              }}
            >
              <span style={{ color: 'var(--text-dim)' }}>{t('payments.unit_billed')}: </span>
              <strong>Depto {transactionData.unit_number}</strong>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: '6px',
                fontSize: '13px',
              }}
            >
              <span style={{ color: 'var(--text-dim)' }}>{t('payments.buy_order')}: </span>
              <span style={{ fontFamily: 'monospace', fontSize: '11.5px' }}>
                {transactionData.buy_order}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '10px',
                paddingTop: '10px',
                borderTop: '1px solid #e2e8f0',
              }}
            >
              <strong style={{ fontSize: '14px' }}>{t('payments.total_to_pay')}: </strong>
              <strong style={{ fontSize: '18px', color: 'var(--text-main)' }}>
                {formatCLP(transactionData.amount)} CLP
              </strong>
            </div>
          </div>
          <div style={{ fontSize: '11.5px', color: 'var(--text-dim)', textAlign: 'center' }}>
            {t('payments.sandbox_notice')}
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : '1fr 1fr',
              gap: '10px',
              marginTop: '6px',
            }}
          >
            <button
              type="button"
              disabled={processing}
              onClick={() => handleSimulate(true)}
              style={{
                padding: '12px',
                borderRadius: '8px',
                border: 'none',
                backgroundColor: '#15803d',
                color: 'var(--text-main)',
                fontWeight: '800',
                fontSize: '13px',
                cursor: processing ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
              }}
            >
              {processing ? t('payments.processing') : `🟢 ${t('payments.simulate_success')}`}
            </button>
            <button
              type="button"
              disabled={processing}
              onClick={() => handleSimulate(false)}
              style={{
                padding: '12px',
                borderRadius: '8px',
                border: '1px solid var(--danger-border)',
                backgroundColor: 'var(--danger-bg)',
                color: 'var(--danger-text)',
                fontWeight: '700',
                fontSize: '13px',
                cursor: processing ? 'not-allowed' : 'pointer',
              }}
            >
              🔴 {t('payments.simulate_rejection')}
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
