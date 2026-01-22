export function TermsPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-emerald-600 to-blue-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl mb-4">Terms & Conditions</h1>
          <p className="text-emerald-50">Last Updated: January 20, 2026</p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-emerald max-w-none">
            <p className="text-lg text-gray-700 mb-8">
              Please read these terms and conditions carefully before using SafeGuard Pest Control services. By engaging our services, you acknowledge that you have read, understood, and agree to be bound by these terms.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">1. Service Agreement</h2>
            <p className="text-gray-700 mb-4">
              By scheduling and accepting pest control services from SafeGuard Pest Control, you enter into a binding service agreement. Our services are provided in accordance with industry standards and applicable state and federal regulations.
            </p>
            <p className="text-gray-700 mb-4">
              We reserve the right to refuse service in situations where we determine that treatment would be unsafe, ineffective, or inconsistent with our professional standards.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">2. Service Limitations</h2>
            <h3 className="text-xl font-semibold mb-3 mt-6">2.1 Treatment Scope</h3>
            <p className="text-gray-700 mb-4">
              Our pest control treatments are designed to manage and reduce pest populations using industry-standard methods. While we guarantee professional service and use proven techniques, we cannot guarantee the complete elimination of all pests in all circumstances due to factors beyond our control, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Structural issues that allow pest entry</li>
              <li>Sanitation or maintenance conditions</li>
              <li>Introduction of pests from adjacent properties</li>
              <li>Weather conditions affecting treatment efficacy</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">2.2 Customer Cooperation</h3>
            <p className="text-gray-700 mb-4">
              Effective pest control requires customer cooperation. You agree to:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Provide clear access to all areas requiring treatment</li>
              <li>Follow all pre-treatment and post-treatment instructions</li>
              <li>Notify us of any pets, children, or individuals with sensitivities</li>
              <li>Maintain reasonable sanitation and housekeeping standards</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">3. Payment Terms</h2>
            <h3 className="text-xl font-semibold mb-3 mt-6">3.1 Pricing and Fees</h3>
            <p className="text-gray-700 mb-4">
              Service fees are quoted in advance and are based on property size, pest type, severity of infestation, and treatment method required. All prices are subject to change with 30 days notice for recurring service agreements.
            </p>
            <p className="text-gray-700 mb-4">
              Payment is due at the time of service unless other arrangements have been made in writing. We accept cash, check, and major credit cards.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.2 Late Payments</h3>
            <p className="text-gray-700 mb-4">
              Accounts not paid within 30 days may be subject to a late fee of 1.5% per month (18% annually) or the maximum rate permitted by law, whichever is less. Seriously delinquent accounts may be turned over to a collection agency.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">3.3 Recurring Service Plans</h3>
            <p className="text-gray-700 mb-4">
              For customers enrolled in recurring service plans, payment will be processed automatically using the payment method on file before each scheduled service. You will receive notification at least 7 days prior to each billing.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">4. Warranty and Guarantees</h2>
            <h3 className="text-xl font-semibold mb-3 mt-6">4.1 Service Guarantee</h3>
            <p className="text-gray-700 mb-4">
              We guarantee our work between scheduled services. If target pests return between regular treatments, we will re-treat at no additional charge. This guarantee is contingent upon:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Customer compliance with all treatment instructions</li>
              <li>Maintenance of a current service agreement</li>
              <li>Notification within 7 days of pest activity</li>
              <li>Access to the property for re-treatment</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">4.2 Warranty Exclusions</h3>
            <p className="text-gray-700 mb-4">
              Our guarantee does not cover:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Pests introduced after treatment from external sources</li>
              <li>Properties where recommended repairs or modifications were not completed</li>
              <li>Situations where customer failed to follow preparation or follow-up instructions</li>
              <li>Services canceled or lapsed for more than 30 days</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">5. Liability and Disclaimers</h2>
            <h3 className="text-xl font-semibold mb-3 mt-6">5.1 Limitation of Liability</h3>
            <p className="text-gray-700 mb-4">
              SafeGuard Pest Control maintains comprehensive liability insurance and follows all safety protocols. Our total liability for any claim arising from our services shall not exceed the amount paid for the specific service that gave rise to the claim.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">5.2 Property Damage</h3>
            <p className="text-gray-700 mb-4">
              We take every precaution to protect your property. Any damage directly caused by our services will be remedied at our expense, provided you notify us within 48 hours of the service date. We are not responsible for:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Pre-existing damage or conditions</li>
              <li>Damage resulting from necessary treatment procedures (such as drilling for termite treatment)</li>
              <li>Indirect or consequential damages</li>
              <li>Damage to items not properly prepared per our instructions</li>
            </ul>

            <h3 className="text-xl font-semibold mb-3 mt-6">5.3 Health and Safety</h3>
            <p className="text-gray-700 mb-4">
              We use EPA-approved products and follow label directions precisely. While our treatments are designed to be safe when used properly, you must inform us of:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Anyone with chemical sensitivities or allergies</li>
              <li>Pregnant women or nursing mothers</li>
              <li>Presence of pets, especially birds, fish, and reptiles</li>
              <li>Any medical conditions that may affect tolerance to treatments</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">6. Cancellation Policy</h2>
            <h3 className="text-xl font-semibold mb-3 mt-6">6.1 Service Cancellations</h3>
            <p className="text-gray-700 mb-4">
              We understand that schedules change. You may cancel or reschedule any service with at least 24 hours notice without penalty. Cancellations with less than 24 hours notice may be subject to a $50 cancellation fee.
            </p>

            <h3 className="text-xl font-semibold mb-3 mt-6">6.2 Contract Termination</h3>
            <p className="text-gray-700 mb-4">
              For recurring service agreements:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Annual contracts may be canceled after the first year with 30 days written notice</li>
              <li>Month-to-month agreements may be canceled with 15 days written notice</li>
              <li>No refunds will be issued for services already rendered</li>
              <li>Early termination of annual contracts may result in adjusted pricing for services received</li>
            </ul>

            <h2 className="text-2xl font-semibold mb-4 mt-8">7. Compliance with Laws</h2>
            <p className="text-gray-700 mb-4">
              SafeGuard Pest Control operates in full compliance with all applicable federal, state, and local laws and regulations, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>EPA regulations for pesticide use and application</li>
              <li>State licensing requirements for pest control operators</li>
              <li>OSHA workplace safety standards</li>
              <li>Consumer protection laws</li>
            </ul>
            <p className="text-gray-700 mb-4">
              All technicians are properly licensed and trained. Material Safety Data Sheets (MSDS) for all products used are available upon request.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">8. Privacy and Data Use</h2>
            <p className="text-gray-700 mb-4">
              We collect and maintain information necessary to provide our services, including:
            </p>
            <ul className="list-disc pl-6 text-gray-700 mb-4 space-y-2">
              <li>Contact information (name, address, phone, email)</li>
              <li>Service history and treatment records</li>
              <li>Payment information</li>
              <li>Property characteristics relevant to pest control</li>
            </ul>
            <p className="text-gray-700 mb-4">
              This information is kept confidential and used solely for service provision, billing, and communication with you. We do not sell or share your personal information with third parties except as required by law or necessary to provide services.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">9. Dispute Resolution</h2>
            <p className="text-gray-700 mb-4">
              We strive for complete customer satisfaction. If you have any concerns about our services, please contact us immediately. We commit to working with you in good faith to resolve any issues.
            </p>
            <p className="text-gray-700 mb-4">
              In the event a dispute cannot be resolved through direct communication, both parties agree to attempt mediation before pursuing litigation. Any legal action must be brought in the jurisdiction where services were provided.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">10. Modifications to Terms</h2>
            <p className="text-gray-700 mb-4">
              SafeGuard Pest Control reserves the right to modify these terms and conditions at any time. Significant changes will be communicated to active customers via email or mail at least 30 days before taking effect. Continued use of our services after such notice constitutes acceptance of modified terms.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">11. Severability</h2>
            <p className="text-gray-700 mb-4">
              If any provision of these terms is found to be unenforceable or invalid, that provision shall be limited or eliminated to the minimum extent necessary so that these Terms shall otherwise remain in full force and effect.
            </p>

            <h2 className="text-2xl font-semibold mb-4 mt-8">12. Entire Agreement</h2>
            <p className="text-gray-700 mb-4">
              These terms, together with any service agreement or work order you sign, constitute the entire agreement between you and SafeGuard Pest Control regarding our services. Any prior agreements, oral or written, are superseded by these terms.
            </p>

            <div className="mt-12 p-6 bg-emerald-50 rounded-lg border border-emerald-200">
              <h3 className="font-semibold text-lg mb-3 text-emerald-900">Questions About Our Terms?</h3>
              <p className="text-gray-700 mb-4">
                If you have any questions about these terms and conditions, please don't hesitate to contact us:
              </p>
              <ul className="text-gray-700 space-y-2">
                <li><strong>Phone:</strong> (555) 123-4567</li>
                <li><strong>Email:</strong> info@safeguardpest.com</li>
                <li><strong>Address:</strong> 123 Main Street, Anytown, USA 12345</li>
              </ul>
            </div>

            <div className="mt-8 p-6 bg-gray-100 rounded-lg">
              <p className="text-sm text-gray-600">
                <strong>Note:</strong> This document is provided for informational purposes. SafeGuard Pest Control is a fictional company created for demonstration purposes. In a real business setting, terms and conditions should be reviewed by a qualified attorney to ensure compliance with all applicable laws and regulations in your jurisdiction.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
