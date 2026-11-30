import { createFileRoute } from '@tanstack/react-router'
import { Disclaimer } from '@/components/disclaimer'
import { Inline } from '@/components/rich-text'
import { ui, type Lang } from '@/lib/i18n'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/$lang/about')({
  head: ({ params }) => {
    const lang = params.lang as Lang
    return seo({
      lang, rest: '/about',
      title: lang === 'en' ? 'About TCM Daily' : '关于中医日日养',
      description: lang === 'en' ? 'Why we share simple daily Traditional Chinese Medicine habits, and how our content is reviewed.' : '我们为什么分享简单的日常中医养生习惯，以及内容如何审核。',
    })
  },
  component: About,
})

function About() {
  const lang = Route.useParams().lang as Lang
  return (
    <article className="mx-auto max-w-3xl space-y-5 py-8 text-[17px] leading-relaxed">
      <h1 className="text-4xl font-bold">{ui.about[lang]}</h1>
      {lang === 'en' ? (
        <>
          <p>TCM Daily makes Traditional Chinese Medicine a daily habit, not something you think of only when you are unwell. Every page ends with one small thing you can do today.</p>
          <p><Inline lang={lang} text="Organs are always shown with their five element, for example [[liver]] or [[kidneys]]. Hover any term for its meaning." /></p>
          <h2 className="text-2xl font-bold">How content is checked</h2>
          <p>Guides are written or reviewed by a registered TCM practitioner and carry their name. Content still awaiting review is marked and kept out of search engines until it is signed off.</p>
        </>
      ) : (
        <>
          <p>中医日日养希望让中医成为每天的习惯，而不是生病时才想起。每个页面结尾都有一件今天就能做的小事。</p>
          <p><Inline lang={lang} text="脏腑名称一律标注五行，例如[[liver]]或[[kidneys]]。将鼠标移到术语上即可查看释义。" /></p>
          <h2 className="text-2xl font-bold">内容如何审核</h2>
          <p>养生指南由注册中医师撰写或审核，并署名。待审核的内容会明确标注，在审核通过前不会被搜索引擎收录。</p>
        </>
      )}
      <Disclaimer lang={lang} />
    </article>
  )
}
