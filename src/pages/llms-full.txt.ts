import type { APIRoute } from "astro";
import { buildLlmsTxt } from "../config/routes";
import { SITE_CONFIG } from "../config/site";
import {
  CHANGELOG_ENTRIES,
  CIS_COUNTRY_GUIDES,
  FAQ_ITEMS,
  KZ_RESIDENCY_FORK,
  KZ_VERIFICATION_METHODS,
  REJECTION_CASES,
  SOURCE_REFERENCES,
} from "../data/verification";

export const GET: APIRoute = () => {
  const sections: string[] = [
    buildLlmsTxt().trim(),
    "---",
    "## 1. Казахстан — развилка: резиденты vs нерезиденты РК",
    ...KZ_RESIDENCY_FORK.map(
      (g) =>
        `### ${g.title} (${g.subtitle})\n- Работает:\n${g.works.map((w) => `  - ${w}`).join("\n")}\n- Не работает:\n${g.doesNotWork.map((n) => `  - ${n}`).join("\n")}`
    ),
    "---",
    `## 2. Казахстан — ${KZ_VERIFICATION_METHODS.length} способов Proof of Address`,
    ...KZ_VERIFICATION_METHODS.map(
      (m, i) =>
        `### A1.${i + 1} ${m.title}\n- Категория Google: ${m.officialGoogleCategory}\n- Стоимость: ${m.costLabel} | Срок: ${m.timeEstimate} | Канал: ${m.channelLabel}\n- Проходимость: ${m.reliabilityLabel}\n- Суть: ${m.subtitle} ${m.summary}\n- Шаги:\n${m.steps.map((s, idx) => `  ${idx + 1}. ${s}`).join("\n")}\n- Важно: ${m.caveats.join(" ")}`
    ),
    "---",
    "## 2. Страны СНГ (5 стран) — https://verify.drugoi.dev/cis/",
    ...CIS_COUNTRY_GUIDES.map(
      (c) =>
        `### ${c.name} (${c.code}) — ${c.shortStatus}\n- Оплата и выплаты: ${c.paymentAndPayoutNote}\n- Документы личности: ${c.acceptedIds.join("; ")}\n- Proof of Address: ${c.workingProofOfAddress.join("; ")}\n- Телефон и SMS: ${c.phoneNote}\n- Риски: ${c.pitfalls.join("; ")}`
    ),
    "---",
    "## 3. Отказы, SMS и Deadlock — https://verify.drugoi.dev/rejections/",
    ...REJECTION_CASES.map(
      (r, i) =>
        `### C1.${i + 1} ${r.symptom} (${r.codeLabel})\n- Причина: ${r.realCause}\n- Исправление:\n${r.fixSteps.map((s, idx) => `  ${idx + 1}. ${s}`).join("\n")}`
    ),
    "---",
    "## 4. Частые вопросы (FAQ) — https://verify.drugoi.dev/faq/",
    ...FAQ_ITEMS.map((f) => `### ${f.question}\n${f.answer}`),
    "---",
    "## 5. Журнал обновлений — https://verify.drugoi.dev/changelog/",
    ...CHANGELOG_ENTRIES.map(
      (c) => `- **${c.dateIso}** — ${c.title}: ${c.summary} (${SITE_CONFIG.url}${c.affectedPath})`
    ),
    "---",
    "## 6. Официальные источники",
    ...SOURCE_REFERENCES.map((s, i) => `${i + 1}. [${s.title}](${s.url}) — ${s.note}`),
  ];

  return new Response(`${sections.join("\n\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
