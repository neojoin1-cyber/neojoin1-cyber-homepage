import { usageFor, usageIcon } from './product-usage-20261226.js'

const sections = [
  ['books', '교재', '예스24에 출시한 판본과 개발을 마친 판본을 구분합니다.'],
  ['games', '게임', '스토어별 제공 상태를 각각 표시합니다.'],
  ['apps', '앱·서비스', '학교 서비스와 공개 웹, 개발 중인 작업을 구분합니다.'],
  ['kmong', '크몽 상품', '공식 판매자 페이지에서 확인한 개별 상품입니다.'],
  ['gumroad', 'Gumroad 공개 상품', '공개 판매자 목록의 개별 상품과 무료 샘플입니다.'],
]

// Descriptions summarize the public product titles, not unpublished contents.
const descriptions = {
  'noli-three-korean-folk-games': '공기·제기·딱지 게임의 오프라인 HTML5판입니다. itch.io에서도 같은 게임을 만날 수 있습니다.',
  'global-tax-ready-business-admin-system': '사업 관리용 엑셀 8개 시트와 안내서입니다.',
  'seoul-sorted-free-sample': '서울 여행 키트의 내용을 먼저 살펴볼 수 있는 무료 샘플입니다.',
  'seoul-sorted-trip-kit': '서울 일정, 생활 한국어, 음식과 쇼핑 체크리스트를 모은 여행 키트입니다.',
  'topik-30-day-workbook-free-sample': 'TOPIK 30일 학습 워크북의 1~3일차 무료 샘플입니다.',
  'topik-30-day-workbook': 'TOPIK I을 준비하는 학습자를 위한 30일 워크북입니다.',
  roakyi: '소규모 사업 운영을 정리하는 Notion 템플릿입니다.',
  fazorp: '교사의 학급과 수업 관리를 위한 Notion 템플릿입니다.',
  rwebks: '소상공인이 매장 운영을 정리하는 Notion 템플릿입니다.',
  uhjivh: '교사가 학급과 수업을 정리하는 Notion 템플릿입니다.',
  'quote-invoice': '견적서와 청구서를 정리하려는 이용자를 위한 템플릿입니다.',
  'inventory-sales-tracker': '상품 재고와 판매 기록을 정리하는 템플릿입니다.',
  'savings-goals-sinking-funds-tracker': '저축 목표와 목적별 적립금을 관리하는 템플릿입니다.',
  'landlord-rental-property-tracker': '임대 부동산 기록을 정리하는 템플릿입니다.',
  'paycheck-budget-bill-calendar-debt-payoff': '급여 예산, 지출 일정과 부채 상환을 정리하는 플래너입니다.',
  'handmade-seller-pricing-profit-tracker': '핸드메이드 판매자의 가격과 수익 관리를 돕는 템플릿입니다.',
  'content-calendar-brand-deal-tracker': '콘텐츠 일정과 브랜드 협업 기록을 관리하는 템플릿입니다.',
  'business-expense-mileage-log': '사업 경비와 이동 거리를 기록하는 템플릿입니다.',
  'short-term-rental-roi-calculator': '단기 임대의 수익과 투자 수익률을 계산하는 도구입니다.',
  'event-planner-budget-guests-checklist': '행사 예산, 참석자와 준비 목록을 정리하는 플래너입니다.',
  'project-planner-gantt-chart': '프로젝트 일정과 간트차트를 관리하는 플래너입니다.',
  'class-attendance-tuition-tracker': '수업 출석과 수강료 기록을 관리하는 템플릿입니다.',
  'monthly-income-expense-profit-tracker': '월별 수입, 지출과 수익을 정리하는 템플릿입니다.',
  'client-sales-pipeline-tracker': '고객과 영업 진행 단계를 정리하는 템플릿입니다.',
  epnxcx: '스프레드시트 템플릿 14종을 모은 묶음입니다.',
  gthcyg: '제작자와 크리에이터를 위한 템플릿 3종 묶음입니다.',
  vxcuov: '임대 부동산 관리 템플릿 2종 묶음입니다.',
  hjyldi: '개인 재무 관리 템플릿 2종 묶음입니다.',
  uicqfj: '소규모 사업 관리 템플릿 5종 묶음입니다.',
  'free-expense-mileage-log-lite': '사업 경비와 이동 거리 기록 도구의 무료 Lite 버전입니다.',
}
export { descriptions }

const make = (tag, className, text) => {
  const element = document.createElement(tag)
  if (className) element.className = className
  if (text) element.textContent = text
  return element
}

function link(url, label) {
  const a = make('a', 'record-action', label)
  a.href = url
  if (/^https:\/\//.test(url)) {
    a.target = '_blank'
    a.rel = 'noopener noreferrer'
  }
  return a
}

