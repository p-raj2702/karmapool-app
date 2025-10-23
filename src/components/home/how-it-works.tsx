import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Gift, Users, Handshake } from 'lucide-react';

const steps = [
  {
    icon: <Gift className="h-8 w-8 text-primary" />,
    title: 'Offer Your Skills',
    description: 'Create a listing for a service you can provide. Whether it\'s teaching guitar, coding, or cooking, your skills are valuable here.',
  },
  {
    icon: <Handshake className="h-8 w-8 text-primary" />,
    title: 'Earn Time Credits',
    description: 'When you provide a service, you earn time credits. One hour of service equals one hour of credit in your account.',
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: 'Request Services',
    description: 'Use your time credits to get help from others in the community. Learn a new language, get your bike fixed, or enjoy a yoga session.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="w-full py-12 md:py-24 lg:py-32 bg-background">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">
              Give an Hour, Get an Hour
            </h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              KarmaPool is built on a simple, powerful idea. Here's how to get started in three easy steps.
            </p>
          </div>
        </div>
        <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-3 lg:gap-12">
          {steps.map((step, index) => (
            <Card key={index} className="text-center shadow-lg hover:scale-105 transition-transform duration-300">
              <CardHeader className="flex flex-col items-center gap-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  {step.icon}
                </div>
                <CardTitle className="font-headline">{step.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
