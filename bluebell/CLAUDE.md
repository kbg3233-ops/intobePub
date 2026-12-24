# 부루벨 (bluebell)

`bluebell/` 아래에서 작업할 때 루트 `CLAUDE.md`와 함께 읽는 기록입니다.
모바일 앱 작업은 `app/CLAUDE.md`에 따로 있습니다.

## 다른 컴퓨터에서 이어서 하기 (처음에 확인)

1. 퍼블 저장소를 `C:\work\Intobe`에 둔다 (GitHub `kbg3233-ops/intobePub`, 브랜치 `publish/course-list`). 이미 있으면 `git pull`
2. 커밋 작성자 설정 (컴퓨터마다 따로 해야 함): `git config user.name bg`, `git config user.email on3233@intobe.co.kr`
3. Tomcat `conf/Catalina/localhost/ROOT.xml`의 docBase가 `C:/work/Intobe`인지 확인 (아래 "로컬 서버")
4. 운영 소스와 비교·동기화가 필요하면 회사 컴퓨터의 `C:\work\bluebell`(운영 GitLab 저장소)에서 한다 (아래 "운영 소스 동기화")

## 폴더

| 폴더 | 내용 |
|---|---|
| `bluebell/` (css, inc, js, page …) | PC + 기존 반응형(`--m-` 변수, `mobile.css` 768px) |
| `bluebell/app/` | 모바일 앱 전용 페이지 (스마트폰·태블릿 접속 시 이동) → `app/CLAUDE.md` |

### 퍼블 ↔ 운영 소스 위치

| 퍼블 (`C:\work\Intobe\bluebell`) | 운영 (`C:\work\bluebell\member\src\main\webapp`) |
|---|---|
| `css/`, `js/`, `images/`, `fonts/` | `resources/css`, `resources/js`, `resources/images`, `resources/fonts` (실제 화면에 쓰임) |
| `page/*.jsp`, `inc/*.jsp` (정적 샘플) | `WEB-INF/views/**` (개발 jsp, 구조 다름. 헤더는 `WEB-INF/views/layout/header.jsp`) |
| 이미지 경로 `/bluebell/images/...` | `/resources/images/...` 또는 `../images/...` |
| — | `html/bluebell/` = 예전 퍼블 사본 (2025-10 무렵에서 멈춤, 비교 대상 아님) |

## 로컬 서버 / 확인 주소

- Tomcat: `C:\tools\apache-tomcat-10.1.61` (Downloads의 Tomcat 폴더는 비어 있음)
- `conf/Catalina/localhost/ROOT.xml` → `<Context docBase="C:/work/Intobe" />` (ROOT 컨텍스트)
- 주소 = `http://localhost:8080/` + docBase 아래 경로. **`/Intobe`를 붙이면 404**
- 켜기: `JAVA_HOME=C:\Program Files\Java\jdk-27.0.1.0.3` 설정 후 `bin\catalina.bat run` (startup.bat은 명령 창이 닫히면 같이 꺼짐)
  - `CATALINA_HOME is not defined correctly`가 나오면 `CATALINA_HOME=C:\tools\apache-tomcat-10.1.61`도 설정 (C 드라이브 컴퓨터, 2026-12-08)
  - PC 메인: http://localhost:8080/bluebell/page/main.jsp
  - PC path: http://localhost:8080/bluebell/path/
  - 앱 path: http://localhost:8080/bluebell/app/path/
- 다른 컴퓨터는 Tomcat 위치·설정이 다를 수 있으니 처음에 확인
  - D 드라이브 컴퓨터 (2026-11-03 확인): 퍼블 `D:\work\intobe`, Tomcat `D:\tools\apache-tomcat-10.1.61`, `ROOT.xml` docBase `D:/work/Intobe`, JDK는 같은 `C:\Program Files\Java\jdk-27.0.1.0.3`
- Claude의 Bash에서는 localhost 접속이 안 될 수 있음 → PowerShell로 확인·캡처

## 작업 방식 (사용자와 정한 것)

- **역할**: 사용자는 퍼블 소스(`C:\work\Intobe\bluebell`)만 수정한다. 운영 소스(`resources/`, `WEB-INF/views`)로 옮기는 건 개발자 몫. 운영 소스는 비교·동기화용으로만 본다.
- 작업이 끝나면 **"확인 링크"** 로 수정한 화면의 localhost 주소를 정리해서 준다. 팝업처럼 버튼으로 여는 화면은 어디서 무엇을 누르는지 함께 적는다. (사용자는 VS Code에서 Ctrl+클릭으로 연다)
- 사용자가 파일을 직접 수정하기도 한다. 수정 전에 `git diff`로 사용자 변경을 확인하고, 파일을 통째로 다시 쓰기 전에는 반드시 다시 읽는다. 사용자 수정을 덮어쓰지 않는다.
- 커밋·push는 사용자가 요청할 때 한다. 다른 컴퓨터에서 이어서 작업하므로 보통 push까지.
- **브랜치는 `publish/course-list` 하나로 통일, push할 때 `main`도 같이 합친다** (사용자 결정 2026-11-20): `publish/course-list`에 커밋 → push → `main`으로 이동해 `git merge --ff-only publish/course-list` → `main` push → 다시 `publish/course-list`로 돌아온다. 두 브랜치가 항상 같은 커밋을 가리키게 유지 (ff가 안 되면 멈추고 사용자에게 알린다)
- **대화로 정한 것도 기록한다** (사용자 요청 2026-11-02): 작업 내용뿐 아니라 사용자와 나눈 결정·설명·보류 사항을 이 파일(또는 `app/CLAUDE.md`)의 "대화 기록"에 남기고, 커밋할 때 함께 올린다. Claude의 기억은 컴퓨터마다 따로라서 다른 컴퓨터에서는 이 파일만 이어진다.
- 화면이 예전 모습으로 보이면 사용자에게 **Ctrl+F5**(강력 새로고침)를 안내한다 (css 캐시)
- 파일은 CRLF 줄바꿈. Git Bash의 `sed -i`로 고치면 LF로 바뀌니 끝나고 CRLF로 되돌린다.
- 시안 확인: Figma 링크는 Figma MCP로 직접 읽는다 (처음에 `/mcp` → claude.ai Figma 로그인 필요). **PSD는 직접 못 읽음** → 사용자가 PSD 옆에 PNG를 내보내 둠 (예: `C:\Users\DesignPL\Desktop\작업psd\bluebell\pc\알림.png`). PNG만 있을 때는 수치를 측정해서 쓰고, 추정한 수치는 알려준다.
- 렌더링 확인: 헤드리스 크롬으로 캡처해서 시안과 비교 (`chrome.exe --headless=new --screenshot`). 375px처럼 좁은 폭은 iframe으로 감싸서 찍는다.
- 사용자는 디자이너/퍼블리셔. 설명은 쉬운 말로, 전문 용어는 풀어서.

