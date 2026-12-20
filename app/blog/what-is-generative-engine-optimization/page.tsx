import type { Metadata } from 'next'
import Link from 'next/link'
import { FaqSection } from '@/components/geo/FaqSection'
import AuthorBio from '@/components/geo/AuthorBio'
import AboutThisPage from '@/components/geo/AboutThisPage'
import KeyTakeaways from '@/components/geo/KeyTakeaways'
import { articleSchema, breadcrumbSchema } from '@/app/structured-data/schemas'

export const dynamic = 'force-static'

const PUB_DATE = '2026-06-16'
const MODIFIED_DATE = '2026-12-20'

export const metadata: Metadata = {
  title: 'What Is Generative Engine Optimization?',
  description:
    'What GEO is, what Google says about it, and what we learned checking our own AI visibility. A sourced guide for South African businesses.',
  alternates: {
    canonical: 'https://www.nostalgic-studio.co.za/blog/what-is-generative-engine-optimization',
    languages: {
      'en-ZA': 'https://www.nostalgic-studio.co.za/blog/what-is-generative-engine-optimization',
      'x-default': 'https://www.nostalgic-studio.co.za/blog/what-is-generative-engine-optimization',
    },
  },
  openGraph: {
    title: 'What is Generative Engine Optimization (GEO)? | Nostalgic Studio',
    description:
      'What GEO is, what actually gets a business cited by ChatGPT and Google AI Overviews, and what we found when we checked our own AI visibility.',
    url: 'https://www.nostalgic-studio.co.za/blog/what-is-generative-engine-optimization',
    siteName: 'Nostalgic Studio',
    type: 'article',
    images: [{ url: 'https://www.nostalgic-studio.co.za/images/og-image.jpg', width: 1200, height: 630, alt: 'Generative Engine Optimization GEO Guide, Nostalgic Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@studionostalgic',
    creator: '@studionostalgic',
    title: 'What is Generative Engine Optimization (GEO)? | Nostalgic Studio',
    description:
      'What GEO is, what actually gets a business cited by ChatGPT and Google AI Overviews, and what we found when we checked our own AI visibility.',
    images: ['https://www.nostalgic-studio.co.za/images/og-image.jpg'],
  },
}

const faqs = [
  {
    question: 'What is Generative Engine Optimization (GEO)?',
    answer:
      'GEO is the work of getting your business cited or recommended in answers written by AI, such as Google AI Overviews, AI Mode, ChatGPT and Perplexity. The term comes from a 2023 research paper. In practice it is SEO plus brand reputation, aimed at a new kind of results page.',
  },
  {
    question: 'How is GEO different from traditional SEO?',
    answer:
      'Less than the name suggests. Google says optimising for its AI features is still SEO, and a page has to be indexed and eligible for a snippet before it can be cited at all. The shift is in emphasis: clear, liftable answers, and being talked about on other sites.',
  },
  {
    question: 'Do I need GEO if I already do SEO?',
    answer:
      "If your SEO is good, you're already doing most of it. What usually gets missed is the off-site part: reviews, a complete Google Business Profile, and mentions on sites, videos and directories that AI tools read. In our own check, a technically perfect site still had zero AI mentions.",
  },
  {
    question: 'Do I need an llms.txt file for AI search?',
    answer:
      "Not for Google. Google says Search ignores llms.txt and that you don't need any special AI files or markup. It does no harm to publish one, and we have one, but it hasn't earned us a single citation.",
  },
  {
    question: 'How do I check if AI search mentions my business?',
    answer:
      "Ask ChatGPT, Gemini and Perplexity the questions your customers ask, like 'best web designer in Johannesburg', and note who gets named. Check Google for AI Overviews on your main searches. Search Console also has a report for traffic from Google's AI features.",
  },
]

const ext = 'text-primary hover:underline'
const link = 'text-primary hover:underline'

export default function GeoGuidePage() {
  const schema = articleSchema({
    url: '/blog/what-is-generative-engine-optimization',
    headline: 'What is Generative Engine Optimization (GEO)?',
    description: String(metadata.description ?? ''),
    datePublished: PUB_DATE,
    dateModified: MODIFIED_DATE,
    wordCount: 2100,
    articleSection: 'SEO',
  })

  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'What is GEO?', url: '/blog/what-is-generative-engine-optimization' },
  ])

  return (
    <main className="pt-32 pb-20">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }} />

      <article className="container-wide mx-auto px-4 max-w-3xl">
        <nav className="mb-8 text-sm text-muted-foreground" aria-label="Breadcrumb">
          <Link href="/blog" className="hover:underline">Blog</Link>
          <span className="mx-2" aria-hidden="true">›</span>
          <span>What is GEO?</span>
        </nav>

        <header className="mb-12">
          <div className="flex flex-wrap gap-3 mb-4">
            <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">AI / GEO</span>
            <span className="text-xs text-muted-foreground self-center">
              Published <time dateTime={PUB_DATE}>June 16, 2026</time> · Updated <time dateTime={MODIFIED_DATE}>December 20, 2026</time>
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">What is Generative Engine Optimization (GEO)?</h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            <strong className="text-foreground">TL;DR:</strong> Generative engine optimization (GEO) is the work of getting your business named in answers written by AI,
            like Google AI Overviews, ChatGPT and Perplexity. Google says it&apos;s still SEO: your page has to be indexed and rank before it can be cited.
            What decides who gets named is mostly reputation, meaning reviews, mentions and links. We know, because our own technically perfect site had zero AI mentions.
          </p>
        </header>

        <AboutThisPage
          summary="Generative engine optimization (GEO) means getting a business cited or recommended in AI-written search answers such as Google AI Overviews, AI Mode, ChatGPT and Perplexity. Google says it is still SEO. This guide covers what GEO is, what the research says gets brands cited, what we found when we checked our own AI visibility in December 2026, what doesn't work, and how a South African business can check and improve its own."
          covers={['Generative Engine Optimization', 'AI Overviews', 'AI Mode', 'ChatGPT', 'Brand mentions', 'llms.txt', 'South Africa']}
          lastUpdated="December 2026"
        />

        <KeyTakeaways
          takeaways={[
            { point: 'GEO is still SEO', detail: "Google says a page must be indexed and eligible for a snippet before its AI features can cite it, and no special markup or AI file is needed" },
            { point: 'Reputation beats on-page tricks', detail: 'In large studies, brand mentions and referring domains track AI citations far more closely than anything on the page itself' },
            { point: 'We had every technical box ticked and still zero AI mentions', detail: 'Our December 2026 audit: 15 schema types, llms.txt, a 99 performance score, 11 referring domains, 0 mentions' },
            { point: 'Reviews and your Business Profile count for local answers', detail: 'Every studio ChatGPT named for a Johannesburg web design search had 19 to 112 Google reviews' },
          ]}
        />

        <div className="prose prose-lg max-w-none text-foreground [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4">

          <p>
            Search is changing. Instead of ten blue links, more people now get an answer written by AI, with a handful of sources tucked underneath.
            If your business isn&apos;t one of those sources, you&apos;re missing from the part of the page people actually read.
          </p>
          <p>
            We first published this guide in June 2026. Google crawled it, then left it out of its index for six months, which is fair: it was short and leaned on statistics we couldn&apos;t all stand behind.
            This version checks every number against its original source and adds what we&apos;ve since learned from measuring our own AI visibility.
          </p>

          <h2>What is generative engine optimization?</h2>
          <p>
            Generative engine optimization is the practice of getting your content cited, and your business recommended, in answers that AI writes.
            Those engines include Google AI Overviews and AI Mode, ChatGPT, Perplexity, Gemini and Claude.
          </p>
          <p>
            The name comes from a research paper,{' '}
            <a href="https://arxiv.org/abs/2311.09735" className={ext} target="_blank" rel="noopener noreferrer">GEO: Generative Engine Optimization</a>,
            by Pranjal Aggarwal and colleagues, first posted in November 2023 and accepted at the KDD 2024 conference.
            They tested ways of rewriting web content and reported that GEO can boost visibility &quot;by up to 40%&quot; in generative engine responses.
            They also found that what works varies by subject, which is worth remembering whenever someone sells you a one-size-fits-all GEO checklist.
          </p>
          <p>
            You&apos;ll also hear it called AEO (answer engine optimization), AI SEO or LLM optimization. They all describe the same goal.
          </p>

          <h2>Is GEO different from SEO?</h2>
          <p>
            Not as much as the new name suggests. Google&apos;s own position is that optimising for its AI features is still SEO,
            and that a page has to be indexed and eligible to show with a snippet before any of it applies.
          </p>
          <p>
            That comes straight from Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">guide to AI features and your website</a>,
            which says &quot;the best practices for SEO continue to be relevant&quot; and that optimising for generative AI search &quot;is still SEO.&quot;
            The same page says structured data isn&apos;t required and there&apos;s no special schema.org markup to add.
            So GEO isn&apos;t a separate discipline. It&apos;s SEO with more weight on two things: answers that are easy to lift, and a reputation that exists beyond your own site.
          </p>

          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-border">
              <thead>
                <tr className="bg-primary/5">
                  <th className="p-4 border border-border font-bold">Aspect</th>
                  <th className="p-4 border border-border font-bold">Traditional SEO</th>
                  <th className="p-4 border border-border font-bold">Generative engine optimization</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border border-border">Goal</td>
                  <td className="p-4 border border-border">Rank high in the list of results</td>
                  <td className="p-4 border border-border">Be cited or named in the AI-written answer</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Entry ticket</td>
                  <td className="p-4 border border-border">Crawled and indexed</td>
                  <td className="p-4 border border-border">The same, plus eligible to show with a snippet</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Content shape</td>
                  <td className="p-4 border border-border">Titles, headings, relevant copy</td>
                  <td className="p-4 border border-border">Direct answers near the top of each section, original facts</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Off-site signal</td>
                  <td className="p-4 border border-border">Backlinks</td>
                  <td className="p-4 border border-border">Backlinks, plus brand mentions, reviews and video</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Who reads it</td>
                  <td className="p-4 border border-border">People scanning results</td>
                  <td className="p-4 border border-border">A model choosing sources, then people</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>Why does GEO matter for South African businesses?</h2>
          <p>
            Because AI answers already sit on top of South African search results, and people click less when they&apos;re there.
            When we checked &quot;web design johannesburg&quot; from Gauteng in December 2026, Google showed an AI Overview above the map and the organic results.
          </p>
          <p>
            Google started rolling AI Overviews out to{' '}
            <a href="https://blog.google/products/search/ai-overviews-search-october-2024/" className={ext} target="_blank" rel="noopener noreferrer">more than 100 countries and territories in October 2024</a>,
            and in its{' '}
            <a href="https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/" className={ext} target="_blank" rel="noopener noreferrer">Q2 2026 earnings remarks</a>{' '}
            said AI Mode had passed 1 billion monthly active users since expanding globally.
          </p>
          <p>
            The cost of not being in those answers shows up in clicks. A{' '}
            <a href="https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/" className={ext} target="_blank" rel="noopener noreferrer">Pew Research Center study</a>{' '}
            tracked 900 US adults in March 2025 and found they clicked a normal result on 8% of searches with an AI summary, against 15% without one.
            They clicked a link inside the summary on just 1% of those visits. That&apos;s American data, but the pattern is the point:
            when the answer is on the page, being the source matters more than being the fourth link.
          </p>

          <h2>What actually gets a business cited by AI?</h2>
          <p>
            Mostly reputation. The biggest studies so far find that how often a brand is mentioned and linked across the web tracks AI citations far more closely
            than anything you can change on the page itself.
          </p>
          <p>
            Ahrefs studied{' '}
            <a href="https://ahrefs.com/blog/ai-brand-visibility-correlations/" className={ext} target="_blank" rel="noopener noreferrer">75,000 brands across ChatGPT, AI Mode and AI Overviews</a>{' '}
            in December 2025. YouTube mentions had the strongest correlation with AI visibility, at about 0.74, and branded web mentions came in between 0.66 and 0.71.
            Domain Rating sat between 0.27 and 0.33, and link counts were weak across all three. Ahrefs is clear that correlation isn&apos;t causation, and it sells the tool that measured this, so treat it as a strong hint rather than a law.
          </p>
          <p>
            SE Ranking came at it from another angle. Its{' '}
            <a href="https://seranking.com/blog/how-to-optimize-for-chatgpt/" className={ext} target="_blank" rel="noopener noreferrer">study of 129,000 domains and ChatGPT citations</a>{' '}
            found referring domains were the single strongest predictor, with sites over 32,000 referring domains 3.5 times more likely to be cited.
            In other words, links still matter. They just aren&apos;t the whole story anymore.
          </p>

          <h2>What did we learn from checking our own AI visibility?</h2>
          <p>
            That doing every technical thing right isn&apos;t enough. In December 2026 our site led its competitors on schema, speed and AI crawler access,
            and still had zero mentions in Google&apos;s AI answers.
          </p>
          <p>
            We ran an audit on 20 December 2026 using DataForSEO data, comparing our site with two studios that outrank us for &quot;web design johannesburg&quot;.
            Here&apos;s what it showed:
          </p>

          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-border">
              <thead>
                <tr className="bg-primary/5">
                  <th className="p-4 border border-border font-bold">Signal</th>
                  <th className="p-4 border border-border font-bold">Nostalgic Studio</th>
                  <th className="p-4 border border-border font-bold">Limenco Design</th>
                  <th className="p-4 border border-border font-bold">New Perspective Design</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border border-border">Schema types on the page</td>
                  <td className="p-4 border border-border">15</td>
                  <td className="p-4 border border-border">14</td>
                  <td className="p-4 border border-border">14</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">llms.txt file</td>
                  <td className="p-4 border border-border">Yes</td>
                  <td className="p-4 border border-border">No</td>
                  <td className="p-4 border border-border">No</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Lighthouse performance</td>
                  <td className="p-4 border border-border">99</td>
                  <td className="p-4 border border-border">33</td>
                  <td className="p-4 border border-border">73</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Referring domains</td>
                  <td className="p-4 border border-border">11</td>
                  <td className="p-4 border border-border">123</td>
                  <td className="p-4 border border-border">738</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Mentions in Google AI answers</td>
                  <td className="p-4 border border-border">0</td>
                  <td className="p-4 border border-border">7</td>
                  <td className="p-4 border border-border">85</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            The pattern is hard to miss. We win every row you can fix in an afternoon, and lose the two that take years.
            AI mentions follow referring domains, not schema or speed.
          </p>
          <p>
            ChatGPT told the same story from a different side. When the audit put the same search to ChatGPT, it named six studios.
            We weren&apos;t one of them, and neither were the two competitors in the table. Every studio it did name had between 19 and 112 Google reviews.
            We had 10. For local recommendations, reviews and a complete Google Business Profile seem to carry real weight, so that&apos;s where our own effort is going now.
          </p>
          <p>
            One more lesson, for anyone reading their Search Console data. Our reports show impressions for oddly specific AI-search phrases,
            some at position 4 with no clicks at all. A real searcher at position 4 usually clicks sometimes, so we read those as rank-tracking tools, not customers.
            Don&apos;t build a GEO strategy on them.
          </p>

          <h2>How do you optimise for GEO in 2026?</h2>
          <p>
            Get indexed and ranking first, write answers that can be lifted cleanly, keep them current, and build a reputation on other sites.
            The order matters, because AI can&apos;t cite a page Google never indexed.
          </p>

          <h3>1. Make sure your pages are indexed and ranking</h3>
          <p>
            This is the unglamorous one, and we learned it on this very page. Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">AI features guide</a>{' '}
            says a page must be indexed and eligible for a snippet to appear in AI features. Our first version of this guide sat in &quot;Crawled, currently not indexed&quot; for months,
            so it couldn&apos;t have been cited anywhere on Google, however well it was structured. Check Search Console&apos;s page indexing report before you worry about anything else.
            If rankings have dropped across your whole site, our guide to{' '}
            <Link href="/blog/google-ranking-drop-recovery" className={link}>recovering from a Google ranking drop</Link> is the place to start.
          </p>

          <h3>2. Earn brand mentions, not just backlinks</h3>
          <p>
            Get your business talked about where AI tools read: industry roundups, local news, podcasts, YouTube, and forums where your customers ask questions.
            Given the Ahrefs findings, a client walkthrough on YouTube or a quote in a trade publication may do more for AI visibility than another directory link.
            Earn them honestly. Buying mentions is the same problem as buying links.
          </p>

          <h3>3. Write answers that can be lifted cleanly</h3>
          <p>
            Phrase headings as the questions people ask, and answer each one in the first sentence or two under it. Then back it up.
            Google asks for{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">unique, expert-led content that provides value beyond common knowledge</a>,
            and calls generic listicles commodity content. Your own numbers, prices in rand, client results and mistakes are exactly what a model can&apos;t find elsewhere.
          </p>

          <h3>4. Keep your content fresh</h3>
          <p>
            Update important pages when the facts change, and change the date only when you have. SE Ranking found that{' '}
            <a href="https://seranking.com/blog/how-to-optimize-for-chatgpt/" className={ext} target="_blank" rel="noopener noreferrer">pages updated in the past three months averaged 6 ChatGPT citations, against 3.6 for outdated pages</a>.
            That&apos;s a correlation from one study, but it fits what we see: a stale page gives a model no reason to prefer it.
          </p>

          <h3>5. Use structured data, but don&apos;t expect miracles</h3>
          <p>
            Add LocalBusiness, Organization, Article and Service markup where it&apos;s true, because it helps Google understand you and makes you eligible for rich results.
            Just don&apos;t treat it as a GEO lever. Google says it isn&apos;t required for AI features, SE Ranking found pages with FAQ schema actually averaged slightly fewer ChatGPT citations,
            and our own 15 schema types haven&apos;t earned us a mention.
          </p>

          <h3>6. Complete your Google Business Profile and ask for reviews</h3>
          <p>
            For &quot;near me&quot; and city searches, your Business Profile is often the source AI leans on. Fill in every field, list your services, add real photos and ask happy clients for reviews.
            Our guide to <Link href="/blog/what-is-local-seo-south-africa" className={link}>local SEO in South Africa</Link> covers how to do that within Google&apos;s rules.
          </p>

          <h2>What doesn&apos;t work for GEO?</h2>
          <p>
            Special AI files, pages built for every phrasing of a question, and markup used as a shortcut.
            None of them replace being a business people actually talk about.
          </p>
          <p>
            <strong>llms.txt for Google.</strong> Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">AI features guide</a>{' '}
            says you don&apos;t need new machine-readable files, AI text files or Markdown to appear, and that Google Search ignores llms.txt.
            SE Ranking found it had{' '}
            <a href="https://seranking.com/blog/how-to-optimize-for-chatgpt/" className={ext} target="_blank" rel="noopener noreferrer">negligible impact on ChatGPT citations</a> too.
            We publish one anyway because it costs nothing, but it hasn&apos;t moved anything for us.
          </p>
          <p>
            <strong>A page for every variation.</strong> AI Mode answers by running a set of related searches at once, which Google calls query fan-out.
            Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">AI features guide</a>{' '}
            warns that making separate pages for those variations mainly to manipulate rankings or AI answers breaks its scaled content abuse policy.
            We&apos;ve felt that rule from the other side: our templated suburb pages were demoted in 2026, and we merged them.
          </p>

          <h2>Are AI Overviews and AI Mode the same thing?</h2>
          <p>
            They give similar answers but cite different pages. Google has now joined them into one search experience, but it still helps to know they were built differently.
          </p>
          <p>
            Ahrefs compared{' '}
            <a href="https://ahrefs.com/blog/ai-overviews-vs-ai-mode/" className={ext} target="_blank" rel="noopener noreferrer">540,000 pairs of AI Mode and AI Overview answers</a>{' '}
            using US data from September 2025. Their answers were 86% similar on average, yet they cited the same URLs only 13.7% of the time.
            In July 2026, Google said it had{' '}
            <a href="https://blog.google/company-news/inside-google/message-ceo/alphabet-earnings-q2-2026/" className={ext} target="_blank" rel="noopener noreferrer">brought AI Overviews and AI Mode together into one experience</a>.
            The practical lesson hasn&apos;t changed: there isn&apos;t one citation slot to win, so being a known name beats being one perfect page.
          </p>

          <h2>How do you check whether AI recommends your business?</h2>
          <p>
            Ask it. Put the questions your customers ask into ChatGPT, Gemini and Perplexity, and note who gets named and which sites they cite.
            Then check Google for AI Overviews on your main searches.
          </p>
          <p>
            Keep it consistent: the same five to ten questions, asked the same way, once a month. Write down who&apos;s named and which sources appear, because those sources are where you want to be mentioned next.
            Google also says you can{' '}
            <a href="https://developers.google.com/search/docs/appearance/ai-features" className={ext} target="_blank" rel="noopener noreferrer">use Search Console to see how people find you through AI Overviews and AI Mode</a>.
            If you&apos;d rather we ran the check for you, our <Link href="/free-seo-audit" className={link}>free SEO audit</Link> is the quickest way to see where you stand.
          </p>

          <h2>Where should you start?</h2>
          <p>
            Start by making sure your key pages are indexed, then fix your Google Business Profile and start asking for reviews.
            After that, it&apos;s the slow work of becoming a business other sites talk about.
          </p>
          <p>
            GEO isn&apos;t a replacement for SEO, and anyone selling it as a shortcut is selling you the easy half.
            We help South African businesses with both: technical SEO, structured data, content that answers real questions, and the reputation work that gets you named.
            See our <Link href="/services/seo-services-johannesburg" className={link}>SEO and GEO services in Johannesburg</Link>, and what each package costs on our{' '}
            <Link href="/services/seo-pricing" className={link}>SEO pricing</Link> page. If you&apos;re on Next.js, our post on{' '}
            <Link href="/blog/what-is-nextjs-seo-2026" className={link}>why Next.js suits SEO</Link> covers the technical side.
          </p>
          <p>
            We&apos;re still working on our own AI visibility, and we&apos;d rather show you the real numbers than pretend we&apos;ve cracked it.
          </p>

          <p>
            <Link href="/contact" className="text-primary font-medium hover:underline">
              Want to know whether AI recommends your business? Get in touch →
            </Link>
          </p>
        </div>

        <FaqSection faqs={faqs} title="GEO FAQs" />

        <section className="container-wide mx-auto px-4 pb-8 max-w-3xl">
          <h2 className="text-xl font-bold mb-4">Related Articles</h2>
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            <li><Link href="/blog/what-is-local-seo-south-africa" className="text-primary hover:underline">What is Local SEO? A Guide for South African Businesses</Link></li>
            <li><Link href="/blog/google-ranking-drop-recovery" className="text-primary hover:underline">How to Recover From a Google Ranking Drop: Diagnose First, Then Fix</Link></li>
            <li><Link href="/blog/seo-for-startups-south-africa" className="text-primary hover:underline">SEO for Startups in South Africa</Link></li>
          </ul>
        </section>

        <AuthorBio />
      </article>
    </main>
  )
}
