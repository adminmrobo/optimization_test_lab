**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 최적화 연습실 — 미공개 X1·X2·X3의 몰래 연습

미분의 네 가지 뜻(① 기울기 ② 변화율 ③ 기울기 0 ④ 작은 증분)을 곡선 하나로 확인하고, 그 규칙으로 움직이는 세 걸음법(바닐라 SGD · 모멘텀 · Adam)을 휘어진 골짜기에서 경주시킨 뒤, 지형과 보폭을 바꿔 순위를 뒤집어 보는 **실습편** 연구실 해설입니다. 연구실 스킬 ai-lab-explainer-plain v1.3(비전공 독자판, 흰 배경)을 따릅니다.

- 사이트: https://adminmrobo.github.io/optimization_test_lab/
- 글 · 안상선 ((주)M-Robo 대표) · [저자 소개](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 함께 보기: [좌표축 위의 그릇 — 3D 지도로 본 모델 최적화](https://adminmrobo.github.io/optimization_3d_map/)

## 언어

이 시리즈는 한국어 원본과 외국어판 6개로 볼 수 있다.

- 고르는 방법: 화면 최상단 메뉴의 🌐 언어 선택 상자나 오른쪽 아래 🌐 배너에서 고른다. 고른 언어는 브라우저에 기억된다.
- 자동 전환: 한국어 페이지에 처음 들어오면, 브라우저 언어가 지원 언어일 때 그 언어판으로 옮겨 간다. 번역판 주소로 들어오면 그대로 연다.
- 주소 끝에 `?lang=en`처럼 붙이면 그 언어로 바로 연다.
- 언어판 파일은 `이름.언어코드.html` 꼴이다.

<!-- i18n:langtable -->
| 언어 | 파일 이름 | 바로 보기 |
|---|---|---|
| 한국어 | `index.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [바로 보기](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 이야기

밤 11시, 정체를 숨긴 신입 **미공개 X1(리본)·X2(모자)·X3(꼬마)**가 몰래 연습하는 것을 조수 하루와 인턴 시아·모아가 발견하고 그 실력에 놀랍니다. 주판봇·초파리 연구원·박사가 격려하며 더 자세히 풀어 주고, 박사는 마지막에 "대학원 입학" 한마디를 남깁니다.

| 순서 | 내용 | 체험 |
|---|---|---|
| 연습 1 (X1) | 기울기 — 접선이 내리막을 알려 준다 | x 슬라이더 |
| 연습 2 (X2) | 변화율 — Δx를 줄이면 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 버튼 |
| 연습 3 (X3) | 기울기 0 — 꼭대기(x = −1)와 바닥(x = 1) · AI 판단 코너 | x 슬라이더 |
| 연습 4 (셋이 함께) | 작은 증분 근사와 경사하강 x ← x − η f′(x), 보폭 0.4면 절벽으로 · AI 판단 코너 | Δx · η 버튼 |
| 연습 5 | 휘어진 골짜기 경주 — Adam 60 · 모멘텀 118 · 바닐라 430걸음 | 재생 |
| 연습 6 | 실전 연습장 — 지형 3개, η·β·Adam η, 미션 3개 자동 판정 | 대시보드 (`#valley` `#bowl` `#ravine`) |
| 대결 | Adam은 언제나 1등일까? (주판봇 vs 초파리) → 둥근 그릇의 반례로 초파리 승 | 결과 보기 |

## 바탕 자료와 저작권

- 사용자 제공 영상 2편: Infinity Academy 「Four Meanings of Differentiation」(인포그래픽), 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」(애니메이션). 원 게시물 주소·게시일은 받지 못해 "미확인"으로 적었습니다. **원본 영상·이미지는 이 저장소에 넣지 않았고**, 곡선·지형·그래프는 모두 새로 그렸습니다.
- 영상 2의 70 · 119 · 281걸음과 이 페이지의 숫자가 다른 이유: 영상의 지형·보폭·도착 기준을 알 수 없어 새로 정했습니다. 순위의 모양만 같습니다.
- 논문: Kingma·Ba (2015) Adam, Polyak (1964) 모멘텀, Choi 외 (2019) 걸음법 비교의 설정 민감도.
- 두 영상의 원 게시물은 2026-11-23 웹 검색으로도 찾지 못했습니다. 링크를 알게 되면 출처 [1]·[2]와 build/kg_defs.py를 고칩니다.
- 캐릭터 이름·설정·그림은 저작권자 안상선의 허락 없이 사용할 수 없습니다. 그림은 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 캐릭터 팩에서 가져왔습니다.

## 폴더

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

다시 만들기: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 주요 수치 (설명용 모형)

- 골짜기 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², 출발 (−2.5, 2.025), 도착 (2.5, 1.875), 도착 판정 거리 0.1, 최대 800걸음.
- 기본 설정 η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · 모멘텀 118 · 바닐라 430걸음.
- 둥근 그릇 64 · 11 · 44, 곧고 좁은 골짜기 800걸음 안에 못 옴 · 236 · 44.
- 설정 민감도: 관성 β를 흔히 쓰는 0.9로 올리면 모멘텀 68걸음(η 0.06), 17걸음(η 0.08)으로 Adam과 비슷하거나 앞섭니다.
- 미션 1 η 0.08 → 322, 0.09 → 286 (0.10부터는 도착 못 함) · 미션 2 β 0.9 · η 0.10에서 튕김 · 미션 3 그릇에서 η 0.10 → 38 < 44.

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="en"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="zh"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="ja"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="uz"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="ru"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="vi"></a>

**[한국어](#ko) · [English](#en) · [中文](#zh) · [日本語](#ja) · [Oʻzbekcha](#uz) · [Русский](#ru) · [Tiếng Việt](#vi)**

---

<a id="ko"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.

---

<a id="en"></a>

# Optimization Lab — Secret practice by X1, X2, and X3

A **hands-on edition** lab guide that uses one curve to check the four meanings of the derivative (① slope ② rate of change ③ slope zero ④ small increment), races three stepping methods that run on those rules (vanilla SGD · momentum · Adam) through a curved valley, and then changes the terrain and step size to flip the rankings. It follows the lab explainer skill ai-lab-explainer-plain v1.3 (plain-language reader edition, white background).

- Site: https://adminmrobo.github.io/optimization_test_lab/index.en.html
- Written by Ahn Sangsun (CEO, M-Robo Inc.) · [About the author](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- See also: [Vessels on coordinate axes — model optimization on a 3D map](https://adminmrobo.github.io/optimization_3d_map/)

## Language

This series is available in the Korean original and six translations.

- How to choose: pick from the 🌐 language selector in the top menu or the 🌐 banner at the bottom right. Your choice is remembered in the browser.
- Auto switch: on the first visit to the Korean page, if the browser language is a supported one, it switches to that language edition. Opening a translation URL opens it as is.
- Add `?lang=en` (for example) to the end of the URL to open directly in that language.
- Translated file names take the form `name.langcode.html`.

<!-- i18n:langtable -->
| Language | File name | Open |
|---|---|---|
| 한국어 | `index.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Open](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Story

At 11 p.m., assistant Haru and interns Sia and Moa discover the new recruits **Secret X1 (ribbon), X2 (hat), and X3 (little one)** practicing in secret, and are amazed by their skill. AbaBot, the Fruit Fly Researcher, and the Doctor encourage them and explain in more detail; at the end the Doctor leaves one line: "Admission to graduate school."

| Sequence | Content | Activity |
|---|---|---|
| Exercise 1 (X1) | Slope — the tangent shows the way downhill | x slider |
| Exercise 2 (X2) | Rate of change — shrinking Δx gives 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx buttons |
| Exercise 3 (X3) | Slope zero — peak (x = −1) and bottom (x = 1) · AI judgment corner | x slider |
| Exercise 4 (all together) | Small-increment approximation and gradient descent x ← x − η f′(x); a step size of 0.4 leads to the cliff · AI judgment corner | Δx · η buttons |
| Exercise 5 | Race in the curved valley — Adam 60 · momentum 118 · vanilla 430 steps | Play |
| Exercise 6 | Practice ground — 3 terrains, η·β·Adam η, 3 missions auto-judged | Dashboard (`#valley` `#bowl` `#ravine`) |
| Showdown | Is Adam always first? (AbaBot vs Fruit Fly) → the round-bowl counterexample gives the win to the Fruit Fly | See result |

## Source material and copyright

- Two videos provided by the user: Infinity Academy "Four Meanings of Differentiation" (infographic) and "Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla" (animation). The original post URLs and publication dates could not be obtained, so they are recorded as "unconfirmed." **The original videos and images are not included in this repository**; all curves, terrains, and graphs were newly drawn.
- Why the numbers differ from the 70 · 119 · 281 steps in video 2: the terrain, step size, and goal criteria of the video are unknown, so new ones were chosen. Only the shape of the ranking is the same.
- Papers: Kingma & Ba (2015) Adam, Polyak (1964) momentum, Choi et al. (2019) sensitivity of the step-method comparison to settings.
- The original posts for both videos could not be found even with a web search on 2026-11-23. If the links become known, sources [1] and [2] and build/kg_defs.py will be updated.
- The character names, settings, and illustrations may not be used without permission from the copyright holder, Ahn Sangsun. The illustrations come from the [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) character pack.

## Folder

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

To rebuild: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Key figures (explanatory model)

- Valley f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), goal (2.5, 1.875), goal criterion distance 0.1, max 800 steps.
- Default settings η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · momentum 118 · vanilla 430 steps.
- Round bowl 64 · 11 · 44; narrow straight valley does not arrive within 800 steps · 236 · 44.
- Sensitivity to settings: raising the momentum β to the common 0.9 gives momentum 68 steps (η 0.06) and 17 steps (η 0.08), comparable to or ahead of Adam.
- Mission 1: η 0.08 → 322, 0.09 → 286 (cannot reach the goal from 0.10) · Mission 2: β 0.9 · η 0.10 bounces off · Mission 3: in the bowl, η 0.10 → 38 < 44.

---

<a id="zh"></a>

# 优化练习室 — 未公开 X1·X2·X3 的偷偷练习

用一条曲线确认导数的四种含义（① 斜率 ② 变化率 ③ 斜率为 0 ④ 微小增量），再让三种按此规则移动的步伐法（香草 SGD · 动量 · Adam）在弯曲山谷里赛跑，然后改变地形与步幅、看排名如何翻转的**实操篇**研究室讲解。遵循研究室技能 ai-lab-explainer-plain v1.3（非专业读者版，白底）。

- 网站：https://adminmrobo.github.io/optimization_test_lab/index.zh.html
- 作者 · 安相善（(株)M-Robo 代表）· [作者简介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一同参看：[圆碗与坐标轴 — 用 3D 地图看模型优化](https://adminmrobo.github.io/optimization_3d_map/)

## 语言

本系列提供韩语原版与 6 种外语版本。

- 选择方法：在页面最上方菜单的 🌐 语言选择框，或右下角 🌐 横幅中选择。所选语言会记录在浏览器中。
- 自动切换：首次进入韩语页面时，若浏览器语言是受支持的语言，会自动跳转到对应语言版。通过译文地址进入则保持原样打开。
- 在网址末尾加上 `?lang=en` 之类，即可直接以该语言打开。
- 语言版文件名格式为 `名称.语言代码.html`。

<!-- i18n:langtable -->
| 语言 | 文件名 | 直接查看 |
|---|---|---|
| 한국어 | `index.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [直接查看](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 故事

晚上 11 点，隐身的新人**未公开 X1（丝带）·X2（帽子）·X3（小豆）**在偷偷练习，被助手 Haru 和实习生西娅、茉雅发现，大家都很惊讶。算盘宝、果蝇研究员和博士一边鼓励一边讲解得更详细，博士最后留下一句“请报考研究生”。

| 顺序 | 内容 | 体验 |
|---|---|---|
| 练习 1（X1） | 斜率——切线告诉你下坡方向 | x 滑块 |
| 练习 2（X2） | 变化率——Δx 缩小时 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx 按钮 |
| 练习 3（X3） | 斜率为 0——山顶（x = −1）与谷底（x = 1）· AI 判断角 | x 滑块 |
| 练习 4（三人一起） | 微小增量近似与梯度下降 x ← x − η f′(x)，步幅 0.4 时会掉下悬崖 · AI 判断角 | Δx · η 按钮 |
| 练习 5 | 弯曲山谷赛跑 — Adam 60 · 动量 118 · 香草 430 步 | 播放 |
| 练习 6 | 实战练习场 — 3 种地形、η·β·Adam η、3 项任务自动判定 | 仪表盘（`#valley` `#bowl` `#ravine`） |
| 对决 | Adam 真的总是第一吗？（算盘宝 vs 果蝇）→ 圆碗的反例让果蝇研究员获胜 | 看结果 |

## 素材与版权

- 用户提供的视频 2 段：Infinity Academy「Four Meanings of Differentiation」（信息图）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（动画）。未能获得原帖地址与发布日期，因此标注“未确认”。**原始视频与图片未放入本仓库**，曲线、地形与图表均为重新绘制。
- 视频 2 中的 70 · 119 · 281 步与本页数字不同：因无法得知视频中的地形、步幅与到达标准，所以重新设定。仅排名走势相同。
- 论文：Kingma·Ba (2015) Adam，Polyak (1964) 动量，Choi 等 (2019) 步伐法比较中的设定敏感性。
- 截至 2026-11-23，两段视频的原帖也未能通过网络搜索找到。若获得链接，将修正出处 [1]·[2] 及 build/kg_defs.py。
- 角色名称、设定与插画未经版权所有者安相善许可不得使用。插画取自 [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) 角色包。

## 文件夹

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

重新生成：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主要数值（说明用模型）

- 山谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²，起点 (−2.5, 2.025)，终点 (2.5, 1.875)，到达判定距离 0.1，最多 800 步。
- 默认设置 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9, β₂ 0.999）→ Adam 60 · 动量 118 · 香草 430 步。
- 圆碗 64 · 11 · 44；窄长直谷 800 步内无法到达 · 236 · 44。
- 敏感性：把惯性 β 调到常用的 0.9 后，动量为 68 步（η 0.06），17 步（η 0.08），与 Adam 相当或更快。
- 任务 1 η 0.08 → 322，0.09 → 286（0.10 起无法到达）· 任务 2 β 0.9 · η 0.10 时弹飞 · 任务 3 圆碗中 η 0.10 → 38 < 44。

---

<a id="ja"></a>

# 最適化の練習室 — 未公開のX1・X2・X3がこっそり練習

微分の4つの意味（①傾き ②変化率 ③傾き0 ④小さな増分）を曲線一本で確かめ、そのルールで動く3つの歩き方（バニラSGD・モメンタム・Adam）を曲がった谷で競争させたあと、地形と歩幅を変えて順位をひっくり返してみる**実習編**の研究室解説です。研究室スキル ai-lab-explainer-plain v1.3（一般読者版、白背景）に従っています。

- サイト：https://adminmrobo.github.io/optimization_test_lab/index.ja.html
- 文 · 安尚宣（(株)M-Robo 代表） · [著者紹介](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- 一緒に見る： [器の上の座標軸 — 3D地図で見るモデル最適化](https://adminmrobo.github.io/optimization_3d_map/)

## 言語

このシリーズは韓国語の原本と外国語版6つで見られます。

- 選び方：画面最上部のメニューにある🌐言語選択ボックス、または右下の🌐バナーから選びます。選んだ言語はブラウザに記憶されます。
- 自動切り替え：韓国語ページに初めて入ると、ブラウザの言語が対応言語のとき、その言語版に移ります。翻訳版のアドレスで入ればそのまま開きます。
- アドレスの末尾に `?lang=en` のように付けると、その言語ですぐ開きます。
- 言語版のファイル名は `名前.言語コード.html` の形です。

<!-- i18n:langtable -->
| 言語 | ファイル名 | すぐ見る |
|---|---|---|
| 한국어 | `index.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [すぐ見る](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## 物語

夜11時、正体を隠した新人**未公開X1（リボン）・X2（帽子）・X3（ちび）**が こっそり練習しているのを助手のハルとインターンのシア・モアが見つけ、その実力に驚きます。アバボット・ショウジョウバエ研究員・博士が励ましながらさらに詳しく解説し、博士は最後に「大学院入学」の一言を残します。

| 順序 | 内容 | 体験 |
|---|---|---|
| 演習1（X1） | 傾き — 接線が下り坂を教えてくれる | xスライダー |
| 演習2（X2） | 変化率 — Δxを縮めると 16 → 12.25 → 9.61 → 9.0601 → 9 | Δxボタン |
| 演習3（X3） | 傾き0 — 頂上（x = −1）と底（x = 1）· AI判断コーナー | xスライダー |
| 演習4（3人で一緒に） | 小さな増分の近似と勾配降下 x ← x − η f′(x)、歩幅0.4で崖へ · AI判断コーナー | Δx · η ボタン |
| 演習5 | 曲がった谷の競争 — Adam 60 · モメンタム 118 · バニラ 430歩 | 再生 |
| 演習6 | 実戦演習場 — 地形3つ、η・β・Adam η、ミッション3つを自動判定 | ダッシュボード（`#valley` `#bowl` `#ravine`） |
| 対決 | Adamは常に1位だろうか？（アバボット vs ショウジョウバエ） → 丸い器の反例でショウジョウバエの勝ち | 結果を見る |

## 元となる資料と著作権

- ユーザーが提供した動画2本：Infinity Academy「Four Meanings of Differentiation」（インフォグラフィック）、「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」（アニメーション）。元の投稿アドレスと掲載日は受け取れなかったため「未確認」と記しました。**原本の動画・画像はこのリポジトリに入れていません**。曲線・地形・グラフはすべて新しく描いたものです。
- 動画2の70・119・281歩とこのページの数字が違う理由：動画の地形・歩幅・到着基準は分からないため、新しく定めました。順位の形だけが同じです。
- 論文：Kingma・Ba (2015) Adam、Polyak (1964) モメンタム、Choi ほか (2019) 歩き方比較の設定感度。
- 2つの動画の元投稿は2026-11-23のWeb検索でも見つかりませんでした。リンクが分かったら出典 [1]・[2] と build/kg_defs.py を直します。
- キャラクター名・設定・絵は著作権者の安尚宣の許諾なしには使えません。絵は [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) のキャラクターパックから取りました。

## フォルダ

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

作り直し：`python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## 主な数値（説明用モデル）

- 谷 f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)²、出発 (−2.5, 2.025)、到着 (2.5, 1.875)、到着判定の距離 0.1、最大800歩。
- 基本設定 η 0.06 · β 0.7 · Adam η 0.15（β₁ 0.9、β₂ 0.999）→ Adam 60 · モメンタム 118 · バニラ 430歩。
- 丸い器 64 · 11 · 44、まっすぐ狭い谷は800歩以内に届かず · 236 · 44。
- 設定感度：慣性βを一般的な0.9に上げるとモメンタムは68歩（η 0.06）、17歩（η 0.08）でAdamと同程度かそれ以上です。
- ミッション1 η 0.08 → 322、0.09 → 286（0.10からは届かない）· ミッション2 β 0.9 · η 0.10で弾き飛ばし · ミッション3 器でη 0.10 → 38 < 44。

---

<a id="uz"></a>

# Optimallashtirish mashqxonasi — koʻrinmas X1·X2·X3 yashirin mashq qilmoqda

Hosilaning toʻrt maʼnosi (① qiyalik ② oʻzgarish tezligi ③ qiyalik 0 ④ kichik oʻsish)ni bitta egri chiziqda tekshiring. Soʻng shu qoida bilan harakatlanadigan uch qadam usulini (vanilla SGD · moment · Adam) egilgan vodiyda poygaga qoʻying, keyin relef va qadamni oʻzgartirib tartibni teskari qiling — **amaliy qism** ilmiy izohi. Ilmiy izoh skill ai-lab-explainer-plain v1.3 (noekspert oʻquvchi varianti, oq fon) asosida.

- Sayt: https://adminmrobo.github.io/optimization_test_lab/index.uz.html
- Muallif · Ahn Sangsun (M-Robo kompaniyasi rahbari) · [Muallif haqida](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Birga koʻring: [Idishlar koordinata oʻqida — model optimallashtirishning 3D xaritasi](https://adminmrobo.github.io/optimization_3d_map/)

## Til

Bu seriya koreys asl nusxasi va 6 ta tarjimada koʻrinadi.

- Tanlash: sahifaning yuqori menyusidagi 🌐 til tanlovi yoki oʻng pastdagi 🌐 bannerdan tanlang. Tanlangan til brauzerda eslab qolinadi.
- Avtomatik oʻtish: koreys sahifasiga birinchi kirganda, brauzer tili qoʻllab-quvvatlanadigan boʻlsa, oʻsha tildagi sahifaga oʻtadi. Tarjima manzili bilan kirsangiz, shu holicha ochiladi.
- Manzil oxiriga `?lang=en` kabi qoʻshsangiz, oʻsha tilda darhol ochiladi.
- Tarjima fayli `nom.tilkodi.html` shaklida.

<!-- i18n:langtable -->
| Til | Fayl nomi | Ochish |
|---|---|---|
| 한국어 | `index.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Ochish](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Hikoya

Kechasi soat 11 da niqobini yashirgan yangi **noma’lum X1 (lenta)·X2 (qalpoq)·X3 (bola)** yashirincha mashq qilayotganini yordamchi Haru va stajyorlar Sia hamda Moa payqab, ularning mahoratidan hayratga tushadi. AbaBot, Meva pashshasi tadqiqotchisi va Doktor ularni ruhlantirib batafsil tushuntiradi, Doktor oxirida “magistraturaga qabul” degan so‘z bilan yakunlaydi.

| Tartib | Mazmun | Tajriba |
|---|---|---|
| Mashq 1 (X1) | Qiyalik — urinma pastga tushish yoʻlini koʻrsatadi | x surgichi |
| Mashq 2 (X2) | Oʻzgarish tezligi — Δx kichrayganda 16 → 12.25 → 9.61 → 9.0601 → 9 | Δx tugmalari |
| Mashq 3 (X3) | Qiyalik 0 — choʻqqi (x = −1) va tub (x = 1) · AI hukm burchagi | x surgichi |
| Mashq 4 (uchalasi birga) | Kichik oʻsish yaqinlashishi va gradiyent tushish x ← x − η f′(x), qadam 0.4 boʻlsa jarlikka · AI hukm burchagi | Δx · η tugmalari |
| Mashq 5 | Egilgan vodiy poygasi — Adam 60 · moment 118 · vanilla 430 qadam | Ijro |
| Mashq 6 | Amaliy mashqxona — 3 ta relef, η·β·Adam η, 3 ta missiya avtomatik baholanadi | Boshqaruv paneli (`#valley` `#bowl` `#ravine`) |
| Bahs | Adam doim birinchi boʻladimi? (AbaBot vs pashsha) → dumaloq idish istisnosi bilan pashsha gʻolib | Natijani koʻrish |

## Manba materiallar va mualliflik huquqi

- Foydalanuvchi bergan 2 video: Infinity Academy «Four Meanings of Differentiation» (infografika), «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (animatsiya). Asl post manzili va sanasi topilmadi, «noma'lum» deb yozildi. **Asl video va tasvirlar bu omborga kiritilmagan**, egri chiziqlar, relef va grafiklar hammasi yangidan chizilgan.
- 2-videodagi 70 · 119 · 281 qadam va bu sahifadagi raqamlar farqi: videodagi relef, qadam va yakuniy shart noma'lum, shuning uchun yangidan belgilandi. Faqat tartibning shakli bir xil.
- Adabiyot: Kingma·Ba (2015) Adam, Polyak (1964) moment, Choi va boshq. (2019) qadam usullarini solishtirishda sozlamaga sezgirlik.
- Ikki videoning asl posti 2026-11-23 veb-qidiruvda ham topilmadi. Havola ma'lum boʻlsa, [1]·[2] manbalari va build/kg_defs.py tuzatiladi.
- Qahramon nomlari, sozlamalari va rasmlari muallif Ahn Sangsunning roziligisiz ishlatilmaydi. Rasmlar [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions) qahramonlar toʻplamidan olingan.

## Papka

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Qayta yaratish: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Asosiy raqamlar (tushuntirish modeli)

- Vodiy f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², start (−2.5, 2.025), finish (2.5, 1.875), yetib kelish masofasi 0.1, maksimal 800 qadam.
- Asosiy sozlama η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · moment 118 · vanilla 430 qadam.
- Dumaloq idish 64 · 11 · 44, tor toʻgʻri jar 800 qadam ichida yetib kelmadi · 236 · 44.
- Sozlamaga sezgirlik: odatdagi inersiya β 0.9 ga koʻtarilsa, moment 68 qadam (η 0.06), 17 qadam (η 0.08) bilan Adam ga yaqin yoki oldinda.
- Missiya 1 η 0.08 → 322, 0.09 → 286 (0.10 dan yetib boʻlmaydi) · Missiya 2 β 0.9 · η 0.10 da uchib ketish · Missiya 3 idishda η 0.10 → 38 < 44.

---

<a id="ru"></a>

# Лаборатория оптимизации — тайная тренировка X1·X2·X3

Это лабораторное объяснение-**практикум**: на одной кривой проверяем четыре значения производной (① наклон ② скорость изменения ③ наклон 0 ④ малое приращение), затем устраиваем гонку трёх способов шага (ванильный SGD · моментум · Adam) по изогнутой долине и меняем рельеф и шаг, чтобы перевернуть порядок. Оформлено по навыку ai-lab-explainer-plain v1.3 (версия для неспециалистов, белый фон).

- Сайт: https://adminmrobo.github.io/optimization_test_lab/index.ru.html
- Автор: Ан Сансун (генеральный директор M-Robo) · [О авторе](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Смотрите также: [Чаши на осях координат — модель оптимизации на 3D-карте](https://adminmrobo.github.io/optimization_3d_map/)

## Язык

Эта серия доступна на корейском оригинале и на 6 иностранных языках.

- Как выбрать: в верхнем меню выберите язык в поле 🌐 или в баннере 🌐 в правом нижнем углу. Выбранный язык запоминается в браузере.
- Автопереключение: при первом открытии корейской страницы, если язык браузера поддерживается, страница переходит на соответствующую языковую версию. Переводы открываются сразу по своему адресу.
- Чтобы открыть сразу на нужном языке, добавьте к адресу что-то вроде `?lang=en`.
- Файлы языковых версий называются `имя.код_языка.html`.

<!-- i18n:langtable -->
| Язык | Имя файла | Открыть |
|---|---|---|
| 한국어 | `index.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Открыть](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## История

В 11 вечера новички **X1 (лента), X2 (шляпа) и X3 (малыш)**, скрывающие свою личность, тайно тренируются; их замечают ассистент Хару и стажёры Сия и Моа и поражаются их силе. АбаБот, Исследователь-дрозофила и Доктор подбадривают их и объясняют подробнее; в конце Доктор бросает: «Поступай в аспирантуру».

| Порядок | Содержание | Практика |
|---|---|---|
| Задание 1 (X1) | Производная — касательная показывает спуск | Ползунок x |
| Задание 2 (X2) | Скорость изменения — при уменьшении Δx: 16 → 12.25 → 9.61 → 9.0601 → 9 | Кнопки Δx |
| Задание 3 (X3) | Наклон 0 — вершина (x = −1) и дно (x = 1) · угол суждения ИИ | Ползунок x |
| Задание 4 (все вместе) | Приближение малым приращением и градиентный спуск x ← x − η f′(x): шаг 0.4 — и вы у обрыва · угол суждения ИИ | Кнопки Δx · η |
| Задание 5 | Гонка по изогнутой долине — Adam 60 · моментум 118 · ванильный 430 шагов | Воспроизвести |
| Задание 6 | Полигон — 3 рельефа, η·β·η Adam, 3 миссии с автопроверкой | Панель (`#valley` `#bowl` `#ravine`) |
| Поединок | Adam всегда на первом месте? (АбаБот vs Дрозофила) → контрпример в круглой чаше: победила дрозофила | Показать результат |

## Исходные материалы и авторские права

- Два видео, предоставленные пользователем: Infinity Academy «Four Meanings of Differentiation» (инфографика) и «Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla» (анимация). Адрес исходной публикации и дата не получены, поэтому указано «не подтверждено». **Исходные видео и изображения в этот репозиторий не включены**: кривые, рельефы и графики нарисованы заново.
- Почему 70 · 119 · 281 шагов в видео 2 не совпадают с числами на этой странице: форма рельефа, шаг и критерий достижения в видео неизвестны, поэтому заданы заново. Совпадает только порядок.
- Статьи: Kingma·Ba (2015) Adam, Polyak (1964) моментум, Choi и др. (2019) чувствительность сравнения методов шага к настройкам.
- Исходные публикации обоих видео не найдены даже веб-поиском по состоянию на 2026-11-23. Когда появится ссылка, исправим источники [1]·[2] и build/kg_defs.py.
- Имена, сеттинг и изображения персонажей не могут использоваться без разрешения правообладателя Ан Сансуна. Иллюстрации взяты из набора персонажей [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Папка

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Пересборка: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Основные числа (учебная модель)

- Долина f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², старт (−2.5, 2.025), финиш (2.5, 1.875), порог достижения 0.1, максимум 800 шагов.
- Базовая настройка η 0.06 · β 0.7 · η Adam 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · моментум 118 · ванильный 430 шагов.
- Круглая чаша 64 · 11 · 44, прямая узкая долина за 800 шагов не дошли · 236 · 44.
- Чувствительность к настройке: при инерции β 0.9 моментум делает 68 шагов (η 0.06) и 17 шагов (η 0.08), то есть наравне с Adam или впереди.
- Миссия 1: η 0.08 → 322, 0.09 → 286 (с 0.10 не доходит) · миссия 2: при β 0.9 и η 0.10 вылет · миссия 3: в чаше η 0.10 → 38 < 44.

---

<a id="vi"></a>

# Sân luyện tối ưu — bài tập lén của X1·X2·X3 chưa công bố

Bài thuyết minh dạng **thực hành** của phòng thí nghiệm: xác nhận bốn nghĩa của đạo hàm (① độ dốc ② tốc độ biến thiên ③ độ dốc bằng 0 ④ gia số nhỏ) trên một đường cong, rồi cho ba phương pháp bước (SGD vanilla · đà · Adam) chạy đua trên thung lũng cong, và cuối cùng đổi địa hình và bước để lật ngược thứ hạng. Theo kỹ năng ai-lab-explainer-plain v1.3 (bản cho độc giả không chuyên, nền trắng).

- Trang: https://adminmrobo.github.io/optimization_test_lab/index.vi.html
- Viết bởi Ahn Sangsun (Giám đốc điều hành M-Robo) · [Giới thiệu tác giả](https://adminmrobo.github.io/who_am_i/who_am_i.html)
- Xem thêm: [Bát trên trục tọa độ — Tối ưu mô hình qua bản đồ 3D](https://adminmrobo.github.io/optimization_3d_map/)

## Ngôn ngữ

Loạt bài này có bản tiếng Hàn gốc và 6 bản ngoại ngữ.

- Cách chọn: dùng hộp 🌐 Chọn ngôn ngữ trên menu đầu trang hoặc banner 🌐 ở góc dưới bên phải. Ngôn ngữ đã chọn được trình duyệt ghi nhớ.
- Tự động chuyển: khi vào trang tiếng Hàn lần đầu, nếu ngôn ngữ trình duyệt được hỗ trợ thì chuyển sang bản ngôn ngữ đó. Nếu vào bằng địa chỉ bản dịch thì mở đúng như vậy.
- Thêm `?lang=en` vào cuối địa chỉ để mở ngay bằng ngôn ngữ đó.
- Tệp bản ngôn ngữ có dạng `tên.mã-ngôn-ngữ.html`.

<!-- i18n:langtable -->
| Ngôn ngữ | Tên tệp | Xem ngay |
|---|---|---|
| 한국어 | `index.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.html) |
| English | `index.en.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.en.html) |
| 中文 | `index.zh.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.zh.html) |
| 日本語 | `index.ja.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ja.html) |
| Oʻzbekcha | `index.uz.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.uz.html) |
| Русский | `index.ru.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.ru.html) |
| Tiếng Việt | `index.vi.html` | [Xem ngay](https://adminmrobo.github.io/optimization_test_lab/index.vi.html) |
<!-- /i18n:langtable -->

## Câu chuyện

11 giờ đêm, các tân binh giấu mặt **X1 (Ruy băng)·X2 (Mũ)·X3 (Nhóc)** lén tập luyện. Trợ lý Haru và thực tập sinh Sia·Moa phát hiện và kinh ngạc trước năng lực của họ. Bot Abacus, Nhà nghiên cứu Ruồi giấm và Tiến sĩ động viên, giảng giải thêm, và cuối cùng Tiến sĩ để lại một câu "nhập học cao học".

| Trình tự | Nội dung | Trải nghiệm |
|---|---|---|
| Bài tập 1 (X1) | Độ dốc — tiếp tuyến chỉ đường xuống dốc | Thanh trượt x |
| Bài tập 2 (X2) | Tốc độ biến thiên — giảm Δx thì 16 → 12,25 → 9,61 → 9,0601 → 9 | Nút Δx |
| Bài tập 3 (X3) | Độ dốc 0 — đỉnh (x = −1) và đáy (x = 1) · Góc phán đoán AI | Thanh trượt x |
| Bài tập 4 (cả ba cùng) | Xấp xỉ gia số nhỏ và hạ gradient x ← x − η f′(x), với bước 0,4 là rơi xuống vách · Góc phán đoán AI | Nút Δx · η |
| Bài tập 5 | Đua trên thung lũng cong — Adam 60 · đà 118 · vanilla 430 bước | Phát |
| Bài tập 6 | Sân tập thực chiến — 3 địa hình, η·β·Adam η, tự chấm 3 nhiệm vụ | Bảng điều khiển (`#valley` `#bowl` `#ravine`) |
| Đối đầu | Adam có luôn đứng nhất không? (Bot Abacus vs Ruồi giấm) → Phản ví dụ bát tròn: Ruồi giấm thắng | Xem kết quả |

## Tài liệu nền và bản quyền

- Hai video do người dùng cung cấp: Infinity Academy 「Four Meanings of Differentiation」 (infographic) và 「Optimizer Battle — curved valley · adaptive vs. momentum vs. vanilla」 (hoạt ảnh). Không nhận được địa chỉ và ngày đăng gốc nên ghi "chưa xác nhận". **Video và hình ảnh gốc không đưa vào kho lưu trữ này**, các đường cong, địa hình và đồ thị đều vẽ mới.
- Lý do số 70 · 119 · 281 bước ở video 2 khác với số trên trang này: không biết địa hình, bước và tiêu chí đích của video nên đặt lại. Chỉ giữ thứ tự tương đồng.
- Tài liệu: Kingma·Ba (2015) Adam, Polyak (1964) đà, Choi và cộng sự (2019) so sánh phương pháp bước — độ nhạy cấu hình.
- Không tìm thấy bài đăng gốc của hai video dù đã tìm trên web ngày 23-11-2026. Khi biết được liên kết, sẽ cập nhật nguồn [1]·[2] và build/kg_defs.py.
- Tên, thiết lập và hình ảnh nhân vật không được dùng khi chưa có sự cho phép của tác giả bản quyền Ahn Sangsun. Hình được lấy từ bộ nhân vật [fruitfly-lab-expressions](https://github.com/adminmrobo/fruitfly-lab-expressions).

## Thư mục

```
.
├─ index.html                 완성 페이지 (build/에서 만듦, 단일 파일 · 외부 요청은 글꼴 하나)
├─ img/                       픽셀 표지 cover_01(1920×1080·960, 원래 격자 480×270)과 공유 미리보기 og_cover(960×504)
├─ build/
│  ├─ p0.src.html · page.js   페이지 원본과 페이지 스크립트(대사·연습·연습장·대결·퀴즈)
│  ├─ optmath.js              계산 모듈: 연습 곡선 x³ − 3x + 3, 지형 3개, 세 걸음법
│  ├─ common.css · common.js  공용 디자인·모듈 (optimization_3d_map에서 가져와 캐릭터 기본값만 바꿈)
│  ├─ kgx.js · backbone.json  지식 색인·꾸러미 모듈과 AI 영역 뼈대
│  ├─ kg_defs.py              지식 그래프·참고문헌·서지 → kg_0 / refs_0 / meta_0.json
│  ├─ make_cover.py           픽셀 표지 그리기 (python3 build/make_cover.py <캐릭터 팩 경로>)
│  ├─ make_sprites.py         캐릭터 팩에서 표정 58장을 골라 sprites96.js로
│  └─ build.js                조립: node build/build.js
├─ code/
│  ├─ check_numbers.js        페이지 수치 검산 (node code/check_numbers.js)
│  └─ check_page.py           브라우저 검사: 390·1280px 넘침, 콘솔 오류, 미션 판정 (python3 code/check_page.py)
├─ plan/최적화연습실_기획안_v1.md · plan/검증기록_v1.md · plan/페르소나감사_v1.md
├─ LECTURE_GUIDE.md                         강의자용 가이드 (2차시 흐름·발문·퀴즈 정답표)
├─ COVER_PROMPTS_optimization_test_lab.md   픽셀 표지 지시문
├─ IMG_spec_optimization_test_lab.md        이미지 제작 명세서
└─ cover_manifest.json                      표지 현황판 연결
```

Tạo lại: `python3 build/kg_defs.py && node build/build.js && node code/check_numbers.js`

## Các số liệu chính (mô hình minh họa)

- Thung lũng f(x, y) = ½·8·(y − 0.3x²)² + ½·0.4·(x − 2.5)², điểm xuất phát (−2.5, 2.025), đích (2.5, 1.875), khoảng cách xét là đã đến đích 0.1, tối đa 800 bước.
- Thiết lập mặc định η 0.06 · β 0.7 · Adam η 0.15 (β₁ 0.9, β₂ 0.999) → Adam 60 · Momentum 118 · Vanilla 430 bước.
- Bát tròn 64 · 11 · 44, rãnh thẳng hẹp không tới được trong 800 bước · 236 · 44.
- Độ nhạy cấu hình: tăng quán tính β lên 0,9 thường dùng thì đà 68 bước (η 0,06), 17 bước (η 0,08), ngang hoặc hơn Adam.
- Nhiệm vụ 1 η 0,08 → 322, 0,09 → 286 (từ 0,10 không đến đích) · Nhiệm vụ 2 β 0,9 · η 0,10 bị văng · Nhiệm vụ 3 bát với η 0,10 → 38 < 44.
