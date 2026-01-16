export interface ShoppingEvent {
  id: string;
  name: string;
  host: string;
  hostType: '브랜드' | '인플루언서' | '아울렛';
  startDate: string;
  endDate: string;
  location: string;
  region: '경기도' | '서울';
  benefits: string[];
  tag: '플리마켓' | '개러지세일' | '아울렛이벤트';
  description: string;
}

export const SHOPPING_EVENTS: ShoppingEvent[] = [
  {
    id: 'evt001',
    name: 'Nike Factory 특별 세일',
    host: 'Nike Korea',
    hostType: '브랜드',
    startDate: '2026-01-20',
    endDate: '2026-01-26',
    location: '여주 프리미엄 아울렛',
    region: '경기도',
    benefits: ['추가 20% 할인', '3만원 이상 구매 시 양말 증정'],
    tag: '아울렛이벤트',
    description: '나이키 팩토리 스토어 신년 특별 프로모션! 인기 운동화와 의류를 파격 할인가에 만나보세요.',
  },
  {
    id: 'evt002',
    name: '인플루언서 플리마켓 "득템의 날"',
    host: '@fashion_hunter_kr',
    hostType: '인플루언서',
    startDate: '2026-01-25',
    endDate: '2026-01-25',
    location: '성수동 S팩토리',
    region: '서울',
    benefits: ['명품 브랜드 최대 70% 할인', '선착순 100명 사은품'],
    tag: '플리마켓',
    description: '패션 인플루언서들이 직접 큐레이션한 빈티지 & 명품 아이템을 특별 가격에 득템하세요!',
  },
  {
    id: 'evt003',
    name: 'Adidas 개러지 세일',
    host: 'Adidas Korea',
    hostType: '브랜드',
    startDate: '2026-02-01',
    endDate: '2026-02-07',
    location: '파주 프리미엄 아울렛',
    region: '경기도',
    benefits: ['재고 정리 최대 80% 할인', '한정 수량 선착순'],
    tag: '개러지세일',
    description: '아디다스 시즌 마감 개러지 세일! 인기 상품들을 초특가로 만나보세요.',
  },
  {
    id: 'evt004',
    name: '롯데 아울렛 광명점 신년 페스타',
    host: '롯데 아울렛',
    hostType: '아울렛',
    startDate: '2026-01-18',
    endDate: '2026-01-31',
    location: '롯데 아울렛 광명점',
    region: '경기도',
    benefits: ['전 품목 10% 추가 할인', 'L.POINT 2배 적립'],
    tag: '아울렛이벤트',
    description: '롯데 아울렛 광명점 신년 특별 이벤트! 다양한 브랜드에서 추가 혜택을 받으세요.',
  },
  {
    id: 'evt005',
    name: '빈티지 컬렉터스 마켓',
    host: '@vintage_seoul',
    hostType: '인플루언서',
    startDate: '2026-02-08',
    endDate: '2026-02-08',
    location: '홍대 롤링홀',
    region: '서울',
    benefits: ['희귀 빈티지 아이템', '현장 할인 쿠폰'],
    tag: '플리마켓',
    description: '서울 최대 규모 빈티지 마켓! 80~90년대 레트로 아이템부터 Y2K 패션까지.',
  },
  {
    id: 'evt006',
    name: 'New Balance 팩토리 세일',
    host: 'New Balance Korea',
    hostType: '브랜드',
    startDate: '2026-02-15',
    endDate: '2026-02-21',
    location: '시흥 프리미엄 아울렛',
    region: '경기도',
    benefits: ['993, 990 시리즈 할인', '2족 구매 시 추가 10% 할인'],
    tag: '개러지세일',
    description: '뉴발란스 인기 모델 한정 세일! 574, 993, 990 시리즈를 특별가에 만나보세요.',
  },
  {
    id: 'evt007',
    name: '이천 아울렛 설날 대축제',
    host: '롯데 아울렛',
    hostType: '아울렛',
    startDate: '2026-01-27',
    endDate: '2026-02-02',
    location: '롯데 아울렛 이천점',
    region: '경기도',
    benefits: ['세뱃돈 쿠폰 증정', '럭키드로우 이벤트'],
    tag: '아울렛이벤트',
    description: '설날 연휴 특별 이벤트! 가족과 함께 쇼핑하고 다양한 혜택 받아가세요.',
  },
  {
    id: 'evt008',
    name: '스니커즈 콘 서울',
    host: '@sneaker_con_seoul',
    hostType: '인플루언서',
    startDate: '2026-02-22',
    endDate: '2026-02-23',
    location: 'DDP 동대문디자인플라자',
    region: '서울',
    benefits: ['한정판 스니커즈 거래', '셀러브리티 사인회'],
    tag: '플리마켓',
    description: '대한민국 최대 스니커즈 컨벤션! 희귀 한정판부터 중고 거래까지.',
  },
];
