import { Star, ArrowUpRight, Quote } from "lucide-react";
import { Section, SectionHeader } from "@/components/sections";
import AnimateInView from "@/components/AnimateInView";
import { DECORATED, HollyCorners, Sparkle, SparkleScatter, Snowflake } from "@/components/christmas/decorations";
import { cn } from "@/lib/utils";
import { reviews, googleReviewsUrl } from "@/lib/reviewsData";

/** Christmas-season sparkle beside the heading and the cards. */
function Sparkles() {
  return (
    <SparkleScatter>
      <Sparkle className="right-[12%] top-[22px] h-4 w-4 opacity-70 lg:hidden" />
      <Snowflake className="left-[13%] top-[12px] h-4 w-4 opacity-60 lg:hidden" />
      <Sparkle className="left-[10%] top-[92px] hidden h-4 w-4 opacity-70 lg:block" />
      <Snowflake className="left-[69%] top-[78px] hidden h-7 w-7 opacity-60 lg:block" />
      <Snowflake className="left-[77%] top-[118px] hidden h-3.5 w-3.5 opacity-50 lg:block" />
      <Sparkle className="right-[4%] top-[176px] hidden h-4 w-4 opacity-60 lg:block" />
      <Snowflake className="left-[3%] top-[70px] hidden h-3.5 w-3.5 opacity-50 lg:block" />
    </SparkleScatter>
  );
}

/**
 * Homepage Google reviews section. Content comes from `src/lib/reviewsData.ts`
 * (real, consented Google reviews — see that file before changing copy).
 *
 * Deliberately no Review/AggregateRating JSON-LD: Google ignores self-serving
 * LocalBusiness review markup for star rich results, so the visible content
 * carries the conversion/AIEO value instead.
 */
function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < rating ? "fill-secondary text-secondary" : "text-border"
          }`}
        />
      ))}
    </div>
  );
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/);
  return parts.map((p) => p[0]).join("").toUpperCase();
}

export default function ReviewsSection({ festive }: { festive: boolean }) {
  return (
    <Section variant="cream" id="reviews" className={cn(festive && DECORATED)}>
      {festive && <Sparkles />}
      <SectionHeader
        label="Testimonials"
        title="What Our Patients Say"
        description="Real reviews from our patients on Google."
      />
      <div className={cn("grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3", festive && "relative")}>
        {festive && <HollyCorners />}
        {reviews.map((review, index) => (
          <AnimateInView
            key={review.author + review.date}
            delay={(index % 3) * 100}
          >
            <figure className="h-full flex flex-col bg-card rounded-2xl p-6 border border-border shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <Stars rating={review.rating} />
                <Quote className="h-5 w-5 text-secondary/40" />
              </div>
              <blockquote className="text-muted text-sm leading-relaxed flex-1">
                {review.text}
              </blockquote>
              <figcaption className="flex items-center gap-3 mt-5 pt-4 border-t border-border">
                <span className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary flex-shrink-0">
                  {initials(review.author)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-foreground">
                    {review.author}
                  </span>
                  <span className="block text-xs text-muted">
                    Google review · {review.date}
                  </span>
                </span>
              </figcaption>
            </figure>
          </AnimateInView>
        ))}

        {/* Read-more card — completes the grid and funnels to Google */}
        <AnimateInView delay={200}>
          <a
            href={googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-full flex flex-col items-start justify-center bg-primary rounded-2xl p-6 border border-primary shadow-sm group"
          >
            <div className="flex gap-0.5 mb-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-secondary text-secondary"
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-white">
              Read all our reviews on Google
            </span>
            <span className="inline-flex items-center gap-1.5 mt-2 text-sm text-white/70 group-hover:text-secondary transition-colors">
              See the full list on Google Maps
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </AnimateInView>
      </div>
    </Section>
  );
}
