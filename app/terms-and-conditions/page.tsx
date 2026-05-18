'use client';

import Head from 'next/head';
import Link from 'next/link';

export default function TermsAndConditions() {
  return (
    <>
      <Head>
        <title>Terms & Conditions - BGK Handy Services</title>
        <meta name="description" content="Terms & Conditions for BGK Handy Services. Review our service terms and user agreement." />
      </Head>

      <div className="min-h-screen bg-gradient-to-b from-slate-950 to-slate-900">
        {/* Header */}
        <div className="bg-slate-900 border-b border-slate-800 py-8">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <Link href="/" className="text-amber-400 hover:text-amber-300 mb-4 inline-block">
              ← Back to Home
            </Link>
            <h1 className="text-4xl font-bold text-white mb-2">Terms & Conditions</h1>
            <p className="text-gray-400">Last Updated: May 18, 2026</p>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="bg-slate-800 rounded-lg p-8 text-gray-200 space-y-8">
            
            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">1. Agreement to Terms</h2>
              <p>
                These Terms & Conditions ("Terms") constitute a legally binding agreement between you ("User," "you," or "your") and BGK Handy Services ("Company," "we," "us," or "our"). By accessing and using app.bgkhandyservices.com (the "Site") and our services, you agree to be bound by all terms and conditions herein. If you do not agree to these Terms, do not use the Site or our services.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">2. Use License</h2>
              <p className="mb-4">
                Subject to these Terms, we grant you a limited, non-exclusive, non-transferable, revocable license to use the Site and services for lawful purposes only. You agree not to:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Violate any applicable laws or regulations</li>
                <li>Infringe upon intellectual property rights</li>
                <li>Harass, abuse, threaten, or defame others</li>
                <li>Transmit viruses, malware, or harmful code</li>
                <li>Engage in unauthorized access or hacking</li>
                <li>Reverse engineer or decompile our Site</li>
                <li>Scrape or automatically collect data</li>
                <li>Use automated tools without permission</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">3. User Accounts</h2>
              <p className="mb-4">
                If you create an account on our Site:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>You are responsible for maintaining account confidentiality</li>
                <li>You are responsible for all activities under your account</li>
                <li>You must provide accurate, current information</li>
                <li>You must notify us of unauthorized access immediately</li>
                <li>You may not use someone else's account without permission</li>
                <li>We reserve the right to suspend or terminate accounts at our discretion</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">4. Service Booking and Scheduling</h2>
              <p className="mb-4">When you request our services:</p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>You provide accurate property information and access details</li>
                <li>You are responsible for providing necessary access to the property</li>
                <li>You acknowledge hazards or special conditions affecting service</li>
                <li>Appointments are confirmed subject to availability</li>
                <li>We reserve the right to reschedule due to emergencies or unforeseen circumstances</li>
              </ul>
              <p>
                <strong>Cancellation Policy:</strong> Cancellations must be made at least 24 hours in advance to avoid cancellation fees. Emergency services may have different terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">5. Pricing and Payment</h2>
              <p className="mb-4">
                Service pricing is provided in quotes and estimates. Payment terms include:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Payment is due upon completion of services unless otherwise agreed</li>
                <li>We accept major credit cards, checks, and other payment methods</li>
                <li>Prices are subject to change without notice</li>
                <li>Additional charges may apply for emergency services or scope changes</li>
                <li>Travel fees may apply for service locations outside our standard area</li>
                <li>Failed payment attempts may result in service suspension</li>
              </ul>
              <p>
                All prices are in U.S. dollars. Sales tax, if applicable, will be added to your invoice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">6. Service Delivery and Workmanship</h2>
              <p className="mb-4">
                We warrant that all work will be performed in a professional and workmanlike manner by licensed and insured technicians. However:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>We are not responsible for property damage caused by pre-existing conditions</li>
                <li>Hidden structural issues discovered during work may require additional charges</li>
                <li>Material warranties are limited to manufacturer terms</li>
                <li>We do not assume responsibility for issues caused by non-performance of maintenance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">7. Limitation of Liability</h2>
              <p className="mb-4">
                TO THE MAXIMUM EXTENT PERMITTED BY LAW:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>We are not liable for indirect, incidental, consequential, special, or punitive damages</li>
                <li>Our total liability shall not exceed the amount paid for services in the past 12 months</li>
                <li>We are not liable for third-party actions or damages beyond our control</li>
                <li>We are not liable for service interruptions due to circumstances beyond our control</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">8. Disclaimer of Warranties</h2>
              <p>
                OUR SITE AND SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND. WE DISCLAIM ALL EXPRESS AND IMPLIED WARRANTIES, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE UNINTERRUPTED OR ERROR-FREE.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">9. Indemnification</h2>
              <p>
                You agree to indemnify, defend, and hold harmless BGK Handy Services, its officers, directors, employees, and agents from any claims, damages, losses, or expenses (including legal fees) arising from: (a) your use of the Site or services, (b) your violation of these Terms, (c) your violation of any law or third-party rights, or (d) any content you provide or transmit.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">10. Intellectual Property Rights</h2>
              <p className="mb-4">
                All content on the Site, including text, graphics, logos, images, and software, is the exclusive property of BGK Handy Services or its licensors and is protected by copyright and other intellectual property laws. You may not:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>Reproduce or distribute content without permission</li>
                <li>Modify or create derivative works</li>
                <li>Remove copyright or proprietary notices</li>
                <li>Use content for commercial purposes without authorization</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">11. Third-Party Links and Content</h2>
              <p>
                Our Site may contain links to third-party websites and services. We are not responsible for the content, accuracy, or practices of these external sites. Links do not constitute endorsement. Use third-party sites at your own risk.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">12. User-Generated Content</h2>
              <p className="mb-4">
                If you submit reviews, testimonials, or other content:
              </p>
              <ul className="list-disc list-inside space-y-2">
                <li>You grant us a perpetual, worldwide, royalty-free license to use this content</li>
                <li>You warrant that you own or have rights to the content</li>
                <li>You agree that content is not defamatory, obscene, or illegal</li>
                <li>We may modify or remove content at our discretion</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">13. Termination</h2>
              <p>
                We may terminate or suspend your account and access to the Site and services immediately, without notice or liability, for any reason including violation of these Terms. Upon termination, your right to use the Site ceases immediately.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">14. Modifications to Terms</h2>
              <p>
                We may modify these Terms at any time. Changes are effective immediately upon posting. Your continued use of the Site constitutes acceptance of modified Terms. We recommend reviewing these Terms periodically.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">15. Governing Law and Jurisdiction</h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the State of Ohio, without regard to conflicts of law principles. You agree to submit to the exclusive jurisdiction of the courts located in Allen County, Ohio.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">16. Dispute Resolution</h2>
              <p className="mb-4">
                Before initiating any legal action, we encourage you to contact us to resolve disputes informally. If we cannot reach a resolution:
              </p>
              <ul className="list-disc list-inside space-y-2 mb-4">
                <li>Disputes may be subject to binding arbitration</li>
                <li>You agree to arbitrate disputes before filing in court</li>
                <li>Arbitration shall be conducted in Allen County, Ohio</li>
                <li>Class actions and jury trials are waived</li>
              </ul>
              <p>
                This arbitration clause does not apply to claims for injunctive relief or intellectual property infringement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">17. Severability</h2>
              <p>
                If any provision of these Terms is found invalid or unenforceable, such provision shall be severed, and remaining provisions shall continue in full force and effect.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">18. Entire Agreement</h2>
              <p>
                These Terms, along with our Privacy Policy, constitute the entire agreement between you and BGK Handy Services regarding the Site and services. These Terms supersede all prior agreements and understandings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-amber-400 mb-4">19. Contact Information</h2>
              <p className="mb-4">
                For questions regarding these Terms & Conditions, please contact us:
              </p>
              <div className="bg-slate-700 p-4 rounded-lg">
                <p className="font-semibold">BGK Handy Services</p>
                <p>📞 Phone: <a href="tel:+15672848733" className="text-amber-400 hover:text-amber-300">(567) 284-8733</a></p>
                <p>📧 Email: <a href="mailto:info@bgkhandyservices.com" className="text-amber-400 hover:text-amber-300">info@bgkhandyservices.com</a></p>
                <p>📍 Location: Lima, Ohio 45801</p>
                <p className="text-sm mt-2">💬 WhatsApp: <a href="https://wa.me/15672848733" className="text-amber-400 hover:text-amber-300">Contact us on WhatsApp</a></p>
              </div>
            </section>

            <div className="border-t border-slate-700 pt-8 text-center">
              <p className="text-sm text-gray-400 mb-4">
                © 2026 BGK Handy Services. All rights reserved.
              </p>
              <Link href="/privacy-policy" className="text-amber-400 hover:text-amber-300">
                View Privacy Policy →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