## 사람

- **bg** = 현재 사용자 (2026-10-27부터, 회사 메일 on3233@intobe.co.kr)
- **purestar** = 퇴사한 선임 퍼블 (~2026-02-26, 마지막 커밋 `d5a6d1e`). 사용자가 이어받음 → 선임 작업은 "내 작업"이 아니라 이어받은 작업으로 구분해서 설명
- 운영 개발자: JH(모바일앱·가로대응), hhkim(결함 수정), nskim(번역·모바일 레이아웃), sujin(iOS 배지·브랜드 변경), hilee(퍼블 파일을 운영에 반영해 온 사람)
- 선임은 운영 저장소에 직접 커밋한 적 없음. 개발자들이 퍼블 파일을 `resources/`에 옮겨 넣어 왔음 ("[사용자] css 파일 최신화", "퍼블 적용")

## 다음에 할 일 / 확인할 것

- [ ] **개발자·팀장에게 확인**: ① 퍼블 수정본을 어떻게 전달하나 (GitHub 링크 / 파일 전달 / GitLab 직접) ② 운영 `resources`를 퍼블이 직접 수정해도 되나 → 답에 따라 작업 방식 정리
- [ ] PC 메인 공지/FAQ 줄: FAQ 쪽 "더보기"가 영역 밖으로 밀림 (원인 `custom.css`의 `.part-content { white-space: nowrap }`, `.part-content a { font-size: 14px }`). 이 규칙은 모든 화면에 걸리므로 `.main-notice-faq .part-content`처럼 메인에만 덮어써서 고칠 것
- [x] 헤더 메뉴 작업 (2026-12-01 완료, 아래 대화 기록): nskim 같은 폭 규칙을 없애고 원래 디자인(글자 폭 + 같은 간격)으로 되돌림, 하위 메뉴 `--w` 다시 사용. **개발자에게 전달**: 운영 `handleMenuWidth`(`WEB-INF/views/layout/header.jsp`)가 `--w`를 위 메뉴 폭으로 넣는지 확인 (퍼블은 `front.js` `gnbSubWidth`가 같은 일을 함)
- [ ] `page/login.jsp` placeholder가 `비밀번호를 입력하세요!`로 되어 있음 (10/27·10/29 "test" 커밋에서 바뀐 것으로 보임) → 되돌릴지 사용자 확인
- [ ] 개발자에게 전달: 선임 커밋 `c8bd243`(2025-12-12) 중 운영에 빠진 것 — 탭 버튼 좌우 여백 `--tab-btn-pd-x: 20px`(운영 0), PC My 학습현황 `.main-learning-stat` 글자 15px·자간 -1px
- [ ] PC `li.read` 파란 글씨, 모바일 알림(`m-alarm.jsp`) 미적용, PC 전체 Pretendard 전환 여부 (아래 PC 작업 기록 참고)
- [x] 12-07 수정요청 퍼블 몫(1·5·6·9) 완료 (2026-12-08, 아래 대화 기록)
- [ ] **개발자에게 전달**: 12-07 수정요청 결과 (12-08 "작업별 전달 목록" 정리함, 아래 대화 기록) — 12-03·12-08 css 반영, 1번 `.tab-btn` 적용, 9번 버전 값. 개발 확인 요청(타이틀 안 나옴, 2·3·4·7·8번)은 따로

## 대화 기록 (결정·설명·보류)

### 2026-11-02

- **GitHub와 GitLab**: 퍼블 저장소(`github.com/kbg3233-ops/intobePub`)는 사용자 개인 **비공개** 저장소이고, 부루벨 말고 다른 고객사 프로젝트(아주대, 안동, 삼일 등)도 함께 들어 있다. 운영 소스는 회사 GitLab(`122.99.198.174/intobe/project/bluebell.git`).
  - 개발자에게 GitHub 주소만 넘겨서는 못 본다 (초대 필요, 초대하면 저장소 전체가 보임)
  - 전달 방법 후보: ① GitHub 초대 ② 바뀐 파일만 압축 + 변경 목록 ③ GitLab에 직접 올리기 (브랜치 + 머지 리퀘스트, 운영 소스 안의 `member/src/main/webapp/html/bluebell/` 퍼블 사본 폴더를 전달 창구로 쓰는 안)
  - 이 컴퓨터의 운영 폴더(`C:\work\bluebell`)는 GitLab에 사용자 계정 `on3233`으로 연결돼 있고 받아오기(pull)는 됨. 올리기 권한은 미확인
  - **사용자 결정: 일단 보류** ("됐어 일단은"). 개발자에게 전달 방식·권한 확인 후 정하기
- **PC 헤드 제목**: `inc/global_header.jsp`, `global_header_e.jsp`의 `<title>`·meta를 "캐논코리아" → "부루벨에듀"로 변경. 본문 샘플 이름 "김캐논", "캐논본사"는 **그대로 두기로 함** (사용자: "그건 괜찮아")
- **헤더 탭 개수**: 탭은 페이지 맨 위 `pageTabs` 목록 개수만큼 생기고, 화면보다 길면 가로 스크롤, 활성 탭은 자동으로 보이게 스크롤 (`app/js/front.js`의 `hTab`)
- **Figma**: Claude의 Figma 연결 계정 "인투비"(intobe.design@gmail.com, 인투비의 팀)로 모바일 시안 파일을 읽을 수 있음
- **회사 컴퓨터 이어하기**: 퍼블 폴더에서 `git status` 확인 → `git pull` → `git config user.email on3233@intobe.co.kr`. Tomcat `ROOT.xml`이 `C:/work/Intobe`면 그대로
- **세팅 가이드**: 다른 컴퓨터 세팅용 `setup-guide.html` 작성 (폴더·저장소 구분, 세팅 순서, 매일 흐름, 헷갈렸던 부분 Q&A, 미정 사항). 사용자가 저장소 밖으로 옮겨 따로 보관해서 저장소에는 없음. 세팅 내용의 기준은 이 CLAUDE.md
- **모바일 인재역량관리 상세**: 화면설계서상 하단 메뉴 없어도 됨 → 팝업 대신 별도 페이지 + X = 뒤로가기로 우선 작업. "추후에 수정하자" (`app/CLAUDE.md` 3. 조직도 참고)

### 2026-11-03

