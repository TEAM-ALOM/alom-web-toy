// 가짜 지원자 데이터예요. 실제 지원자 정보는 절대 넣지 않아요.

export const PARTS = ["웹", "서버", "앱", "디자인", "기획"] as const;
export type Part = (typeof PARTS)[number];

export const APPLICANT_STATUSES = ["서류 검토", "합격", "불합격"] as const;
export type ApplicantStatus = (typeof APPLICANT_STATUSES)[number];

export type Applicant = {
  id: number;
  name: string;
  part: Part;
  phone: string;
  /** 지원한 날짜 (YYYY-MM-DD) */
  appliedAt: string;
  status: ApplicantStatus;
  motivation: string;
};

export const applicants: Applicant[] = [
  {
    id: 1,
    name: "김아롬",
    part: "웹",
    phone: "010-0000-0001",
    appliedAt: "2027-01-25",
    status: "서류 검토",
    motivation: "동아리 홈페이지를 직접 만들어 보고 싶어요.",
  },
  {
    id: 2,
    name: "이세종",
    part: "서버",
    phone: "010-0000-0002",
    appliedAt: "2027-01-25",
    status: "합격",
    motivation: "API를 설계하고 운영하는 경험을 쌓고 싶어요.",
  },
  {
    id: 3,
    name: "박다솜",
    part: "디자인",
    phone: "010-0000-0003",
    appliedAt: "2027-01-26",
    status: "서류 검토",
    motivation: "개발자와 함께 실제로 쓰이는 화면을 만들고 싶어요.",
  },
  {
    id: 4,
    name: "최하늘",
    part: "앱",
    phone: "010-0000-0004",
    appliedAt: "2027-01-26",
    status: "불합격",
    motivation: "안드로이드 앱을 처음부터 끝까지 만들어 보고 싶어요.",
  },
  {
    id: 5,
    name: "정바다",
    part: "기획",
    phone: "010-0000-0005",
    appliedAt: "2027-01-27",
    status: "합격",
    motivation: "사람들이 편하게 쓰는 서비스를 기획해 보고 싶어요.",
  },
  {
    id: 6,
    name: "강보라",
    part: "웹",
    phone: "010-0000-0006",
    appliedAt: "2027-01-27",
    status: "서류 검토",
    motivation: "React로 팀 프로젝트를 해 보고 싶어요.",
  },
  {
    id: 7,
    name: "조은별",
    part: "서버",
    phone: "010-0000-0007",
    appliedAt: "2027-01-28",
    status: "서류 검토",
    motivation: "데이터베이스를 제대로 공부하고 싶어요.",
  },
  {
    id: 8,
    name: "윤가람",
    part: "앱",
    phone: "010-0000-0008",
    appliedAt: "2027-01-28",
    status: "합격",
    motivation: "iOS 앱을 출시해 보는 게 목표예요.",
  },
  {
    id: 9,
    name: "장한결",
    part: "웹",
    phone: "010-0000-0009",
    appliedAt: "2027-01-29",
    status: "불합격",
    motivation: "디자인 시스템을 코드로 옮기는 일에 관심이 있어요.",
  },
  {
    id: 10,
    name: "임나래",
    part: "디자인",
    phone: "010-0000-0010",
    appliedAt: "2027-01-29",
    status: "서류 검토",
    motivation: "피그마로 디자인 시스템을 만들어 보고 싶어요.",
  },
];
