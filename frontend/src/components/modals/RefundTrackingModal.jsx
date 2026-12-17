import React, { useState } from 'react';
import axios from 'axios';
import {
  Clock,
  Building2,
  DollarSign,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  UploadCloud,
  X,
  CreditCard,
} from 'lucide-react';

export default function RefundTrackingModal({
  app,
  isOpen,
  onClose,
  onSuccess,
  isStaff = false,
}) {
  const [bankName, setBankName] = useState(app?.refundBankDetails?.bankName || '');
  const [accountHolder, setAccountHolder] = useState(app?.refundBankDetails?.accountHolder || '');
  const [accountNumber, setAccountNumber] = useState(app?.refundBankDetails?.accountNumber || '');
  const [iban, setIban] = useState(app?.refundBankDetails?.iban || '');
  const [swiftCode, setSwiftCode] = useState(app?.refundBankDetails?.swiftCode || '');
  const [refundAmount, setRefundAmount] = useState(app?.refundAmount || app?.programId?.tuitionFee || 4500);

  const [proofFile, setProofFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !app) return null;

  const isRefundApplied = Boolean(app.refundAppliedAt);
  const isRefundCompleted = app.stage === 'Completed (Refunded)' || Boolean(app.refundReceivedAt);

  // Compute 30-Day SLA Remaining Days
  const getDaysRemaining = () => {
    if (!app.refundDeadline) return 30;
    const deadline = new Date(app.refundDeadline).getTime();
    const now = new Date().getTime();
    const diff = Math.ceil((deadline - now) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
  };

  const daysRemaining = getDaysRemaining();

  const getAuthHeaders = () => {
    const token =
      localStorage.getItem('spearhead_token') ||
      localStorage.getItem('token') ||
      '';
    return token ? { headers: { Authorization: `Bearer ${token}` } } : {};
  };

  // Submit Refund Claim (Step 8B: Refund apply)
  const handleApplyRefund = async (e) => {
    e.preventDefault();
    if (!iban || !accountHolder) {
      setErrorMsg('Please enter at least the Account Holder name and IBAN');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    try {
      const config = getAuthHeaders();
      await axios.post(
        `/api/v1/applications/${app._id}/refund-apply`,
        {
          bankName,
          accountHolder,
          accountNumber,
          iban,
          swiftCode,
          refundAmount,
        },
        config
      );

      if (onSuccess) {
        onSuccess('Tuition refund claim submitted to University finance. 30-Day SLA tracking active!');
      }
      onClose();
    } catch (err) {
      console.error('Apply refund error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to submit refund claim.');
    } finally {
      setLoading(false);
    }
  };

  // Staff confirms Refund Disbursement Received (Step 9B: Refund received -> Complete)
  const handleConfirmDisbursement = async () => {
    setLoading(true);
    setErrorMsg('');

    try {
      const token =
        localStorage.getItem('spearhead_token') ||
        localStorage.getItem('token') ||
        '';

      const formData = new FormData();
      if (proofFile) formData.append('document', proofFile);

      await axios.put(
        `/api/v1/applications/${app._id}/refund-received`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
          },
        }
      );

      if (onSuccess) {
        onSuccess('Tuition refund marked as disbursed and verified! Case marked Complete (Refunded).');
      }
      onClose();
    } catch (err) {
      console.error('Confirm refund error:', err);
      setErrorMsg(err.response?.data?.message || 'Failed to confirm refund payout.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shadow-sm">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-amber-600">
              Step 8B & 9B: Refund Flow
            </span>
            <h3 className="text-xl font-extrabold text-[#14305a] font-heading">
              Tuition Refund & SLA Timeline
            </h3>
          </div>
        </div>

        {/* 30-Day Defined SLA Countdown Banner */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 text-white mb-6 shadow-md flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-amber-100 block">
              Defined University SLA Timeline
            </span>
            <span className="text-xl font-black">
              {isRefundCompleted ? 'Refund Completed' : `${daysRemaining} Days Remaining`}
            </span>
          </div>
          <div className="text-right">
            <span className="text-xs bg-white/20 px-3 py-1 rounded-full font-bold">
              {isRefundCompleted ? 'Closed' : 'Active Countdown'}
            </span>
          </div>
        </div>

        {errorMsg && (
          <div className="p-3.5 mb-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 flex-shrink-0 text-red-500" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Refusal Notice Link if uploaded */}
        {app.visaRejectionLetterUrl && (
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 mb-5 flex items-center justify-between text-xs">
            <span className="text-slate-600 font-semibold">Embassy Refusal Notice:</span>
            <a
              href={app.visaRejectionLetterUrl}
              target="_blank"
              rel="noreferrer"
              className="font-bold text-[#1170a8] hover:underline flex items-center gap-1"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Notice</span>
            </a>
          </div>
        )}

        {/* If Refund is Completed */}
        {isRefundCompleted ? (
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h4 className="text-sm font-bold text-emerald-900">Tuition Refund Fully Disbursed</h4>
            <p className="text-xs text-emerald-700">
              The university finance department has released the funds. This placement case is completed.
            </p>
          </div>
        ) : isRefundApplied ? (
          /* View when Refund has been applied: Show bank details summary + Staff payout confirmation */
          <div className="space-y-4">
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
              <h4 className="font-bold text-[#14305a] flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-[#1170a8]" />
                Submitted Bank Wire Details:
              </h4>
              <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                <div>
                  <span className="text-slate-400 block">Beneficiary:</span>
                  <span className="font-bold text-slate-800">{app.refundBankDetails?.accountHolder || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Bank Name:</span>
                  <span className="font-bold text-slate-800">{app.refundBankDetails?.bankName || 'N/A'}</span>
                </div>
                <div className="col-span-2">
                  <span className="text-slate-400 block">IBAN:</span>
                  <span className="font-mono font-bold text-slate-800">{app.refundBankDetails?.iban || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">SWIFT / BIC:</span>
                  <span className="font-mono font-bold text-slate-800">{app.refundBankDetails?.swiftCode || 'N/A'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block">Claim Amount:</span>
                  <span className="font-bold text-emerald-700">${(app.refundAmount || 4500).toLocaleString()} USD</span>
                </div>
              </div>
            </div>

            {/* Staff action to mark refund complete */}
            {isStaff && (
              <div className="p-4 rounded-2xl bg-sky-50 border border-sky-200 text-xs space-y-3">
                <p className="font-bold text-[#14305a]">Staff Payout Confirmation:</p>
                <p className="text-slate-600 text-[11px]">
                  Confirm university wire payout voucher once money has returned to student account.
                </p>
                <input
                  type="file"
                  id="refund-proof-file"
                  onChange={(e) => setProofFile(e.target.files[0])}
                  className="w-full text-xs text-slate-500 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border-0 file:text-[10px] file:font-bold file:bg-[#1170a8] file:text-white hover:file:bg-[#0c537d] cursor-pointer"
                />
                <button
                  onClick={handleConfirmDisbursement}
                  disabled={loading}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{loading ? 'Confirming...' : 'Mark Refund Received & Complete Case'}</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Form: Apply for Tuition Refund (Step 8B) */
          <form onSubmit={handleApplyRefund} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Account Holder Full Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Furqan Khan"
                value={accountHolder}
                onChange={(e) => setAccountHolder(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Bank Name</label>
              <input
                type="text"
                required
                placeholder="e.g. Standard Chartered / HBL"
                value={bankName}
                onChange={(e) => setBankName(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">International IBAN</label>
              <input
                type="text"
                required
                placeholder="e.g. PK36SCBL0000001123456701"
                value={iban}
                onChange={(e) => setIban(e.target.value)}
                className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold font-mono focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">SWIFT / BIC Code</label>
                <input
                  type="text"
                  placeholder="e.g. SCBLPKKX"
                  value={swiftCode}
                  onChange={(e) => setSwiftCode(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold font-mono focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Refund Amount ($)</label>
                <input
                  type="number"
                  value={refundAmount}
                  onChange={(e) => setRefundAmount(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#1170a8] bg-slate-50/50"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-3 bg-[#14305a] hover:bg-[#0c1f3d] text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>{loading ? 'Submitting...' : 'Submit University Refund Claim'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}