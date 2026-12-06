import Link from 'next/link';
import { Button } from '@/registry/tedcraft/button/button';

export default function HomePage() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center gap-6 px-6 py-24">
      <h1 className="text-[56px] leading-[1.1] font-semibold tracking-[-0.02em]">
        Components you own, styled your way.
      </h1>
      <p className="max-w-[65ch] text-lg text-muted-foreground">
        TedCraft UI gives you accessible React components built on UI SDK. Install them with the
        shadcn CLI, keep the code, and restyle everything by changing a few CSS variables.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button size="lg" render={<Link href="/docs/installation" />}>
          Get started
        </Button>
        <Button size="lg" variant="ghost" render={<Link href="/docs/components/button" />}>
          Browse components
        </Button>
      </div>
    </main>
  );
}
