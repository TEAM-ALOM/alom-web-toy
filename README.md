# alom-web-toy

아롬 내부 시스템 웹 스쿼드의 연습 저장소예요.
디자인이 나오기 전(12/23~12/27)에 본 프로젝트와 같은 기술로 작은 화면을 만들어 보면서, **코드 받기 → 브랜치 → PR → 리뷰** 흐름에 익숙해지는 게 목표예요.

> 여기 코드는 본 프로젝트(`TEAM-ALOM/alom-internal-system`)로 옮기지 않아요. 마음껏 실수해도 괜찮아요.

## 여기까지 하면 끝

목표는 기술을 다 배우는 게 아니라, **본 프로젝트에서 기능 하나를 맡아 PR을 올릴 수 있게 되는 것**이에요.

- [ ] **과제 1**: 내 소개 페이지와 동아리 정보 불러오기 PR이 합쳐졌다
- [ ] **과제 2**: 미니 지원 관리 과제 하나를 PR로 올리고 리뷰를 반영했다
- [ ] 다른 사람 PR에 리뷰 댓글을 하나 이상 남겼다

과제 3은 선택이에요. 12/27(일)까지 다 못 끝내도 괜찮아요. 막힌 곳을 채널에 말해 주는 게 더 중요해요.

## 일정

| 날짜 | 할 것 |
| --- | --- |
| 12/23(수) | 준비물 깔기, 저장소 받아서 실행하기, 과제 1-1 PR |
| 12/24(목) | 과제 1-2 PR, 과제 2 하나 고르기 |
| 12/24(목) ~ 12/26(토) | 과제 2 PR |
| 12/27(일) | 리뷰 반영, 채널에 한 줄 회고 (좋았던 것 / 어려웠던 것) |

## 쓰는 기술

본 프로젝트와 같아요. **Next.js (App Router) + TypeScript + Tailwind CSS**
API는 `fetch` 로 부르고, 가짜 API 서버는 **MSW**로 띄워요.

처음이면 전부 읽지 말고, 막힐 때 필요한 부분만 찾아보세요.

- React 기초: https://react.dev/learn
- Next.js: https://nextjs.org/docs
- Tailwind: https://tailwindcss.com/docs
- MSW: https://mswjs.io/docs

**전역 상태 도구(Zustand 등)는 쓰지 않아요.** 이 과제들은 화면 하나 안에서 끝나서 전역 상태가 필요 없어요. 필요 없을 때 안 쓰는 것도 실력이에요.

## 하지 않는 것

- 진짜 서버, 데이터베이스, 로그인, 배포
- 디자인 시스템 (12/27에 나오면 본 프로젝트에서 써요)
- 서버에서 거르기, 페이지 나누기 (과제 2는 목록을 한 번에 받아 화면에서 걸러요. 언제 서버에서 거르는지는 아래 "2-D 알아두기" 참고)
- **실제 지원자 정보.** 이름, 전화번호는 전부 가짜로 써요 (`김아롬`, `010-0000-0001`)

## 0. 준비하기

