import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
    variable: "--font-geist-sans",
    subsets: ["latin"],
});

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

/**
 * 👉 CHANGE THESE VALUES WHEN NEEDED
 */
const SITE_NAME = "BE Opportunity Showcase";
const SITE_URL = "https://yourdomain.com"; // <-- change to your real domain
const TITLE =
    "BE Opportunity Showcase — AI Trading Tools, Education & Smart Execution";
const DESCRIPTION =
    "Professional trading education and AI-powered tools designed to help you trade with structure, clarity, and consistency — not emotion. Affiliate created showcase.";

/**
 * ✅ Use ONE image everywhere (favicon + social previews)
 * Place this file in /public/sgm_logo.png
 */
const BRAND_IMAGE = "/sgm_logo.png";

export const metadata = {
    title: TITLE,
    description: DESCRIPTION,

    applicationName: SITE_NAME,

    icons: {
        // Modern browsers
        icon: [{ url: BRAND_IMAGE, type: "image/png" }],
        // iOS home screen icon
        apple: [{ url: BRAND_IMAGE }],
        // Optional: if you want to explicitly define a shortcut icon too
        shortcut: [{ url: BRAND_IMAGE, type: "image/png" }],
    },

    openGraph: {
        type: "website",
        locale: "en_US",
        url: SITE_URL,
        siteName: SITE_NAME,
        title: TITLE,
        description: DESCRIPTION,
        images: [
            {
                url: `${SITE_URL}${BRAND_IMAGE}`,
                width: 1200,
                height: 630,
                alt: TITLE,
            },
        ],
    },

    twitter: {
        card: "summary_large_image",
        title: TITLE,
        description: DESCRIPTION,
        images: [`${SITE_URL}${BRAND_IMAGE}`],
    },

    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body
                className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#060909] text-white`}
            >
                {children}
            </body>
        </html>
    );
}
