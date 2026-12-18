import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'القافلة | نموذج تجريبي لإدارة الأصول وسياق الوكلاء' },
      {
        name: 'description',
        content:
          'مشروع القافلة يوثّق نماذج لتنظيم الأصول ومصادر المعرفة وسياق الوكلاء. تعرّف على العمارة والمستودعات وحالة التنفيذ التجريبية.',
      },
      { name: 'author', content: 'وسام حاج محمد — Wissam Hajj Mohammad' },
      { property: 'og:type', content: 'website' },
      { property: 'og:title', content: 'القافلة | نموذج تجريبي لإدارة الأصول وسياق الوكلاء' },
      {
        property: 'og:description',
        content:
          'مشروع القافلة يوثّق نماذج لتنظيم الأصول ومصادر المعرفة وسياق الوكلاء. تعرّف على العمارة والمستودعات وحالة التنفيذ التجريبية.',
      },
      { property: 'og:site_name', content: 'القافلة | Al-Qafila' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: 'القافلة | نموذج تجريبي لإدارة الأصول وسياق الوكلاء' },
      {
        name: 'twitter:description',
        content:
          'مشروع القافلة يوثّق نماذج لتنظيم الأصول ومصادر المعرفة وسياق الوكلاء. تعرّف على العمارة والمستودعات وحالة التنفيذ التجريبية.',
      },
    ],
    links: [
      { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
      { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossOrigin: 'anonymous' },
      {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Tajawal:wght@300;400;500;700;900&display=swap',
      },
      {
        rel: 'stylesheet',
        href: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <head>
        <HeadContent />
      </head>
      <body className="font-sans antialiased bg-sovereign-deep text-slate-50">
        {children}
        <Scripts />
      </body>
    </html>
  )
}
