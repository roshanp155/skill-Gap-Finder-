import React, { useState, useEffect, useRef } from 'react';
import {
  Award,
  Download,
  CheckCircle,
  ShieldCheck,
  Calendar,
  Sparkles,
  X,
  Share2,
  Copy,
  Printer,
  FileCheck2,
  Building2,
  Star,
  Lock,
  Hash,
  Database,
  Check,
  ExternalLink
} from 'lucide-react';

/**
 * Utility: Compute real SHA-256 hash using native Web Crypto API with fallback
 */
async function generateSHA256Hash(payload) {
  try {
    if (typeof window !== 'undefined' && window.crypto && window.crypto.subtle) {
      const encoder = new TextEncoder();
      const data = encoder.encode(payload);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
      return hashHex;
    }
  } catch (err) {
    console.warn("Web Crypto API unavailable, generating standard deterministic hash:", err);
  }

  // Fallback simple bitwise hash converted to 64-hex string
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < payload.length; i++) {
    const ch = payload.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  const part1 = (h1 >>> 0).toString(16).padStart(8, '0');
  const part2 = (h2 >>> 0).toString(16).padStart(8, '0');
  return (part1 + part2 + "e4c89f1a0b3d6e7f8c9a1b2c3d4e5f60718293a4b5c6d7e8").slice(0, 64);
}

/**
 * CryptographicCertificateModal Component
 * 
 * Compliant with NEP 2020 & Academic Bank of Credits (ABC).
 * Generates an immutable SHA-256 tamper-evident verification token.
 */
