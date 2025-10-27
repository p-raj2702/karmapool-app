export default function TermsPage() {
  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="prose prose-lg mx-auto text-muted-foreground">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline text-center mb-12">
          Terms of Service
        </h1>

        <h2 className="text-2xl font-bold text-foreground font-headline">1. Introduction</h2>
        <p>
          Welcome to KarmaPool. These Terms of Service ("Terms") govern your use of our website and services. By accessing or using our platform, you agree to be bound by these Terms.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">2. The KarmaPool Principle</h2>
        <p>
          Our platform operates on a principle of reciprocity. One hour of service provided earns you one hour of service in return ("Time Credit"). Time Credits are the sole currency of exchange on KarmaPool and hold no cash value.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">3. User Conduct</h2>
        <p>
          You agree to use KarmaPool responsibly and respectfully. This includes providing services to the best of your ability, communicating clearly with other members, and not engaging in any form of harassment, fraud, or illegal activity. We reserve the right to suspend or terminate accounts that violate these principles.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">4. Disclaimers</h2>
        <p>
          KarmaPool is a platform for connecting individuals. We do not vet users or guarantee the quality or safety of services provided. All transactions are at your own risk. We are not liable for any disputes, damages, or losses arising from your interactions with other members.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">5. Limitation of Liability</h2>
        <p>
          To the fullest extent permitted by law, KarmaPool shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">6. Changes to Terms</h2>
        <p>
          We may modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page. Your continued use of the service after any modification constitutes your acceptance of the new Terms.
        </p>

        <p className="mt-12 text-center text-sm">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
