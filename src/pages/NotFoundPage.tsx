import { Container, Button, GlassCard } from '@/components/ui';
import { Seo } from '@/components/Seo';

export const NotFoundPage = () => (
  <>
    <Seo title="Page Not Found | Espace El Hana" description="The requested page could not be found." />
    <section className="section-shell flex min-h-[80svh] items-center pt-20">
      <Container>
        <GlassCard className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-gold-600 dark:text-gold-300">404</p>
          <h1 className="mt-4 font-display text-5xl text-midnight dark:text-white">That page does not exist.</h1>
          <p className="mt-4 text-slate-600 dark:text-slate-300">Return to the home page to continue exploring the venue experience.</p>
          <div className="mt-6">
            <Button as="link" to="/" variant="primary">Back to Home</Button>
          </div>
        </GlassCard>
      </Container>
    </section>
  </>
);