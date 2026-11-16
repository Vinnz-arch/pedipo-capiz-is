import React, { useEffect, useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { InquiryService, type InquiryData } from "@/services/InquiryService";
import { LoadingState } from "@/components/ui/LoadingState";
import { DocumentViewerModal } from "@/components/documents/DocumentViewerModal";
import { 
  MessageSquare, 
  Clock, 
  AlertCircle, 
  HelpCircle, 
  FolderOpen,
  ChevronRight,
  MapPin,
  Search,
  CheckCircle2,
  Building2,
  Calendar,
  FileCheck2,
  Sparkles,
  ChevronDown,
  Check,
  ShieldCheck,
  XCircle,
  X,
  Eye
} from "lucide-react";

export const InquiriesSection: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [inquiries, setInquiries] = useState<InquiryData[]>([]);
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"ALL" | "ACTIVE" | "COMPLETED">("ALL");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [viewingDoc, setViewingDoc] = useState<{
    title: string;
    file_name: string;
    file_path: string;
    file_type?: string;
  } | null>(null);

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const res = await InquiryService.getAll();
      if (res.inquiries) {
        setInquiries(res.inquiries);
        if (res.inquiries.length > 0) {
          const targetId = searchParams.get("id") || searchParams.get("inquiry_id");
          const matched = targetId
            ? res.inquiries.find((i) => String(i.id) === String(targetId))
            : null;
          setSelectedInquiry(matched || res.inquiries[0]);
        }
      }
    } catch (error) {
      console.error("Failed to load user inquiries:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, []);

  useEffect(() => {
    const targetId = searchParams.get("id") || searchParams.get("inquiry_id");
    if (targetId && inquiries.length > 0) {
      const matched = inquiries.find((i) => String(i.id) === String(targetId));
      if (matched) {
        setSelectedInquiry(matched);
      }
    }
  }, [searchParams, inquiries]);

  const handleSelectInquiry = (inq: InquiryData) => {
    setSelectedInquiry(inq);
    const newParams = new URLSearchParams(searchParams);
    newParams.set("id", String(inq.id));
    setSearchParams(newParams, { replace: true });
    // Smooth scroll to top inquiry tracker
    const trackerEl = document.getElementById("inquiry-live-tracker");
    if (trackerEl) {
      trackerEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Pending":
      case "Submitted":
        return {
          bg: "bg-amber-50 text-amber-700 border-amber-200/80",
          dot: "bg-amber-500",
          label: "Submitted"
        };
      case "Under Review":
        return {
          bg: "bg-blue-50 text-blue-700 border-blue-200/80",
          dot: "bg-blue-500",
          label: "Under Review"
        };
      case "Endorsed":
        return {
          bg: "bg-indigo-50 text-indigo-700 border-indigo-200/80",
          dot: "bg-indigo-500",
          label: "Endorsed to ISD"
        };
      case "Assistance Identified":
        return {
          bg: "bg-teal-50 text-teal-700 border-teal-200/80",
          dot: "bg-teal-500",
          label: "Assistance Identified"
        };
      case "Processing":
        return {
          bg: "bg-purple-50 text-purple-700 border-purple-200/80",
          dot: "bg-purple-500",
          label: "Action Plan in Progress"
        };
      case "Approved":
      case "Responded":
      case "Completed":
        return {
          bg: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
          dot: "bg-emerald-500",
          label: "Completed"
        };
      case "Rejected":
        return {
          bg: "bg-rose-50 text-rose-700 border-rose-200/80",
          dot: "bg-rose-500",
          label: "Declined"
        };
      default:
        return {
          bg: "bg-slate-100 text-slate-700 border-slate-200",
          dot: "bg-slate-400",
          label: status
        };
    }
  };

  const getRequestNumber = (item: InquiryData) => {
    const date = item.created_at ? new Date(item.created_at) : new Date();
    const year = date.getFullYear();
    const paddedId = String(item.id).padStart(3, "0");
    return `#IPS-${year}-${paddedId}`;
  };

  // 6-step Citizen's Charter for Investment Inquiries
  const steps = [
    {
      num: 1,
      title: "Submit & Verify",
      shortTitle: "Verification",
      description: "Verification of documents & official stamp received.",
      statusKey: "Submitted",
      time: "5 mins",
      officer: "Administrative Officer II",
    },
    {
      num: 2,
      title: "LEDIP Officer Review",
      shortTitle: "LEDIP Review",
      description: "Confer the request to the LEDIP Officer together with pertinent documents for review.",
      statusKey: "Under Review",
      time: "15 mins",
      officer: "Administrative Officer II",
    },
    {
      num: 3,
      title: "ISD Endorsement",
      shortTitle: "ISD Endorsement",
      description: "Endorse to the Investment Services Division for appropriate action.",
      statusKey: "Endorsed",
      time: "15 mins",
      officer: "LEDIP Officer",
    },
    {
      num: 4,
      title: "Assistance Identification",
      shortTitle: "Assistance",
      description: "Identify requirements: licenses, business partners, manpower, or land data.",
      statusKey: "Assistance Identified",
      time: "15 mins",
      officer: "Administrative Officer II",
    },
    {
      num: 5,
      title: "Action Plan",
      shortTitle: "Action Plan",
      description: "Execute actions & assemble project facilitation datasets.",
      statusKey: "Processing",
      time: "Turnaround varies by request scope",
      officer: "Administrative Officer II",
    },
    {
      num: 6,
      title: "Completion",
      shortTitle: "Completion",
      description: "Inform requester with official provincial action & response notes.",
      statusKey: "Completed",
      time: "5 mins",
      officer: "Administrative Officer II",
    },
  ];

  const getActiveStepIndex = (status: string) => {
    switch (status) {
      case "Submitted":
      case "Pending":
        return 0;
      case "Under Review":
        return 1;
      case "Endorsed":
        return 2;
      case "Assistance Identified":
        return 3;
      case "Processing":
        return 4;
      case "Completed":
      case "Responded":
      case "Approved":
        return 5;
      case "Rejected":
        return 1;
      default:
        return 0;
    }
  };

  // Filtered inquiries list
  const filteredInquiries = useMemo(() => {
    return inquiries.filter((inq) => {
      const matchesSearch = 
        (inq.opportunity?.project_name || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        (inq.subject || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
        getRequestNumber(inq).toLowerCase().includes(searchQuery.toLowerCase());

      if (!matchesSearch) return false;

      const isResolved = ["Completed", "Responded", "Approved", "Rejected"].includes(inq.status);
      if (statusFilter === "ACTIVE") return !isResolved;
      if (statusFilter === "COMPLETED") return isResolved;
      return true;
    });
  }, [inquiries, searchQuery, statusFilter]);

  // Statistics calculation
  const totalCount = inquiries.length;
  const completedCount = inquiries.filter((i) => ["Completed", "Responded", "Approved"].includes(i.status)).length;
  const declinedCount = inquiries.filter((i) => i.status === "Rejected").length;
  const resolvedCount = completedCount + declinedCount;
  const activeCount = Math.max(0, totalCount - resolvedCount);

  const faqs = [
    {
      q: "What is the next step after submitting an inquiry?",
      a: "Your inquiry goes into active review under the LEDIP Citizens Charter. A BDD officer will verify the authenticity of your Letter of Intent (LOI) and gather feasibility studies, land inventories, or municipal datasets relevant to your target project."
    },
    {
      q: "How long does an inquiry review take?",
      a: "Standard investment inquiries are processed within 1 to 3 business days. Complex requests involving multi-agency coordination or custom land-use zoning checks may require inter-agency coordination. You will receive real-time updates directly on this portal."
    },
    {
      q: "Can I submit supplementary documents after submission?",
      a: "If the examining officer requests further credentials, you can provide updated files by replying to the official note or contacting the Provincial Economic Development and Investment Promotion Office directly."
    }
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Metric Highlights Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center shrink-0">
            <MessageSquare className="w-6 h-6 text-[#002B66]" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Total Inquiries</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-black text-slate-900">{totalCount}</span>
              <span className="text-xs font-semibold text-slate-400">logged</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-100 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">In Progress</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-black text-amber-600">{activeCount}</span>
              <span className="text-xs font-semibold text-slate-400">under review</span>
            </div>
          </div>
        </div>

        <div className="bg-white border border-slate-200/70 rounded-2xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-100 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Resolved & Closed</p>
            <div className="flex items-baseline gap-2 mt-0.5">
              <span className="text-2xl font-black text-emerald-600">{resolvedCount}</span>
              <span className="text-xs font-semibold text-slate-400">
                {declinedCount > 0 ? `${completedCount} done · ${declinedCount} declined` : "completed"}
              </span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#002B66] to-[#0A3D82] text-white rounded-2xl p-4 shadow-xs flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-xs border border-white/20 flex items-center justify-center shrink-0">
            <Sparkles className="w-6 h-6 text-amber-300" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200">Charter Standard</p>
            <div className="flex items-baseline gap-1.5 mt-0.5">
              <span className="text-base font-extrabold text-white">1–3 Days</span>
              <span className="text-[11px] font-medium text-blue-200">guaranteed SLA</span>
            </div>
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 1: LIVE INQUIRY STATUS TRACKER (HORIZONTAL 6 STEPS)   */}
      {/* ------------------------------------------------------------- */}
      <div id="inquiry-live-tracker">
        {selectedInquiry ? (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-xs space-y-6">
            {/* Top Bar: Target Opportunity Info & Status */}
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-slate-100">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-[#002B66] text-white font-mono font-bold text-xs shadow-xs">
                    {getRequestNumber(selectedInquiry)}
                  </span>
                  {(() => {
                    const statusInfo = getStatusBadge(selectedInquiry.status);
                    return (
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wide border ${statusInfo.bg}`}>
                        <span className={`w-2 h-2 rounded-full ${statusInfo.dot}`} />
                        <span>{statusInfo.label}</span>
                      </span>
                    );
                  })()}
                  {selectedInquiry.opportunity?.location && (
                    <span className="text-xs text-slate-500 font-semibold flex items-center gap-1 bg-slate-100 px-2.5 py-0.5 rounded-lg">
                      <MapPin className="w-3.5 h-3.5 text-slate-400" />
                      {selectedInquiry.opportunity.location}
                    </span>
                  )}
                </div>

                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  {selectedInquiry.opportunity?.project_name || "General Investment Inquiry"}
                </h2>

                {selectedInquiry.subject && (
                  <p className="text-xs text-slate-600 font-medium">
                    <strong className="text-slate-800">Subject:</strong> {selectedInquiry.subject}
                  </p>
                )}
              </div>

              <div className="flex items-center gap-3 text-xs text-slate-500 self-start lg:self-center shrink-0">
                <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200/80 px-3.5 py-2 rounded-xl">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  <span>Submitted {new Date(selectedInquiry.created_at || "").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                </div>
              </div>
            </div>

            {/* HORIZONTAL STEPPER TRACK */}
            {(() => {
              const isDeclined = selectedInquiry.status === "Rejected";
              const isFullyDone = ["Approved", "Responded", "Completed"].includes(selectedInquiry.status);
              const activeIdx = getActiveStepIndex(selectedInquiry.status);
              const progressPercent = isDeclined 
                ? 33 
                : isFullyDone 
                ? 100 
                : Math.round((activeIdx / (steps.length - 1)) * 100);
              const currentStep = steps[activeIdx];

              return (
                <div className="space-y-6">
                  {/* Stepper Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#002B66]" />
                        <span>Citizen's Charter Processing Progress</span>
                      </h3>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        6-step official investment review workflow under the Capiz LEDIP & ISD Charter
                      </p>
                    </div>

                    {isDeclined ? (
                      <span className="text-xs font-black text-rose-700 bg-rose-50 px-3 py-1 rounded-full border border-rose-200 flex items-center gap-1.5">
                        <XCircle className="w-3.5 h-3.5 text-rose-600" />
                        <span>Review Concluded • Declined</span>
                      </span>
                    ) : isFullyDone ? (
                      <span className="text-xs font-black text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        100% Completed
                      </span>
                    ) : (
                      <span className="text-xs font-black text-[#002B66] bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
                        Milestone {activeIdx + 1} of {steps.length} ({progressPercent}%)
                      </span>
                    )}
                  </div>

                  {/* Horizontal Stepper Component */}
                  <div className="py-2 overflow-x-auto scrollbar-none">
                    <div className="min-w-[680px] relative px-4">
                      {/* Background Track Line */}
                      <div className="absolute top-5 left-8 right-8 h-1 bg-slate-200 -translate-y-1/2 z-0" />
                      {/* Active Progress Line */}
                      <div 
                        className={`absolute top-5 left-8 h-1 transition-all duration-500 z-0 ${
                          isDeclined ? "bg-rose-400" : "bg-emerald-500"
                        }`}
                        style={{ 
                          width: isFullyDone 
                            ? "calc(100% - 4rem)" 
                            : isDeclined
                              ? "calc(20% * (100% - 4rem) / 100)"
                              : `calc(${progressPercent}% * (100% - 4rem) / 100)` 
                        }}
                      />

                      {/* 6 Step Nodes Horizontally */}
                      <div className="grid grid-cols-6 gap-2 relative z-10">
                        {steps.map((step, idx) => {
                          const isCompleted = isDeclined 
                            ? idx === 0 
                            : (idx < activeIdx || (isFullyDone && idx === 5));
                          const isRejectedStep = isDeclined && idx === 1;
                          const isActive = !isDeclined && idx === activeIdx && !isFullyDone;

                          return (
                            <div key={step.num} className="flex flex-col items-center text-center">
                              {/* Step Circle */}
                              <div className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all mb-2.5 ${
                                isRejectedStep
                                  ? "bg-rose-600 border-rose-600 text-white shadow-md ring-4 ring-rose-100"
                                  : isCompleted
                                    ? "bg-emerald-500 border-emerald-500 text-white shadow-xs"
                                    : isActive
                                      ? "bg-[#002B66] border-[#002B66] text-white ring-4 ring-blue-100 shadow-md scale-105"
                                      : "bg-white border-slate-300 text-slate-300"
                              }`}>
                                {isRejectedStep ? (
                                  <X className="w-5 h-5 stroke-[2.5]" />
                                ) : isCompleted ? (
                                  <Check className="w-5 h-5 stroke-[2.5]" />
                                ) : (
                                  <span className="text-xs font-black">{step.num}</span>
                                )}
                              </div>

                              {/* Title */}
                              <p className={`text-xs font-bold leading-tight line-clamp-1 ${
                                isRejectedStep
                                  ? "text-rose-700"
                                  : isActive 
                                    ? "text-[#002B66]" 
                                    : isCompleted 
                                      ? "text-slate-800" 
                                      : "text-slate-400"
                              }`}>
                                {step.title}
                              </p>

                              {/* Status Subtext */}
                              <div className="mt-1">
                                {isRejectedStep ? (
                                  <span className="inline-block px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-extrabold text-[9px] uppercase tracking-wider">
                                    Declined
                                  </span>
                                ) : isCompleted ? (
                                  <span className="text-[10px] text-emerald-600 font-extrabold flex items-center justify-center gap-0.5">
                                    ✓ Verified
                                  </span>
                                ) : isActive ? (
                                  <span className="inline-block px-2 py-0.5 rounded-full bg-blue-100 text-[#002B66] font-extrabold text-[9px] uppercase tracking-wider">
                                    In Progress
                                  </span>
                                ) : (
                                  <span className="text-[10px] text-slate-400 font-medium">
                                    {isDeclined ? "Closed" : `Step ${step.num}`}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Active Milestone / Status Focus Banner */}
                  {isDeclined ? (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-rose-50/90 via-red-50/60 to-slate-50 border border-rose-200/90 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                          <XCircle className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-black text-rose-900 uppercase tracking-wider">
                              Administrative Review Concluded — Inquiry Declined
                            </span>
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-200/70 text-rose-800">
                              Closed
                            </span>
                          </div>
                          <p className="text-xs text-rose-700 font-medium leading-relaxed">
                            Following evaluation by the Provincial Economic Development and Investment Promotion Office (PEDIPO), this inquiry has been officially reviewed and marked as declined. Please check the resolution remarks below for details.
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs shrink-0 border-t md:border-t-0 md:border-l border-rose-200/80 pt-3 md:pt-0 md:pl-5">
                        <div>
                          <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider block">Evaluating Authority</span>
                          <span className="font-extrabold text-slate-800">Provincial LEDIP Officer</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-rose-500 font-bold uppercase tracking-wider block">Decision Status</span>
                          <span className="font-extrabold text-rose-700">Official Action Closed</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-blue-50/90 via-sky-50/60 to-slate-50 border border-blue-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#002B66] text-white flex items-center justify-center shrink-0 shadow-xs">
                          <Clock className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-xs font-black text-[#002B66] uppercase tracking-wider">
                              Current Stage: Step {currentStep.num} — {currentStep.title}
                            </span>
                            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              isFullyDone ? "bg-emerald-100 text-emerald-800" : "bg-blue-100 text-blue-800"
                            }`}>
                              {isFullyDone ? "Completed" : "Action Required"}
                            </span>
                          </div>
                          <p className="text-xs text-slate-600 font-medium leading-relaxed">
                            {currentStep.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-xs shrink-0 border-t md:border-t-0 md:border-l border-blue-200/80 pt-3 md:pt-0 md:pl-5">
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Responsible Unit</span>
                          <span className="font-extrabold text-slate-800">{currentStep.officer}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Standard Turnaround</span>
                          <span className="font-extrabold text-[#002B66]">{currentStep.time}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}

            {/* Official Provincial / LEDIP Notes (If Available) */}
            {selectedInquiry.admin_notes && (
              <div className={`p-4 rounded-2xl space-y-1.5 text-left shadow-2xs ${
                selectedInquiry.status === "Rejected"
                  ? "bg-rose-50/80 border border-rose-200/90"
                  : "bg-amber-50/70 border border-amber-200/90"
              }`}>
                <div className={`flex items-center gap-2 text-xs font-bold ${
                  selectedInquiry.status === "Rejected"
                    ? "text-rose-900"
                    : "text-amber-900"
                }`}>
                  <AlertCircle className={`w-4 h-4 shrink-0 ${
                    selectedInquiry.status === "Rejected"
                      ? "text-rose-600"
                      : "text-amber-600"
                  }`} />
                  <span>
                    {selectedInquiry.status === "Rejected"
                      ? "Reason for Decision / Officer Remarks:"
                      : "Official Division Review / Resolution Note:"}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-800 leading-relaxed pl-6">
                  "{selectedInquiry.admin_notes}"
                </p>
              </div>
            )}

            {/* Submitted Attachments Strip */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-100">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-[#002B66]" />
                <span className="text-xs font-black text-slate-800 uppercase tracking-wider">
                  Submitted Attachments
                </span>
                <span className="text-xs text-slate-400 font-medium">
                  ({(selectedInquiry.letter_of_intent ? 1 : 0) + (selectedInquiry.supporting_documents ? 1 : 0)} files)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {!selectedInquiry.letter_of_intent && !selectedInquiry.supporting_documents ? (
                  <span className="text-xs text-slate-400 italic">No supplementary attachments provided</span>
                ) : (
                  <>
                    {selectedInquiry.letter_of_intent && (
                      <button
                        type="button"
                        onClick={() => {
                          const ext = selectedInquiry.letter_of_intent?.split(".").pop()?.toLowerCase() || "pdf";
                          const safeName = (selectedInquiry.opportunity?.project_name || selectedInquiry.investor_name || "Investment_Inquiry").trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '_');
                          setViewingDoc({
                            title: "Letter of Intent (LOI)",
                            file_name: `Letter_of_Intent_${safeName}.${ext}`,
                            file_path: selectedInquiry.letter_of_intent!,
                            file_type: ext
                          });
                        }}
                        className="px-3.5 py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#002B66] border border-slate-200 hover:border-blue-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#002B66]" />
                        <span>View Letter of Intent (LOI)</span>
                      </button>
                    )}

                    {selectedInquiry.supporting_documents && (
                      <button
                        type="button"
                        onClick={() => {
                          const ext = selectedInquiry.supporting_documents?.split(".").pop()?.toLowerCase() || "pdf";
                          const safeName = (selectedInquiry.opportunity?.project_name || selectedInquiry.investor_name || "Investment_Inquiry").trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '_');
                          setViewingDoc({
                            title: "Supporting Portfolios & Profiles",
                            file_name: `Supporting_Portfolios_${safeName}.${ext}`,
                            file_path: selectedInquiry.supporting_documents!,
                            file_type: ext
                          });
                        }}
                        className="px-3.5 py-2 bg-slate-50 hover:bg-blue-50 text-slate-700 hover:text-[#002B66] border border-slate-200 hover:border-blue-200 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-2xs"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#002B66]" />
                        <span>View Supporting Portfolios</span>
                      </button>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200/80 rounded-3xl p-10 text-center space-y-3 shadow-xs">
            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center mx-auto text-slate-400">
              <FileCheck2 className="w-7 h-7" />
            </div>
            <h3 className="text-base font-extrabold text-slate-800">Select an Inquiry</h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto">
              Choose an inquiry from the dashboard list below to review its live timeline, responsible officers, and resolution notes.
            </p>
          </div>
        )}
      </div>

      {/* ------------------------------------------------------------- */}
      {/* SECTION 2: SUBMITTED INQUIRIES REGISTRY & CITIZEN'S CHARTER   */}
      {/* ------------------------------------------------------------- */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: All Submitted Inquiries (7 cols) */}
        <div className="lg:col-span-7 bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
          {/* Header + Filter Tabs */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">
                All Submitted Inquiries
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Select any inquiry to track its progress in the live tracker above
              </p>
            </div>

            {/* Filter Tabs */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setStatusFilter("ALL")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  statusFilter === "ALL" 
                    ? "bg-white text-[#002B66] shadow-xs" 
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                All ({totalCount})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("ACTIVE")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  statusFilter === "ACTIVE" 
                    ? "bg-white text-[#002B66] shadow-xs" 
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Active ({activeCount})
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter("COMPLETED")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  statusFilter === "COMPLETED" 
                    ? "bg-white text-[#002B66] shadow-xs" 
                    : "text-slate-500 hover:text-slate-900"
                }`}
              >
                Done ({resolvedCount})
              </button>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by project name, tracking code (#IPS-...), or subject..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-50 hover:bg-slate-100/70 focus:bg-white border border-slate-200 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 outline-none focus:ring-2 focus:ring-[#002B66]/15 focus:border-[#002B66] transition-all"
            />
          </div>

          {/* Inquiries Cards List */}
          {isLoading ? (
            <LoadingState message="Loading inquiry database..." className="py-16" />
          ) : filteredInquiries.length === 0 ? (
            <div className="py-12 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-center p-6 bg-slate-50/60">
              <div className="w-12 h-12 rounded-2xl bg-white shadow-xs flex items-center justify-center mb-2">
                <MessageSquare className="w-6 h-6 text-slate-400" />
              </div>
              <h4 className="text-sm font-extrabold text-slate-700">No Inquiries Found</h4>
              <p className="text-xs text-slate-500 mt-1 max-w-sm">
                {searchQuery 
                  ? "No submitted inquiries matched your search criteria. Try a different keyword." 
                  : "You haven't submitted any inquiries yet. Browse the Opportunities catalog to submit a Letter of Intent."}
              </p>
            </div>
          ) : (
            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {filteredInquiries.map((inq) => {
                const isSelected = selectedInquiry?.id === inq.id;
                const statusInfo = getStatusBadge(inq.status);

                return (
                  <div
                    key={inq.id}
                    onClick={() => handleSelectInquiry(inq)}
                    className={`group p-4 border rounded-2xl cursor-pointer transition-all duration-200 text-left relative overflow-hidden ${
                      isSelected
                        ? "bg-blue-50/60 border-[#002B66] shadow-sm ring-2 ring-[#002B66]/20"
                        : "bg-white border-slate-200/90 hover:border-slate-300 hover:bg-slate-50/60"
                    }`}
                  >
                    {/* Selected Left Bar */}
                    {isSelected && (
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-[#002B66] rounded-r-full" />
                    )}

                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-1.5 min-w-0 flex-1">
                        {/* Reference Code & Status Pill */}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-black text-[#002B66] tracking-wide font-mono">
                            {getRequestNumber(inq)}
                          </span>
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold tracking-wide border ${statusInfo.bg}`}>
                            <span className={`w-1.5 h-1.5 rounded-full ${statusInfo.dot}`} />
                            <span>{statusInfo.label}</span>
                          </span>
                          {inq.opportunity?.location && (
                            <span className="text-[10px] text-slate-500 font-semibold flex items-center gap-0.5">
                              <MapPin className="w-3 h-3 text-slate-400" />
                              {inq.opportunity.location}
                            </span>
                          )}
                        </div>

                        {/* Title */}
                        <h4 className="text-sm font-extrabold text-slate-900 group-hover:text-[#002B66] transition-colors truncate">
                          {inq.opportunity?.project_name || "General Investment Inquiry"}
                        </h4>

                        {/* Subject Snippet */}
                        <p className="text-xs text-slate-500 line-clamp-1 font-medium">
                          {inq.subject || inq.message || "No subject specified"}
                        </p>

                        {/* Date & Note indicator */}
                        <div className="flex items-center gap-3 text-[11px] text-slate-400 font-medium pt-1">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5 text-slate-400" />
                            <span>{new Date(inq.created_at || "").toLocaleDateString()}</span>
                          </span>
                          {inq.admin_notes && (
                            <span className="inline-flex items-center gap-1 text-blue-600 font-bold">
                              <AlertCircle className="w-3 h-3" />
                              <span>Officer note available</span>
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center self-center shrink-0 pl-2">
                        <div className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1 transition-all ${
                          isSelected ? "bg-[#002B66] text-white" : "bg-slate-100 text-slate-600 group-hover:bg-slate-200"
                        }`}>
                          <span>Track</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Column: Citizen's Charter FAQs & Assistance (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* FAQ Accordion */}
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#002B66]">
                <HelpCircle className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900">Citizens Charter FAQs</h4>
                <p className="text-[11px] text-slate-500">Guidelines for Investment Promotion Services (IPS)</p>
              </div>
            </div>

            <div className="space-y-2.5">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={idx}
                    className="border border-slate-200/70 rounded-2xl overflow-hidden transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="w-full p-3.5 flex items-center justify-between text-left gap-3 bg-slate-50/50 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      <span className="text-xs font-extrabold text-slate-800">
                        {faq.q}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-200 shrink-0 ${isOpen ? "rotate-180 text-[#002B66]" : ""}`} />
                    </button>
                    {isOpen && (
                      <div className="p-3.5 pt-1 text-xs font-medium text-slate-600 leading-relaxed bg-white border-t border-slate-100">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Contact & Assistance Card */}
          <div className="bg-gradient-to-br from-slate-900 to-[#002B66] text-white rounded-3xl p-6 shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-amber-300" />
              <h4 className="text-sm font-extrabold text-white">Need Further Assistance?</h4>
            </div>
            <p className="text-xs text-blue-100/90 leading-relaxed font-medium">
              For direct inquiries regarding Provincial Investment Incentives, land titling, or multi-agency clearances, connect directly with our officers.
            </p>
            <div className="pt-2 border-t border-white/10 space-y-1.5 text-xs text-blue-200">
              <div className="flex items-center gap-2">
                <Building2 className="w-3.5 h-3.5 text-blue-300" />
                <span>PEDIPO Office, Provincial Capitol, Roxas City, Capiz</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-blue-300" />
                <span>Monday – Friday, 8:00 AM – 5:00 PM (PST)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Document Viewer Modal */}
      {viewingDoc && (
        <DocumentViewerModal
          document={viewingDoc}
          onClose={() => setViewingDoc(null)}
        />
      )}
    </div>
  );
};

export default InquiriesSection;