- **Figma 가이드·컴포넌트 페이지**: 최종 말고 `가이드`, `컴포넌트` 페이지도 읽을 수 있음 → 모바일은 **가이드 기준**으로 작업, 시안이 가이드와 다른 예외 디자인은 사용자에게 알리기 (사용자 결정. 자세한 건 `app/CLAUDE.md` "Figma 가이드 기준")
- 지금까지 만든 모바일 화면을 가이드와 비교 → 다른 8곳 수정, 색 토큰 정리 (`app/CLAUDE.md` "가이드 맞춤 수정")
- 가이드 글 ↔ 컴포넌트가 다를 때는 **가이드 글** 기준 (큰 버튼 높이 44, 보통 버튼 글자 Light)
- **앱 로그인** `app/page/login.jsp`: Figma 최종에 없어서 PC 로그인 내용 + 가이드로 만듦. 자동 로그인, 위 로고, Login 오른쪽 언어 아이콘, 바탕 splash 색 (사용자 결정)
- **오피스 조직도(확대·이동되는 조직도 화면)**: 보통 데이터는 API, 그리기는 조직도 라이브러리 → 개발 몫. 퍼블은 헤더·부서 박스·사람 카드·Reset/Fit/+/− 버튼 모양만. 기존 시스템 링크인지 새로 만드는지 개발자 확인 필요 (보류)
- **개발자에게 GitHub 공유 준비**: 저장소 `github.com/kbg3233-ops/intobePub`(비공개 → 개발자 GitHub 아이디로 초대 필요, 초대하면 다른 고객사 폴더도 보임)
- **`main`에 합침** (사용자 결정): `publish/course-list`의 bluebell 작업을 `main`에 합치고 push (`10f00d0`). 바뀐 파일은 전부 `bluebell/` 안이라 다른 고객사에 영향 없음. 개발자에게는 "`main` 보면 된다"로 안내. 앞으로도 작업이 정리되면 `main`에 합치기
- **pull 하면 기록부터 읽기** (사용자 요청): `git pull` 후 이 파일과 `app/CLAUDE.md`를 읽고 상태·다음 할 일·컴퓨터별 차이를 알려준 뒤 시작. 루트 `CLAUDE.md` 기본 원칙 6번에도 적음
- D 드라이브 컴퓨터 세팅: 커밋 이메일 `on3233@intobe.co.kr`로 설정, Tomcat 경로 확인 ("로컬 서버"에 기록). pull로 받은 `layout.css` 빈 줄 제거 후 `main`에도 합침
- C 드라이브 컴퓨터: 전역 git 이름·이메일 설정 (`bg` / `on3233@intobe.co.kr`). VS Code Servers에 Tomcat이 안 보이면 Community Server Connector가 Stopped라서 → 커넥터 Start 후 Tomcat 10.x Start

### 2026-11-09

- **Figma는 최종·컴포넌트·가이드만 확인** (사용자 결정). 이전시안·연습 페이지는 읽지 않음. 최종 섹션은 0~4번 (4. 설치 가이드 11-09 완료) → 시안 화면은 모두 완료
- **언어 선택 팝업**: 세 페이지에 시안 없음 → **디자인 나오면 그때 작업** (사용자 결정)

### 2026-11-10

- **하단 메뉴 News**: 권한에 따라 My team 대신 News 아이콘·메뉴가 보임 (Figma 컴포넌트 "하단 메뉴 / News" `1801:1289`) → `app/inc/footer.jsp`에 News 메뉴 마크업을 **주석으로** 넣고(My team 바로 아래), 아이콘 `ico_tab_news.svg` + `.tb-news` CSS만 추가. 권한 판단·News 링크 주소는 개발 몫 (링크 `#`)
- **개발 영역은 건드리지 않기** (사용자 요청): 권한 분기 같은 로직은 만들지 않고 퍼블(마크업·CSS·이미지)만 작업. 경우에 따라 바뀌는 부분은 주석 마크업으로 넘긴다

### 2026-11-20

- **브랜치 통일 + push 때 `main` 같이 합치기** (사용자 결정): 퍼블 저장소 브랜치는 `publish/course-list`로 통일. push할 때마다 `main`에도 합쳐서 같이 push ("작업 방식"에 절차 적음)
- 이 컴퓨터(C 드라이브)의 운영 폴더 `C:\work\bluebell`은 로컬 전용 브랜치 `publish-splash`(커밋 없음, 운영 `38c60ea1`과 같은 위치)에 있었음. 운영 저장소는 비교용이라 그대로 둠

### 2026-11-26

- **모바일 앱 퍼블 → GitLab `intobe/project/bluebell-mobile-app` 첫 업로드** (사용자 결정): `http://122.99.198.174/intobe/project/bluebell-mobile-app.git` main에 커밋 `db6fc54`로 push. 이력 없이 **파일만** 올림.
  - 넣은 것: `app/` 전체(`app/CLAUDE.md` 제외) + app이 `../../`로 쓰는 공통 파일 `js/common.js`, `js/chart.js`, `js/chartjs-plugin-datalabels.js`, `path/path.css`, `path/path.js` → 폴더 구조를 `bluebell/`과 같게 둬서 경로 수정 없음
  - 앞으로 app을 고치면 GitHub(intobePub)와 이 GitLab 저장소 **둘 다** 반영해야 함 (GitLab 쪽은 저장소를 받아 바뀐 파일을 같은 경로에 복사 → 커밋·push)
  - PC 화면(bluebell 나머지)은 옮기지 않음

### 2026-11-30

- **C 드라이브 컴퓨터에 GitLab `bluebell-mobile-app` 받음**: `C:\work\gitlab\bluebell-mobile-app` (커밋 `db6fc54`까지, 작성자 `bg` 설정됨). 퍼블 `bluebell/app`과 내용 같음 (`guide_android.jsp`, `guide_ios.jsp`는 줄바꿈만 다름)
- 이 컴퓨터의 `C:\work\gitlab`에는 `kmu-advisor`(다른 프로젝트)도 있음. 운영 소스 `C:\work\bluebell`은 이 컴퓨터에 없음

### 2026-12-01

