import React from 'react';
import { 
  ArrowLeft, 
  FileText, 
  Download, 
  CheckCircle2, 
  AlertCircle, 
  ShieldCheck, 
  HelpCircle,
  PhoneCall
} from 'lucide-react';

export default function RequiredDocuments({ onBackToHome, onOpenConsultation }) {
  // Sample template downloader / alert handler
  const handleDownloadTemplate = (templateName) => {
    // Generate a simple sample text document download
    const content = `SPEARHEAD STUDY ABROAD - OFFICIAL TEMPLATE\n==========================================\nTemplate: ${templateName}\n\n[Date]\nTo: Embassy of the Republic of Turkiye / Anatolia Travel Services\n\nSubject: ${templateName}\n\nRespected Visa Officer,\n\nI am writing to formally confirm sponsorship and support for my child / ward for their higher education degree program in Turkey at their designated university.\n\nAll tuition, boarding, living, and health insurance expenses for the duration of the degree will be fully sponsored.\n\nSincerely,\n[Full Name of Parent / Sponsor]\n[CNIC / Passport Number]\n[Contact Number & Email]\n[Signature & Date]`;
    
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${templateName.replace(/\s+/g, '_')}_Format.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-white text-[#0F1E36]">
      
      {/* ─── 1. TOP HERO BANNER (MATCHES CHECKUNI STYLE) ─── */}
      <section className="relative w-full h-[280px] sm:h-[340px] lg:h-[380px] overflow-hidden flex items-end pb-8 sm:pb-12 px-6 sm:px-12 lg:px-24">
        {/* Background Image: Students outdoors on campus */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2000&auto=format&fit=crop')`
          }}
        />

        {/* Soft Cyan-Blue Vignette Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0066FF]/70 via-[#0066FF]/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />

        {/* Hero Title pinned bottom left */}
        <div className="relative z-10 max-w-2xl">
          <button
            onClick={onBackToHome}
            className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/90 hover:bg-white text-xs font-bold text-[#0F1E36] backdrop-blur-sm transition cursor-pointer shadow-xs"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </button>
          
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#0F1E36] tracking-tight">
            Required Documents
          </h1>
        </div>
      </section>

      {/* ─── 2. MAIN DOCUMENT CONTENT CONTAINER ─── */}
      <section className="py-12 sm:py-16 px-6 sm:px-12 lg:px-24 max-w-5xl mx-auto space-y-16">
        
        {/* ============================================================== */}
        {/* SECTION 1: VISA PROCESS STAGE                                  */}
        {/* ============================================================== */}
        <div>
          {/* Centered Heading */}
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-bold text-[#0066FF] text-center mb-8">
            Visa Process Stage
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Form & Pen Image Card */}
            <div className="md:col-span-5">
              <div className="rounded-2xl overflow-hidden shadow-xl border border-slate-200/80 bg-slate-50 group">
                <img 
                  src="https://images.unsplash.com/photo-1450133064473-71024230f91b?q=80&w=1000&auto=format&fit=crop" 
                  alt="Turkish Visa Application Documentation" 
                  className="w-full h-64 sm:h-72 object-cover object-center group-hover:scale-105 transition duration-300"
                />
              </div>
            </div>

            {/* Right Column: Stage Description */}
            <div className="md:col-span-7 space-y-4 text-slate-700 text-sm sm:text-[15px] leading-relaxed">
              <p>
                As we move forward to the Visa stage, it is crucial to ensure that we handle the Visa application with utmost care. Your cooperation in providing the necessary documents is vital to a smooth process. Here's what you need to do:
              </p>

              <ul className="space-y-3 pl-4">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>
                    <strong>Document Submission Options:</strong> After gathering all your documents, you have two easy options for submission:
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>
                    <strong>Visa Application Form:</strong> Rest assured, the Visa Application Form will be completed by Anatolia Travel Services. Once you have all the required documents and Visa fee, visit them, and they will assist you in filling out the form and submitting your application.
                  </span>
                </li>
              </ul>

              <p className="pt-2 font-medium text-slate-900">
                For your convenience, below is the list of documents you will need for the Visa process:
              </p>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 2: TURKISH EDUCATIONAL / STUDENT VISA                  */}
        {/* ============================================================== */}
        <div className="pt-4 border-t border-slate-100">
          {/* Centered Heading */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0066FF] text-center mb-8">
            Turkish Educational / Student Visa
          </h2>

          <div className="bg-slate-50/60 rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-xs">
            <ul className="space-y-3.5 text-slate-800 text-sm sm:text-[15px]">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <span>Passport Validity up to 1 year</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <span>Photos (5*5 Biometric with white background)</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <div>
                  <span>Signed father request letter </span>
                  <button 
                    onClick={() => handleDownloadTemplate('Father Request Letter')}
                    className="text-[#0066FF] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    (Download Format)
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <div>
                  <span>Signed cover letter by student </span>
                  <button 
                    onClick={() => handleDownloadTemplate('Student Cover Letter')}
                    className="text-[#0066FF] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    (Download Format)
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <div>
                  <span>Signed Parents affidavit, if any other sponsor must be blood relative </span>
                  <button 
                    onClick={() => handleDownloadTemplate('Parents Affidavit of Sponsorship')}
                    className="text-[#0066FF] font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    (Download Format)
                  </button>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <span>University Official Acceptance Letter</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <span>University Initial Deposit Receipt</span>
              </li>

              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                <span>
                  Parent's/Blood Relative Bank Statement & Account Maintenance certificate for the last 3 months (Bank statement validity is for 1 week so please get it issued when you are ready to submit the visa)
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* ============================================================== */}
        {/* SECTION 3: IMPORTANT REMINDER                                  */}
        {/* ============================================================== */}
        <div className="pt-4 border-t border-slate-100">
          {/* Centered Heading */}
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-[#0066FF] text-center mb-6">
            Important Reminder
          </h2>

          <div className="space-y-6">
            <p className="text-slate-700 text-sm sm:text-[15px] leading-relaxed text-center max-w-4xl mx-auto">
              Before proceeding with your studies, it's essential to ensure that your bank account holds sufficient funds to cover your tuition and accommodation expenses for the first year. It is advisable that the required amount has been consistently maintained in your account over the past three months. This financial preparation will contribute to a smooth and successful academic journey.
            </p>

            <div className="bg-slate-50/60 rounded-2xl p-6 sm:p-8 border border-slate-200/60 shadow-xs">
              <ul className="space-y-3.5 text-slate-800 text-sm sm:text-[15px]">
                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Employment Letter (with salary slips for the last 3 months)/Business Letterhead</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Annual Tax Returns (Better to have)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>NTN (Better to have)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Family Registration Certificate (FRC)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Photocopies and originals of all educational documents (Show original to Anatolia Travel Service & give them copies ONLY)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Previous passport copies (visa of all countries and their entry-exit stamps)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Polio Certificate</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>
                    Travel insurance (As per the directives of the Embassy/Consulates of the Republic of Turkiye, travel insurance can only be made from Anatolia Travel Services. No external Insurance will be accepted)
                  </span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Flight reservation (Can be made from Anatolia Travel Services. No need to purchase a ticket at this point)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Hotel reservation/Confirmation of university accommodation (Can be made from Anatolia Travel Services)</span>
                </li>

                <li className="flex items-start gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-800 mt-2 shrink-0" />
                  <span>Visa Application Form (Will be filled by Anatolia Travel Services)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* FOOTNOTES & CONTACT CALLOUT                                   */}
        {/* ============================================================== */}
        <div className="pt-6 border-t border-slate-200/80 space-y-3 text-slate-600 text-sm">
          <p className="font-semibold text-slate-800">
            *The average visa processing time is 1 Month so please file the visa application accordingly.
          </p>
          <p className="font-semibold text-slate-800">
            *Visa Fee is approx. Rs. 48,000/- it changes on sometime due dollar fluctuation and is to be paid at Anatolia Travel Service
          </p>
          <p className="pt-2 text-slate-700">
            Feel free to reach out if you have any questions or need further assistance. Let's ensure a successful Visa application together!
          </p>

          <div className="pt-6 flex flex-col sm:flex-row items-center gap-4">
            <button
              onClick={onOpenConsultation}
              className="px-8 py-3.5 rounded-xl bg-[#0066FF] hover:bg-[#0052cc] text-white font-bold text-sm tracking-wide uppercase shadow-md shadow-blue-500/20 transition cursor-pointer flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4" />
              <span>Book Visa File Review</span>
            </button>

            <button
              onClick={onBackToHome}
              className="px-6 py-3.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-slate-50 transition cursor-pointer"
            >
              Back to Home
            </button>
          </div>
        </div>

      </section>
    </div>
  );
}