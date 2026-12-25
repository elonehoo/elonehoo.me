import { createFileRoute, notFound } from '@tanstack/react-router'
import dayjs from 'dayjs'
import { MarkdownContent } from '../components/MarkdownContent'
import { getContent } from '../content'

export const Route = createFileRoute('/$type/$id')({
  loader: ({ params }) => {
    const record = getContent(`/${params.type}/${params.id}`)
    if (!record)
      throw notFound()
    return record
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: loaderData ? `${loaderData.title} - Elone Hoo` : 'Elone Hoo' },
      { name: 'description', content: loaderData?.description || '' },
    ],
  }),
  component: ContentDetailPage,
})

function ContentDetailPage() {
  const record = Route.useLoaderData()
  return (
    <article>
      <h1 className="mt-2 flex items-baseline gap-x-2 text-[1.5rem] font-semibold leading-[1.32] tracking-[-0.02em] text-gray-12 text-balance before:shrink-0 before:select-none before:font-mono before:text-[1rem] before:font-medium before:text-action before:content-['#']">
        {record.title}
      </h1>
      <div className="mt-2.5 flex items-center gap-x-1.5 text-[0.8125rem] leading-[1.4] tabular-nums text-gray-9">
        {record.date && <time dateTime={record.date}>{dayjs(record.date).format('M月D日')}</time>}
        {record.date && record.duration && <span aria-hidden="true">·</span>}
        {record.duration && <span>{record.duration}</span>}
      </div>
      <div className="prose-md mt-7">
        <MarkdownContent record={record} />
      </div>
    </article>
  )
}