- **또 다른 C 드라이브 컴퓨터**에도 GitLab `bluebell-mobile-app` 받음: `C:\work\gitlab\bluebell-mobile-app` (커밋 `846eb50` 조직도 버튼형 탭까지, 저장소에 작성자 `bg` 설정). 퍼블 `bluebell/app`·공통 파일과 내용 같음. 이 컴퓨터에는 운영 소스 `C:\work\bluebell`, `kmu-advisor` 없음
- **퍼블 결함 목록 받음** (`Downloads\브루벨퍼블결함`, 기기 6종 × 메인/MY진단/진단결과/Micro-learning/FAQ 스크린샷, 앱 WebView에서 연 **기존 반응형 웹** `page/`). 800dp 태블릿 세로부터 확인 → 768 초과라 PC 화면이 축소돼 글자가 너무 작은 게 핵심
- **모바일 기준을 1024로 확장 (사용자 결정 "A")**: PC `css/` 전체의 `max-width: 768px`·`720px` → `1024px` (44개 파일, 폰 가로 조건은 그대로), `js/front.js` matchMedia 720 → 1024, Swiper breakpoints 768 → 1025. 검색창 `--max-w: 700px` 9곳에 `--m-max-w: 100%` 추가 (800에서 짧아지던 것. 처음엔 `size.css`에서 `--max-w`를 전부 풀었다가 인기검색어 줄(`--max-w: 100%`)이 넘쳐서 되돌림). `app/`은 안 건드림
  - **원복 방법** (태블릿에 PC 화면을 다시 보여 달라는 요청이 오면, 사용자 확인 2026-12-01): 미디어쿼리 **첫 조건만** 되돌리고 폰 가로 조건 `and (max-width: 1024px) and (hover: none)…`은 그대로 둔다
    - 원래 768이던 파일 (38개): `badge.css`, `custom.css`, `en.css`, `layout.css`, `mobile.css`, `root.css`, `style/` 12개 전부, `ui/` 중 `accordion-mobile`, `box-mobile`, `button-mobile`, `chip-mobile`, `device`, `ellipsis-mobile`, `form-combo-mobile`, `form-picker-mobile`, `form-selector-mobile`, `form-text-mobile`, `form-textarea-mobile`, `graph`, `layout-mobile`, `marker-mobile`, `popover-mobile`, `popup-mobile`, `swiper`, `tabs-default`, `tabs-mobile`, `thumb-mobile`
    - 원래 720이던 파일 (6개): `ui/form/form-mobile.css`, `ui/no.css`, `ui/scroll.css`, `ui/toast.css`, `ui/tooltip.css`, `work/workspace.css`
    - 바꿀 패턴: `(max-width: 1024px), screen and (orientation` / `(max-width: 1024px), (orientation`의 **앞쪽 1024만** → 768(또는 720). 12-01 이후 `custom.css`·`mobile.css`에 새로 넣은 모바일 블록도 같은 패턴이라 함께 768로
    - `js/front.js`: `getResponsiveSize`의 matchMedia 앞쪽 1024 → 720, Swiper `1025:` 3곳 → `768:`. `page/main.jsp` 차트 `window.innerWidth <= 1024` → 768
    - 기준과 무관해서 그대로 둬도 되는 것: 검색창 `--m-max-w`, 헤더 메뉴·배지, MY진단 원·줄바꿈, en.css 탭 정리, 학습현황·차트 수정
    - 참고 커밋: 기준 변경은 `4015080` (다른 결함 수정과 같이 들어 있어서 커밋째 revert하면 안 됨)
  - 이어서 고친 결함 (같은 날):
    - 메인 공지/FAQ 링크 `.part-content a` 모바일 `3.33vmin` (14px 고정이라 태블릿에서 작음), 영역 폭 `calc(100vw - 50px)` → `calc(100vw - var(--init-layout-padding) * 2)` (태블릿에서 오른쪽 붙음)
    - MY진단 역량 진단 절차 원 안 제목 `.bbk-capa-02 .capa-diag .tit-10`: 원 가운데 기준 + 폭 150px(모바일 28vmin) 줄바꿈 (영문 길면 원 테두리 위로 넘침)
    - MY진단 설명 박스 `.box-type-02-02 [class*="mark-"] > *` keep-all (공통 marker의 break-all로 영문 글자 단위 끊김)
    - MY진단 원 다이어그램 `.bbk-capa-01 strong`: 모바일 글자 2.22vmin(PC 비율) + 안쪽 여백 (영문이 원 밖으로)
    - 모바일 탭 `.tab-menu-02`: `width: max-content` → 100% 안 가로 스크롤 + li auto 여백 가운데 정렬 (360에서 영문 탭이 화면을 넓힘)
    - `bbk01.jsp` 시작하기 버튼 `--flex-sh: 0` (셀렉트에 밀려 글자 넘침), `contents_l.jsp` 제목 개수 앞 공백 제거 + `.tit-01 strong > span` 여백 (운영 "All Content8")
  - 결함 아님으로 정리: 1280 FAQ 화면 넘침 (스크린샷 자르기 착오), MY진단 표 오른쪽 잘림 (가로 스크롤 영역 + 표가 **이미지**라 세로 글자도 이미지 몫)
  - 개발·데이터 몫: `&amp;amp;` 이중 변환, "Job Funtional" 오타, 메인 차트 0값 라벨 겹침·기울어짐(Chart.js 설정, 확인 필요)
  - `contents_l.jsp` 인기검색어 줄 왼쪽 잘림: 위 size.css 수정 때문이었음 → 되돌려서 해결
  - **1280 가로(T3, PC 화면) 결함** (사용자 "1,2,3 다해줘"):
    - ① 헤더 메뉴 간격 들쭉날쭉: `custom.css` nskim `.h-gnb > li { flex: 1 }`·`.h-sub-menu > ul { flex: 1 !important; width: auto !important }` 제거 → `layout.css` 원래 `space-between` + 하위 메뉴 `--w`. 퍼블 `front.js` `$.fn.gnb`에 `gnbSubWidth()` 추가 (위 메뉴 li 폭·오른쪽 여백을 하위 ul에 복사, resize·폰트 로드 때 다시)
    - ② 배지: 결재 배지 li에 `padding-right: 30px` (화면 끝으로 안 나가게), 알림 배지 `layout.css` `.txt-alarm` top -5→-12px, right -27→-24px (종 아이콘 안 가리게)
    - ③ 메인 하단 박스 설명·Go 버튼 붙음: `.main-bottom .box-type-06 { gap: 20px }` + 버튼 `flex-shrink: 0`
    - MY진단 표 세로 글자 한 글자씩: 표가 이미지(`img_bbk_capability_02_en.png`)
  - **역할 구분 (사용자 2026-12-01)**: 새 이미지는 **디자이너 몫**(사용자가 안 함), 오타·`&amp;amp;` 같은 건 **개발자가 알아서** → 퍼블은 "내 할 일만" 정리·작업
  - **360 폰(P1) 결함**: MY진단 화면 밀림·원 글자·글자 끊김은 위에서 이미 고침. 새로 고친 것 (메인):
    - 학습현황 숫자 줄: 2칸 배치에서 홀수 마지막 항목 한 줄 전체 (`mobile.css` `.main-learning-stat > *:last-child:nth-child(odd)`) → 영문 "Competency Diagnosis Result" 잘림·숫자 안 보임 해결
    - 차트(`main.jsp`): x축 라벨 기울이지 않음(`maxRotation: 0`), 이웃 라벨이 겹치면 글자를 칸에 맞게 줄임(최소 8px, 한글은 원래 크기), 모바일은 띄어쓰기로 줄바꿈("Job / Functional"), 0값 숫자 라벨 숨김
  - **412 폰(P2) 결함**: 나머지는 위에서 이미 고침. 새로 찾은 것 = MY진단 영문에서 섹션 제목·내용이 왼쪽 끝에 붙음 (360에서는 화면 밀림의 또 다른 원인)
    - 원인: **영문 전용 `css/en.css`** 모바일 구간의 "1. diagIntro.do 탭 가운데 정렬" 규칙이 `.layout-inner:has(> .tab-wrap > .tab-menu-02)`를 세로 flex 가운데 정렬로 바꿈 → 삭제
    - 같은 파일의 탭 규칙 "Diagnosis 두 탭 반반 + 말줄임"(글자 잘림)과 "3. eduSys" 중 `button` 부분(13px·넘쳐도 표시)도 삭제 → 탭은 `mobile.css` `.tab-menu-02`(글자 폭·가운데·넘치면 가로 스크롤)로 통일. 영문 360·412에서는 두 번째 탭이 옆으로 밀어서 보임
    - 확인 방법: 퍼블 페이지는 `en.css`를 안 불러서(`global_header_e.jsp`는 viewport 1240이라 안 씀) 테스트 때 `bbk01.jsp` 복사본 끝에 `<link en.css>`를 붙여 확인함. 운영 영문 화면은 `en.css`를 불러오는 것으로 보임 (운영 화면과 똑같이 재현됨)
  - 운영 반영은 아직 (전달 방법 미정)

