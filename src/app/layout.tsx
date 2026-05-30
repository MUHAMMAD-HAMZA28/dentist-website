import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ahmad Dental Clinic | Best Dental Clinic in Samanabad, Lahore",
  description: "Ahmad Dental Clinic provides premium dental implants, teeth whitening, root canal treatment, braces, and cosmetic dentistry in Samanabad, Lahore. Open till 11:30 PM. Call 0333 4121500.",
  keywords: [
    "Ahmad Dental Clinic", 
    "Dentist Samanabad Lahore", 
    "Dental Clinic Lahore", 
    "Teeth Whitening Lahore", 
    "Dental Implants Lahore", 
    "Root Canal Samanabad", 
    "Braces Samanabad Lahore",
    "Dentist Samanabad",
    "Dr. Ahmad Dentist"
  ],
  openGraph: {
    title: "Ahmad Dental Clinic | Best Dental Clinic in Samanabad, Lahore",
    description: "Premium dental care services including Implants, Whitening, Root Canal & Orthodontics in Samanabad, Lahore.",
    type: "website",
    locale: "en_US",
    url: "https://ahmaddentalclinic.pk", // Mock URL
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
