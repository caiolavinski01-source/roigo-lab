import type { Metadata } from "next"

import { Pending } from "@/components/dev/pending"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { PageShell } from "@/components/layout/page-shell"
import { contact } from "@/lib/contact"
import { privacyPath, siteName } from "@/lib/site"

const title = "Política de privacidade"
const description = `Como a ${siteName} trata dados pessoais de quem visita o site e entra em contato, conforme a LGPD.`

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: privacyPath },
  // openGraph da página substitui o do layout inteiro: repete título e imagem
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    url: privacyPath,
    title: `${title} | ${siteName}`,
    description,
    images: ["/opengraph-image"],
  },
}

// Texto ligado ao comportamento real do site: sem formulários, contato via
// WhatsApp, hospedagem na Vercel e analytics só se o ID do GA4 estiver configurado.
const hasAnalytics = Boolean(process.env.NEXT_PUBLIC_GA_ID)

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <h2 className="font-display text-xl font-semibold tracking-[-0.02em] text-white md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 text-[0.9375rem] leading-relaxed text-white/70 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-brand">
        {children}
      </div>
    </section>
  )
}

export default function PrivacyPolicyPage() {
  return (
    <PageShell>
      <article className="mx-auto max-w-3xl px-5 pt-36 pb-24 sm:px-8 md:pt-40">
        <Breadcrumbs
          items={[
            { name: "Início", path: "/" },
            { name: "Política de privacidade", path: privacyPath },
          ]}
        />
        <h1 className="mt-8 font-display text-[clamp(2rem,1.3rem+2.2vw,3rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-balance text-white">
          Política de <span className="text-brand-gradient">privacidade</span>
          <span className="text-brand">.</span>
        </h1>
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-white/60">
          Esta política explica como a {siteName} trata os dados pessoais de quem visita este site e entra em
          contato com a gente, de acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          <Pending>data de vigência desta versão</Pending>
        </p>

        <Section title="1. Quem é o responsável pelos dados">
          <p>
            O controlador dos dados é a {siteName}, assessoria em marketing.
            <Pending>razão social, CNPJ e endereço</Pending>
          </p>
        </Section>

        <Section title="2. Quais dados tratamos">
          <ul>
            <li>
              <strong className="text-white">Dados técnicos de acesso.</strong> Ao abrir o site, o provedor de
              hospedagem registra dados como endereço IP, tipo de navegador, páginas acessadas, data e hora, usados
              para manter o site seguro e funcionando.
            </li>
            <li>
              <strong className="text-white">Contato pelo WhatsApp.</strong> O site não tem formulários. Quando você
              clica em um botão de contato, é direcionado ao WhatsApp, e as informações que decidir enviar (como
              nome, telefone e mensagem) são usadas para responder e preparar uma proposta.
            </li>
            {hasAnalytics && (
              <li>
                <strong className="text-white">Estatísticas de visita.</strong> Usamos o Google Analytics para
                entender, de forma agregada, como o site é utilizado. Os cookies de medição só são ativados com o seu
                consentimento.
              </li>
            )}
          </ul>
        </Section>

        <Section title="3. Para que usamos e com qual base legal">
          <ul>
            <li>Responder seu contato e elaborar propostas: procedimentos preliminares a um contrato (art. 7º, V).</li>
            <li>Segurança e funcionamento do site: legítimo interesse (art. 7º, IX).</li>
            {hasAnalytics && <li>Estatísticas de visita: consentimento (art. 7º, I).</li>}
          </ul>
        </Section>

        <Section title="4. Cookies e armazenamento no navegador">
          <p>
            {hasAnalytics
              ? "Além do armazenamento técnico necessário para o site funcionar, usamos cookies de medição apenas com o seu consentimento. Não usamos cookies de publicidade."
              : "O site usa apenas o armazenamento técnico necessário para funcionar. Não usamos cookies de publicidade nem de rastreamento."}
          </p>
        </Section>

        <Section title="5. Com quem compartilhamos">
          <p>Não vendemos dados pessoais. Compartilhamos apenas com fornecedores necessários para operar:</p>
          <ul>
            <li>Vercel, provedora de hospedagem do site.</li>
            <li>WhatsApp (Meta), canal de atendimento escolhido por você.</li>
            {hasAnalytics && <li>Google, para as estatísticas de visita.</li>}
          </ul>
          <p>Alguns desses fornecedores podem tratar dados fora do Brasil, com as salvaguardas previstas na LGPD.</p>
        </Section>

        <Section title="6. Por quanto tempo guardamos">
          <p>
            Mantemos os dados pelo tempo necessário para as finalidades acima ou para cumprir obrigações legais.
            Depois disso, eles são excluídos ou anonimizados.
          </p>
        </Section>

        <Section title="7. Seus direitos">
          <p>Você pode, a qualquer momento, pedir:</p>
          <ul>
            <li>confirmação de que tratamos seus dados e acesso a eles;</li>
            <li>correção de dados incompletos, inexatos ou desatualizados;</li>
            <li>anonimização, bloqueio ou eliminação de dados desnecessários;</li>
            <li>portabilidade e informações sobre compartilhamento;</li>
            <li>revogação do consentimento, quando essa for a base legal.</li>
          </ul>
        </Section>

        <Section title="8. Como falar com a gente">
          <p>
            Para exercer seus direitos ou tirar dúvidas sobre esta política, fale com a gente pelo{" "}
            <a
              href={contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline decoration-brand/60 underline-offset-4 hover:decoration-brand"
            >
              WhatsApp {contact.whatsappDisplay}
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
            .<Pending>e-mail de privacidade e nome do encarregado (DPO)</Pending>
          </p>
        </Section>

        <Section title="9. Atualizações">
          <p>Esta política pode ser atualizada. A versão vigente estará sempre nesta página.</p>
        </Section>
      </article>
    </PageShell>
  )
}
