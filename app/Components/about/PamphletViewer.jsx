"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import {
  FaDownload,
  FaExternalLinkAlt,
  FaShareAlt,
  FaCheck,
  FaFilePdf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaArrowRight,
} from "react-icons/fa";

/**
 * PAMPHLET CONFIGURATION
 * ---------------------------------------------------------------------------
 * When the official Company Profile pamphlet is ready:
 *
 * Option A — PDF pamphlet (Recommended):
 *   1. Replace `public/documents/company-profile-pamphlet.pdf` with your real
 *      PDF file (keeping the exact same filename).
 *   2. Change `isPlaceholder` below from `true` to `false`.
 *
 * Option B — Image pamphlet (e.g., front & back JPG/PNG/WebP pages):
 *   1. Put your pamphlet image(s) inside `public/documents/`.
 *   2. Change `type` to `"images"`.
 *   3. Add each image path to `imagePages` below.
 *   4. Change `isPlaceholder` below from `true` to `false`.
 */
const PAMPHLET_CONFIG = {
  type: "pdf", // "pdf" | "images"
  pdfUrl: "/documents/company-profile-pamphlet.pdf",
  downloadFileName: "Pure-Pharmaceuticals-Company-Profile.pdf",
  imagePages: [
    // { src: "/documents/pamphlet-page-1.jpg", alt: "Pure Pharmaceuticals Company Profile - Page 1" },
    // { src: "/documents/pamphlet-page-2.jpg", alt: "Pure Pharmaceuticals Company Profile - Page 2" },
  ],
  isPlaceholder: true,
};

