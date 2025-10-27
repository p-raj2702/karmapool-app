export default function PrivacyPage() {
  return (
    <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
      <div className="prose prose-lg mx-auto text-muted-foreground">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline text-center mb-12">
          Privacy Policy
        </h1>

        <h2 className="text-2xl font-bold text-foreground font-headline">1. Information We Collect</h2>
        <p>
          We collect information you provide directly to us, such as when you create an account, create or modify your profile, list a service, or otherwise communicate with us. This information may include your name, email address, and any other details you choose to provide.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">2. How We Use Information</h2>
        <p>
          We use the information we collect to operate, maintain, and provide you with the features and functionality of the KarmaPool service. This includes connecting you with other users, facilitating service exchanges, and communicating with you about your account.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">3. How We Share Information</h2>
        <p>
          Your profile information, such as your name and the services you offer, is visible to other users of the platform to facilitate exchanges. We do not share your personal information with third-party companies for their marketing purposes without your consent.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">4. Your Choices</h2>
        <p>
          You may review, update, or delete your account information at any time by logging into your account settings. Please note that some information may remain in our archived records even after your account is deleted.
        </p>
        
        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">5. Data Security</h2>
        <p>
          We take reasonable measures to help protect information about you from loss, theft, misuse, and unauthorized access, disclosure, alteration, and destruction.
        </p>

        <h2 className="text-2xl font-bold text-foreground font-headline mt-8">6. Changes to This Policy</h2>
        <p>
          We may change this Privacy Policy from time to time. If we make changes, we will notify you by revising the date at the bottom of the policy and, in some cases, we may provide you with more prominent notice.
        </p>

        <p className="mt-12 text-center text-sm">
          Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
        </p>
      </div>
    </div>
  );
}
