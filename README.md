# 문화생활 결산 영수증 · Vercel 배포 가이드

처음 해 보는 사람 기준으로 적었어요. 10~15분이면 끝나고, 모두 무료예요.
**API 키는 하나도 필요 없어요.**

## 이 폴더에 든 것

- `index.html` — 영수증 페이지
- `api/oembed.js` — YouTube·Spotify 링크에서 곡 제목 가져오기 (YouTube·Spotify가 공개로 제공하는 기능이라 키 필요 없음)

## 1단계 · GitHub에 파일 올리기

1. `https://github.com` 가입·로그인
2. 오른쪽 위 `+` → **New repository**
   - Repository name: `culture-recap-receipt` (아무 이름 가능)
   - Public / Private 아무거나 → **Create repository**
3. 만들어진 화면에서 **uploading an existing file** 링크 클릭
4. 받은 zip을 압축 해제한 뒤, **폴더 안의 내용물** (`index.html`, `api` 폴더, `README.md`)을 브라우저 창에 통째로 끌어다 놓기
   - 목록에 `api/oembed.js`처럼 폴더째 올라갔는지 꼭 확인
5. 아래 **Commit changes** 클릭

## 2단계 · Vercel로 배포하기

1. `https://vercel.com` → **Sign Up** → **Continue with GitHub**
2. 대시보드에서 **Add New…** → **Project**
3. 목록에서 `culture-recap-receipt` 옆 **Import**
4. 설정은 건드리지 말고 (Framework Preset: Other) **Deploy** 클릭
5. 1분쯤 뒤 나오는 주소 (`https://culture-recap-receipt.vercel.app` 같은 형태)를 공유하면 끝!

## 나중에 고치고 싶을 때

- **디자인을 고칠 때:** GitHub 저장소에 새 `index.html`을 다시 올리면 Vercel이 자동으로 다시 배포해요.
- **주소 이름 바꾸기:** Vercel 프로젝트 → Settings → Domains

## 참고

- 모든 분야는 직접 입력해요. 시집·소설은 『』, 영화·드라마는 〈〉가 자동으로 붙어요.
- 음악은 YouTube·Spotify 링크를 붙여넣으면 곡 제목이 자동으로 채워지고, 직접 입력도 돼요.
- 고른 항목은 각자 브라우저에만 저장돼요. 서버에 아무것도 저장하지 않아요.