const PamphletViewer = () => {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const shareUrl =
      typeof window !== "undefined"
        ? window.location.href
        : "https://thepurepharma.com/company-profile";

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: "Pure Pharmaceuticals - Company Profile",
          text: "View the official Pure Pharmaceuticals company profile pamphlet.",
          url: shareUrl,
        });
        return;
      } catch {
        // User cancelled or native share unavailable; fall back to clipboard
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch {
        // Ignore clipboard errors in restricted contexts
      }
    }
  };

  const isPdf = PAMPHLET_CONFIG.type === "pdf";

  return (
    <div className="2xl:max-w-[1440px] 2xl:mx-auto 2xl:px-40 xl:px-[90px] lg:px-[40px] px-5">
      <div className="mt-8 md:mt-14">
        {/* Header & Primary Action Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6"
        >
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-secondary text-primary text-xs font-semibold font-primary tracking-wide uppercase">
              Digital Brochure
            </span>
            <h2 className="mt-3 text-primary text-2xl sm:text-[32px] font-normal font-arial leading-tight">
              Company Profile Pamphlet
            </h2>
            <p className="mt-2 text-sm sm:text-base font-secondary text-neutral-light-gray max-w-2xl">
              Pure Pharmaceutical Manufacturing L.L.C — Explore our facilities,
              quality standards, therapeutic portfolio, and regional reach from
              Abu Dhabi, UAE.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isPdf && (
              <>
                <a
                  href={PAMPHLET_CONFIG.pdfUrl}
                  download={PAMPHLET_CONFIG.downloadFileName}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg bg-primary text-white text-sm sm:text-base font-medium font-primary hover:bg-pgreen transition-colors shadow-sm"
                >
                  <FaDownload className="text-sm" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={PAMPHLET_CONFIG.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3 rounded-lg border border-primary text-primary text-sm sm:text-base font-medium font-primary hover:bg-secondary transition-colors"
                >
                  <FaExternalLinkAlt className="text-xs" />
                  <span>Open Full Screen</span>
                </a>
              </>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-neutral-300 text-neutral-gray text-sm sm:text-base font-medium font-primary hover:border-primary hover:text-primary transition-colors"
              aria-label="Share company profile link"
            >
              {copied ? (
                <>
                  <FaCheck className="text-xs text-primary" />
                  <span className="text-primary">Link Copied</span>
                </>
              ) : (
                <>
                  <FaShareAlt className="text-xs" />
                  <span>Share</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Temporary Placeholder Banner (automatically hidden when isPlaceholder is false) */}
        {PAMPHLET_CONFIG.isPlaceholder && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 px-4 py-3 text-amber-900"
          >
            <FaInfoCircle className="mt-0.5 shrink-0 text-amber-600" />
            <p className="text-sm font-secondary leading-relaxed">
              <strong className="font-semibold">Preview Placeholder:</strong>{" "}
              You are currently viewing a temporary sample pamphlet. The
              official Pure Pharmaceuticals company profile pamphlet will be
              uploaded to this link shortly.
            </p>
          </motion.div>
        )}

        {/* Mobile Tip for PDF Viewing */}
        {isPdf && (
          <div className="mt-4 md:hidden rounded-lg bg-secondary/70 border border-primary/15 px-4 py-2.5 text-xs font-secondary text-primary">
            Tip: For the smoothest pinch-to-zoom reading on mobile, tap{" "}
            <strong className="font-semibold">Open Full Screen</strong> or{" "}
            <strong className="font-semibold">Download PDF</strong> above.
          </div>
        )}

        {/* Pamphlet Display Container */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 rounded-xl border border-neutral-200 bg-white shadow-sm overflow-hidden"
        >
          {/* Viewer Top Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-[#F5F9F7] border-b border-neutral-200">
            <div className="flex items-center gap-2.5">
              <FaFilePdf className="text-primary text-lg shrink-0" />
              <span className="text-sm sm:text-base font-medium font-primary text-neutral-dark-gray">
                Pure Pharmaceuticals — Company Profile
              </span>
              <span className="hidden sm:inline-block px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-semibold font-primary uppercase">
                {isPdf ? "PDF" : "Brochure"}
              </span>
            </div>

            {isPdf && (
              <div className="flex items-center gap-4 text-xs sm:text-sm font-primary">
                <a
                  href={PAMPHLET_CONFIG.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <span>New Tab</span>
                  <FaExternalLinkAlt className="text-[11px]" />
                </a>
                <a
                  href={PAMPHLET_CONFIG.pdfUrl}
                  download={PAMPHLET_CONFIG.downloadFileName}
                  className="text-primary hover:underline inline-flex items-center gap-1.5"
                >
                  <span>Download</span>
                  <FaDownload className="text-[11px]" />
                </a>
              </div>
            )}
          </div>

          {/* Document Body */}
          {isPdf ? (
            <div className="w-full bg-[#f4f6f5]">
              <object
                data={`${PAMPHLET_CONFIG.pdfUrl}#view=FitH`}
                type="application/pdf"
                className="w-full h-[520px] sm:h-[700px] lg:h-[860px] block"
                aria-label="Pure Pharmaceuticals Company Profile Pamphlet PDF"
              >
                {/* Fallback for browsers that do not render inline PDFs */}
                <div className="flex flex-col items-center justify-center text-center px-6 py-16 bg-secondary/40">
                  <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
                    <FaFilePdf className="text-3xl" />
                  </div>
                  <h3 className="text-xl font-arial text-primary">
                    View Company Profile Pamphlet
                  </h3>
                  <p className="mt-2 max-w-md text-sm font-secondary text-neutral-light-gray">
                    Your browser does not display embedded PDFs inline. Use the
                    buttons below to open or download the pamphlet directly.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={PAMPHLET_CONFIG.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-primary text-white text-sm font-medium font-primary hover:bg-pgreen transition-colors"
                    >
                      <FaExternalLinkAlt className="text-xs" />
                      <span>Open Pamphlet</span>
                    </a>
                    <a
                      href={PAMPHLET_CONFIG.pdfUrl}
                      download={PAMPHLET_CONFIG.downloadFileName}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-primary text-primary text-sm font-medium font-primary hover:bg-white transition-colors"
                    >
                      <FaDownload className="text-xs" />
                      <span>Download PDF</span>
                    </a>
                  </div>
                </div>
              </object>
            </div>
          ) : (
            <div className="p-4 sm:p-8 bg-[#f4f6f5] flex flex-col items-center gap-6">
              {PAMPHLET_CONFIG.imagePages.map((page, index) => (
                <a
                  key={index}
                  href={page.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full max-w-4xl rounded-lg overflow-hidden shadow-md bg-white"
                >
                  <img
                    src={page.src}
                    alt={page.alt}
                    className="w-full h-auto block"
                  />
                </a>
              ))}
            </div>
          )}
        </motion.div>

        {/* Quick Contact & Explore Strip for QR Visitors */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mt-12 rounded-xl bg-secondary/70 border border-primary/15 p-6 sm:p-8"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b border-primary/15">
            <div>
              <h3 className="text-primary text-xl sm:text-2xl font-normal font-arial">
                Connect with Pure Pharmaceuticals
              </h3>
              <p className="mt-1 text-sm font-secondary text-neutral-light-gray">
                Need more information about our products, exports, or
                manufacturing capabilities?
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/category"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-primary text-white text-sm font-medium font-primary hover:bg-pgreen transition-colors"
              >
                <span>Our Products</span>
                <FaArrowRight className="text-xs" />
              </Link>
              <Link
                href="/about/company"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-primary/30 text-primary text-sm font-medium font-primary hover:bg-primary hover:text-white transition-colors"
              >
                <span>About Us</span>
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-primary/30 text-primary text-sm font-medium font-primary hover:bg-primary hover:text-white transition-colors"
              >
                <span>Contact Us</span>
              </Link>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5 text-sm font-secondary text-light-black">
            <a
              href="tel:+97125067345"
              className="flex items-start gap-3 hover:text-primary transition-colors"
            >
              <span className="mt-0.5 w-9 h-9 rounded-lg bg-white text-primary flex items-center justify-center shrink-0 shadow-sm">
                <FaPhoneAlt className="text-sm" />
              </span>
              <div>
                <div className="font-semibold text-primary">Phone</div>
                <div className="mt-0.5">+971 2 506 7345</div>
              </div>
            </a>

            <a
              href="mailto:info@thepurepharma.com"
              className="flex items-start gap-3 hover:text-primary transition-colors"
            >
              <span className="mt-0.5 w-9 h-9 rounded-lg bg-white text-primary flex items-center justify-center shrink-0 shadow-sm">
                <FaEnvelope className="text-sm" />
              </span>
              <div>
                <div className="font-semibold text-primary">Email</div>
                <div className="mt-0.5">info@thepurepharma.com</div>
              </div>
            </a>

            <div className="flex items-start gap-3">
              <span className="mt-0.5 w-9 h-9 rounded-lg bg-white text-primary flex items-center justify-center shrink-0 shadow-sm">
                <FaMapMarkerAlt className="text-sm" />
              </span>
              <div>
                <div className="font-semibold text-primary">Facility</div>
                <div className="mt-0.5">
                  KIZAD (KHIA 8-18), Abu Dhabi - 133685, UAE
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default PamphletViewer;