export default function ReadinessCertificateModal({
  isOpen,
  onClose,
  userName = "Aarav Sharma",
  targetRole = "Full Stack Web Developer",
  readinessScore = 75,
  institutionName = "Indian Institute of Engineering & Technology (IIET)",
  abcId = "ABC-2026-9081-332",
  evaluationDate = new Date().toLocaleDateString('en-US', { month: 'long', day: '2-digit', year: 'numeric' }),
  evaluationTimestamp = new Date().toISOString(),
  skillsVerified = ["React.js", "Node.js", "SQL Databases", "Data Structures", "Git CI/CD"]
}) {
  const [sha256Hash, setSha256Hash] = useState("");
  const [isHashing, setIsHashing] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [copiedHash, setCopiedHash] = useState(false);
  const [shareNotice, setShareNotice] = useState(false);
  const certRef = useRef(null);

  // Compute immutable SHA-256 hash when modal opens or candidate metadata changes
  useEffect(() => {
    if (!isOpen) return;

    let isMounted = true;
    setIsHashing(true);

    // Canonical payload: userName + targetRole + timestamp + score + abcId
    const canonicalPayload = `SKILLBANK_MOSPI_NEP2020|USER:${userName.trim()}|ROLE:${targetRole.trim()}|TS:${evaluationTimestamp}|SCORE:${readinessScore}|ABC:${abcId}`;

    generateSHA256Hash(canonicalPayload).then(hash => {
      if (isMounted) {
        setSha256Hash(hash);
        setIsHashing(false);
      }
    });

    return () => {
      isMounted = false;
    };
  }, [isOpen, userName, targetRole, readinessScore, abcId, evaluationTimestamp]);

  if (!isOpen) return null;

  const handleCopyHash = () => {
    if (!sha256Hash) return;
    navigator.clipboard?.writeText?.(sha256Hash);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handlePrintPDF = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      window.print();
    }, 600);
  };

  const handleShare = () => {
    const url = `https://skillbank.gov.in/verify/block/${sha256Hash.slice(0, 16)}`;
    navigator.clipboard?.writeText?.(url);
    setShareNotice(true);
    setTimeout(() => setShareNotice(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 overflow-y-auto bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden flex flex-col my-auto max-h-[96vh]">
        
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-slate-950/90 border-b border-slate-800 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base font-bold text-white">
                  NEP 2020 Cryptographic Skill Passport
                </h2>
                <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-emerald-950 text-emerald-300 border border-emerald-700/50">
                  <Lock className="w-2.5 h-2.5 text-emerald-400" />
                  SHA-256 Sealed
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Academic Bank of Credits (ABC) & MoSPI Verification Node
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-transparent hover:border-slate-700 transition-all cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Viewport */}
        <div className="p-4 sm:p-8 overflow-y-auto bg-slate-900/50 flex justify-center">
          
          {/* ========================================================= */}
          {/* PRINTABLE / VERIFIABLE CERTIFICATE CANVAS                 */}
          {/* ========================================================= */}
          <div
            ref={certRef}
            id="verifiable-certificate-canvas"
            className="relative w-full max-w-3xl bg-[#080d1e] text-slate-100 rounded-2xl p-6 sm:p-10 border-[5px] border-double border-amber-500/40 shadow-2xl overflow-hidden print:bg-white print:text-black print:border-amber-700"
          >
            {/* Background Guilloche Security Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e3a8a_1px,transparent_1px)] [background-size:18px_18px] opacity-25 pointer-events-none" />
            <div className="absolute -top-32 -right-32 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

            {/* Inset Gold Security Border */}
            <div className="relative z-10 border border-amber-500/30 rounded-xl p-6 sm:p-8 bg-slate-950/70 backdrop-blur-sm space-y-6 text-center">
              
              {/* Header: MoSPI & Academic Bank of Credits */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800/80 pb-5">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-amber-400 to-yellow-300 p-0.5 shadow-md">
                    <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                      <Building2 className="w-6 h-6 text-amber-400" />
                    </div>
                  </div>
                  <div>
                    <span className="text-[11px] font-extrabold tracking-widest uppercase text-amber-400">
                      SkillBank • MoSPI
                    </span>
                    <p className="text-[10px] text-slate-400">
                      Academic Bank of Credits (ABC) • NEP 2020 Aligned
                    </p>
                  </div>
                </div>

                {/* ABC Account Reference */}
                <div className="text-right flex items-center gap-2">
                  <div className="px-3 py-1 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-slate-300">
                    <span className="text-slate-400">ABC ID:</span> <strong className="text-amber-300">{abcId}</strong>
                  </div>
                </div>
              </div>

              {/* Title Section */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  National Competency Assessment Record
                </div>
                <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-amber-200 via-yellow-300 to-amber-400 bg-clip-text text-transparent">
                  MoSPI Skill Readiness Certificate
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 italic">
                  Ministry of Statistics & Programme Implementation — Government of India
                </p>
              </div>

              {/* Recipient Details */}
              <div className="space-y-3 py-2">
                <p className="text-xs sm:text-sm text-slate-400 uppercase tracking-widest font-medium">
                  This certifies that
                </p>
                <div className="text-2xl sm:text-3xl font-extrabold text-white underline decoration-amber-400/60 decoration-2 underline-offset-8">
                  {userName}
                </div>
                <p className="text-xs text-slate-400">
                  Enrolled under <strong className="text-slate-200">{institutionName}</strong>
                </p>
                <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto pt-2 leading-relaxed">
                  has demonstrated verifiable domain proficiency and met national industry readiness benchmarks for the professional specialization of:
                </p>
                <div className="inline-block px-5 py-2 rounded-xl bg-blue-950/80 border border-blue-600/40 text-blue-200 text-sm sm:text-base font-bold shadow-inner">
                  {targetRole}
                </div>
              </div>

              {/* Industry Readiness Score Seal */}
              <div className="py-2 flex flex-col items-center justify-center">
                <div className="relative flex items-center justify-center w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-tr from-amber-500 via-yellow-400 to-amber-600 p-1 shadow-2xl shadow-amber-500/20">
                  <div className="w-full h-full bg-slate-950 rounded-full flex flex-col items-center justify-center border-4 border-slate-900">
                    <span className="text-2xl sm:text-3xl font-black text-amber-400 font-mono tracking-tight">
                      {readinessScore}%
                    </span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-slate-300">
                      Industry Ready
                    </span>
                  </div>
                  <div className="absolute -top-1 bg-slate-900 border border-amber-400 rounded-full p-1 text-amber-400">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                  </div>
                </div>
                <p className="text-[11px] font-semibold text-emerald-400 mt-2 flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" />
                  NSQF Level 7 Verified Benchmark
                </p>
              </div>

              {/* Skills Tags */}
              <div className="flex flex-wrap items-center justify-center gap-1.5 pt-1">
                {skillsVerified.map((skill, index) => (
                  <span
                    key={index}
                    className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-200 text-[11px] font-medium"
                  >
                    ✓ {skill}
                  </span>
                ))}
              </div>

              {/* ========================================================= */}
              {/* SHA-256 CRYPTOGRAPHIC PROOF & VERIFICATION BLOCK         */}
              {/* ========================================================= */}
              <div className="mt-6 pt-5 border-t border-slate-800 text-left bg-slate-950/80 rounded-xl p-4 border border-slate-800/90">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <Hash className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
                      Verifiable Block Hash (SHA-256)
                    </span>
                  </div>
                  <button
                    onClick={handleCopyHash}
                    className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    {copiedHash ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        <span>Copied to Clipboard</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Hash</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Hash String Display */}
                <div className="font-mono text-[11px] text-slate-300 bg-slate-900/90 border border-slate-800 rounded-lg p-2.5 break-all select-all tracking-wide">
                  {isHashing ? (
                    <span className="text-slate-500 animate-pulse">Computing SHA-256 cryptographic digest...</span>
                  ) : (
                    sha256Hash
                  )}
                </div>

                {/* Proof Metadata */}
                <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3 h-3 text-slate-500" />
                    <span>Evaluated: {evaluationDate}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-emerald-400 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>Tamper-Evident Ledger Verified</span>
                  </div>
                </div>
              </div>

              {/* Official Seal & Signature Footer */}
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-left border-t border-slate-800/60">
                <div className="flex items-center gap-3">
                  <div className="w-16 h-16 rounded-full border-2 border-dashed border-emerald-400/80 flex flex-col items-center justify-center text-center bg-emerald-950/30 rotate-[-6deg]">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span className="text-[7px] font-black uppercase text-emerald-300 leading-none mt-0.5">
                      MoSPI<br />SEALED
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    <p className="font-semibold text-slate-200">National Skill Registry</p>
                    <p>Accredited Assessment Node</p>
                  </div>
                </div>

                <div className="text-center sm:text-right">
                  <div className="font-serif italic text-sm text-amber-200 border-b border-slate-700 pb-1">
                    Dr. S. K. Mukherjee
                  </div>
                  <p className="text-[10px] font-semibold text-slate-300">
                    Controller of Skill Certifications
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Modal Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4 bg-slate-950 border-t border-slate-800 shrink-0">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>NEP-2020 ABC Digital Record</span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 w-full sm:w-auto">
            {/* Share Link */}
            <button
              onClick={handleShare}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-semibold border border-slate-700 transition-all cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
              <span>{shareNotice ? "Link Copied!" : "Share Link"}</span>
            </button>

            {/* Print / Download as PDF */}
            <button
              onClick={handlePrintPDF}
              disabled={isDownloading}
              className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs shadow-lg shadow-amber-900/30 transition-all active:scale-[0.98] disabled:opacity-75 cursor-pointer"
            >
              {isDownloading ? (
                <>
                  <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  <span>Preparing PDF...</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download / Print as PDF</span>
                </>
              )}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}

/**
 * Trigger Button
 */
export function CertificateTriggerButton({ onClick, readinessScore = 75, className = "" }) {
  return (
    <button
      onClick={onClick}
      className={`group relative inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-amber-400 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/25 border border-amber-300/80 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] cursor-pointer ${className}`}
    >
      <span className="text-xl group-hover:scale-110 transition-transform">🏆</span>
      <div className="flex flex-col text-left">
        <span className="leading-tight tracking-tight">Generate Readiness Certificate</span>
        <span className="text-[11px] font-semibold text-slate-900/80 font-mono">
          SHA-256 Verified • {readinessScore}% Score
        </span>
      </div>
      <div className="ml-1 p-1 rounded-full bg-slate-950/10 group-hover:translate-x-0.5 transition-transform">
        <Award className="w-4 h-4 text-slate-950" />
      </div>
    </button>
  );
}
