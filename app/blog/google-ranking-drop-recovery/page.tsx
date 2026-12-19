import type { Metadata } from 'next'

export const dynamic = 'force-static'
import Link from 'next/link'
import { FaqSection } from '@/components/geo/FaqSection'
import AuthorBio from '@/components/geo/AuthorBio'
import { articleSchema, breadcrumbSchema } from '@/app/structured-data/schemas'

export const metadata: Metadata = {
  title: 'Google Ranking Drop Recovery: Diagnose First, Then Fix',
  description:
    'Google ranking drop? Learn how to find the cause, rule out penalties and recover. Honest steps from a Johannesburg studio that lived it.',
  alternates: {
    canonical: 'https://www.nostalgic-studio.co.za/blog/google-ranking-drop-recovery',
    languages: {
      'en-ZA': 'https://www.nostalgic-studio.co.za/blog/google-ranking-drop-recovery',
      'x-default': 'https://www.nostalgic-studio.co.za/blog/google-ranking-drop-recovery',
    },
  },
  openGraph: {
    title: 'How to Recover From a Google Ranking Drop: Diagnose First, Then Fix',
    description:
      'How to confirm a Google ranking drop, tell a penalty from an algorithm update, and recover. Honest steps from a Johannesburg studio that lived it.',
    url: 'https://www.nostalgic-studio.co.za/blog/google-ranking-drop-recovery',
    siteName: 'Nostalgic Studio',
    type: 'article',
    images: [{ url: 'https://www.nostalgic-studio.co.za/images/og-image.jpg', width: 1200, height: 630, alt: 'How to recover from a Google ranking drop — Nostalgic Studio' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@studionostalgic',
    creator: '@studionostalgic',
    title: 'How to Recover From a Google Ranking Drop: Diagnose First, Then Fix',
    description: 'How to confirm a Google ranking drop, tell a penalty from an algorithm update, and recover. Honest steps from a Johannesburg studio that lived it.',
  },
}

const faqs = [
  {
    question: 'Is a ranking drop the same as a Google penalty?',
    answer:
      'Usually not. A penalty is a manual action listed in Search Console, while most drops are algorithmic and arrive with no notice.',
  },
  {
    question: 'How long should I wait before changing anything?',
    answer:
      'Wait at least a full week after a core update finishes before you analyse. Then make changes that improve the site for the long term, and give them a few weeks before you re-check, as Google advises.',
  },
  {
    question: 'Does requesting reindexing help?',
    answer:
      'It can help pages that Google is already willing to crawl, but it does not make Google prioritise pages it has ranked low on its list. We requested indexing for every stuck page, and only a few got in quickly.',
  },
  {
    question: 'Should I delete my low-traffic pages?',
    answer:
      'Not just because traffic fell. We merged thin, near-duplicate city pages, but we kept every page that served a real purpose for a real customer.',
  },
  {
    question: 'Do I need to file a reconsideration request?',
    answer:
      'Only if the Manual Actions report lists an action. Fix every affected page first, then use Request Review, because partial fixes do not earn a partial return, and algorithmic drops have no such button.',
  },
]

const ext = 'text-primary hover:underline'

export default function GoogleRankingDropRecoveryArticle() {
  const schema = articleSchema({
    url: '/blog/google-ranking-drop-recovery',
    headline: 'How to Recover From a Google Ranking Drop: Diagnose First, Then Fix',
    description: 'How to confirm a Google ranking drop, tell a penalty from an algorithm update, and recover, with honest odds from a studio that lived through a demotion.',
    datePublished: '2026-12-19',
    dateModified: '2026-12-19',
    wordCount: 1700,
    articleSection: 'SEO',
  })

  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Blog', url: '/blog' },
    { name: 'Google Ranking Drop Recovery', url: '/blog/google-ranking-drop-recovery' },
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
          <span>Google Ranking Drop Recovery</span>
        </nav>

        <header className="mb-12">
          <div className="flex gap-3 mb-4">
            <span className="bg-primary/10 text-primary text-xs font-medium px-3 py-1 rounded-full">SEO</span>
            <time dateTime="2026-12-19" className="text-xs text-muted-foreground self-center">December 19, 2026</time>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6">
            How to Recover From a Google Ranking Drop: Diagnose First, Then Fix
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            <strong className="text-foreground">TL;DR:</strong> A Google ranking drop is only recoverable if you find the cause before you change anything.
            Confirm the drop and its start date in Search Console, rule out technical faults, then read the Manual Actions report.
            A clean report points to an algorithm update or a site-level quality problem, and neither has a reconsideration button.
            Fix what is genuinely weak, build trust beyond your own site, and plan in months, not weeks.
          </p>
        </header>

        <div className="prose prose-lg max-w-none text-foreground [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mt-12 [&_h2]:mb-4 [&_p]:text-muted-foreground [&_p]:leading-relaxed [&_p]:mb-4">

          <h2>Is my Google ranking drop real, and when did it start?</h2>
          <p>
            Confirm the drop in Search Console, not in a rank tracker, and pin down the exact date it began.
            Rank trackers report positions for queries that may have no real demand, so they can exaggerate a problem or invent one.
          </p>
          <p>
            Google&apos;s own{' '}
            <a href="https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" className={ext} target="_blank" rel="noopener noreferrer">guide to debugging traffic drops</a>{' '}
            gives a clean method. Set the Performance report to the last 16 months, use the Compare tab to line up the drop against the previous period,
            and sort the Pages table by &quot;Clicks Difference&quot; to find the pages hurt most. It also says to focus mainly on impressions and clicks,
            and to investigate only dramatic, persistent position drops.
          </p>
          <p>
            When our own impressions collapsed in July 2026, our first mistake was trusting the wrong dashboard. A large share of the &quot;lost&quot; impressions
            in our data came from rank-tracker artefacts: odd queries like &quot;award-winning&quot; plus a service plus a city that no human actually types.
            Once we filtered those out, the real loss was still serious, but at least we were looking at the real problem.
          </p>

          <h2>Is it a technical fault, a manual action, or an algorithm update?</h2>
          <p>
            Rule out technical and security problems first, then open the Manual Actions report in Search Console.
            A clean report means no human reviewer has penalised your site, so the cause is technical or algorithmic.
          </p>
          <p>
            Google lists the usual suspects in its{' '}
            <a href="https://developers.google.com/search/docs/monitor-debug/debugging-search-traffic-drops" className={ext} target="_blank" rel="noopener noreferrer">debugging guide</a>:
            algorithm updates, technical issues, security issues, spam issues, seasonality and site moves. The{' '}
            <a href="https://support.google.com/webmasters/answer/9044175" className={ext} target="_blank" rel="noopener noreferrer">Manual Actions report</a>{' '}
            is where a human reviewer&apos;s decision shows up, with a green check mark when there is none. Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/essentials/spam-policies" className={ext} target="_blank" rel="noopener noreferrer">spam policies</a>{' '}
            add that violations are found by automated systems and, when needed, human review, which is why most demotions never come with a notice.
          </p>
          <p>Here is how the five causes compare.</p>

          <div className="my-8 overflow-x-auto">
            <table className="w-full text-left border-collapse border border-border">
              <thead>
                <tr className="bg-primary/5">
                  <th className="p-4 border border-border font-bold">Cause</th>
                  <th className="p-4 border border-border font-bold">How to spot it</th>
                  <th className="p-4 border border-border font-bold">Where to check</th>
                  <th className="p-4 border border-border font-bold">What to do</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 border border-border">Technical fault</td>
                  <td className="p-4 border border-border">Pages missing from the index, crawl or server errors</td>
                  <td className="p-4 border border-border">Page indexing, Crawl stats, URL Inspection</td>
                  <td className="p-4 border border-border">Fix the fault, then wait for a recrawl</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Security issue</td>
                  <td className="p-4 border border-border">Browser warnings, clicks fall</td>
                  <td className="p-4 border border-border">Security Issues report</td>
                  <td className="p-4 border border-border">Clean the site and request a review</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Manual action</td>
                  <td className="p-4 border border-border">A message and a listed action</td>
                  <td className="p-4 border border-border">Manual Actions report</td>
                  <td className="p-4 border border-border">Fix every affected page, then Request Review</td>
                </tr>
                <tr className="bg-card">
                  <td className="p-4 border border-border">Algorithm or core update</td>
                  <td className="p-4 border border-border">Drop starts in an update window, nothing in Manual Actions</td>
                  <td className="p-4 border border-border">Search Status Dashboard dates against your Performance report</td>
                  <td className="p-4 border border-border">Improve quality across the whole site, then wait</td>
                </tr>
                <tr>
                  <td className="p-4 border border-border">Authority gap</td>
                  <td className="p-4 border border-border">Strong content, but pages stay unindexed or stuck deep in results</td>
                  <td className="p-4 border border-border">Page indexing report, your link and review profile</td>
                  <td className="p-4 border border-border">Earn genuine links and reviews from other trusted sites</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p>
            Our Manual Actions report showed no issues. That told us we were dealing with an algorithmic quality demotion, not a penalty,
            and that no appeal would fix it.
          </p>

          <h2>What should I do after a core update drop?</h2>
          <p>
            Wait at least a full week after the update finishes, then compare that week with the week before the rollout began.
            Google says core updates are broad and do not target specific sites or pages.
          </p>
          <p>
            That timing comes straight from{' '}
            <a href="https://developers.google.com/search/docs/appearance/core-updates" className={ext} target="_blank" rel="noopener noreferrer">Google&apos;s core updates guidance</a>,
            which also says to check small and large position drops separately and to analyse Web Search, Images, Video and News on their own.
            The reason for the wait is simple: rankings are still moving while the rollout runs, so panic edits made mid-update fix nothing and muddy your data.
          </p>
          <p>
            Keep a change log with the date, the page and what you changed. When results arrive weeks later, you will want to know which change,
            if any, deserves the credit.
          </p>

          <h2>Will rewriting or adding content bring my rankings back?</h2>
          <p>
            Only if content is the real weakness. Google has no preferred word count, and it rewards first-hand experience, clear sourcing and trust over volume.
          </p>
          <p>
            Google&apos;s guidance on{' '}
            <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" className={ext} target="_blank" rel="noopener noreferrer">helpful, reliable, people-first content</a>{' '}
            says trust is the most important of the E-E-A-T qualities. It also lists search-engine-first warning signs, including mass-producing content
            across many topics, changing dates to look fresh and writing to a target word count.
          </p>
          <p>
            Our main <Link href="/services/seo-services-johannesburg" className="text-primary hover:underline">SEO services page</Link> was already longer than the pages outranking it,
            so adding more words would have been the wrong fix. What we did instead was remove claims we could not back up: false trust signals and statistics with no citation.
            We also merged thin city pages for areas we do not serve into one stronger page, and cut the copy-and-paste boilerplate from our location pages.
            That cleanup was worth doing because it made the site more honest, but it did not bring our rankings back on its own.
          </p>

          <h2>Should I disavow backlinks to recover?</h2>
          <p>
            Almost never. Google built the disavow tool for sites with a manual action for unnatural links, or sites likely to get one because of paid links or link schemes.
          </p>
          <p>
            Google&apos;s{' '}
            <a href="https://support.google.com/webmasters/answer/2648487" className={ext} target="_blank" rel="noopener noreferrer">disavow documentation</a>{' '}
            calls it an advanced feature to use with caution, because misuse can hurt your performance. It also says Google can usually tell which links to trust on its own.
            Disavowing &quot;toxic&quot; links flagged by a third-party tool, without a manual action, is effort spent in the wrong place.
          </p>
          <p>
            In our case there was nothing toxic to remove anyway. Our problem was the opposite: the link profile was thin, not dirty.
          </p>

          <h2>What if the real problem is authority, not content?</h2>
          <p>
            When your content is already strong and your pages still will not rank or even get indexed, the bottleneck is usually authority:
            links and reviews from other trusted sites, not more words on the page.
          </p>
          <p>
            This is the part most recovery guides skip, and it is the lesson that cost us the most time. Several of our service pages sat at
            &quot;Discovered, currently not indexed&quot; in Search Console. We ruled out our sitemap, our internal linking and robots.txt, then requested indexing for every stuck page.
            Only a few got in quickly, and they were the ones linked from our strongest hub pages. That told us the issue was not a technical bug.
            Google knew the pages existed and was not spending crawl effort on them.
          </p>
          <p>
            Then we looked at who actually vouched for us. Most of our backlinks came from client sites we had built, credited in a footer, plus the founder&apos;s own site.
            There was almost no real third-party endorsement in the link graph. We also made a second mistake: we assumed agency directory listings would add link authority.
            They do not. Those links route through tracking redirects or carry nofollow, so they help with brand citations, referral clicks and reviews, but not with link authority.
          </p>
          <p>
            Google&apos;s{' '}
            <a href="https://developers.google.com/search/docs/fundamentals/creating-helpful-content" className={ext} target="_blank" rel="noopener noreferrer">people-first content guidance</a>{' '}
            puts trust at the centre, and trust is exactly what outside links and reviews supply. So the plan now is to ask the clients behind our case studies,
            such as <Link href="/projects/sozim-consultancy-case-study" className="text-primary hover:underline">Sozim Consultancy</Link>, for reviews,
            and to pitch those case studies to real publications for editorial links. If you want a second pair of eyes on your own site,
            our <Link href="/free-seo-audit" className="text-primary hover:underline">free SEO audit</Link> is a good starting point,
            and our guide to <Link href="/blog/what-is-local-seo-south-africa" className="text-primary hover:underline">local SEO in South Africa</Link> covers the reviews and citations side.
          </p>

          <h2>How long does recovery take, and will my traffic come back?</h2>
          <p>
            Expect months, not weeks, and no guarantee. Google says some changes can take effect in a few days, but it could take several months, and a later core update may be needed.
          </p>
          <p>
            That is straight from{' '}
            <a href="https://developers.google.com/search/docs/appearance/core-updates" className={ext} target="_blank" rel="noopener noreferrer">Google&apos;s core updates guidance</a>,
            which also states there is no guarantee that changes will produce a noticeable impact. The independent data is sobering.{' '}
            <a href="https://www.seroundtable.com/google-helpful-content-update-recovery-data-38358.html" className={ext} target="_blank" rel="noopener noreferrer">Glenn Gabe tracked about 400 sites</a>{' '}
            hit hard by the September 2023 helpful content update. After the August 2024 core update, 88 of them (about 22%) were up 20% or more,
            while 51 (about 13%) fell further, and full recoveries were what he called an anomaly. Earlier,{' '}
            <a href="https://www.seroundtable.com/google-helpful-content-recovery-core-update-37095.html" className={ext} target="_blank" rel="noopener noreferrer">his March 2024 snapshot showed zero recoveries</a>,
            though the rollout was still in progress.
          </p>
          <p>
            We are still working on our own recovery, and I would rather tell you that than sell you a tidy success story. Our indexing has improved in places,
            but we cannot honestly credit a single change for it, and we are not back where we were. Judge a fix after weeks, not days.
            If you want to see what a realistic plan costs, our <Link href="/services/seo-pricing" className="text-primary hover:underline">SEO pricing</Link> page lays it out.
          </p>
        </div>

        <FaqSection faqs={faqs} title="Google Ranking Drop FAQs" />

        <section className="container-wide mx-auto px-4 pb-8 max-w-3xl">
          <h2 className="text-xl font-bold mb-4">Related Articles</h2>
          <ul className="space-y-2 list-disc list-inside text-muted-foreground">
            <li><Link href="/blog/what-is-local-seo-south-africa" className="text-primary hover:underline">What is Local SEO? A Guide for South African Businesses (2026)</Link></li>
            <li><Link href="/blog/seo-for-startups-south-africa" className="text-primary hover:underline">SEO for Startups in South Africa — A Growth Strategy Guide</Link></li>
            <li><Link href="/blog/what-is-generative-engine-optimization" className="text-primary hover:underline">What is Generative Engine Optimization (GEO)?</Link></li>
          </ul>
        </section>

        <AuthorBio />
      </article>
    </main>
  )
}