1. 설치: [Node.js](https://nodejs.org) **24 (LTS)**, [Git](https://git-scm.com), 코드 편집기 (VS Code나 Cursor)
   - Node 버전은 저장소의 `.nvmrc` 에 적혀 있어요. 모두 같은 버전을 써야 "나만 안 돼요"가 줄어요
2. 터미널에서 설치 확인

   ```bash
   node -v   # v24.x.x 가 나오면 돼요
   git -v
   ```

3. GitHub 초대 메일에서 **Accept** 누르기
4. 저장소 받고 실행하기

   ```bash
   git clone https://github.com/TEAM-ALOM/alom-web-toy.git
   cd alom-web-toy
   npm ci        # package-lock.json 에 적힌 버전 그대로 설치
   npm run dev
   ```

5. 브라우저에서 http://localhost:3000 이 뜨면 준비 끝
   - 터미널에 `Network: http://172.…` 주소도 나오는데, 그 주소 말고 **`localhost` 주소로 열어요.** 다른 주소로 열면 코드를 고쳐도 화면이 바로 안 바뀌어요

## 폴더 구조

```
src/
├── app/
│   ├── layout.tsx                  모든 화면의 공통 틀 (위쪽 메뉴)
│   ├── page.tsx                    첫 화면
│   ├── members/                    과제 1: 각자 소개 페이지
│   │   └── yoonhyoyeon/            예시
│   ├── applicants/                 과제 2-A, 2-B, 2-D, 2-E: 지원자 목록과 상세
│   │   ├── page.tsx                목록 화면. 부품을 이어 붙이기만 해요 (고치지 않아요)
│   │   ├── [id]/page.tsx           상세 화면
│   │   ├── _components/            목록 화면의 부품
│   │   ├── _hooks/                 목록 데이터를 불러오는 코드
│   │   └── _utils/                 검색·필터 계산
│   └── apply/                      과제 2-C: 지원서 작성
├── components/                     여러 화면에서 같이 쓰는 부품
├── lib/
│   └── api.ts                      apiFetch: API를 부르는 함수 (건드리지 않아요)
├── data/
│   └── applicants.ts               가짜 지원자 10명과 타입
└── mocks/                          가짜 API 서버 (MSW)
    ├── server.ts                   가짜 서버 켜는 설정 (건드리지 않아요)
    └── handlers/                   가짜 API 주소와 응답. 과제마다 자기 파일이 있어요
```

Next.js에서는 `app/` 안의 폴더 이름이 곧 주소예요.
`src/app/apply/page.tsx` → http://localhost:3000/apply
이름이 `_` 로 시작하는 폴더(`_components` 등)는 주소가 되지 않아요.

## 가짜 API 서버 (MSW)

이 저장소에는 진짜 서버가 없어요. 대신 `npm run dev` 를 하면 **Next.js와 가짜 API 서버가 같이 켜져요.** 가짜 서버는 `src/mocks/handlers/` 에 적힌 대로 응답해요.

- 터미널에 `[web]`(Next.js, 3000번)과 `[mock]`(가짜 API 서버, 9090번) 로그가 같이 나와요. `가짜 API 서버가 켜졌어요` 가 보이면 준비된 거예요
- 둘 중 하나가 꺼지면 다른 하나도 같이 꺼져요. 에러를 읽고 `npm run dev` 를 다시 해요
- 핸들러 파일을 고치면 가짜 서버가 저절로 다시 켜져요
- 가짜 서버 응답은 브라우저에서 http://localhost:9090/api/club 처럼 직접 열어 봐도 돼요
- API는 `src/lib/api.ts` 의 `apiFetch` 로 불러요. `fetch` 를 조금 감싼 함수예요. **서버 컴포넌트에서든 클라이언트 컴포넌트에서든 똑같이 써요**

  ```ts
  const club = await apiFetch<Club>("/api/club");
  ```

- 핸들러는 이런 모양이에요

  ```ts
  http.get("/api/club", async () => {
    await delay(1000); // 1초 늦게 응답
    return HttpResponse.json({ name: "아롬", releaseDate: "2027-01-20" });
  }),
  ```

본 프로젝트에서도 백엔드가 준비되기 전에는 이렇게 가짜 응답으로 화면을 먼저 만들어요.

## 과제 1. 공통 (모두)

### 1-1. 내 소개 페이지 (12/23)

`src/app/members/<내 GitHub 아이디>/page.tsx` 를 만들어 나를 소개하는 페이지를 꾸며요.

- `members/yoonhyoyeon/page.tsx` 를 복사해서 시작하세요
- 이름, 파트, 좋아하는 것, 이번 프로젝트에서 해 보고 싶은 것 정도면 충분해요
- Tailwind로 꾸며 보세요: 글자 크기, 색, 여백, 카드 모양
- 내 폴더만 만드니까 다른 사람 작업과 겹치지 않아요
- **공개 저장소예요.** 전화번호, 학번처럼 공개하기 싫은 건 쓰지 마세요

**배우는 것**: 폴더 = 주소, JSX, Tailwind 클래스, 첫 PR
**완료**: http://localhost:3000/members/내아이디 에 내 페이지가 뜨고, PR이 합쳐짐

### 1-2. 동아리 정보 불러오기 (12/24)

내 소개 페이지 아래에 "동아리 정보" 상자를 만들고, 내용을 API에서 받아 와요.

- 가짜 서버에 `GET /api/club` 이 이미 있어요. 동아리 이름과 1차 출시일을 돌려줘요
- 내 페이지(`page.tsx`)를 `async` 함수로 바꾸고 `await apiFetch("/api/club")` 로 받아서 보여 줘요
- 1초 늦게 응답해서, 그동안 `members/loading.tsx` 의 "불러오는 중..."이 보였다가 바뀌어요. 이 파일은 이미 있으니 만들지 않아도 돼요
- 과제 2-E에서는 브라우저에서 불러올 때 기다리는 화면을 직접 만들어 봐요

**배우는 것**: `async`/`await`, API 응답 모양, 서버 컴포넌트에서 데이터 불러오기
**완료**: 내 페이지에 동아리 이름과 출시일이 API에서 받아 온 값으로 뜸

<details>
<summary>완성 화면 예시 (1-1 + 1-2)</summary>

![소개 페이지와 동아리 정보](docs/images/1-member-page.png)

</details>

## 과제 2. 미니 지원 관리 (한 명에 하나)

본 프로젝트에서 만들 화면을 작게 미리 만들어 봐요.
채널에 "2-A 할게요"처럼 남기고 시작해요. 먼저 말한 사람이 맡아요.

**과제마다 고치는 파일이 정해져 있어요.** 다른 과제 파일은 건드리지 않으면 서로 기다리지 않고 동시에 할 수 있어요. 이어 붙이는 코드(`applicants/page.tsx` 등)는 시작 코드에 이미 있어요.

과제마다 **완성 화면 예시**를 열어 보면 다 만들었을 때 모습을 볼 수 있어요. 모양은 예시라서 똑같이 만들 필요는 없어요. 글자와 동작이 맞으면 돼요.

| 과제 | 주소 | 할 것 | 고치는 파일 | 배우는 것 | 난이도 |
| --- | --- | --- | --- | --- | --- |
| **2-A** 지원자 목록 표 | `/applicants` | 지금은 이름만 나와요. 이름·파트·지원일·상태를 표로 보여 주고, 상태(서류 검토 / 합격 / 불합격)는 색이 다른 배지로. 줄을 누르면 상세 주소로 이동. 목록이 비면 "아직 지원자가 없어요" | `_components/ApplicantTable.tsx`, `_components/StatusBadge.tsx` | 배열 `map`, `key`, props, 컴포넌트 나누기 | 🌱 |
| **2-B** 지원자 상세 | `/applicants/[id]` | 아래 "2-B 자세히" 참고 | `[id]/page.tsx`, `mocks/handlers/applicant-detail.ts` | 동적 주소, 서버 컴포넌트에서 API 부르기 | 🌱 |
| **2-C** 지원서 작성 | `/apply` | 아래 "2-C 자세히" 참고 | `apply/` 폴더, `mocks/handlers/applications.ts` | `useState`, 폼, 입력 검사, 버튼 비활성화 | 🌿 |
| **2-D** 목록 검색·필터 | `/applicants` | 이름으로 검색, 파트별로 보기 | `_components/ApplicantFilter.tsx`, `_utils/filterApplicants.ts` | `useState`, 입력값으로 목록 거르기 | 🌿 |
| **2-E** 목록을 API로 받기 | `/applicants` | 아래 "2-E 자세히" 참고 | `_hooks/useApplicants.ts`, `_components/ApplicantListStatus.tsx`, `mocks/handlers/applicant-list.ts` | `useEffect` 에서 `fetch`, 로딩·에러 화면 | 🌳 |

<details>
<summary>2-A 완성 화면 예시</summary>

![지원자 목록 표](docs/images/2-a-table.png)

</details>

<details>
<summary>2-D 완성 화면 예시 ("웹"을 누른 모습)</summary>

![파트로 거른 목록](docs/images/2-d-filter.png)

</details>

### 2-B 자세히: 지원자 상세

- `mocks/handlers/applicant-detail.ts` 에 `GET /api/applicants/:id` 핸들러를 만들어요. 없는 id면 404를 돌려줘요
- 상세 화면에서 `apiFetch` 로 한 명을 받아 모든 정보를 보여 줘요
- 404가 오면 "지원자를 찾을 수 없어요" 화면을 보여 줘요 (Next.js의 `notFound()`). `apiFetch` 는 실패하면 `ApiError` 를 던지고, `error.status` 로 404인지 알 수 있어요

<details>
<summary>2-B 완성 화면 예시</summary>

| 있는 지원자 (`/applicants/3`) | 없는 지원자 (`/applicants/999`) |
| --- | --- |
| ![지원자 상세](docs/images/2-b-detail.png) | ![지원자를 찾을 수 없어요](docs/images/2-b-not-found.png) |

</details>

### 2-C 자세히: 지원서 작성

- 이름·전화번호·지원 파트·지원 동기를 입력받아요
- 빈 칸이 있거나 전화번호 형식이 틀리면 그 칸 아래에 안내 문구를 보여 줘요
- 다 맞게 채우기 전에는 **제출 버튼을 비활성화**해요
- `mocks/handlers/applications.ts` 에 `POST /api/applications` 핸들러를 만들어요. 1초 늦게 응답하고, 이름이 `에러` 면 500 에러를 돌려줘요
- 제출 버튼을 누르면 이 주소로 보내요
  - 응답을 기다리는 동안 버튼은 "제출 중..."으로 바뀌고 다시 누를 수 없어요. **버튼을 연달아 눌러도 요청은 한 번만 가야 해요**
  - 성공하면 "제출 완료" 화면을 보여 줘요
  - 실패하면 입력한 내용은 그대로 두고 "제출하지 못했어요. 다시 시도해 주세요" 를 보여 줘요

왜 하나요? 실제 지원서에서 버튼을 두 번 누르면 같은 지원서가 두 번 들어갈 수 있어요. 실패했을 때 입력이 날아가면 지원자가 처음부터 다시 써야 해요.
<details>
<summary>2-C 완성 화면 예시</summary>

| 칸을 비우거나 형식이 틀렸을 때 | 제출 중 |
| --- | --- |
| ![입력 에러와 비활성화된 버튼](docs/images/2-c-errors.png) | ![제출 중 버튼](docs/images/2-c-submitting.png) |

| 제출 완료 | 제출 실패 (이름이 `에러`) |
| --- | --- |
| ![제출 완료](docs/images/2-c-done.png) | ![입력을 남긴 채 실패 안내](docs/images/2-c-failed.png) |

</details>

참고로 화면에서 버튼을 막는 건 **연속 클릭을 막는 것**까지예요. 네트워크가 끊겼다 이어지는 경우처럼 화면이 못 막는 중복은 본 프로젝트에서 서버가 한 번 더 막아요.

### 2-D 알아두기: 화면에서 거를까, 서버에서 거를까

과제 2는 목록을 **한 번에 다 받아서 화면에서 걸러요**. 이것도 틀린 방법은 아니에요. 어디서 거를지는 데이터가 얼마나 많은지로 정해요.

- **화면에서 거르기**: 개수가 적고 앞으로도 크게 늘지 않을 때 좋아요. 필터를 바꾸면 결과가 바로 나오고 서버에 다시 묻지 않아요
- **서버에서 거르기**: 개수가 많거나 계속 쌓일 때 써요. 다 받으면 느리니까, 검색어·필터·페이지를 쿼리스트링으로 API에 보내고 서버가 거르고 잘라서 그 페이지만 돌려줘요

```
GET /api/applicants?q=김&part=웹&page=2
→ { "items": [...5명], "page": 2, "totalPages": 3, "totalCount": 12 }
```

본 프로젝트는 서버 스쿼드가 만드는 목록 API에 맞춰요. 서버가 페이지 나누기와 필터를 지원하면 서버에서 걸러요.

어디서 거르든 **조건은 화면 주소에 두는 게 좋아요** (`/applicants?q=김&part=웹&page=2`). 새로고침하거나 상세에 갔다 돌아와도 보던 목록 그대로고, 주소를 보내면 받은 사람도 같은 목록을 봐요.

서버에서 거르기는 과제 3에서 해 볼 수 있어요. 2-D는 2-E와 서로 기다리지 않고 동시에 하려고 화면에서 거르게 나눴어요.

### 2-E 자세히: 목록을 API로 받기

- 시작 코드의 `useApplicants.ts` 는 `src/data/applicants.ts` 를 바로 돌려줘요. 이걸 `GET /api/applicants` 를 부르도록 바꿔요
- 기다리는 동안과 실패했을 때를 화면에 보여 줘요
  - **불러오는 중**: "불러오는 중..." 또는 회색 상자
  - **에러**: "목록을 불러오지 못했어요" 와 **다시 시도** 버튼. 누르면 다시 요청해요
- `mocks/handlers/applicant-list.ts` 에서, 목록 화면 주소에 `?fail=1` 이 붙어 있으면 **매번** 500 에러를, `?empty=1` 이면 빈 목록을 돌려주게 해요
  - `?fail=1` 이 붙어 있는 동안은 다시 시도해도 계속 실패해요. 주소에서 지우고 다시 시도하면 성공해야 해요
  - 빈 목록 화면은 2-A의 표가 보여 줘요

왜 하나요? 실제 서버는 느리거나 실패할 때가 있어요. 기다리는 동안과 실패했을 때 아무것도 안 보이면 화면이 멈춘 것처럼 보여요.

<details>
<summary>2-E 완성 화면 예시</summary>

| 불러오는 중 | 에러 (`?fail=1`) | 빈 목록 (`?empty=1`) |
| --- | --- | --- |
| ![회색 상자](docs/images/2-e-loading.png) | ![다시 시도 버튼](docs/images/2-e-error.png) | ![아직 지원자가 없어요](docs/images/2-e-empty.png) |

</details>

## 과제 3. 더 해 보고 싶다면 (선택)

- 상세 페이지에 합격 / 불합격 버튼 달기. `mocks/handlers/` 에 `PATCH /api/applicants/:id` 핸들러 파일을 새로 만들고, 누르면 1초 동안 "바꾸는 중..."이고 그동안 다시 누를 수 없게 (새로고침하면 원래대로 돌아와도 괜찮아요)
- 목록을 서버에서 거르고 페이지로 나누기 (과제 2가 다 합쳐진 뒤에). 위 "2-D 알아두기"를 직접 해 봐요
  - `mocks/handlers/applicant-list.ts` 가 `q`(이름), `part`, `page` 를 읽어서 거르고 5명씩 잘라 `{ items, page, totalPages, totalCount }` 를 돌려줘요. 2-D의 `filterApplicants` 를 핸들러에서 불러 써도 돼요
  - 화면에서는 더 이상 거르지 않아요. 화면 주소의 조건을 그대로 API에 넘겨요
  - 목록 아래에 이전 / 다음 버튼과 `1 / 2`. 첫 페이지에서는 이전, 마지막 페이지에서는 다음을 누를 수 없어요
  - 검색어나 파트를 바꾸면 1페이지부터 봐요
  - 검색은 글자마다 요청하지 않아요. Enter 나 검색 버튼을 누를 때만 보내요
  - 새로고침, 브라우저 뒤로 가기, 상세 화면의 "← 목록으로" 어느 쪽으로 돌아와도 보던 조건과 페이지 그대로예요
  - 이상한 값(`?part=아무거나`, `?page=99`)이 와도 화면이 깨지지 않아요. `?fail=1`, `?empty=1` 도 계속 돼야 해요
  - 이 과제는 정해진 파일 말고도 고쳐도 돼요 (`ApplicantsView.tsx`, `useApplicants.ts`, 상세 `page.tsx` 등)
  - 힌트: 화면 주소는 `useSearchParams` 로 읽고, `window.history.pushState` 로 바꾸면 서버에 화면을 다시 묻지 않고 주소만 바뀌어요. "← 목록으로" 링크가 조건을 알려면, 목록에서 상세로 갈 때 조건을 같이 넘겨야 해요 (예: `/applicants/6?part=웹&page=2`)
- 다른 사람 PR 하나 더 리뷰하기

<details>
<summary>합격 / 불합격 버튼 완성 화면 예시 (바꾸는 중)</summary>

![바꾸는 중](docs/images/3-status-pending.png)

</details>

<details>
<summary>서버에서 거르고 페이지 나누기 완성 화면 예시 (2페이지)</summary>

![2페이지](docs/images/3-server-pagination.png)

</details>

## 코드 올리는 법

본 프로젝트와 같은 규칙이에요.

- `main` 에 바로 올리지 않아요. 항상 PR로 올려요 (`main` 은 막아 뒀어요)
- **과제 하나 = 브랜치 하나 = PR 하나.** 사람마다 브랜치 하나를 계속 쓰지 않아요
- 브랜치 `feat/짧은-설명`, 커밋 `feat: 한 일`

| 과제 | 브랜치 이름 예시 |
| --- | --- |
| 1-1 | `feat/member-내아이디` |
| 1-2 | `feat/member-내아이디-club` |
| 2-A | `feat/applicant-table` |
| 2-C | `feat/apply-form` |

과제를 시작할 때마다 이 순서대로 해요. 이전 과제 브랜치에서 이어서 만들지 않고, **항상 최신 `main` 에서 새로 만들어요.**

```bash
git switch main
git pull                                   # 다른 사람 작업까지 최신으로 받기
git switch -c feat/member-yoonhyoyeon      # 새 브랜치 만들기

# ... 코드 고치기 ...

git add .
git commit -m "feat: 윤효연 소개 페이지 추가"
git push -u origin feat/member-yoonhyoyeon
```

push하고 GitHub 저장소에 들어가면 **Compare & pull request** 버튼이 떠요. 눌러서 PR을 만들어요. 본문 양식은 저절로 채워져요.

### PR 올리기 전에 확인해요

- [ ] `npm run lint` 와 `npm run build` 가 에러 없이 끝난다
- [ ] 브라우저 개발자 도구 Console에 빨간 에러가 없다
- [ ] 화면이 바뀌었으면 캡처를 붙였다
- [ ] 내 과제 파일만 고쳤다

PR을 올리면 GitHub가 lint와 build를 자동으로 한 번 더 돌려요. 빨간 X가 뜨면 눌러서 이유를 보고 고쳐요.

## 리뷰

- 리뷰어: 윤효연. 과제를 끝낸 사람끼리도 서로 봐 줘요
- 24시간 안에 봐요. 승인이 1명 나오면 **PR을 올린 사람이 직접** Merge 버튼을 눌러요
- 고쳐 달라는 댓글이 오면 같은 브랜치에서 고치고 다시 push해요. PR에 자동으로 붙어요
- 리뷰 댓글은 "이렇게 하면 어때요?"처럼 제안으로 써요. 좋은 점도 하나씩 남겨 주세요

## 막히면

30분 넘게 혼자 붙잡지 말고 슬랙 `#010-squad-frontend` 에 물어봐요. 에러 메시지 전체와 캡처를 같이 올리면 빨리 풀려요.

AI를 써도 돼요. 대신 내가 설명할 수 없는 코드는 올리지 않아요.
