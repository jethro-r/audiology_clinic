import Link from "next/link";
import {
  Shield,
  Clock,
  Award,
  ArrowRight,
} from "lucide-react";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Button from "@/components/Button";
import FaqAccordion from "@/components/FaqAccordion";
import ReviewsSection from "@/components/ReviewsSection";
import AnimateInView from "@/components/AnimateInView";
import { Section, SectionHeader, CTASection } from "@/components/sections";
import { Baubles, DECORATED, HollyCorners, Sparkle, SparkleScatter, Snowflake } from "@/components/christmas/decorations";
import ChristmasDefs from "@/components/christmas/defs";
import { christmasSeason } from "@/lib/christmas";
import { cn } from "@/lib/utils";
import { type Service, type FAQ } from "@/lib/data";

/** Christmas-season sparkle around the heading, the cards and the button. */
function ServicesSparkles() {
  return (
    <SparkleScatter>
      <Sparkle className="left-[9%] top-[20px] h-4 w-4 opacity-70 lg:hidden" />
      <Snowflake className="right-[11%] top-[12px] h-4 w-4 opacity-60 lg:hidden" />
      <Snowflake className="left-[16%] top-[48px] h-3 w-3 opacity-50 lg:hidden" />
      <Sparkle className="left-[9%] top-[104px] hidden h-5 w-5 opacity-70 lg:block" />
      <Snowflake className="left-[15%] top-[76px] hidden h-3.5 w-3.5 opacity-70 lg:block" />
      <Snowflake className="left-[69%] top-[88px] hidden h-6 w-6 opacity-60 lg:block" />
      <Sparkle className="right-[6%] top-[236px] hidden h-4 w-4 opacity-60 lg:block" />
      <Snowflake className="right-[3%] top-[178px] hidden h-4 w-4 opacity-50 lg:block" />
      {/* Beside the button, so measured from the bottom: the number of card rows varies. */}
      <Sparkle className="right-[27%] bottom-[104px] hidden h-4 w-4 opacity-60 lg:block" />
      <Snowflake className="left-[25%] bottom-[92px] hidden h-3.5 w-3.5 opacity-45 lg:block" />
    </SparkleScatter>
  );
}

export default function HomePageContent({
  services,
  faqs,
}: {
  services: Service[];
  faqs: FAQ[];
}) {
  const festive = christmasSeason();

  return (
    <>
      {/* The artwork every decoration below — and the hat in the header — is placed from. */}
      {festive && <ChristmasDefs />}

      <Hero festive={festive} />

      {/* Services Overview */}
      <Section variant="cream" className={cn(festive && DECORATED)}>
        {festive && <ServicesSparkles />}
        <SectionHeader
          label="Our Services"
          title="Comprehensive Hearing Care"
          description="From diagnostic evaluations to advanced hearing solutions, we provide complete audiological care to help you hear your best."
        />
        <div className={cn("grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6", festive && "relative")}>
          {services.map((service, index) => (
            <ServiceCard
              key={service.id}
              title={service.title}
              description={service.shortDescription}
              iconName={service.iconName}
              href={`/services#${service.slug}`}
              index={index}
            />
          ))}
          {festive && <HollyCorners bottomLeft />}
        </div>

        <AnimateInView className="text-center mt-10">
          <Link href="/services">
            <Button variant="outline">
              View All Services
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </AnimateInView>
      </Section>

      {/* My Promise Section */}
      <Section
        variant="primary"
        className={cn("border-y border-white/10", festive && DECORATED)}
      >
        {festive && <Baubles />}
        <SectionHeader
          title="Our Promise"
          variant="dark"
        />
        <div className="grid md:grid-cols-3 gap-6 md:gap-12">
          <AnimateInView className="text-center">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white/10 flex items-center justify-center">
              <Shield className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Independent Guidance
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Advice you can trust — we work for your hearing, not brands.
            </p>
          </AnimateInView>
          <AnimateInView delay={100} className="text-center">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white/10 flex items-center justify-center">
              <Award className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Evidence-Based Advice
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Understand your hearing clearly with objective testing and honest recommendations.
            </p>
          </AnimateInView>
          <AnimateInView delay={200} className="text-center">
            <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-white/10 flex items-center justify-center">
              <Clock className="w-7 h-7 text-secondary" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Ongoing Premium Care
            </h3>
            <p className="text-white/70 text-sm leading-relaxed">
              Long-term follow-up and fine-tuning to keep your hearing at its best.
            </p>
          </AnimateInView>
        </div>
      </Section>

      {/* Reviews Section */}
      <ReviewsSection festive={festive} />

      {/* FAQ Section */}
      <Section variant="white" containerClassName="max-w-3xl">
        <SectionHeader
          label=""
          title="Frequently Asked Questions"
          description="Find answers to common questions about our services and what to expect."
        />
        <FaqAccordion faqs={faqs} />
      </Section>

      <CTASection
        title="Start your hearing journey with confidence"
        description="Independent guidance and professional support help you make decisions that truly suit your needs."
        primaryButton={{
          text: "Book Assessment",
          href: "/booking",
        }}
        variant="primary"
      />
    </>
  );
}
