import React from "react";
import PageNameBanner from "@/app/Components/home/PageNameBanner";
import BreadCrumbs from "@/app/Components/home/BreadCrumbs";
import PamphletViewer from "@/app/Components/about/PamphletViewer";
import Banner from "@/public/images/companyBanner.svg";

export const metadata = {
  title: "Company Profile Pamphlet - Pure Pharmaceuticals",
  description:
    "View and download the official Pure Pharmaceuticals company profile pamphlet. Leading pharmaceutical manufacturer in KIZAD, Abu Dhabi, UAE.",
  robots: "index, follow",
  keywords: [
    "Pure Pharmaceuticals",
    "Pure Pharma company profile",
    "company profile pamphlet",
    "pharmaceutical manufacturer UAE",
    "KIZAD Abu Dhabi pharma",
  ],
  alternates: {
    canonical: "https://thepurepharma.com/company-profile",
  },
  openGraph: {
    title: "Company Profile Pamphlet - Pure Pharmaceuticals",
    description:
      "View and download the official Pure Pharmaceuticals company profile pamphlet.",
    url: "https://thepurepharma.com/company-profile",
    type: "website",
    siteName: "Pure Pharmaceuticals",
  },
  twitter: {
    site: "@thepurepharma",
    creator: "@thepurepharma",
    card: "summary_large_image",
    title: "Company Profile Pamphlet - Pure Pharmaceuticals",
    description:
      "View and download the official Pure Pharmaceuticals company profile pamphlet.",
  },
};

const CompanyProfilePamphletPage = () => {
  return (
    <>
      <PageNameBanner image={Banner} title="Company Profile" priority={true} />
      <BreadCrumbs name="Company Profile" />
      <main>
        <PamphletViewer />
      </main>
    </>
  );
};

export default CompanyProfilePamphletPage;
