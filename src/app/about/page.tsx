import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const team = [
    { name: 'Alex Doe', role: 'Founder & CEO', avatarId: 'user-avatar-1' },
    { name: 'Jane Smith', role: 'Head of Community', avatarId: 'user-avatar-2' },
    { name: 'Sam Wilson', role: 'Lead Developer', avatarId: 'user-avatar-3' },
    { name: 'Emily White', role: 'UX Designer', avatarId: 'user-avatar-4' },
  ];

  return (
    <div className="bg-background">
      <div className="container mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl font-headline">
            About KarmaPool
          </h1>
          <p className="mt-6 max-w-2xl mx-auto text-xl text-muted-foreground">
            We believe in a world where everyone's time and talent are valued equally. KarmaPool is a platform built on the simple idea that an hour of your time is worth an hour of anyone else's.
          </p>
        </div>

        <div className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-foreground font-headline">Our Mission</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our mission is to build a global community where individuals can exchange skills and services without money. By fostering a culture of mutual support and reciprocity, we empower people to learn, grow, and connect in meaningful ways. We're creating a "karma economy" where the currency is time, and the return is a stronger, more connected community.
              </p>
            </div>
             <div className="aspect-video rounded-lg overflow-hidden shadow-xl">
                 <img src="https://images.unsplash.com/photo-1521737852567-6949f3f9f2b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxjb2xsYWJvcmF0aXZlJTIwdGVhbXxlbnwwfHx8fDE3NjE4NTEyMDV8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Our Team" className="w-full h-full object-cover" data-ai-hint="collaborative team" />
            </div>
          </div>
        </div>

        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-foreground font-headline">Meet the Team</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            The passionate people behind the karma economy.
          </p>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => {
              const userAvatar = PlaceHolderImages.find((p) => p.id === member.avatarId);
              return (
                <div key={member.name} className="text-center">
                   {userAvatar && (
                        <Avatar className="w-32 h-32 mx-auto">
                            <AvatarImage src={userAvatar.imageUrl} alt={member.name} data-ai-hint={userAvatar.imageHint} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                   )}
                  <h3 className="mt-6 text-xl font-semibold text-foreground">{member.name}</h3>
                  <p className="text-md text-primary">{member.role}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
