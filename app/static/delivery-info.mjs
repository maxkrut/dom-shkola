const escape = text => String(text ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const validDate = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const dateText = value => validDate(value) ? value.split('-').reverse().join('.') : 'не указана';

export function documentSetsHtml(value, originalDocument) {
  if (value?.schema !== 1 || value.kind !== 'accepted_district_document_sets' || !Array.isArray(value.districts)
      || value.districts.length !== 18 || new Set(value.districts.map(d => d.district)).size !== 18) throw new Error('Нет подтверждённого набора районов');
  return value.districts.map(district => {
    if (!district.district || !Array.isArray(district.documents) || !district.documents.length
        || district.source_set_checked_at !== null && !validDate(district.source_set_checked_at)) throw new Error('Некорректные сведения района');
    const rows = district.documents.map((doc, index) => {
      if (!validDate(doc.act_date) || !doc.act_number || !Array.isArray(doc.sources) || !doc.sources.length) throw new Error('Некорректная дата документа');
      const links = doc.sources.map(source => originalDocument(source.source_raw_file, source.sha256)).filter(link => link?.url);
      const unique = [...new Map(links.map(link => [link.url, link])).values()];
      const label = `№${escape(doc.act_number)}`;
      const document = unique.length ? unique.map((link, i) => `<a href="${escape(link.url)}" target="_blank" rel="noopener noreferrer" title="${escape([link.label, link.note].filter(Boolean).join(' · '))}">${i ? 'Ещё источник' : label} ↗</a>`).join(' · ') : `<span title="Официальная ссылка не подтверждена">${label} <span class="freshness-note">(без ссылки)</span></span>`;
      return `<tr>${index === 0 ? `<th scope="rowgroup" rowspan="${district.documents.length}">${escape(district.district)}</th>` : ''}<td>${document}<span class="freshness-act-date">${dateText(doc.act_date)}</span></td>${index === 0 ? `<td class="date-cell" rowspan="${district.documents.length}">${dateText(district.source_set_checked_at)}</td>` : ''}</tr>`;
    }).join('');
    return `<tbody>${rows}</tbody>`;
  }).join('');
}

export function buildLabel(info) {
  if (info?.schema !== 1 || typeof info.version !== 'string' || !info.version || info.version.length > 100
      || !['frontend_sha256', 'package_json'].includes(info.version_basis)
      || !/^[a-f0-9]{64}$/.test(info.frontend_sha256 || '')
      || typeof info.built_at !== 'string' || !info.built_at.endsWith('Z') || !Number.isFinite(Date.parse(info.built_at))) throw new Error('Нет проверенных сведений сборки');
  const date = new Intl.DateTimeFormat('ru-RU', { timeZone: 'Europe/Moscow', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(info.built_at));
  return `${info.version_basis === 'package_json' ? 'Версия' : 'Сборка'} ${info.version.replace(/^build-/, '')} · ${date}`;
}

export async function installDeliveryInfo(api) {
  const version = document.getElementById('buildVersion');
  const content = document.getElementById('licenseDocumentSources');
  if (!version || !content) return;
  const data = await api.bootstrap().catch(() => null);
  try {
    const groups = documentSetsHtml(data?.current_document_sets, (...args) => api.originalDocument(...args));
    content.innerHTML = `<p class="freshness-intro">Дата акта указана под его номером. «Проверено» означает дату сверки источников района.</p>
      <div class="freshness-table-scroll" role="region" aria-label="Документы по районам" tabindex="0">
        <table class="freshness-table"><thead><tr><th scope="col">Район</th><th scope="col">Документ и дата</th><th scope="col">Проверено</th></tr></thead>${groups}</table>
      </div>`;
  } catch {
    content.textContent = 'Не удалось загрузить список документов. Обновите страницу.';
  }
  if (!data?.build_info) return;
  try {
    version.textContent = buildLabel(data.build_info);
    version.title = `Дата сборки в UTC — ${data.build_info.built_at}`;
  } catch {
    version.textContent = 'Сведения о сборке недоступны';
  }
  version.hidden = false;
}
