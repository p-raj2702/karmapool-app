import Link from 'next/link';
import { Logo } from '@/components/logo';

function SocialIcon({ children }: { children: React.ReactNode }) {
    return (
        <Link href="#" className="text-muted-foreground hover:text-foreground">
            {children}
        </Link>
    )
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
    return (
        <Link href={href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
            {children}
        </Link>
    )
}

export function Footer() {
  return (
    <footer className="bg-secondary/50 border-t">
      <div className="container flex flex-col items-center justify-between gap-6 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by the community, for the community.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 md:flex-row md:gap-6">
            <nav className="flex gap-4">
                <FooterLink href="/about">About</FooterLink>
                <FooterLink href="/contact">Contact</FooterLink>
                <FooterLink href="/terms">Terms</FooterLink>
                <FooterLink href="/privacy">Privacy</FooterLink>
            </nav>
            <div className="flex gap-4">
                <SocialIcon>
                    <svg role="img" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"/></svg>
                </SocialIcon>
                <SocialIcon>
                    <svg role="img" viewBox="0 0 24 24" className="h-5 w-5 fill-current"><title>GitHub</title><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C7.11 15.31 6.165 14.8 6.165 14.8c-1.11-.758.08-.743.08-.743 1.225.086 1.87 1.26 1.87 1.26 1.09 1.86 2.85 1.32 3.545 1.01.11-.785.425-1.32.765-1.625-2.71-.3-5.555-1.35-5.555-6.04 0-1.335.475-2.43 1.26-3.285-.125-.305-.545-1.54.12-3.23 0 0 1.025-.33 3.35 1.255.975-.27 2.025-.405 3.075-.405s2.1.135 3.075.405c2.325-1.585 3.35-1.255 3.35-1.255.665 1.69.245 2.925.12 3.23.785.855 1.26 1.95 1.26 3.285 0 4.69-2.845 5.73-5.565 6.03.435.375.82 1.12.82 2.265 0 1.63-.015 2.94-.015 3.335 0 .32.215.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                </SocialIcon>
            </div>
        </div>
      </div>
       <div className="border-t">
        <div className="container py-4 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} KarmaPool. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
