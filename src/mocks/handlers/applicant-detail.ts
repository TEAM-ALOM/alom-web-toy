import { http, HttpResponse } from "msw";
import { applicants } from "@/data/applicants";

export const applicantDetailHandlers = [
  http.get("/api/applicants/:id", ({ params }) => {
    const applicant = applicants.find((item) => item.id === Number(params.id));

    if (!applicant) {
      return HttpResponse.json(
        { message: "지원자를 찾을 수 없어요" },
        { status: 404 },
      );
    }

    return HttpResponse.json(applicant);
  }),
];