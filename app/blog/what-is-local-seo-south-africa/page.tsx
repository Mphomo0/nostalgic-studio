import type { Metadata } from 'next'

export const dynamic = 'force-static'
import Link from 'next/link'
import { FaqSection } from '@/components/geo/FaqSection'
import { CitationBlock } from '@/components/geo/CitationBlock'
import AuthorBio from '@/components/geo/AuthorBio'
import AboutThisPage from '@/components/geo/AboutThisPage'
import KeyTakeaways from '@/components/geo/KeyTakeaways'
import { articleSchema, breadcrumbSchema } from '@/app/structured-data/schemas'

export const metadata: Metadata = {
  title: 'What is Local SEO? South Africa Guide',
  description:
    'Dominate local search results in South Africa. Learn Google Maps optimisation, local citations, and geo-targeted content strategies for 2026.',
  alternates: {
    canonical: 'https://www.nostalgic-studio.co.za/blog/what-is-local-seo-south-africa',
    languages: {
      'en-ZA': 'https://www.nostalgic-studio.co.za/blog/what-is-local-seo-south-africa',
      'x-default': 'https://www.nostalgic-studio.co.za/blog/what-is-local-seo-south-africa',
    },
  },
  openGraph: {
    title: 'What is Local SEO? A Complete Guide for South Africa 2026',
    description:
      'How to rank on Google Maps and capture local customers in South Africa. Local SEO strategies that work in 2026.',
    url: 'https://www.nostalgic-studio.co.za/blog/what-is-local-seo-south-africa',
    siteName: 'Nostalgic Studio',
    type: 'article',
    images: [{ url: 'https://www.nostalgic-studio.co.za/images/og-image.jpg', width: 1200, height: 630, alt: 'Local SEO South Africa Guide — Nostalgic Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@studionostalgic',
    creator: '@studionostalgic',
    title: 'What is Local SEO? A Complete Guide for South Africa 2026',
    description: 'How to rank on Google Maps and capture local customers in South Africa. Local SEO strategies that work in 2026.',
  },
}

const faqs = [
  {
    question: 'How long does it take for local SEO to work?',
    answer:
      'It depends on how competitive your area is, and Google gives no guarantee about timing. In our experience it takes months, not weeks, and the busiest searches, like "web design Johannesburg," take the longest.',
  },
  {
    question: 'Is Google Business Profile free?',
    answer:
      'Yes, creating one is free, as long as you have a real location customers can visit or you travel to customers. Optimising it and keeping the reviews coming is where a professional can save you time.',
  },
  {
    question: 'What are local citations?',
    answer:
      "Local citations are mentions of your business's name, address and phone number on other websites, such as directories, social profiles and local news sites. Keep them identical everywhere so they point clearly to one business.",
  },
  {
    question: 'Can I use my home address on Google Business Profile?',
    answer:
      "If you travel to customers, you can set a service area and hide your address, as Google's guidelines allow. If you don't see customers at home, don't list it as a storefront.",
  },
  {
    question: 'Can I give customers a discount for leaving a review?',
    answer:
      'No. Google says offering free or discounted goods or services in exchange for reviews is strictly prohibited. Ask politely and reply to every review instead.',
  },
]

const ext = 'text-primary hover:underline'
const link = 'text-primary hover:underline'

export default function LocalSEOArticle() {
  const schema = articleSchema({
    url: '/blog/what-is-local-seo-south-africa',
    headline: 'What is Local SEO? A Guide for South African Businesses (2026)',
    description: 'Master local search engine optimization to attract more customers in your specific South African city or suburb.',
    datePublished: '2026-05-13',
    dateModified: '2026-12-19',
    wordCount: 1800,
    articleSection: 'SEO',
  })

  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'What is Local SEO South Africa', url: '/blog/what-is-local-seo-south-africa' },
  ])

  return (
    <main className="pt-32 pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      <article className="container-wide mx-auto px-4 max-w-3xl">
        <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/blog" className="hover:underline">Blog</Link>
          <span className="mx-2" aria-hidden="true">›</span>
          <span>What is Local SEO South Africa</span>
        </nav>

        <header className="mb-12">
          <div className="flex gap-3 mb-4">
            <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">SEO</span>
            <time dateTime="2026-05-13" className="text-xs text-muted-foreground self-center">May 13, 2026</time>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            What is Local SEO? A Guide for South African Businesses
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            <strong className="text-foreground">TL;DR:</strong> Local SEO is how your business shows up when someone nearby searches for what you sell.
            It rests on three jobs: a well-kept Google Business Profile, a website that says clearly where you work, and trust from reviews and other sites.
            Google ranks local results on relevance, distance and prominence, and nobody can pay for a better spot.
            Start with your profile, because everything else leans on it.
          </p>
        </header>

        <AboutThisPage
          summary="Local SEO helps South African businesses appear in Google's Map Pack, the top local listings for searches like 'web design Johannesburg'. Google ranks local results on relevance, distance and prominence. This guide covers the three pillars: your Google Business Profile, your website's local signals, and the reviews, citations and links that build trust, plus how to rank in Google Maps and what to do in Johannesburg."
          covers={['Local SEO', 'Google Business Profile', 'Google Maps', 'Johannesburg', 'Local Citations', 'Map Pack', 'Reviews']}
          lastUpdated="December 2026"
        />

        <KeyTakeaways
          takeaways={[
            { point: 'Google ranks local results on relevance, distance and prominence', detail: "You can't pay for a better local ranking, so the work is a complete profile, clear location signals and real reviews" },
            { point: 'Your Google Business Profile must match your real-world business', detail: 'Use your real name with no keyword stuffing and an accurate address, or hide it and set a service area. Breaking the guidelines can get you suspended' },
            { point: 'Reviews and links feed prominence, but never pay for a review', detail: 'Ask customers for reviews and reply to them. Offering a discount in exchange for a review is strictly prohibited by Google' },
            { point: 'A suburb page only helps if you really serve that area', detail: 'Templated near-duplicate location pages risk demotion. One honest page beats five clones' },
          ]}
        />

        <div className="prose prose-lg max-w-none text-foreground [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4">

          <p>
            If your customers are in Johannesburg, <Link href="/locations/pretoria" className={link}>Pretoria</Link>, or <Link href="/locations/south-africa" className={link}>anywhere else in South Africa</Link>, general SEO isn&apos;t enough.
            You need local SEO to make sure your business appears when people search for &quot;services near me.&quot;
          </p>

          <h2>What is local SEO?</h2>
          <p>
            Local SEO is the practice of making your business show up when people nearby search for what you sell.
            It targets searches like &quot;web design Johannesburg&quot; or &quot;plumber near me&quot;, where Google answers with a map and a short list of local businesses, the Map Pack.
          </p>
          <p>
            Those top three listings are the prize. Google decides who gets in using signals it describes on its own{' '}
            <a href="https://support.google.com/business/answer/7091" className={ext} target="_blank" rel="noopener noreferrer">local ranking help page</a>,
            and we&apos;ll walk through them below. The good news is that most of them are things you control.
          </p>

          <h2>How is local SEO different from regular SEO?</h2>
          <p>
            Regular SEO tries to rank a page for a topic, wherever the searcher is. Local SEO tries to put your business in front of people close to it,
            so it adds your location, your Google Business Profile and your reviews to the mix.
          </p>
          <p>
            Google says local results are{' '}
            <a href="https://support.google.com/business/answer/7091" className={ext} target="_blank" rel="noopener noreferrer">mainly driven by relevance, distance and prominence</a>.
            Relevance and prominence are yours to improve. Distance isn&apos;t: if a competitor is two suburbs closer to the searcher, you can&apos;t out-write that.
            That&apos;s why local SEO is about being the obvious choice in your own patch, not about beating everyone everywhere.
          </p>

          <h2>Why does local SEO matter in South Africa?</h2>
          <p>
            Because when someone nearby searches for what you sell, they&apos;re usually ready to act.
            If you&apos;re not in the local results, you&apos;re handing those customers to your competitors on a silver platter.
          </p>
          <p>
            Google&apos;s own research shows how fast that intent turns into action. A 2016 diary study of 1,000 US smartphone users, published by Google as{' '}
            <a href="https://www.thinkwithgoogle.com/_qs/documents/620/mobile-search-trends-consumers-to-stores.pdf" className={ext} target="_blank" rel="noopener noreferrer">a Think with Google datasheet</a>,
            found that 76% of people who search on their smartphone for something nearby visit a business within a day.
            That study is a decade old and American, so treat it as a direction, not a South African fact.
            The point still stands: people searching for something nearby are close to buying.
          </p>

          <CitationBlock
            stat="76%"
            context="of people who searched on a smartphone for something nearby visited a business within a day (US smartphone users, 2016)."
            source="Google/Purchased Digital Diary, May 2016, via Think with Google"
          />

          <h2>What are the 3 pillars of local SEO?</h2>
          <p>
            Local SEO rests on three pillars: your Google Business Profile, your website&apos;s local signals, and the trust you earn from reviews, citations and links.
            Skip one and the other two have to work harder for less.
          </p>
          <p>
            Work through them in this order, because each one feeds the next. A good profile sends people to a clear website,
            and a clear website gives other sites something worth linking to.
          </p>

          <h3>How do I set up and optimise my Google Business Profile?</h3>
          <p>
            Claim your profile, fill in every field accurately, and keep it matching your real-world business.
            Your Google Business Profile is your digital storefront, and for most local searches it&apos;s the first thing people see.
          </p>
          <p>
            Google&apos;s{' '}
            <a href="https://support.google.com/business/answer/3038177" className={ext} target="_blank" rel="noopener noreferrer">Business Profile guidelines</a>{' '}
            are strict, and breaking them can get you suspended. Your name must match the name customers actually see on your storefront, website and stationery,
            with no taglines or keywords stuffed in. Your address must be a real one, not a P.O. box, and a business that travels to customers should set a service area and hide its address.
            Google also says a{' '}
            <a href="https://support.google.com/business/answer/7091" className={ext} target="_blank" rel="noopener noreferrer">complete, detailed profile helps it match you to searches</a>,
            so a half-finished profile costs you rankings.
          </p>

          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-border">
              <thead>
                <tr className="bg-primary/5">
                  <th className="p-4 border border-border font-bold">Profile field</th>
                  <th className="p-4 border border-border font-bold">What to do</th>
                  <th className="p-4 border border-border font-bold">Why it matters</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border border-border">Business name</td>
                  <td className="p-4 border border-border">Use your real-world name only, with no keywords or taglines</td>
                  <td className="p-4 border border-border">Extra words in the name can get you suspended</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Address</td>
                  <td className="p-4 border border-border">Use your real address, or hide it and set a service area if you travel to customers</td>
                  <td className="p-4 border border-border">A P.O. box or virtual office isn&apos;t eligible</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Service area</td>
                  <td className="p-4 border border-border">Stay within roughly two hours&apos; driving of your base</td>
                  <td className="p-4 border border-border">Google&apos;s guideline for service-area businesses</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Details and hours</td>
                  <td className="p-4 border border-border">Fill in every field and keep hours accurate</td>
                  <td className="p-4 border border-border">A complete profile helps Google match you to searches</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Reviews</td>
                  <td className="p-4 border border-border">Ask for them and reply to the ones you get</td>
                  <td className="p-4 border border-border">Reviews and ratings feed prominence</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            We learned a small lesson here the hard way. For a while, the link to our own Google Business Profile on our website didn&apos;t take people to the profile itself.
            We fixed it in August 2026 and checked that it now opens the real profile, with its reviews, opening hours and Google Posts.
            It sounds minor, but a broken link to your own storefront is the kind of thing you only spot when you click through yourself.
          </p>

          <h3>How do I optimise my website for local search?</h3>
          <p>
            Say where you work in plain words: your city and suburbs in titles, headings and body copy, plus LocalBusiness markup that spells out your name, address and phone number.
            Then make all of it match your profile exactly.
          </p>
          <p>
            Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/appearance/structured-data/local-business" className={ext} target="_blank" rel="noopener noreferrer">LocalBusiness structured data guide</a>{' '}
            lists name and address as required, and recommends your telephone, URL, opening hours and geo coordinates.
            It also says that review and rating markup is recommended only for sites that collect reviews of other local businesses, so don&apos;t mark up your own star rating.
            Google adds that it doesn&apos;t guarantee any of this will show up in results.
          </p>
          <p>
            Using structured data to tell search engines where you are and what areas you serve is non-negotiable in 2026.
            We apply it on our location pages for <Link href="/locations/fourways" className={link}>Fourways</Link>, <Link href="/locations/randburg" className={link}>Randburg</Link>, <Link href="/locations/roodepoort" className={link}>Roodepoort</Link> and <Link href="/locations/centurion" className={link}>Centurion</Link>,
            and we only claim what we can back up.
          </p>

          <h3>Do local citations and backlinks still matter?</h3>
          <p>
            Yes, but mostly the kind that come from real businesses and real publications.
            Listings on Brabys, Hotfrog or Yellow Pages give you a consistent public record, and links from sites that actually know you feed the part of ranking Google calls prominence.
          </p>
          <p>
            Google&apos;s help page says prominence is based partly on{' '}
            <a href="https://support.google.com/business/answer/7091" className={ext} target="_blank" rel="noopener noreferrer">the number of websites linking to your business and your reviews</a>.
            It doesn&apos;t publish a list of directories that move rankings, so we treat South African directories as tidy housekeeping, not a magic lever.
            Keep your name, address and phone number identical everywhere, and move on.
          </p>
          <p>
            We also made a mistake here. We assumed that listings on agency directories like Clutch and DesignRush would pass link authority to our site.
            In our experience they don&apos;t: their outbound links route through tracking redirects or carry a nofollow tag.
            They&apos;re still worth having for reviews and brand mentions, but they didn&apos;t move our link profile.
            The links that count come from clients and publications that vouch for you for their own reasons.
          </p>

          <h2>How do I rank in Google Maps?</h2>
          <p>
            Match what people search for, be close enough to them, and be well known.
            Google says local results are mainly driven by relevance, distance and prominence, and you can&apos;t pay for a better local ranking.
          </p>
          <p>
            That last point comes straight from Google&apos;s{' '}
            <a href="https://support.google.com/business/answer/7091" className={ext} target="_blank" rel="noopener noreferrer">local ranking help page</a>,
            which also says that more reviews and positive ratings can help your local ranking. It gives no magic number of reviews, so be wary of anyone who promises one.
            What you can do is ask. Google lets you{' '}
            <a href="https://support.google.com/business/answer/3474122" className={ext} target="_blank" rel="noopener noreferrer">remind customers to leave a review</a>,
            including with a link or QR code, and encourages you to reply to them.
            What it strictly prohibits is offering a discount or freebie in exchange for a review.
          </p>
          <p>
            Reviews are our biggest open lever. Our competitors carry far more of them than we do, including on Clutch and Sortlist.
            So we&apos;re doing the plain thing: asking the clients behind our case studies for honest reviews, and replying to the ones we get.
          </p>

          <h2>What does local SEO look like in Johannesburg?</h2>
          <p>
            It looks like being specific about where you really work. Johannesburg is crowded, so a page that names a suburb only helps if you actually serve it and have something real to say about it.
          </p>
          <p>
            We&apos;re based in Jozi, and we&apos;ve learned this on our own site. We once had templated suburb pages that were mostly the same text with a different place name swapped in.
            Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/essentials/spam-policies" className={ext} target="_blank" rel="noopener noreferrer">spam policies</a>{' '}
            describe scaled content abuse as creating many pages mainly to rank, with little value for users, and our pages were demoted.
            We merged the pages for areas we don&apos;t serve in person into one stronger <Link href="/locations/south-africa" className={link}>page for the rest of South Africa</Link>,
            and cut the copy-and-paste boilerplate from the suburb pages we kept, like <Link href="/locations/sandton" className={link}>Sandton</Link>.
          </p>
          <p>
            If you serve Gauteng, write about the places you actually work, with their real details: the clients you&apos;ve helped there, the landmarks and the customers&apos; real questions.
            One honest page beats five clones. We&apos;re still earning our place in these results, and we&apos;d rather tell you that than pretend we&apos;re already top three.
          </p>

          <h2>Where should you start?</h2>
          <p>
            Start with your Google Business Profile, then tidy your website&apos;s local signals, then work on reviews.
            Local SEO is where a small South African business gets a fairer fight against a big national brand.
          </p>
          <p>
            If your customers are in a specific industry, there&apos;s tailored guidance too, like our{' '}
            <Link href="/services/seo-for-construction-companies" className={link}>SEO for construction companies</Link> service,
            and our <Link href="/services/seo-pricing" className={link}>SEO pricing</Link> page lists what each package costs.
          </p>

          <p>
            <Link href="/services/seo-services-johannesburg" className="text-primary font-medium hover:underline">
              Need help dominating local search? Explore our SEO services →
            </Link>
          </p>
        </div>

        <FaqSection faqs={faqs} title="Local SEO FAQs" />

        <section className="container-wide mx-auto px-4 pb-8 max-w-3xl">
          <h2 className="text-xl font-bold mb-4">Related Articles</h2>
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            <li><Link href="/blog/how-to-choose-web-design-company-johannesburg" className="text-primary hover:underline">How to Choose a Web Design Company in Johannesburg (2026 Guide)</Link></li>
            <li><Link href="/blog/website-cost-south-africa-2026" className="text-primary hover:underline">Website Cost South Africa 2026: What to Budget for Your Website</Link></li>
            <li><Link href="/blog/google-ranking-drop-recovery" className="text-primary hover:underline">How to Recover From a Google Ranking Drop: Diagnose First, Then Fix</Link></li>
            <li><Link href="/blog/what-is-generative-engine-optimization" className="text-primary hover:underline">What is Generative Engine Optimization (GEO)?</Link></li>
          </ul>
        </section>

        <AuthorBio />
      </article>
    </main>
  )
}
