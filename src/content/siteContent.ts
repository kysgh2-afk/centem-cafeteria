export const siteMeta = {
  name: '센텀 구내식당 식단표 모음',
  tagline: '부산 해운대 센텀시티 구내식당 주간 메뉴·위치·가격 정보',
  description:
    '부산 센텀시티 파티박스, 다와푸드, 해운대밥상 센텀점, 영상산업센터 구내식당, 슈마우스, 삼촌밥차, 정담식당 등 8곳 구내식당의 메뉴, 위치, 점심 가격을 한곳에서 확인하세요.',
  keywords:
    '센텀시티 구내식당, 센텀시티 식단표, 파티박스, 다와푸드 센텀, 다와푸드 큐비e, 해운대밥상 센텀점, 슈마우스만찬, 삼촌밥차, 정담식당, 영상산업센터 구내식당, 센텀스카이비즈, 해운대 점심',
  locale: 'ko_KR',
  contactEmail: 'kysgh2@naver.com',
} as const

export const resourceGuidesContent = {
  title: '센텀시티 점심 이용 가이드',
  id: 'guide',
  intro:
    '가격만 비교하는 표를 넘어, 오늘 상황에 맞는 식당을 고르고 처음 방문할 때 헤매지 않도록 직접 정리한 안내입니다.',
  guides: [
    {
      eyebrow: '비교·선택',
      title: '구내식당 8곳 비교',
      body: '가격, 건물, 운영 시간, 저녁 운영 여부를 한 표에서 비교하고 예산·이동 시간·늦은 점심 상황별 선택 기준을 확인합니다.',
      href: '/cafeteria-guide.html',
    },
    {
      eyebrow: '첫 방문',
      title: '건물 진입부터 식권까지',
      body: '식단 날짜 확인, 건물·층 찾기, 외부인 출입과 결제 방식을 실제 방문 순서대로 안내합니다.',
      href: '/first-visit.html',
    },
    {
      eyebrow: '정보 신뢰도',
      title: '식단표 수집·검수 기준',
      body: '식당별 원문 출처, 이번 주 식단 판정 방식, 오전 10시 갱신과 오류 정정 절차를 공개합니다.',
      href: '/menu-policy.html',
    },
  ],
} as const

export const areaGuideContent = {
  title: '건물별 구내식당 안내',
  id: 'areas',
  areas: [
    {
      name: '센텀스카이비즈 · 지하 1층',
      restaurants: '슈마우스만찬센텀점, 삼촌밥차런치펍, 정담식당',
      note: '7,500원대 식당가. 시설이 비교적 깔끔한 편이며, 정담식당은 셀프 계란후라이·라면을 추가요금 없이 이용할 수 있습니다.',
    },
    {
      name: '큐비e센텀 · 지하 1층',
      restaurants: '다와푸드 큐비e센텀점',
      note: '점심 7,000원. 탄산음료(콜라·사이다·오렌지·파인애플)와 7~8가지 반찬이 제공됩니다.',
    },
    {
      name: '벽산e센텀클래스원 · 에이스하이테크21',
      restaurants: '해운대밥상 센텀점, 다와푸드 센텀점',
      note: '해운대밥상 센텀점은 점심 7,500원, 평일 10:30~13:30 운영이며 당일 메뉴는 네이버 소식 알림으로 안내합니다. 다와푸드 센텀점은 점심 6,500원입니다.',
    },
    {
      name: '동서대 센텀캠퍼스 · 영상산업센터',
      restaurants: '파티박스, 영상산업센터 구내식당',
      note: '파티박스는 토요일 영업·외부인 이용 가능 안내가 있습니다. 영상산업센터는 식권 자동판매기 이용, 점심시간 인근 주정차 단속 유예가 운영됩니다.',
    },
  ],
} as const

