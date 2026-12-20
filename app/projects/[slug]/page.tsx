import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import lazyLoad from 'next/dynamic'
import ProjectHero from '@/components/pages/projects/Detail/ProjectHero'
import { projects } from '@/lib/portfolio-data'

export const dynamic = 'force-static'

const ProjectCTA = lazyLoad(() =>
  import('@/components/pages/projects/Detail/ProjectCTA').then(
    (mod) => mod.ProjectCTA,
  ),
)
import { breadcrumbSchema } from '@/app/structured-data/schemas'

const projectBySlug = new Map(projects.map((p) => [p.slug, p]))

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }))
}

function truncateMeta(text: string, max = 160): string {
  if (text.length <= max) return text
  const trimmed = text.slice(0, max - 3)
  const lastSpace = trimmed.lastIndexOf(' ')
  return (lastSpace > 0 ? trimmed.slice(0, lastSpace) : trimmed) + '...'
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = projectBySlug.get(slug)

  if (!project) {
    return {
      title: 'Project Not Found',
      description: 'The requested project could not be found.',
    }
  }

  const metaDesc = truncateMeta(project.description)
  const metaTitle = project.metaTitle ?? project.title

  return {
    title: metaTitle,
    description: metaDesc,
    alternates: {
      canonical: `https://www.nostalgic-studio.co.za/projects/${project.slug}`,
    },
    openGraph: {
      title: metaTitle,
      description: metaDesc,
      url: `https://www.nostalgic-studio.co.za/projects/${project.slug}`,
      siteName: 'Nostalgic Studio',
      type: 'website',
      images: [
        {
          url: project.image,
          width: 1200,
          height: 630,
          alt: project.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      site: '@studionostalgic',
      creator: '@studionostalgic',
      title: metaTitle,
      description: metaDesc,
      images: [project.image],
    },
  }
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = projectBySlug.get(slug)
  const currentIndex = projects.findIndex((p) => p.slug === slug)
  const otherProjects = projects.filter((p) => p.slug !== slug)
  const relatedProjects = otherProjects.length
    ? Array.from(
        { length: Math.min(3, otherProjects.length) },
        (_, i) => otherProjects[(currentIndex + i) % otherProjects.length],
      )
    : []

  if (!project) {
    return (
      <main className="min-h-screen bg-background">
        <ProjectHero slug={slug} />
        <ProjectCTA />
      </main>
    )
  }

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    image: `https://www.nostalgic-studio.co.za${project.image}`,
    author: {
      '@type': 'Organization',
      name: 'Nostalgic Studio',
      url: 'https://www.nostalgic-studio.co.za',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Nostalgic Studio',
      url: 'https://www.nostalgic-studio.co.za',
    },
    datePublished: '2024-01-01',
    about: {
      '@type': 'Thing',
      name: project.category,
    },
    associatedMedia: {
      '@type': 'MediaObject',
      contentUrl: `https://www.nostalgic-studio.co.za${project.image}`,
    },
  }

  const breadcrumb = breadcrumbSchema([
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.client, url: `/projects/${project.slug}` },
  ])

  return (
    <main className="min-h-screen bg-background">
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
      </>
      <ProjectHero slug={slug} />

      <section className="pb-16 md:pb-24">
        <div className="container-wide mx-auto px-4 md:px-8">
          <div className="max-w-3xl mx-auto">
            {/* Breadcrumb */}
            <nav
              className="mb-8 text-sm text-muted-foreground"
              aria-label="Breadcrumb"
            >
              <Link href="/projects" className="hover:underline">
                Projects
              </Link>
              <span className="mx-2" aria-hidden="true">
                /
              </span>
              <span>{project.client}</span>
            </nav>

            {/* Project Metadata Card */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10 p-6 bg-card border border-border rounded-2xl">
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                  Client
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {project.client}
                </p>
              </div>
              {project.industry ? (
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                    Industry
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {project.industry}
                  </p>
                </div>
              ) : null}
              {project.location ? (
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-foreground">
                    {project.location}
                  </p>
                </div>
              ) : null}
              <div>
                <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                  Timeline
                </p>
                <p className="text-sm font-semibold text-foreground">
                  {project.timeline}
                </p>
              </div>
              {project.services && project.services.length > 0 ? (
                <div className="col-span-2 md:col-span-1">
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                    Services Delivered
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {project.services.map((s) => (
                      <span
                        key={s}
                        className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              {project.liveUrl && project.liveUrl !== '#' ? (
                <div>
                  <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mb-1">
                    Live Website
                  </p>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-primary hover:underline"
                  >
                    {project.liveUrl.replace('https://www.', '')}
                  </a>
                </div>
              ) : null}
            </div>

            <h2 className="text-2xl font-bold mb-6 text-foreground">
              Project Overview
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-8">
              {project.description}
            </p>

            {project.challenge ? (
              <>
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  The Challenge
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {project.challenge}
                </p>
              </>
            ) : null}

            {project.approach ? (
              <>
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  Our Approach
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {project.approach}
                </p>
              </>
            ) : null}

            {project.results && project.results.length > 0 ? (
              <>
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  Results
                </h3>
                <ul className="space-y-3 mb-8">
                  {project.results.map((result) => (
                    <li key={result} className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                      <span className="text-muted-foreground">{result}</span>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <>
                <h3 className="text-xl font-bold mb-4 text-foreground">
                  What We Delivered
                </h3>
                <ul className="space-y-3 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="text-muted-foreground">
                      Custom website design tailored to brand identity
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="text-muted-foreground">
                      Responsive layout optimized for all devices
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="text-muted-foreground">
                      SEO-optimized structure for better search visibility
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                    <span className="text-muted-foreground">
                      Fast loading times with optimized performance
                    </span>
                  </li>
                </ul>
              </>
            )}

            <h3 className="text-xl font-bold mb-4 text-foreground">
              Technologies Used
            </h3>
            <div className="flex flex-wrap gap-2">
              {(
                project.technologies || [
                  'Next.js',
                  'React',
                  'TypeScript',
                  'Tailwind CSS',
                  'Framer Motion',
                ]
              ).map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-secondary rounded-full text-sm text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* SEO Work Completed */}
            <div className="mt-10 p-6 bg-primary/5 border border-primary/10 rounded-2xl">
              <h3 className="text-lg font-bold mb-3 text-foreground">
                SEO Work Completed
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                For this project, we focused on:
              </p>
              <ul className="space-y-1.5">
                {[
                  'SEO-friendly page structure',
                  'Clear service or offer pages',
                  'Fast mobile performance',
                  'Metadata for key pages',
                  'Internal linking',
                  'Contact and enquiry flow',
                  'Structured data where relevant',
                  'Google indexing readiness',
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <span className="w-1 h-1 rounded-full bg-primary shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 p-6 bg-card border border-border rounded-2xl">
              <p className="text-sm text-muted-foreground">
                <strong className="text-foreground">Timeline:</strong>{' '}
                {project.timeline} ·{' '}
                <strong className="text-foreground">Client:</strong>{' '}
                {project.client}
                {project.location ? (
                  <>
                    {' · '}
                    <strong className="text-foreground">Location:</strong>{' '}
                    {project.location}
                  </>
                ) : null}
                {project.industry ? (
                  <>
                    {' · '}
                    <strong className="text-foreground">Industry:</strong>{' '}
                    {project.industry}
                  </>
                ) : null}
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* Project Philosophy Section - SEO Hydration */}
      <section className="container-wide mx-auto px-4 py-20 border-t border-border/50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold mb-8 text-center md:text-left">
            Methodology & Technical Execution
          </h2>
          <div className="grid md:grid-cols-2 gap-12 text-muted-foreground leading-relaxed">
            <div>
              <p className="mb-6">
                Every project at Nostalgic Studio begins with a deep dive into
                user psychology and technical performance. For{' '}
                <strong>{project.title}</strong>, we focused on creating a
                seamless digital journey that translates complex brand values
                into intuitive user interfaces. Our approach combines the
                high-speed rendering of Next.js with meticulously crafted design
                systems that ensure brand consistency across all touchpoints.
              </p>
              <p>
                We believe that a website should be more than just a digital
                brochure; it should be a high-performance engine for business
                growth. By optimizing for Core Web Vitals and implementing
                advanced SEO strategies, we ensure that projects like this not
                only look beautiful but also deliver measurable results and stay
                visible in an increasingly competitive digital landscape.
              </p>
              {project.category === 'SEO & Digital Marketing' ? (
                <p className="mt-6">
                  This work is part of our{' '}
                  <Link
                    href="/services/seo-services-johannesburg"
                    className="text-primary underline underline-offset-4"
                  >
                    SEO services in Johannesburg
                  </Link>
                  .
                </p>
              ) : (
                <p className="mt-6">
                  This project was built as part of our{' '}
                  <Link
                    href="/services/web-design-johannesburg"
                    className="text-primary underline underline-offset-4"
                  >
                    web design in Johannesburg
                  </Link>{' '}
                  service.
                </p>
              )}
            </div>
            <div>
              <p className="mb-6">
                The technical architecture of this project leverages the latest
                in web standards. From server-side rendering (SSR) for instant
                perceived performance to atomic design principles for scalable
                component libraries, every line of code is written with
                longevity and scalability in mind. We prioritize accessibility
                (WCAG) and responsive design, ensuring a premium experience for
                every user, regardless of their device.
              </p>
              <p>
                Our commitment to excellence extends beyond the launch. We
                continuously monitor and refine the digital experiences we
                build, ensuring they evolve alongside the brands they represent.
                This project stands as a testament to our vision of combining
                nostalgic design sensibilities with the cutting-edge
                capabilities of modern web engineering.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* More Projects — server-rendered for full crawlability */}
      <section
        className="py-16 border-t border-border"
        aria-label="More projects"
      >
        <div className="container-wide mx-auto px-4 md:px-8">
          <h2 className="text-2xl font-bold mb-8 text-center">More Projects</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProjects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="group block overflow-hidden rounded-2xl border border-border bg-card hover:border-primary/50 transition-colors duration-300"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <Image
                        src={p.image}
                        alt={p.title}
                        width={600}
                        height={400}
                        unoptimized
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-primary font-medium mb-1">
                        {p.category}
                      </p>
                      <h3 className="font-semibold text-sm text-foreground leading-snug">
                        {p.title}
                      </h3>
                    </div>
                  </Link>
                </li>
              ))}
          </ul>
          <div className="text-center mt-8">
            <Link
              href="/projects"
              className="text-sm text-primary font-medium hover:underline"
            >
              View all projects →
            </Link>
          </div>
        </div>
      </section>

      <ProjectCTA />
    </main>
  )
}
