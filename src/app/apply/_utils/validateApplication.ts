import type { Part } from "@/data/applicants";

export type ApplicationForm = {
  name: string;
  phone: string;
  /** 아직 고르지 않았으면 빈 글자예요 */
  part: Part | "";
  motivation: string;
};

/** 칸마다 보여 줄 안내 문구. 문제가 없는 칸은 들어 있지 않아요 */
export type ApplicationErrors = Partial<Record<keyof ApplicationForm, string>>;

const PHONE_PATTERN = /^010-\d{4}-\d{4}$/;

export function validateApplication(form: ApplicationForm): ApplicationErrors {
  const errors: ApplicationErrors = {};

  if (!form.name.trim()) errors.name = "이름을 입력해 주세요";
  if (!PHONE_PATTERN.test(form.phone)) errors.phone = "010-0000-0000 형식으로 입력해 주세요";
  if (!form.part) errors.part = "지원 파트를 골라 주세요";
  if (!form.motivation.trim()) errors.motivation = "지원 동기를 입력해 주세요";

  return errors;
}
