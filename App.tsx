import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { db } from './lib/db';
import { Header, Footer } from './components/HeaderFooter';
import { ProductHero } from './components/ProductHero';
import { MarqueeBanner, WhyFreeSection, FeatureHighlight } from './components/ContentSections';
import { StatsSection, FacebookReviews, ComparisonTable, DetailedReviews } from './components/Reviews';
import { ContactPage } from './components/ContactPage';
import { HomePage } from './components/HomePage';
import { AuthPage } from './components/AuthPages';
import { UserDashboard } from './components/UserDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { CartDrawer } from './components/CartDrawer';
import { PolicyModal } from './components/PolicyModal';
import { Product } from './types';

// Policy Content (Hardcoded for this example)
const POLICY_CONTENT = {
    privacy: {
        title: 'Privacy Policy',
        content: `
            <p><strong>1. Introduction</strong></p>
            <p>Welcome to Simple Budgett. We are committed to protecting your privacy and handling your data in an open and transparent manner. This Privacy Policy outlines how we collect, use, and safeguard your personal information when you use our digital budgeting tools and services.</p>
            
            <p><strong>2. Information We Collect</strong></p>
            <p>We collect various types of information to provide and improve our services to you:</p>
            <ul>
                <li><strong>Personal Identifiable Information (PII):</strong> This includes your name, email address, and any other information you voluntarily provide when creating an account, making a purchase, or contacting support.</li>
                <li><strong>Transaction Data:</strong> Details about purchases you make, including product details and order history.</li>
                <li><strong>Usage Data:</strong> Information about how you access and use our service, such as pages visited, time spent, and interactions with features.</li>
                <li><strong>Device Data:</strong> Information about the device you use, including IP address, browser type, and operating system.</li>
            </ul>

            <p><strong>3. How We Use Your Information</strong></p>
            <p>We use the collected information for various purposes:</p>
            <ul>
                <li>To provide and maintain our service.</li>
                <li>To manage your account and process your orders.</li>
                <li>To improve our products and services.</li>
                <li>To communicate with you about updates, promotions, and support.</li>
                <li>To detect, prevent, and address technical issues or fraudulent activities.</li>
            </ul>

            <p><strong>4. Data Sharing and Disclosure</strong></p>
            <p>We do not sell, trade, or rent your personal information to third parties. We may share your information with:</p>
            <ul>
                <li><strong>Service Providers:</strong> Third-party vendors who assist us in operating our website, conducting our business, or serving our users (e.g., payment processors, hosting services).</li>
                <li><strong>Legal Requirements:</strong> If required to do so by law or in response to valid requests by public authorities (e.g., a court or a government agency).</li>
                <li><strong>Business Transfers:</strong> In connection with any merger, sale of company assets, or acquisition.</li>
            </ul>

            <p><strong>5. Data Security</strong></p>
            <p>We implement a variety of security measures to maintain the safety of your personal information. However, no method of transmission over the Internet or method of electronic storage is 100% secure.</p>

            <p><strong>6. Your Data Protection Rights</strong></p>
            <p>Depending on your location, you may have the following rights regarding your data:</p>
            <ul>
                <li>The right to access, update, or delete the information we have on you.</li>
                <li>The right to object to our processing of your personal data.</li>
                <li>The right to request that we restrict the processing of your personal information.</li>
                <li>The right to data portability.</li>
                <li>The right to withdraw consent.</li>
            </ul>

            <p><strong>7. Changes to This Privacy Policy</strong></p>
            <p>We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.</p>
            
            <p><strong>8. Contact Us</strong></p>
            <p>If you have any questions about this Privacy Policy, please contact us through our website's contact form.</p>
        `,
    },
    refund: {
        title: 'Refund Policy',
        content: `
            <p><strong>1. Digital Products Only</strong></p>
            <p>Simple Budgett sells digital products, including budgeting templates and e-books. Due to the nature of digital goods, which cannot be returned once delivered, we generally do not offer refunds, exchanges, or cancellations once a purchase is completed.</p>

            <p><strong>2. All Sales Are Final</strong></p>
            <p>By purchasing a digital product from Simple Budgett, you agree that all sales are final and that you will not be eligible for a refund. We strongly encourage you to read the full product description, view all provided images, and ensure compatibility with your software (e.g., Microsoft Excel, Google Sheets) before making a purchase.</p>

            <p><strong>3. Exceptions (Limited Circumstances)</strong></p>
            <p>We may consider providing a refund only in exceptional circumstances, such as:</p>
            <ul>
                <li><strong>Duplicate Purchase:</strong> If you accidentally purchase the same product twice.</li>
                <li><strong>Technical Fault:</strong> If there is a verified technical fault with the digital product itself that prevents you from accessing or using it, and we are unable to resolve the issue.</li>
            </ul>
            <p>Any requests for refunds under these exceptional circumstances must be submitted within 7 days of purchase and include clear evidence of the issue (e.g., screenshots, order IDs).</p>

            <p><strong>4. How to Request an Exception</strong></p>
            <p>To request consideration for an exceptional refund, please contact our support team via the contact form on our website, providing:</p>
            <ul>
                <li>Your full name and email address used for purchase.</li>
                <li>Order ID(s).</li>
                <li>A detailed explanation of the issue, including any relevant screenshots or error messages.</li>
            </ul>
            <p>All refund requests are subject to review and approval by Simple Budgett management, and decisions are made at our sole discretion.</p>

            <p><strong>5. No Refunds for Change of Mind</strong></p>
            <p>We do not offer refunds if you simply change your mind, find a similar product elsewhere, or decide the product is not what you expected after it has been downloaded or accessed.</p>

            <p><strong>6. Contact Us</strong></p>
            <p>If you have any questions about our Refund Policy, please contact us before making a purchase.</p>
        `,
    },
    terms: {
        title: 'Terms of Service',
        content: `
            <p><strong>1. Acceptance of Terms</strong></p>
            <p>By accessing and using the Simple Budgett website and its digital products, you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this site.</p>

            <p><strong>2. Use License</strong></p>
            <p>Permission is granted to download one copy of the digital product (information or software) on Simple Budgett's website for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:</p>
            <ul>
                <li>Modify or copy the materials;</li>
                <li>Use the materials for any commercial purpose, or for any public display (commercial or non-commercial);</li>
                <li>Attempt to decompile or reverse engineer any software contained on Simple Budgett's website;</li>
                <li>Remove any copyright or other proprietary notations from the materials; or</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server.</li>
            </ul>
            <p>This license shall automatically terminate if you violate any of these restrictions and may be terminated by Simple Budgett at any time.</p>

            <p><strong>3. Disclaimer</strong></p>
            <p>The materials on Simple Budgett's website are provided on an 'as is' basis. Simple Budgett makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.</p>

            <p><strong>4. Limitations</strong></p>
            <p>In no event shall Simple Budgett or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on Simple Budgett's website, even if Simple Budgett or a Simple Budgett authorized representative has been notified orally or in writing of the possibility of such damage.</p>

            <p><strong>5. Accuracy of Materials</strong></p>
            <p>The materials appearing on Simple Budgett's website could include technical, typographical, or photographic errors. Simple Budgett does not warrant that any of the materials on its website are accurate, complete or current. Simple Budgett may make changes to the materials contained on its website at any time without notice.</p>

            <p><strong>6. Links</strong></p>
            <p>Simple Budgett has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by Simple Budgett of the site. Use of any such linked website is at the user's own risk.</p>

            <p><strong>7. Modifications to Terms of Service</strong></p>
            <p>Simple Budgett may revise these Terms of Service for its website at any time without notice. By using this website you are agreeing to be bound by the then current version of these Terms of Service.</p>

            <p><strong>8. Governing Law</strong></p>
            <p>These terms and conditions are governed by and construed in accordance with the laws of [Your Country/State] and you irrevocably submit to the exclusive jurisdiction of the courts in that State or location.</p>
        `,
    },
};