export const disclaimerContent = {
  title: '정보 출처 및 안내',
  id: 'disclaimer',
  paragraphs: [
    '본 사이트는 센텀시티 일대 구내식당 정보를 편리하게 비교하기 위해 운영하는 비공식 안내 사이트입니다. 식당 운영사·건물 관리처·학교와 제휴 관계가 없으며, 게시된 식단·가격·영업 시간은 각 식당 공식 채널·현장 안내·이용자 제보를 바탕으로 정리합니다.',
    '메뉴 이미지와 식단 데이터는 각 식당 네이버 블로그·카카오채널·건물 게시판 등 공개된 출처에서 수집합니다. 저작권은 원저작자에게 있으며, 문제가 있는 경우 운영자 이메일로 연락 주시면 신속히 조치하겠습니다.',
    '식단·가격·영업 시간은 예고 없이 변경될 수 있습니다. 방문 전 반드시 해당 식당의 공식 채널에서 최종 확인하시기 바랍니다.',
  ],
  contactLabel: '운영 문의·정정 요청',
} as const

export const aboutContent = {
  title: '사이트 소개',
  id: 'about',
  paragraphs: [
    '센텀 구내식당 식단표 모음은 부산 해운대구 센텀시티 일대 직장인·학생·방문객을 위해 만든 비공식 정보 안내 사이트입니다. 매주 갱신되는 주간 식단표를 모아, 점심 메뉴를 고를 때 시간을 절약할 수 있도록 돕습니다.',
    '센텀시티의 파티박스, 다와푸드(센텀·큐비e), 해운대밥상 센텀점, 영상산업센터 구내식당, 슈마우스만찬, 삼촌밥차런치펍, 정담식당 등 8곳의 식당 정보를 정리합니다. 각 식당마다 가격, 위치, 영업 시간, 메뉴가 다르기 때문에 한 페이지에서 비교하는 것이 편리합니다.',
    '메뉴 이미지를 단순히 모으는 데 그치지 않고, 적용 주차와 원문 출처를 구분하고 가격·위치·이용 방식을 비교할 수 있도록 편집합니다. 날짜 범위를 제공하는 출처는 오늘이 게시 기간에 포함되는 식단을 우선하며, 수집 방식과 한계는 정보 수집·검수 기준에서 공개합니다.',
    `본 사이트는 식당 운영사나 학교·건물 관리 측과 공식적으로 제휴하지 않은 개인 정보 제공 목적의 서비스입니다. 가격·시간·출입 조건이 달라졌거나 사진 권리 문제가 있다면 ${siteMeta.contactEmail}으로 페이지 주소와 근거를 보내 주세요. 확인 후 수정 또는 삭제합니다.`,
  ],
} as const

export const faqContent = {
  title: '자주하는 질문',
  id: 'faq',
  items: [
    {
      question: '외부인도 이용할 수 있나요?',
      answer:
        '파티박스(동서대 센텀캠퍼스)는 외부인도 이용할 수 있다는 안내가 있습니다. 나머지 구내식당도 건물 출입 규정에 따라 다를 수 있으니, 방문 전 해당 건물·식당 안내를 확인하세요.',
    },
    {
      question: '식권은 어디서 구매하나요?',
      answer:
        '영상산업센터 구내식당은 식당 입구 자동판매기에서 식권을 구입합니다. 다른 식당은 현장 카운터·키오스크 결제 방식일 수 있으니 방문 시 안내를 확인하세요.',
    },
    {
      question: '저녁도 운영하는 곳은 어디인가요?',
      answer:
        '현재 저녁 운영 정보가 등록된 곳은 영상산업센터 구내식당입니다. 해운대밥상 센텀점은 평일 점심 운영으로 안내되어 있으며, 이전 식당의 저녁 운영 정보는 승계하지 않습니다. 정확한 시간은 식당별 공지를 확인하세요.',
    },
    {
      question: '점심 가격이 가장 저렴한 곳은?',
      answer:
        '사이트 등록 가격 기준으로 영상산업센터 구내식당과 다와푸드 센텀점 점심이 6,500원으로 가장 저렴합니다. 7,000원대(파티박스, 다와푸드 큐비e), 7,500원대(해운대밥상 센텀점, 슈마우스, 삼촌밥차, 정담) 식당도 있습니다. 가격은 변동될 수 있으니 방문 전 현장 안내를 확인하세요.',
    },
    {
      question: '식단표는 언제 업데이트되나요?',
      answer:
        '매일 오전 10시(한국 시간)에 자동 갱신을 시도합니다. 원문 게시 지연·접근 제한·사이트 장애가 있으면 반영이 늦어질 수 있으므로, 카드의 적용 주차와 원문 링크를 함께 확인하세요.',
    },
    {
      question: '센텀스카이비즈 식당가는 어디에 있나요?',
      answer:
        '센텀스카이비즈 지하 1층에 슈마우스만찬, 삼촌밥차런치펍, 정담식당이 있습니다. 부산 해운대구 센텀중앙로 97 일대이며, 지도 보기 링크로 길 찾기를 이용할 수 있습니다.',
    },
    {
      question: '메뉴 정보는 어디서 가져오나요?',
      answer:
        '각 식당의 카카오채널·네이버 블로그·인스타그램·건물 게시판 등 공개된 출처를 사용합니다. 최신 글이 아니라 오늘이 적용 기간에 포함되는 자료를 우선하며, 세부 출처와 판정 방식은 식단표 수집·검수 기준 페이지에 공개합니다.',
    },
    {
      question: '잘못된 정보는 어떻게 알리나요?',
      answer: `가격·영업 시간·메뉴 등 수정이 필요하면 ${siteMeta.contactEmail} 으로 식당명과 수정 내용을 보내 주세요.`,
    },
  ],
} as const