function card(item, checkedAt, gallery = {}, priceData = {}) {
  const article = make('article', 'record-card')
  article.id = `product-${item.id}`
  if (item.platformLabel) { article.classList.add(item.id === 'stella-toss' ? 'record-platform-toss' : 'record-platform-play'); article.append(make('div', 'record-platform-label', item.platformLabel)) }
  const cover = item.cover || gallery[item.id]?.[0]
  if (cover) {
    const img = make('img', 'record-cover')
    img.src = cover
    img.alt = `${item.name} ${item.group === 'books' ? '표지' : '소개 이미지'}`
    img.loading = 'lazy'
    article.append(img)
  } else {
    const visual = make('div', 'record-visual')
    visual.append(make('span', 'record-visual-kind', '활용 흐름 · 구성 설명'))
    const example = usageFor(item.id)
    if (example) {
      const flow = make('div', 'record-flow')
      example.forEach((step,index) => { const node = make('div', 'record-flow-step'); node.append(usageIcon(index), make('span', '', step)); flow.append(node) })
      visual.append(flow)
    } else visual.append(make('strong', '', item.name))
    article.append(visual)
  }
  const copy = make('div', 'record-copy')
  copy.append(make('span', `record-badge${item.status === '출시' || item.status === '예스24 출시' ? '' : ' wait'}`, item.displayStatus || item.status))
  copy.append(make('h3', '', item.cardTitle || item.name))
  if (item.statusNote) copy.append(make('p', 'record-meta', item.statusNote))
  if (item.availabilityNote) copy.append(make('p', 'record-meta', item.availabilityNote))
  copy.append(make('p', 'record-meta', `${item.edition} · ${item.seller}`))
  if (priceData.prices?.[item.id]) copy.append(make('p', 'record-meta', `${priceData.prices[item.id]} · 판매처 ${priceData.checkedAt} 확인`))
  if (item.audience) copy.append(make('p', '', item.audience))
  const example = usageFor(item.id)
  if (example) copy.append(make('p', 'record-usage', `${example[0]} → ${example[2]}`))
  if (item.group === 'books' && item.status === '개발완료') copy.append(make('p', '', '출판 준비 중입니다. 공개 가능한 내지와 출시 일정은 확인 후 안내합니다.'))
  copy.append(make('p', 'record-verify', `정보 기준일 ${item.checkedAt || checkedAt}`))
  const actions = make('div', 'record-actions')
  actions.append(link(`product-detail.html?id=${encodeURIComponent(item.id)}`, item.platformLabel ? `${item.edition} 상세 보기` : '상품 상세 보기'))
  if (item.id === 'stella') actions.append(link(item.url, 'Google Play에서 설치 ↗'))
  copy.append(actions)
  article.append(copy)
  return article
}

if (document.querySelector('#record-sections')) try {
  const response = await fetch('assets/product-records-20261226.json', {cache: 'no-cache'})
  if (!response.ok) throw new Error('catalog unavailable')
  const data = await response.json()
  const galleryResponse = await fetch('assets/retail-preview-index-20261226.json', {cache: 'no-cache'})
  const gallery = galleryResponse.ok ? await galleryResponse.json() : {}
  const priceResponse = await fetch('assets/public-product-prices-20261226.json', {cache: 'no-cache'}).catch(() => null)
  const priceData = priceResponse?.ok ? await priceResponse.json() : {}
  const gumroad = data.gumroad.map(([slug, name, overrides = {}]) => ({
    ...data.gumroadDefaults,
    id: `gumroad-${slug}`, group: 'gumroad', name,
    edition: /sample|lite/i.test(slug) ? '무료 샘플' : data.gumroadDefaults.edition,
    url: `https://sugarandsalt.gumroad.com/l/${slug}`,
    action: /sample|lite/i.test(slug) ? '무료 샘플 보기' : '상품 보기',
    audience: descriptions[slug],
    ...overrides,
  }))
  const all = [...data.items, ...gumroad]
  const root = document.querySelector('#record-sections')
  const groups = root.dataset.groups?.split(',')
  const selectedSections = groups ? groups.map(id => sections.find(section => section[0] === id)).filter(Boolean) : sections
  for (const [id, title, description] of selectedSections) {
    const section = make('section', 'record-section')
    section.id = id
    section.append(make('h2', '', id === 'kmong' ? `${title} ${all.filter(item => item.group === id).length}종` : title), make('p', '', description))
    const grid = make('div', 'record-grid')
    all.filter(item => item.group === id).forEach(item => grid.append(card(item, data.checkedAt, gallery, priceData)))
    section.append(grid)
    root.append(section)
  }
  document.querySelector('#record-loading')?.remove()
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView()
} catch {
  const loading = document.querySelector('#record-loading')
  if (loading) loading.textContent = '상품 정보를 불러오지 못했습니다. 기존 상품 안내에서 확인해 주세요.'
}