// Wrapper component to use Auth Context
const AppContent: React.FC = () => {
  const { user, isLoading } = useAuth();
  const [activePage, setActivePage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Policy Modal State
  const [policyModalOpen, setPolicyModalOpen] = useState(false);
  const [currentPolicyTitle, setCurrentPolicyTitle] = useState('');
  const [currentPolicyContent, setCurrentPolicyContent] = useState('');


  // Update selected product when ID changes
  useEffect(() => {
    const fetchProduct = async () => {
        if (selectedProductId) {
            const products = await db.getProducts();
            const prod = products.find(p => p.id === selectedProductId);
            setSelectedProduct(prod || null);
        } else {
            // Default to first product if none selected but page is download (legacy support)
            const products = await db.getProducts();
            if (products.length > 0) setSelectedProduct(products[0]);
        }
    };
    fetchProduct();
  }, [selectedProductId, activePage]);

  // Auth Redirects
  useEffect(() => {
    if (!isLoading && user) {
        if (activePage === 'login' || activePage === 'register') {
            setActivePage(user.role === 'admin' ? 'admin-dashboard' : 'user-dashboard');
        }
    }
  }, [user, isLoading, activePage]);

  const handleNavigate = (page: string, productId?: string) => {
      if (productId) setSelectedProductId(productId);
      setActivePage(page);
      window.scrollTo(0, 0);
  };

  const handleOpenPolicy = (policyType: 'privacy' | 'refund' | 'terms') => {
    const policy = POLICY_CONTENT[policyType];
    setCurrentPolicyTitle(policy.title);
    setCurrentPolicyContent(policy.content);
    setPolicyModalOpen(true);
  };

  const handleClosePolicy = () => {
    setPolicyModalOpen(false);
    setCurrentPolicyTitle('');
    setCurrentPolicyContent('');
  };


  if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-brand-text">
      <Header activePage={activePage} onNavigate={(p) => handleNavigate(p)} />
      <CartDrawer onNavigate={(p) => handleNavigate(p)} />
      
      {/* Policy Modal */}
      <PolicyModal 
        isOpen={policyModalOpen}
        onClose={handleClosePolicy}
        title={currentPolicyTitle}
        content={currentPolicyContent}
      />

      <main className="flex-grow">
        {activePage === 'home' && (
            <HomePage onNavigate={handleNavigate} />
        )}

        {activePage === 'download' && selectedProduct && (
            <>
                <ProductHero product={selectedProduct} />
                <MarqueeBanner />
                <WhyFreeSection />
                <FeatureHighlight />
                <StatsSection />
                <FacebookReviews />
                <ComparisonTable />
                <DetailedReviews />
            </>
        )}

        {activePage === 'contact' && <ContactPage />}

        {activePage === 'login' && (
            <AuthPage mode="login" onSuccess={() => {}} onSwitchMode={() => setActivePage('register')} />
        )}

        {activePage === 'register' && (
            <AuthPage mode="register" onSuccess={() => {}} onSwitchMode={() => setActivePage('login')} />
        )}

        {activePage === 'user-dashboard' && <UserDashboard />}
        {activePage === 'admin-dashboard' && <AdminDashboard />}
      </main>

      <Footer onOpenPolicy={handleOpenPolicy} onNavigate={handleNavigate} />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <AppContent />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;