export const featuresContent = {
  title: '주요 기능',
  id: 'features',
  items: [
    {
      title: '8곳 구내식당 한눈에 보기',
      description:
        '파티박스, 다와푸드, 해운대밥상 센텀점, 영상산업센터 구내식당, 슈마우스, 삼촌밥차, 정담식당 등 센텀시티 8곳 식당의 주간 식단표 또는 당일 메뉴 알림을 식당별 카드 형태로 제공합니다.',
    },
    {
      title: '식단표 자동 갱신',
      description:
        '매일 오전 10시에 최신 식단표 이미지를 반영하여, 센텀시티 구내식당 메뉴 변동을 빠르게 확인할 수 있습니다.',
    },
    {
      title: '위치·가격·영업시간 안내',
      description:
        '각 식당의 건물·층수·랜드마크, 점심·저녁 가격, 영업 시간을 정리해 두었습니다. 지도 보기 링크로 길 찾기도 가능합니다.',
    },
    {
      title: '모바일 최적화',
      description:
        '스마트폰·태블릿·PC 어디서든 식단표와 식당 정보를 편하게 볼 수 있도록 반응형으로 제작되었습니다.',
    },
  ],
} as const

export const privacyContent = {
  title: '개인정보처리방침',
  id: 'privacy',
  updatedAt: '2026-09-22',
  sections: [
    {
      title: '1. 개인정보의 처리 목적',
      body: '센텀 구내식당 식단표 모음(이하 "사이트")는 구내식당 정보 제공과 센텀 커뮤니티 운영을 위해 이용자가 입력한 게시글·댓글을 처리합니다. 커뮤니티는 별도의 회원가입 없이 이용할 수 있으며 실명, 연락처, 주소 입력을 요구하지 않습니다.',
    },
    {
      title: '2. 수집하는 정보',
      body: '커뮤니티 이용 시 닉네임(기본값 익명), 게시글·댓글 내용, 작성·수정 시각, 글 비밀번호의 암호화된 값이 저장됩니다. 도배 방지와 신고 중복 확인을 위해 접속 IP를 복원할 수 없는 해시값으로 변환해 일시적으로 처리합니다. 현재 사이트 소스에는 Google AdSense 광고 코드나 방문 분석 코드가 활성화되어 있지 않습니다.',
    },
    {
      title: '3. 쿠키(Cookie)의 사용',
      body: '현재 커뮤니티는 작성자 닉네임을 브라우저에 저장하지 않으며, 글 작성 기능을 위해 별도의 쿠키를 설정하지 않습니다. 메인 화면의 즐겨찾기 식당은 이용자의 기기에 localStorage로만 저장되고 서버로 전송되지 않습니다. 관리자 화면은 로그인 상태 유지를 위해 해당 탭의 sessionStorage를 사용합니다. 브라우저 설정이나 사이트 데이터 삭제 기능으로 이를 지울 수 있습니다.',
    },
    {
      title: '4. 제3자 서비스',
      body: '웹 글꼴은 jsDelivr CDN에서 불러오므로 접속 IP와 브라우저 정보가 해당 제공자에게 전달될 수 있습니다. 카카오맵·네이버 블로그·카카오채널·인스타그램 등 외부 링크는 이용자가 클릭한 뒤 각 서비스의 정책이 적용됩니다. 향후 Google AdSense를 활성화하면 Google과 광고 파트너가 쿠키·기기 식별자 등을 처리할 수 있으며, 활성화 전에 이 방침과 필요한 동의 절차를 다시 고지합니다.',
    },
    {
      title: '5. 개인정보의 보유 및 파기',
      body: '게시글과 댓글은 이용자가 비밀번호로 삭제하거나 운영자가 운영 원칙에 따라 삭제할 때까지 보관됩니다. 삭제 시 작성 내용·표시 이름·비밀번호 해시를 제거합니다. 요청 제한용 접속 정보는 새 쓰기 요청 처리 시 24시간이 지난 기록을 정리하며, 신고 정보는 운영자가 처리 완료하면 제거합니다. 제3자 서비스가 처리하는 정보는 각 서비스 제공자의 정책을 따릅니다.',
    },
    {
      title: '6. 이용자의 권리',
      body: '이용자는 브라우저 설정에서 이 사이트의 localStorage·sessionStorage를 삭제할 수 있습니다. 게시글과 댓글은 설정한 비밀번호로 삭제할 수 있고, 직접 삭제가 어렵거나 개인정보 관련 문의가 있으면 아래 연락처로 요청할 수 있습니다. 광고 기능이 활성화되는 경우 Google 광고 설정 등 추가 선택 방법도 함께 안내합니다.',
    },
    {
      title: '7. 개인정보 보호책임자',
      body: `문의: ${siteMeta.contactEmail} (사이트 운영 관련 문의·정정 요청·개인정보 관련 문의)`,
    },
    {
      title: '8. 방침의 변경',
      body: '본 개인정보처리방침은 법령·서비스 변경에 따라 수정될 수 있으며, 변경 시 개인정보처리방침 페이지에 시행일과 함께 게시합니다.',
    },
  ],
} as const

