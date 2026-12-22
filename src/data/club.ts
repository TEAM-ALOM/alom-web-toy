// 가짜 동아리 정보예요. 과제 1-2 에서 GET /api/club 으로 받아 와요.

export type Club = {
  name: string;
  school: string;
  /** 1차 출시일 (YYYY-MM-DD) */
  releaseDate: string;
};

export const club: Club = {
  name: "아롬",
  school: "세종대학교",
  releaseDate: "2027-01-20",
};
