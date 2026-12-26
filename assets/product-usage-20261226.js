// Short, conceptual examples based on the existing product descriptions.
const examples = {
  jobgo: ['학습 영역 선택','문제와 학습 자료 살펴보기','학습 내용 정리'],
  '90day-app': ['한국어·생활 학습 준비','이야기 기반 학습 살펴보기','생활 표현 복습'],
  zerohold: ['통관 관련 정보 준비','안내 항목 사전 점검','관련 기관 정보 확인'],
  'ad-factory': ['홍보할 내용 정리','제작 작업 살펴보기','홍보물 준비'],
  'fast-profile': ['프로필 사진 준비','프로필 작업 살펴보기','활용할 사진 확인'],
  miovera: ['가족 이야기 준비','동화 구성 살펴보기','이야기 간직하기'],
  wheretoday: ['가족 여행 계획','여행·체험 정보 살펴보기','나들이 준비'],
  'km-932130': ['휴대폰 설정 살펴보기','사진·지도 사용 연습','생활 속에서 다시 실습'],
  'km-932143': ['평가 항목과 점수 준비','스프레드시트에 기록','성적 산출 내용 살펴보기'],
  'km-930169': ['반복 업무 정리','자동화 진단·구축 상담','업무에 맞는 구성 검토'],
  'km-936128': ['할 일과 일정 준비','간트차트에 정리','프로젝트 일정 살펴보기'],
  'km-932161': ['가게 운영 기록 준비','엑셀 템플릿 활용','운영 내용 정리'],
  'km-932118': ['홍보할 상품 정리','프롬프트 파일 활용','홍보 문구 초안 검토'],
  'km-936077': ['개인 자산 자료 준비','템플릿에 기록','자산 내역 살펴보기'],
  'km-944124': ['배당 관련 자료 준비','포트폴리오 기록','보유 내역 살펴보기'],
  'gumroad-noli-three-korean-folk-games': ['게임 선택','한국 전통놀이 즐기기','다른 놀이 살펴보기'],
  'gumroad-global-tax-ready-business-admin-system': ['사업 관리 자료 준비','엑셀 시트에 기록','관리 내역 살펴보기'],
  'gumroad-seoul-sorted-free-sample': ['서울 여행 준비','무료 샘플 살펴보기','필요한 여행 자료 선택'],
  'gumroad-seoul-sorted-trip-kit': ['서울 여행 계획','일정·한국어·체크리스트 활용','여행 준비 정리'],
  'gumroad-topik-30-day-workbook-free-sample': ['TOPIK 학습 계획','1~3일차 샘플 살펴보기','나에게 맞는 자료 확인'],
  'gumroad-topik-30-day-workbook': ['TOPIK I 학습 계획','30일 워크북 활용','학습 내용 복습'],
  'gumroad-roakyi': ['사업 업무 정리','Notion 템플릿 살펴보기','운영 기록 정리'],
  'gumroad-fazorp': ['학급·수업 자료 준비','Notion 템플릿 활용','수업 관리 정리'],
  'gumroad-rwebks': ['매장 운영 자료 준비','Notion 템플릿 활용','운영 기록 정리'],
  'gumroad-uhjivh': ['학급·수업 자료 준비','Notion 템플릿 활용','지도 내용 정리'],
  'gumroad-quote-invoice': ['거래 정보 준비','견적·청구 내용 작성','문서 내용 확인'],
  'gumroad-inventory-sales-tracker': ['재고와 판매 자료 준비','기록 정리','상품 현황 살펴보기'],
  'gumroad-savings-goals-sinking-funds-tracker': ['저축 목표 정하기','목적별 적립 기록','목표 현황 살펴보기'],
  'gumroad-landlord-rental-property-tracker': ['임대 자료 준비','부동산 기록 정리','임대 내역 살펴보기'],
  'gumroad-paycheck-budget-bill-calendar-debt-payoff': ['급여·지출 자료 준비','예산과 상환 일정 정리','월간 계획 살펴보기'],
  'gumroad-handmade-seller-pricing-profit-tracker': ['상품과 비용 자료 준비','가격·수익 기록','판매 내역 살펴보기'],
  'gumroad-content-calendar-brand-deal-tracker': ['콘텐츠·협업 계획','일정과 기록 정리','진행 내용 살펴보기'],
  'gumroad-business-expense-mileage-log': ['사업 경비·이동 자료 준비','경비와 거리 기록','내역 살펴보기'],
  'gumroad-short-term-rental-roi-calculator': ['임대 수익·비용 준비','계산 도구 활용','수익 관련 수치 살펴보기'],
  'gumroad-event-planner-budget-guests-checklist': ['행사 계획 준비','예산·참석자·할 일 정리','준비 목록 확인'],
  'gumroad-project-planner-gantt-chart': ['프로젝트 일정 준비','할 일과 일정 정리','간트차트 살펴보기'],
  'gumroad-class-attendance-tuition-tracker': ['수업 자료 준비','출석·수강료 기록','수업 내역 살펴보기'],
  'gumroad-monthly-income-expense-profit-tracker': ['월별 수입·지출 준비','금액 기록','수익 내역 살펴보기'],
  'gumroad-client-sales-pipeline-tracker': ['고객·영업 자료 준비','진행 단계 정리','영업 현황 살펴보기'],
  'gumroad-epnxcx': ['필요한 업무 찾기','14종 템플릿 구성 살펴보기','필요한 양식 선택'],
  'gumroad-gthcyg': ['제작 업무 정리','3종 구성 살펴보기','필요한 템플릿 선택'],
  'gumroad-vxcuov': ['임대 관리 자료 준비','2종 구성 살펴보기','필요한 템플릿 선택'],
  'gumroad-hjyldi': ['재무 관리 목표 정리','2종 구성 살펴보기','필요한 템플릿 선택'],
  'gumroad-uicqfj': ['사업 관리 업무 정리','5종 구성 살펴보기','필요한 템플릿 선택'],
  'gumroad-free-expense-mileage-log-lite': ['사업 경비·이동 자료 준비','무료 Lite 버전 살펴보기','필요한 기록 시작']
}
export function usageFor(id) { return examples[id] }

export function usageIcon(index) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg')
  svg.setAttribute('viewBox', '0 0 24 24')
  svg.setAttribute('aria-hidden', 'true')
  svg.classList.add('usage-icon')
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path')
  path.setAttribute('d', [
    'M6 3h9l3 3v15H6z M14 3v4h4 M9 11h6 M9 15h6',
    'M4 5h16v14H4z M4 10h16 M10 10v9 M14 14h3',
    'M5 12l4 4 10-10 M5 20h14'
  ][index])
  path.setAttribute('fill', 'none')
  path.setAttribute('stroke', 'currentColor')
  path.setAttribute('stroke-width', '1.7')
  path.setAttribute('stroke-linecap', 'round')
  path.setAttribute('stroke-linejoin', 'round')
  svg.append(path)
  return svg
}