export const privacyPagePath = '/privacy.html'
export const aboutPagePath = '/about.html'
export const bexcoPagePath = '/bexco.html'
export const communityPagePath = '/community.html'
export const cafeteriaGuidePagePath = '/cafeteria-guide.html'
export const firstVisitPagePath = '/first-visit.html'
export const menuPolicyPagePath = '/menu-policy.html'

export const mainNavLinks = [
  { label: '이번 주 식단', href: '#menus' },
  { label: '식당 정보', href: '#restaurants' },
  { label: '이용 가이드', href: cafeteriaGuidePagePath },
  { label: '센텀 커뮤니티', href: communityPagePath },
  { label: '벡스코 행사', href: bexcoPagePath },
  { label: '사이트 소개', href: aboutPagePath },
] as const

export const footerNavLinks = [
  { label: '이번 주 식단', href: '#menus' },
  { label: '식당 정보', href: '#restaurants' },
  { label: '이용 가이드', href: cafeteriaGuidePagePath },
  { label: '센텀 커뮤니티', href: communityPagePath },
  { label: '벡스코 행사', href: bexcoPagePath },
  { label: '사이트 소개', href: aboutPagePath },
  { label: '개인정보처리방침', href: privacyPagePath },
] as const

export const subPageNavLinks = [
  { label: '홈', href: '/' },
  { label: '이번 주 식단', href: '/#menus' },
  { label: '식당 정보', href: '/#restaurants' },
  { label: '이용 가이드', href: cafeteriaGuidePagePath },
  { label: '센텀 커뮤니티', href: communityPagePath },
  { label: '벡스코 행사', href: bexcoPagePath },
  { label: '사이트 소개', href: aboutPagePath },
  { label: '개인정보처리방침', href: privacyPagePath },
] as const