### 2026-12-03

- **웹 테스트 결함 캡처 받음** (`Downloads\Bluebell Edu_웹 테스트 결함 캡처_20261203.pptx`, 개발서버 12/03 재확인, 12건). 슬라이드에 담당 표시: 퍼블 8건(04~11, 모바일웹), 웹 4건(01~03 PC 인재역량관리 코드값 번역·라벨·역량정보 탭, 12 부서 조직도 직원 클릭 시 PC 상세) + 10번 오타 "Job Funtional"(웹)
- **퍼블 8건 수정 (사용자 "2" = 8건 다)**: 퍼블 파일과 개발 화면 구조가 다른 화면이 많아서, 이 컴퓨터에 운영 소스를 받아(`C:\work\bluebell`, `git clone --depth 1`, 커밋 `5db93cc1`, **비교용**) 개발 JSP 구조를 보고 고침
  - `css/mobile.css` 맨 끝 "2026-12-03 웹 테스트 결함" 모바일 블록 (화면별 개발 파일은 주석에)
    - 09 교육평가(`edu/eva/eduEva.jsp`)·08 교육제도: `.sub-contents [class*="mark-"]` 안 `.part-content` nowrap 해제(custom.css 메인용 규칙이 서브까지 걸림) + marker `break-all` → `keep-all` + `overflow-wrap: anywhere`, `.box-type-02-01` 줄바꿈
    - 08 교육제도(`edu/system/eduSys*.jsp`): 줄 맨 앞 `chip-type` 배지 `flex-shrink: 0`·nowrap, 줄은 위 정렬
    - 07 나의 대시보드(`study/cos/roadmapL.jsp`) 등 `tab-menu-01`: `width: max-content` → 100% (12/1 `tab-menu-02`와 같은 이유·방식)
    - 04 설문(`study/cos/paperL.jsp`)·11 결재내역(`approval/approvalL.jsp`): custom.css 영문 대응 "버튼 칸 170px·왼쪽 20px" 규칙을 모바일에서 풀고 마크업 `--m-w` 폭으로 (설문 100%, 결재하기 글자 폭). 카드 안 글자 keep-all
    - 11 결재내역: 탭~검색 사이 `--m-mg-t: 18.33vmin` → 8.33vmin (`#searchForm:has(#searchAprvLoc)`로 덮어씀. 개발 마크업을 고치면 이 줄은 지워도 됨)
    - 10 과정 상세이력(`study/cos/courseL.jsp`) 등: `.sub-contents [class*="ellipsis"]` break-all → keep-all (줄 수·말줄임 그대로)
    - 05 마이팀 조회(`approval/hist/eduHistoryL.jsp` `#m-historyBody`, 스타일은 개발 화면 안 `<style>`): 라벨 칸 22.22vmin 고정 + 값 묶음 줄바꿈
    - 06 인재역량관리 상세(`approval/talent/talentDetailF.jsp`, 운영 custom.css `.talent-*`): 이름 keep-all, 교육시간·이력 칸 라벨 위·값 아래 가운데
  - `css/en.css` 맨 끝 모바일 블록 (04 설문 영문): "Page 17" 버튼 칸 `min-width: 180px` 해제, 카드 안 `mark-v-bar-01` 한 줄·가로 스크롤 해제, 과정 카드 Enter 칸 `width: auto` → `--m-w` (국문과 같게 가로 꽉 참)
  - **눈에 띄게 바뀌는 것**: 과정 목록류(courseL 등) 모바일 Enter·입장하기 버튼이 170px → 가로 꽉 참 (마크업 원래 값 `--m-w: 100%`), 결재하기 버튼은 글자 폭
  - **개발 몫으로 남긴 것**: 06 이름이 두 번 나옴(`userNameKo`와 `userNameEn`이 같은 데이터), 06 위쪽 제목 중복(sub-top + `.talent-mhead`), 영문 모드 코드값 국문(재직 등)
  - 확인: 개발 마크업을 옮긴 테스트 페이지 `bluebell/_test1203/`(수정 전 `?before=1`은 HEAD의 mobile.css·en.css 복사본) → 360 수정 전·후, 412 캡처 비교. 퍼블 원래 화면(studyAppraisal, studySystem, status_list05, payment_list, status_list01)도 360 회귀 확인. 반대 언어(04·05·06·10 국문, 07·09·11 영문)도 확인 → 국문·영문 모두 정상. 사용자 확인 후 테스트 폴더 삭제
  - 07 탭 가로 스크롤은 PC 마우스로는 안 밀려 보임 (휠은 세로, 스크롤바 숨김) → Shift+휠 또는 F12 기기 모드 + 새로고침으로 확인 (사용자에게 안내함)
  - app은 PC `mobile.css`·`en.css`를 안 불러서 영향 없음 → GitLab `bluebell-mobile-app`은 안 올림
  - 퍼블 `status_list01.jsp` 첫 카드 썸네일 270px 고정으로 360에서 넘침은 퍼블 샘플 마크업 문제(개발 courseL은 `--m-thumb-w` 있음) — 이번엔 안 고침

### 2026-12-08

