import React, { useState } from 'react';
import { Check, Star, MapPin, Phone, Mail, Globe, Building2, Gift, Shield, Users, Award, Lock, CheckCircle, TrendingUp, User } from 'lucide-react';

interface FormData {
  businessName: string;
  businessAddress: string;
  phoneNumber: string;
  email: string;
  website: string;
  businessCategory: string;
  termsAccepted: boolean;
  privacyAccepted: boolean;
  marketingOptIn: boolean;
  dataProcessing: boolean;
  businessVerification: boolean;
}

function App() {
  const [formData, setFormData] = useState<FormData>({
    businessName: '',
    businessAddress: '',
    phoneNumber: '',
    email: '',
    website: '',
    businessCategory: '',
    termsAccepted: false,
    privacyAccepted: false,
    marketingOptIn: false,
    dataProcessing: false,
    businessVerification: false,
  });

  const [showTerms, setShowTerms] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Handle form submission here
  };

  const isFormValid = () => {
    const requiredFields = [
      formData.businessName,
      formData.businessAddress,
      formData.phoneNumber,
      formData.email
    ];
    const requiredCheckboxes = [
      formData.termsAccepted,
      formData.privacyAccepted,
      formData.dataProcessing,
      formData.marketingOptIn,
      formData.businessVerification
    ];
    
    return requiredFields.every(field => field.trim() !== '') && 
           requiredCheckboxes.every(checkbox => checkbox);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-white" style={{'--tw-gradient-to': '#efefef'}}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg flex items-center justify-center">
                <Star className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">ReviewHub</span>
            </div>
            <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white px-4 py-2 rounded-full">
              <Gift className="w-4 h-4" />
              <span className="font-semibold">25€ Kostenloses Werbe Guthaben!</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">

        <div className="text-center mb-8">
          <h1 className="text-4xl sm:text-3xl lg:text-4xl font-bold text-gray-900 mb-4 px-2">
            Erstelle jetzt dein 100% Kostenloses Profil & Wähle dann deinen Termin mit Phillip aus
          </h1>
          <p className="text-xl sm:text-lg lg:text-xl text-gray-600 mb-6 px-2">
            Mehr Reichweite. Mehr Sichtbarkeit. 0% Provision – mit FreelancerAdX.
          </p>
          <div className="p-4 sm:p-6 rounded-xl border border-blue-200 mx-2 sm:mx-0" style={{backgroundColor: '#e3f3ff'}}>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-3 mb-3">
              <Gift className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" style={{color: '#038ffe'}} />
              <span className="text-2xl sm:text-xl lg:text-2xl font-bold text-center" style={{color: '#058cf7'}}>25€ Kostenloses Willkommnes Guthaben!</span>
            </div>
            <p className="text-lg sm:text-base font-medium text-center" style={{color: '#038ffe'}}>Hi Klara, als danke schön das du FreelancerAdX beitreten möchtest schenken wir dir 25$ Kostenloses Willkommens Werbe Guthaben!</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
          <form onSubmit={handleSubmit} className="p-4 sm:p-6 lg:p-8 space-y-6">
            {/* Business Information Section */}
            <div className="space-y-6">
              <h3 className="text-xl sm:text-lg font-semibold text-gray-900 border-b border-gray-200 pb-2">
                Deine Information
              </h3>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="businessName" className="block text-base sm:text-sm font-medium text-gray-700 mb-2">
                    <User className="w-4 h-4 inline mr-1" />
                    Dein Vor- und Nachname *
                  </label>
                  <input
                    type="text"
                    id="businessName"
                    name="businessName"
                    value={formData.businessName}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-3 text-lg sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Gebe deinen Vor- und Nachnamen ein"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="businessCategory" className="block text-base sm:text-sm font-medium text-gray-700 mb-2">
                    <Building2 className="w-4 h-4 inline mr-1" />
                    Firmenname
                  </label>
                  <input
                    type="text"
                    id="businessCategory"
                    name="businessCategory"
                    value={formData.businessCategory}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-3 text-lg sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Gebe deinen Firmennamen ein"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="businessAddress" className="block text-base sm:text-sm font-medium text-gray-700 mb-2">
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Adresse *
                </label>
                <input
                  type="text"
                  id="businessAddress"
                  name="businessAddress"
                  value={formData.businessAddress}
                  onChange={handleInputChange}
                  className="w-full px-3 sm:px-4 py-3 sm:py-3 text-lg sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="Gebe deine vollständige Adresse ein"
                  required
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
                <div>
                  <label htmlFor="phoneNumber" className="block text-base sm:text-sm font-medium text-gray-700 mb-2">
                    <Mail className="w-4 h-4 inline mr-1" />
                    E-Mail Adresse *
                  </label>
                  <input
                    type="email"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-3 text-lg sm:text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="ihre@email.com"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-base sm:text-sm font-medium text-gray-700 mb-2">
                    <Lock className="w-4 h-4 inline mr-1" />
                    Passwort erstellt *
                  </label>
                  <input
                    type="password"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-3 sm:px-4 py-3 sm:py-3 text-lg sm:text-base border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="Erstelle dein Passwort"
                    required
                  />
                </div>
              </div>
            </div>

            {/* Legal Agreements Section */}
            <div className="space-y-6 border-t border-gray-200 pt-6">
              {/* Terms of Service Scroll Box */}
              <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4">
                <div className="h-48 sm:h-72 overflow-y-auto bg-white border border-gray-200 rounded p-3 sm:p-4 text-base sm:text-sm text-gray-700 leading-relaxed">
                  <div className="space-y-4">
                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">1. Acceptance of Terms</h5>
                      <p>
                        By accessing and using ReviewHub ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">2. Business Listing Requirements</h5>
                      <p>
                        You must provide accurate, current, and complete information about your business. You are responsible for maintaining the accuracy of your business information and updating it as necessary. False or misleading information may result in account suspension or termination.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">3. Review System</h5>
                      <p>
                        Our platform operates on authentic customer reviews. You agree not to solicit fake reviews, offer incentives for positive reviews, or attempt to manipulate the review system in any way. Violations may result in penalties including loss of advertising credits.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">4. Advertising Credits</h5>
                      <p>
                        The $100 welcome bonus in advertising credits is provided to new business accounts upon successful registration and verification. Credits expire 12 months from the date of issuance and cannot be transferred or exchanged for cash. Additional terms may apply to advertising services.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">5. Privacy and Data Usage</h5>
                      <p>
                        We collect and use your business information in accordance with our Privacy Policy. By using our services, you consent to the collection, use, and sharing of your information as described in our Privacy Policy.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">6. Account Responsibility</h5>
                      <p>
                        You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">7. Prohibited Activities</h5>
                      <p>
                        You may not use our platform for any unlawful purpose or to solicit others to perform unlawful acts. You may not violate any local, state, national, or international law or regulation.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">8. Limitation of Liability</h5>
                      <p>
                        ReviewHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">9. Termination</h5>
                      <p>
                        Either party may terminate this agreement at any time. Upon termination, your right to use the platform will cease immediately, and any unused advertising credits will be forfeited.
                      </p>
                    </div>

                    <div>
                      <h5 className="font-semibold text-gray-900 mb-1 sm:mb-2 text-base sm:text-sm">10. Changes to Terms</h5>
                      <p>
                        We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new terms on this page. Your continued use of the platform after such modifications constitutes acceptance of the updated terms.
                      </p>
                    </div>

                    <div className="text-xs text-gray-500 border-t border-gray-200 pt-2 sm:pt-3 mt-3 sm:mt-4">
                      Last updated: January 2025. For questions about these terms, please contact our support team.
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-2 sm:space-x-3">
                  <input
                    type="checkbox"
                    id="termsAccepted"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleInputChange}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 flex-shrink-0"
                    required
                  />
                  <label htmlFor="termsAccepted" className="text-gray-700 text-sm leading-tight">
                    Ich habe die Allgemeinen Geschäfts Bedingungen (AGB) und Abrechnung zur Kenntnis genommen und stimme ihnen zu. Ich bestätige, als Unternehmer im Sinne von §14 BGB zu handeln. *
                  </label>
                </div>

                <div className="flex items-start space-x-2 sm:space-x-3">
                  <input
                    type="checkbox"
                    id="privacyAccepted"
                    name="privacyAccepted"
                    checked={formData.privacyAccepted}
                    onChange={handleInputChange}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 flex-shrink-0"
                    required
                  />
                  <label htmlFor="privacyAccepted" className="text-gray-700 text-sm leading-tight">
                    Nach Abschluss erfolgt eine manuelle Prüfung. Zugang, Veröffentlichung und Abrechnung starten spätestens in 20 Werktagen. *
                  </label>
                </div>

                <div className="flex items-start space-x-2 sm:space-x-3">
                  <input
                    type="checkbox"
                    id="dataProcessing"
                    name="dataProcessing"
                    checked={formData.dataProcessing}
                    onChange={handleInputChange}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 flex-shrink-0"
                    required
                  />
                  <label htmlFor="dataProcessing" className="text-gray-700 text-sm leading-tight">
                    Ab Freischaltung meines Accounts starten Budgetverwaltung und Abrechnung auf Basis Interner Plan Service- Werbeeinblendungen. *
                  </label>
                </div>

                <div className="flex items-start space-x-2 sm:space-x-3">
                  <input
                    type="checkbox"
                    id="marketingOptIn"
                    name="marketingOptIn"
                    checked={formData.marketingOptIn}
                    onChange={handleInputChange}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 flex-shrink-0"
                    required
                  />
                  <label htmlFor="marketingOptIn" className="text-gray-700 text-sm leading-tight">
                    Ich akzeptiere, dass Interne Plan Service-Werbeeinblendung zum Preis von 0,19331 € netto pro Werbeeinblendung abgerechnet werden, sofern kein aktives Budget hinterlegt ist. *
                  </label>
                </div>

                <div className="flex items-start space-x-2 sm:space-x-3">
                  <input
                    type="checkbox"
                    id="businessVerification"
                    name="businessVerification"
                    checked={formData.businessVerification}
                    onChange={handleInputChange}
                    className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 border-2 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mt-0.5 flex-shrink-0"
                    required
                  />
                  <label htmlFor="businessVerification" className="text-gray-700 text-sm leading-tight">
                    Ich habe zur Kenntnis genommen und akzeptiere, dass Gym-Finden.de keine automatischen E-Mails senden wird. *
                  </label>
                </div>
              </div>
            </div>

              <div className="mt-4">
                <p className="text-sm text-gray-600 leading-relaxed ml-8 sm:ml-11" style={{fontSize: '14px', color: '#374151'}}>
                  Interne Plan Service-Werbeeinblendungen basieren auf internen System-Daten und dienen als Grundlage für die Abrechnung.
                </p>
              </div>

            {/* Trust Footer */}
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-3 sm:p-4 mb-6">
              <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 lg:space-x-6 text-base sm:text-sm text-gray-600">
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <Gift className="w-4 h-4" style={{color: '#038ffe'}} />
                  <span className="whitespace-nowrap">25€ Kostenloses Werbeguthaben</span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <CheckCircle className="w-4 h-4 text-blue-500" />
                  <span className="whitespace-nowrap">100% Kostenloses Profil</span>
                </div>
                <div className="flex items-center space-x-1 sm:space-x-2">
                  <TrendingUp className="w-4 h-4 text-purple-500" />
                  <span className="whitespace-nowrap">Reichweite garantiert</span>
                </div>
              </div>
            </div>
            {/* Submit Button */}
            <div className="border-t border-gray-200 pt-6">
              <button
                type="submit"
                disabled={!isFormValid()}
                className={`w-full px-6 rounded-lg text-white font-semibold text-lg transition-all ${
                  isFormValid()
                    ? 'shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    : 'bg-gray-400 cursor-not-allowed'
                }`}
                style={{ 
                  paddingTop: '1.2rem', 
                  paddingBottom: '1.2rem',
                  ...(isFormValid() ? {
                    background: 'linear-gradient(to right, #0cce37, #06c531)',
                  } : {})
                }}
              >
                {isFormValid() ? (
                  <span className="flex flex-col sm:flex-row items-center justify-center space-y-1 sm:space-y-0 sm:space-x-2">
                    <Shield className="w-5 h-5" />
                    <span className="text-sm sm:text-base lg:text-lg">Jetzt abschließen & direkt Termin mit Phillip wählen</span>
                  </span>
                ) : (
                  <span className="text-base sm:text-base lg:text-lg">Bitte akzeptiere allen Bedingungen (Checkboxen)</span>
                )}
              </button>
              <p className="text-center text-base sm:text-sm text-gray-500 mt-3 px-2">
                🔒 Sichere Registrierung • 25€ Kostenloses Werbeguthaben • 0% Provision und keine Abos
              </p>
            </div>
          </form>
        </div>

        {/* Additional Trust Section */}
        <div className="mt-8 text-center">
          <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-4 sm:p-6 mx-2 sm:mx-0">
            <h3 className="text-xl sm:text-lg font-semibold text-gray-900 mb-4">Erstelle jetzt dein 100% Kostenloses Profil und genieße viele vorteile</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 text-base sm:text-sm">
              <div className="flex flex-col items-center space-y-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center" style={{backgroundColor: '#c6e3fa'}}>
                  <CheckCircle className="w-5 h-5" style={{color: '#038ffe'}} />
                </div>
                <span className="font-medium text-gray-900 text-center">0% Provision & Keine Abos!</span>
                <span className="text-gray-600 text-center">Wir verlangen keine Provision & Keine Abos</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center" style={{backgroundColor: '#c6e3fa'}}>
                  <Shield className="w-5 h-5" style={{color: '#038ffe'}} />
                </div>
                <span className="font-medium text-gray-900 text-center">Reichweite Garantiert</span>
                <span className="text-gray-600 text-center">Du erhältst garantiert mehr Reichweite</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center" style={{backgroundColor: '#c6e3fa'}}>
                  <Users className="w-5 h-5" style={{color: '#038ffe'}} />
                </div>
                <span className="font-medium text-gray-900 text-center">100% Kostenloses Profil</span>
                <span className="text-gray-600 text-center">Dein Profil Listing ist 100% Kostenlos</span>
              </div>
              <div className="flex flex-col items-center space-y-2">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center" style={{backgroundColor: '#c6e3fa'}}>
                  <Award className="w-5 h-5" style={{color: '#038ffe'}} />
                </div>
                <span className="font-medium text-gray-900 text-center">25€ Kostenloses Werbeguthaben</span>
                <span className="text-gray-600 text-center">Erreiche noch mehr potenzielle Kunden</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Terms of Service Modal */}
      {showTerms && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-2 sm:p-4 z-50">
          <div className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] sm:max-h-[80vh] flex flex-col">
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="text-xl sm:text-xl font-bold text-gray-900">Terms of Service</h3>
              <button
                onClick={() => setShowTerms(false)}
                className="text-gray-400 hover:text-gray-600 text-2xl sm:text-2xl font-bold"
              >
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed space-y-3 sm:space-y-4 text-lg sm:text-base">
                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">1. Acceptance of Terms</h4>
                <p>
                  By accessing and using ReviewHub ("the Platform"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">2. Business Listing Requirements</h4>
                <p>
                  You must provide accurate, current, and complete information about your business. You are responsible for maintaining the accuracy of your business information and updating it as necessary. False or misleading information may result in account suspension or termination.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">3. Review System</h4>
                <p>
                  Our platform operates on authentic customer reviews. You agree not to solicit fake reviews, offer incentives for positive reviews, or attempt to manipulate the review system in any way. Violations may result in penalties including loss of advertising credits.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">4. Advertising Credits</h4>
                <p>
                  The $100 welcome bonus in advertising credits is provided to new business accounts upon successful registration and verification. Credits expire 12 months from the date of issuance and cannot be transferred or exchanged for cash. Additional terms may apply to advertising services.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">5. Privacy and Data Usage</h4>
                <p>
                  We collect and use your business information in accordance with our Privacy Policy. By using our services, you consent to the collection, use, and sharing of your information as described in our Privacy Policy.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">6. Account Responsibility</h4>
                <p>
                  You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must notify us immediately of any unauthorized use of your account.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">7. Prohibited Activities</h4>
                <p>
                  You may not use our platform for any unlawful purpose or to solicit others to perform unlawful acts. You may not violate any local, state, national, or international law or regulation.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">8. Limitation of Liability</h4>
                <p>
                  ReviewHub shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">9. Termination</h4>
                <p>
                  Either party may terminate this agreement at any time. Upon termination, your right to use the platform will cease immediately, and any unused advertising credits will be forfeited.
                </p>

                <h4 className="font-semibold text-gray-900 text-lg sm:text-base">10. Changes to Terms</h4>
                <p>
                  We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new terms on this page. Your continued use of the platform after such modifications constitutes acceptance of the updated terms.
                </p>

                <p className="text-base sm:text-sm text-gray-500 border-t border-gray-200 pt-3 sm:pt-4 mt-4 sm:mt-6">
                  Last updated: January 2025. For questions about these terms, please contact our support team.
                </p>
              </div>
            </div>
            <div className="px-4 sm:px-6 py-3 sm:py-4 border-t border-gray-200">
              <button
                onClick={() => setShowTerms(false)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 sm:py-3 px-4 rounded-lg transition-colors text-lg sm:text-base"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;