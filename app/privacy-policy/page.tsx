'use client';

import Head from 'next/head';
import Link from 'next/link';

export default function PrivacyPolicy() {
  return (
    <>
      <Head>
        <title>Privacy Policy - BGK Handy Services</title>
        <meta name="description" content="Privacy Policy for BGK Handy Services. Learn how we collect, use, and protect your personal information." />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-amber-400 hover:text-amber-300 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">Privacy Policy</h1>
            <p className="text-gray-400">Last Updated: May 18, 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-slate-800 rounded-lg p-8 text-gray-200 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">Introduction</h2>
              <p>
                BGK Handy Services ("Company," "we," "us," "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website app.bgkhandyservices.com (the "Site") and use our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">1. Information We Collect</h2>
              <p className="mb-4">We may collect information about you in various ways:</p>
              
              <h3 className="text-xl font-semibold text-amber-300 mb-3">A. Information You Provide:</h3>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Contact Information:</strong> Name, email address, phone number, address</li>
                <li><strong>Service Request Details:</strong> Property information, service type, preferred dates/times</li>
                <li><strong>Payment Information:</strong> Credit card details, billing address (processed securely by third parties)</li>
                <li><strong>Account Information:</strong> Username, password, account preferences</li>
                <li><strong>Communications:</strong> Messages, feedback, reviews, testimonials</li>
              </ul>

              <h3 className="text-xl font-semibold text-amber-300 mb-3">B. Information Collected Automatically:</h3>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Browser Information:</strong> IP address, browser type, operating system, referring URL</li>
                <li><strong>Usage Data:</strong> Pages visited, time spent, actions taken on the Site</li>
                <li><strong>Device Information:</strong> Device type, mobile network information</li>
                <li><strong>Cookies & Similar Technologies:</strong> Session identifiers, tracking pixels, local storage</li>
              </ul>

              <h3 className="text-xl font-semibold text-amber-300 mb-3">C. Third-Party Information:</h3>
              <ul className="list-disc list-inside space-y-2">
                <li>Information from payment processors</li>
                <li>Analytics providers (Google Analytics)</li>
                <li>Social media platforms (if you connect your account)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">2. How We Use Your Information</h2>
              <p className="mb-4">We use the collected information for:</p>
              <ul className="list-disc list-inside space-y-2">
                <li>Processing service requests and appointments</li>
                <li>Sending invoices, receipts, and service confirmations</li>
                <li>Providing customer support and responding to inquiries</li>
                <li>Improving Site functionality and user experience</li>
                <li>Personalizing content and recommendations</li>
                <li>Marketing and promotional communications (with your consent)</li>
                <li>Analyzing Site performance and user behavior</li>
                <li>Preventing fraud and ensuring Site security</li>
                <li>Complying with legal obligations</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">3. Information Sharing and Disclosure</h2>
              <p className="mb-4">We do NOT sell your personal information. We may share information:</p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Service Providers:</strong> With contractors, technicians, and employees to fulfill service requests</li>
                <li><strong>Payment Processors:</strong> With secure payment providers to process transactions</li>
                <li><strong>Legal Requirements:</strong> When required by law or court order</li>
                <li><strong>Safety:</strong> To protect against fraud, security threats, or illegal activities</li>
                <li><strong>Business Transfers:</strong> In case of merger, acquisition, or asset sale</li>
                <li><strong>Third-Party Services:</strong> With Google Analytics, email marketing providers (with your consent)</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">4. Data Security</h2>
              <p className="mb-4">
                We implement industry-standard security measures to protect your information:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>SSL/TLS encryption for data transmission</li>
                <li>Secure password storage with hashing</li>
                <li>Regular security audits and updates</li>
                <li>Limited access to sensitive information</li>
                <li>Firewalls and intrusion detection systems</li>
              </ul>
              <p className="mt-4 text-sm">
                <strong>Note:</strong> While we use encryption and security measures, no method is 100% secure. We cannot guarantee absolute security of your information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">5. Cookies and Tracking Technologies</h2>
              <p className="mb-4">
                Our Site uses cookies and similar technologies:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li><strong>Essential Cookies:</strong> Required for Site functionality and security</li>
                <li><strong>Analytics Cookies:</strong> Track user behavior and Site performance (Google Analytics)</li>
                <li><strong>Marketing Cookies:</strong> Enable personalized advertising and retargeting</li>
                <li><strong>Preference Cookies:</strong> Remember your choices and settings</li>
              </ul>
              <p>
                Most browsers allow you to refuse cookies or alert you when cookies are being sent. You can disable cookies in your browser settings, though this may affect Site functionality.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">6. Third-Party Links</h2>
              <p>
                Our Site may contain links to third-party websites. We are not responsible for their privacy practices. We encourage you to review their privacy policies before providing personal information.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">7. Your Privacy Rights (CCPA - California Residents)</h2>
              <p className="mb-4">
                If you are a California resident, you have the following rights under the California Consumer Privacy Act (CCPA):
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>Right to Know:</strong> Request what personal information we collect and how it's used</li>
                <li><strong>Right to Delete:</strong> Request deletion of personal information we've collected</li>
                <li><strong>Right to Opt-Out:</strong> Opt out of the sale or sharing of personal information</li>
                <li><strong>Right to Non-Discrimination:</strong> We will not discriminate against you for exercising CCPA rights</li>
                <li><strong>Right to Correct:</strong> Request correction of inaccurate personal information</li>
              </ul>
              <p className="mt-4">
                To exercise these rights, contact us at (567) 284-8733 or info@bgkhandyservices.com with your request and valid identification.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">8. Data Retention</h2>
              <p className="mb-4">
                We retain your personal information for as long as necessary to:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Provide our services to you</li>
                <li>Fulfill contractual obligations</li>
                <li>Comply with legal requirements (typically 3-7 years for financial/tax records)</li>
                <li>Resolve disputes and enforce agreements</li>
              </ul>
              <p className="mt-4">
                After this period, we securely delete or anonymize your information. You may request deletion at any time, subject to legal requirements.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">9. Children's Privacy</h2>
              <p>
                Our Site and services are not directed to children under 13. We do not knowingly collect personal information from children under 13. If we discover we have collected such information, we will delete it immediately. If you believe we've collected information from a child under 13, contact us at (567) 284-8733.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">10. Marketing Communications</h2>
              <p className="mb-4">
                We may send promotional emails about services, special offers, or updates. You can manage your preferences:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Click "Unsubscribe" in any email we send</li>
                <li>Update preferences in your account settings</li>
                <li>Contact us at info@bgkhandyservices.com</li>
              </ul>
              <p className="mt-4">
                <strong>Note:</strong> Even if you unsubscribe from marketing, we will still send transactional emails (service confirmations, invoices, etc.).
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">11. International Users</h2>
              <p>
                Our Site is based in the United States. If you access it from outside the US, your information may be transferred to, stored in, and processed in the United States. By using our Site, you consent to this transfer and processing.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">12. Do Not Track</h2>
              <p>
                Some browsers include a "Do Not Track" feature. Our Site does not currently respond to Do Not Track signals. However, you can manage tracking through browser settings and our cookie preferences.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">13. Policy Updates</h2>
              <p>
                We may update this Privacy Policy periodically. Changes are effective immediately upon posting. We will notify you of significant changes by email or prominent Site notice. Your continued use constitutes acceptance of the updated policy.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">14. Contact Us</h2>
              <p className="mb-4">
                For questions, concerns, or requests regarding this Privacy Policy or our privacy practices:
              </p>
              <div className="bg-slate-700 p-4 rounded-lg">
                <p className="font-semibold">BGK Handy Services</p>
                <p>📞 Phone: <a href="tel:+15672848733" className="text-amber-400 hover:text-amber-300">(567) 284-8733</a></p>
                <p>📧 Email: <a href="mailto:info@bgkhandyservices.com" className="text-amber-400 hover:text-amber-300">info@bgkhandyservices.com</a></p>
                <p>📍 Address: Lima, Ohio 45801, USA</p>
                <p className="text-sm mt-2">💬 WhatsApp: <a href="https://wa.me/15672848733" className="text-amber-400 hover:text-amber-300">Contact us on WhatsApp</a></p>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">15. Additional Rights</h2>
              <p className="mb-4">
                Depending on your location, you may have additional privacy rights:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li><strong>EU/GDPR:</strong> Right to access, correct, delete, and data portability</li>
                <li><strong>Virginia (VCDPA):</strong> Consumer privacy rights similar to CCPA</li>
                <li><strong>Colorado (CPA):</strong> Consumer access and deletion rights</li>
              </ul>
            </section>

            <div className="border-t border-slate-700 pt-8 text-center">
              <p className="text-sm text-gray-400 mb-4">
                © 2026 BGK Handy Services. All rights reserved.
              </p>
              <Link href="/terms-and-conditions" className="text-amber-400 hover:text-amber-300">
                View Terms & Conditions →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