- **수정요청 PPT 받음** (Slack `부루벨_수정요청_20261207.pptx`, 9장, 개발서버 앱 12/07 스크린샷). 슬라이드는 PowerPoint로 PNG 내보내서 빨간 표시까지 확인. 판단:
  - **퍼블**: 1 나의 학습 안쪽 탭(나의 교육체계/학습캘린더/나의…) 앱 서브 메뉴 모양 + 좌우 스와이프, 5-오른쪽 자격증 등록 팝업 제목 칸 줄이기, 6 영문 정규과정(Training Courses) 카드 오른쪽 빈 칸, 9 앱 버전 표시
  - **개발**: "타이틀 안 나옴"(1·2·4·5, 탭 아래 제목 자리만 비어 있음 — 퍼블 CSS에 `.sub-tit` 숨기는 규칙 없음, 영문 정규과정은 `.sub-tit-02`만 보임), 2 전체 메뉴·헤더 "결재/이력관리" → "My team", 3 조직도 프로필 상세를 앱 헤더·탭 없이 상세 박스만(퍼블 `app/page/talent_detail.jsp` `closeBtn` 형태로 열기), 4 대시보드 데이터, 7 푸시 누르면 알림 화면, 8 조직도 로딩 15초·처음 확대
- **1번 서브 메뉴 모양**: Figma "탭예시"(`1857:1211`)는 11-30에 이미 작업함 = `app/page/orgchart.jsp` `.tab-btn.org-tab` + `app/css/ui.css` `.tab-btn` (사용자 확인). 개발 화면에 적용이 안 된 것 → 개발자에게 전달
- **1번 좌우 스와이프**: 퍼블 `page/schedule.jsp`에 확인용 탭 "나의 정보" 추가(개발 화면처럼 탭 3개, 사용자 요청) → 360에서 탭 줄 392 > 화면 330, 끝까지 밀면 62px 이동 = 퍼블은 밀림 (12-03 `mobile.css` `tab-menu-01` 폭 100% 덕분). 개발서버에 12-03 수정이 안 들어간 것으로 추정 → 개발자 확인 요청
- **9번 앱 버전 "V1.0.0"** (시안 없음 → PPT 예시 위치, 작은 회색 글씨로 정함. 값은 개발 몫, 마크업에 주석)
  - 앱 로그인 `app/page/login.jsp` 맨 아래 `.app-ver` (`app/css/custom.css`, 12px `--text-tertiary`, `margin-top: auto`로 화면 아래)
  - 전체 메뉴 `page/popup/m-panel.jsp` 로그아웃 위 `.pn-ver` (`css/layout.css` 모바일 `#panel .pn-foot`, 3.33vmin #999, 아래 3.75vmin). `.pn-foot` 고정 높이 안에 들어감 확인
  - 퍼블 전체 메뉴의 로그아웃이 글자로만 보이는 건 원래 그럼 (`btn-lgry` 스타일이 퍼블 css에 없음, 개발 화면은 회색 버튼)
  - 앱 파일 변경 → GitLab `bluebell-mobile-app`에도 반영
- 헤드리스 크롬 캡처 때 `--user-data-dir`를 재사용하면 예전 css가 캐시로 찍힘 → 새 폴더로 찍기
- **운영 소스 받음 (이 C 드라이브 컴퓨터)**: `C:\work\bluebell` (`git clone --depth 1`, 운영 커밋 `12972ae` 2026-12-07, 비교용). 이 컴퓨터에서 GitLab 접속 됨. **운영 `resources/css/mobile.css`에 12-03 수정이 아직 없음** → 1번 스와이프 안 되는 이유
- **5번 자격증 등록 팝업** (`spec/popup/certPop.jsp`, 같은 표 `langPop.jsp`): 원인은 `mobile.css` 762줄 `[style*="--w"] { width: var(--m-w, 100%) !important }`(11-02 운영 동기화로 들어온 개발 규칙)이 표 첫 칸 `col`(`--w: 140px`)까지 100%로 만듦. 로그인 팝업 3개는 col에 `--m-w: 20vmin`이 있어서 괜찮음
  - `mobile.css` 맨 끝 "2026-12-07 수정요청" 블록: `.pop-type-01 .tbl-type-04` 첫 col(`--m-w` 없을 때) 24vmin, 입력칸 100%, th 줄바꿈 허용(영문 "Certificate Name" 두 줄)
- **6번 영문 정규과정** (`info/app/applyI.jsp`): 영문은 `en.css`를 추가로 불러옴. `en.css` 모바일 `.sub-contents .box-type-01-02` 폭 `calc(100vw - 80px)` → `auto`/최대 100% (오른쪽 빈 칸 50px 원인)
  - 영문 화면 좌우 여백 `.sub-contents .layout-inner` 15px → `var(--init-layout-padding)` (국문과 같게, **사용자 결정 "맞춰주고"**). 영문 화면 전체에 걸림
  - 회귀 확인: 퍼블 12개 화면(bbk01·02·03·05, contents_l, main, payment_list, regcourse, status_list01·05, studyAppraisal, studySystem)에 en.css 붙여 360 폭 → 수정 전후 결과 같음 (페이지 넘침 없음, 가로 스크롤 영역만 넓음)
  - `box-type-01-02`는 영문 `eduEva`, `eduSys`, `applyF`에도 쓰임 (따로 캡처 안 함)
- 확인용 테스트 폴더 `bluebell/_test1208/`(개발 마크업 재현) 사용 후 삭제
- **개발 전달 형식** (사용자 요청): 길게 설명하지 말고 **작업별로 "화면 파일 / CSS / 작업내용"** 간결하게. 운영 소스 확인 결과 12-01 작업까지는 운영에 반영돼 있음 → 12-03·12-08 것만 전달
- **작업별 전달 목록** (12-08 정리, 사용자에게 줌)
  1. 서브 메뉴 버튼형 탭 (11/30): 화면 `app/page/orgchart.jsp` / CSS `app/css/ui.css`(.tab-btn), `app/css/custom.css`(.org-tab) / JS `app/js/front.js` / 화면 안쪽 탭을 버튼형으로
  2. 탭 메뉴 좌우 스와이프 (12/03): 화면 나의 대시보드(roadmapL.jsp)·학습캘린더 등 tab-menu-01 / CSS `css/mobile.css` / 탭이 길면 좌우로 밀림
  3. 앱 버전 표시 (12/08): 화면 `app/page/login.jsp`, `page/popup/m-panel.jsp` / CSS `app/css/custom.css`(.app-ver), `css/layout.css`(.pn-ver) / V1.0.0 자리 (값은 개발)
  4. 자격증·어학 등록 팝업 (12/08): 화면 certPop.jsp·langPop.jsp(수정 없음) / CSS `css/mobile.css` / 제목 칸 줄이고 입력칸 넓힘
  5. 영문 정규과정 빈 칸 (12/08): 화면 applyI.jsp(수정 없음) / CSS `css/en.css` / 카드 폭, 영문 좌우 여백 국문과 같게
  6. 웹 테스트 결함 (12/03): 설문·마이팀·인재역량·교육제도·교육평가·과정이력·결재내역(수정 없음) / CSS `css/mobile.css`, `css/en.css` / 모바일 줄바꿈·폭·간격
  - 반영 파일: `css/mobile.css`, `css/en.css`, `css/layout.css`(통째 교체), `m-panel.jsp`(운영 JSP 구조 달라 한 줄만 추가). 앱 파일은 GitLab `bluebell-mobile-app`에 이미 있음. `page/schedule.jsp` "나의 정보" 탭은 퍼블 확인용이라 전달 안 함

### 2026-12-24

- **모바일앱 테스트 이슈 리포트** (Google 시트 "Bluebell Edu 모바일앱 테스트 이슈 리포트", 공유 링크로 CSV 내려받아 읽음, 26건). 조치 담당 "퍼블" = 13·14·15·16번 (나머지는 웹·앱 개발)
- **D 드라이브 컴퓨터에 운영 소스 받음**: `D:\work\bluebell` (`git clone --depth 1`, 운영 커밋 `e825b5d` 2026-12-23, 비교용). 이 컴퓨터에서도 GitLab 접속 됨
- **운영 소스는 절대 직접 수정하지 않는다** (사용자 강조). 운영에만 있는 파일을 고쳐야 하면 퍼블 폴더에 **복사본**을 두고 작업 → 개발자에게 전달만
  - 복사본 폴더: `bluebell/prod/resources/app/css/app.css`, `bluebell/prod/resources/app/js/app.js` (운영 같은 경로, 원본 커밋 `e825b5d`). 고친 곳은 `[퍼블 2026-12-24 …]` 주석
- **운영 앱 구조 (12-15~18 개발자가 추가)**: 폰 앱 = PC 반응형 화면 + 앱 전용 헤더 `.app-header`·하단 메뉴 `.app-tabbar` (`resources/app/css/app.css`, `app/js/app.js`, `layout/app/appHeader.jsp`·`appTabbar.jsp`, `template.jsp`가 User-Agent로 `body.app-phone`). 태블릿 앱 = viewport `width=1280` 고정 PC 화면 + `body.app-tablet` (`tabletGnb.js`/`.css`, 메뉴 탭으로 열기). 퍼블 `bluebell/app/`은 시안용 별도 화면이고 운영은 위 파일을 씀
- **15번 헤더 고정** (사용자 결정 "B, 스크롤 시 상단 헤더 숨김, 국문·영문 같게"):
  - 원인: `en.css` 모바일 `body { overflow-x: hidden !important }`가 `mobile.css`의 `clip`을 덮어 영문만 헤더 sticky가 풀림 → 퍼블 `css/en.css`에 `overflow-x: clip` 추가
  - 스크롤 내리면 헤더(제목·탭)가 위로 숨고 올리면 다시 보임: `app.css` 복사본 `.app-header-hide`, `app.js` 복사본 스크롤 방향 감지 (8px 이상 움직일 때, 헤더 높이보다 내려갔을 때만, 상태바 자리는 남김). 세로·가로 같은 동작
  - 확인: `_test1224/header.html` 375×700·800×360, 국문·영문, 수정 전(영문 헤더가 같이 올라감 -600) → 후(숨김 -122 / 다시 보임 0)
- **16번 iPad 회전 메뉴 어긋남**: 운영 `front.js` `$.fn.gnb`가 `app-tablet`이면 맨 앞에서 `return` → 오버 바인딩뿐 아니라 하위 메뉴 폭 맞춤 `gnbSubWidth`까지 안 돎 (태블릿은 `header.jsp` `handleMenuWidth` 고정 폭(국문)/폭 없음(영문)만 씀). 퍼블 `js/front.js`: 운영 줄을 가져오되 오버 바인딩만 건너뛰게, 회전 후 300ms 다시 재기 + `ResizeObserver`로 위 메뉴 폭 바뀌면 다시 재기
  - 확인: `_test1224/tablet.jsp`(body `app-tablet`) 1280 → 수정 전 마지막 칸 142 vs 111.5, 후 모두 일치. 실제 iPad 회전은 재현 못 함
- **13번 영문 탭** (앱 화면 안쪽 버튼형 탭 `tab-menu-01`): `en.css` "탭 메뉴 전체 너비 및 균등 분할"(li 50%, a padding 10px 5px)이 앱 버튼형 탭을 덮어 버튼 겹침·글자 아래 쏠림 → `app.css` 복사본에서 앱만 국문처럼 글자 폭 + 가로 스크롤 (`en.css`는 모바일 웹용이라 그대로)
  - 실제 360에서 수정 전 버튼이 반 칸(50%) 고정이라 "My Learning"까지만 보임 = 고객 'My Learning his…'. 앱 헤더 탭 `.h-tab`은 360에서도 밀면 다 보임 → 13번 탭은 이 버튼 탭 문제로 정리
  - 영문 나의 학습 카드 "항목명·값 정렬 어긋남": `en.css`가 항목을 라벨 위/값 아래(column)로 바꾸는데 marker `place-items: center`가 남아 가운데 정렬 + 두 번째 칸 앞 구분선(:before)이 한 줄을 차지해 오른쪽 칸이 한 칸씩 내려감 → 퍼블 `css/en.css` 맨 끝: 왼쪽 정렬, 구분선 숨김, 줄 간격 2.22vmin (`#m-inHouseEduBody`·`#m-myPickBody`·`#m-myPickEduBody`)
- **14번 국문 단어 중간 줄바꿈** (사용자: 캡처 기다리지 말고 파일 열어서 파악) → 운영 화면 JSP를 찾아 **운영 CSS 복사본**(`_test1224/prod_css/`, `prod_head.js`가 template.jsp 순서로 불러옴)으로 재현 후 퍼블 `css/mobile.css` 맨 끝 "2026-12-24" 블록에 수정
  - 과정소개 = `study/room/info/couseInfo.jsp`(+`inc/studyInfo.jsp`): "진행중" `.brd-lst-01-01 .brd-meta strong` nowrap / 수료기준 표 `tbl-type-02`(이 화면만 씀) 값 칸 40px → 라벨 col `--m-w: 32vmin` 풀고 th nowrap, td keep-all, em nowrap
  - 나의 학습 = `study/cos/roadmapL.jsp` 모바일 카드(JS로 만듦, 같은 카드 `approval/hist/memberHistL.jsp`) / 결재 참조자 = `approval/popup/aprvReqPop.jsp` `#refBmkTbl-m`: marker 공통 `[class*="mark-"] > * { display: flex }`라 라벨 글자와 값 `<b>`가 같이 줄어듦 + 12-03 `overflow-wrap: anywhere`가 최소 폭을 한 글자로 → '과정/명', 'Manage/r'. `li.box-type-01 .mark-v-bar-01 > span` keep-all + break-word, `> b` min-width 0 (라벨 그대로·값만 줄바꿈·안 들어가는 항목은 통째로 다음 줄). 번호 "10"→"1/0"도 `.part-slt-txt` nowrap
  - 결재내역 결재구분 = `approval/approvalL.jsp` nice-select (2칸이라 좁음): 기본 글자 크기에서는 딱 맞고, **휴대폰 글자 크게** 하면 목록 "신/청" 글자 단위·선택 칸 잘림 → `.option` keep-all + line-height 1.4 + 위아래 3.47vmin(한 줄 높이 45 그대로), `.current` nowrap(말줄임). 전체 nice-select에 걸림
- **헤드리스 크롬 창은 최소 폭 500px** → `--window-size=360`으로 찍어도 500으로 렌더링됨. 좁은 폭은 `_test1224/frame.html?w=360&src=…`(iframe)로 찍기 (`shot.ps1`)
- 확인용 `bluebell/_test1224/` (compare.html, header.html, tabs.html, p_roadmap·p_courseinfo·p_approval.html, tablet.jsp 등, 운영 원본 복사 `front_prod.js`·`prod_before/`·`prod_css/` 포함) — 사용자 확인 후 삭제 (커밋하지 않기)
  - 사용자에게는 **수정 전/후 나란히 + 볼 것 설명을 한 페이지에** (`compare.html`). 링크만 주면 무엇을 확인할지 모름 (사용자 피드백)

## PC 작업 기록

### 2026-10-30 알림 드롭다운 · 헤더 메뉴

PNG 시안(`알림.png`) 기준. 커밋 `13a1794`, `d7c6963`.

| 항목 | 내용 |
|---|---|
| 알림 드롭다운 | `inc/header.jsp`의 `simplealert` (`.h-pop.h-alarm`). 폭 374px, 헤더 오른쪽 끝 정렬(`right: -104px; top: 42px`) |
| 알림 수신 언어 | `.h-alarm-lang` (`.part-tit` 16px, `.part-desc` 14px — 사용자가 직접 수정), 국문/영문 `.seg-toggle` |
| 토글 스크립트 | `js/front.js`의 `segToggle` (`.seg-toggle button` 중 하나만 `.active`) |
| 헤더 대메뉴 | 영어 → 한글, 명조(`ft-nnmj`) 제거 → Pretendard. 하위 메뉴 칸 폭 `--w`는 대메뉴 폭에 맞춰 측정한 값 (동기화 후 nskim 규칙에 덮임, 위 "다음에 할 일" 참고) |
| 폰트 | Pretendard 300~700을 `css/font.css`에 등록 (파일 `fonts/`). PC는 알림 드롭다운·헤더 메뉴에만 적용, 나머지는 기존 나눔고딕/나눔명조 |

- 헤더 메뉴 이름은 PC `path/index.html`의 페이지 이름으로 **추정한 것** (사용자: "메뉴 이름은 중요하지 않고 폰트가 중요"). 확정되면 텍스트만 교체, 길이가 크게 바뀌면 하위 메뉴 `--w` 재측정.
- PC `li.read`는 기존 코드상 **파란 글씨**(안 읽은 알림처럼 보임). 의미가 반대지만 개발 연동 때문에 유지 — 개발 담당자 확인 필요.
- 모바일 폭(768px 이하)에서는 기존 `page/popup/m-alarm.jsp`(`mobile-alarm`)가 뜸. 이번 수정 미적용.
- PC 본문 제목(블루벨님, My 학습현황 등)과 사용자 팝업 이름은 아직 명조. PC 전체 Pretendard 전환 여부 미정.

## 운영 소스 동기화

### 2026-11-02 완료 (커밋 `d3b41b4`)

운영 소스 `C:\work\bluebell`(운영 커밋 **`38c60ea1`**, 2026-10-30 기준)의 `member/src/main/webapp/resources/`(css·js·images)를 퍼블 `bluebell/`에 3-way로 합침. 퍼블 폴더는 이날 `C:\work\_backup\Intobe_261102\Intobe`에서 `C:\work\Intobe`로 옮김.

- 가져온 것: JH 휴대폰 가로대응(css 38개 + `front.js`), hhkim 마크 색 `#666666`, nskim 모바일·표·탭 수정, sujin 배지 `--badge-scale`, Bluebell Edu 로고 등 이미지 7개, "Smart BBK → Bluebell Edu" 문구 2곳(`mail.html`, `studySystem.jsp`)
- 운영 경로(`/resources/images`, `../images`)는 퍼블 경로(`/bluebell/images`)로 되돌림. `front.js` 로고 경로는 `contextPath` 없이 유지(퍼블에 없음)
- `front.js` 초기화(팝업·툴팁·별점 등)는 운영처럼 켬 (사용자 결정)
- 모바일 `.main-learning-stat` 값은 퍼블 유지(선임이 `main.jsp`에서 css로 옮긴 값, 단위만 vmin)
- nskim의 헤더 메뉴 정렬·`.part-content` 규칙은 퍼블 화면을 바꾸지만 **운영과 같게 두기로 함** (사용자 결정)
- `css/en.css`: 운영 영문 모드 css 참고용 복사. 페이지에 연결 안 함
- 안 가져온 것: `dev.css`, `common.js`(개발 전용), 운영에만 있는 라이브러리·샘플 이미지, `img_thumb02.png`(퍼블이 더 최신)

### 다음 동기화 방법

운영 개발자가 또 고쳤을 때. 회사 컴퓨터에서:

1. `C:\work\bluebell`에서 `git pull` (운영 GitLab, 아래 접속 메모 참고)
2. 지난번 이후 바뀐 것만 보기: `git log --stat 38c60ea1..HEAD -- member/src/main/webapp/resources/css member/src/main/webapp/resources/js member/src/main/webapp/resources/images`
3. 바뀐 파일마다 `git diff 38c60ea1..HEAD -- <파일>`의 변경을 퍼블 같은 파일에 반영. 이미지 경로는 퍼블 경로(`/bluebell/images`)로 바꿔서
4. 퍼블에 있던 줄이 지워지는 변경은 사용자와 확인 (선임·내 작업이 사라질 수 있음)
5. 이 기록의 기준 커밋(`38c60ea1`)을 새 운영 커밋으로 갱신

### 운영 GitLab 접속 메모

- 운영 저장소: `http://122.99.198.174/intobe/project/bluebell.git` (GitLab, http)
- 회사 아이피에서만 접속되는 것으로 보임 → **회사 컴퓨터에서 진행**
- 다른 PC에서 `git ls-remote` 했을 때: 서버 연결은 되지만 Git Credential Manager가 http 로그인을 막음
  (`fatal: Unencrypted HTTP is not recommended for GitLab`).
  해결: https 주소 확인(추천) / SSH 키 / 이 주소만 http 허용
  `git config --global credential.http://122.99.198.174.allowUnsafeRemotes true` (비밀번호가 암호화 안 됨 — 사용자 확인 후 적용)
