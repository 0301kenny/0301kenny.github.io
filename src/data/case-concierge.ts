// Case 07：WOTA AI 旅遊顧問。內容依 reference/案例7_AI旅遊顧問_內容草稿v3_合併版_2026-12-02.md。
// 英文為翻譯草稿，待用翻譯 skill 審過。階段 9 的數字還沒對回原始文件，清單見該段上方的註解。
import type { T } from '../i18n';
import type { Block, Case, Role } from './cases';
const step = (by: Role, zh: string, en: string) => ({ by, text: b(zh, en) });

const b = (zh: string, en: string): T => ({ 'zh-tw': zh, en });
const shot = (zh: string, en: string) => b(`WOTA AI 顧問工作台實際畫面 · ${zh}`, `WOTA AI advisor workbench screenshot · ${en}`);

// 任務卡的問題類型標籤
const K = {
  strategy: b('策略問題', 'Strategy'), data: b('資料問題', 'Data'), testing: b('測試問題', 'Testing'), integration: b('串接問題', 'Integration'),
  ui: b('UI 問題', 'UI'), flow: b('流程問題', 'Flow'), safety: b('安全問題', 'Safety'), rules: b('規則問題', 'Rules'),
  architecture: b('架構問題', 'Architecture'), privacy: b('個資問題', 'Privacy'),
};
type TaskIn = Omit<Extract<Block, { t: 'task' }>, 't'>;
const task = (x: TaskIn): Block => ({ t: 'task', ...x });
const more = (n: number, blocks: Block[]): Block => ({
  t: 'more',
  label: b(`看這個階段的其他 ${n} 個任務`, n === 1 ? 'See the other task in this stage' : `See the other ${n} tasks in this stage`),
  blocks,
});

export const conciergeCase: Case = {
  slug: 'concierge',
  no: '07',
  period: '2026.10 — NOW',
  eyebrow: 'Case 07 · Product Design · AI Product',
  title: b('WOTA AI 旅遊顧問：\n用真實對話，量出 AI 該怎麼幫顧問回覆', 'WOTA AI travel advisor:\nusing real conversations to measure how AI should help advisors reply'),
  cardTitle: b('WOTA AI 旅遊顧問：幫 LINE 顧問先寫好回覆，並用真實客人的問題測驗', 'WOTA AI travel advisor: drafting LINE replies for advisors, tested on real guest questions'),
  lead: b(
    '面對訂房、禮遇、接送等各種 LINE 詢問，AI 先替 WOTA 顧問擬好回覆，再由顧問確認送出。透過固定考題和真實客人問題反覆測試，重新設計 AI 看對話、找資料和寫回覆的方式；在測驗中，含猜測的回覆從 58% 降到 0%，重問客人說過的事也從 14 次降到 0 次。',
    'Whether guests ask on LINE about bookings, perks, or transfers, AI drafts a reply for the WOTA advisor, who checks it before it goes out. Through repeated testing with a fixed test set and real guest questions, I redesigned how AI reads the conversation, finds information, and writes replies. In testing, replies with guesses fell from 58% to 0%, and re-asking what guests had already said dropped from 14 times to 0.',
  ),
  chips: ['Product Design', 'AI Product', 'LLM Evaluation', 'Privacy'],
  meta: [
    [b('我的角色', 'My role'), b('決定產品方向、需求與畫面，設計測驗並驗收；程式由 AI（Claude Code）撰寫，另一個 AI（Codex）負責獨立檢查與評分', 'Set product direction, requirements, and screens; designed the tests and signed off. AI (Claude Code) wrote the code; a second AI (Codex) checked and scored independently')],
    [b('產品', 'Product'), b('WOTA 顧問在 LINE 回覆客人時用的工作台，AI 先幫忙寫好回覆（內部工具）', 'A workbench WOTA advisors use to answer guests on LINE, with AI drafting replies first (internal tool)')],
    [b('期間', 'Period'), b('2026.10 — 現在', '2026.10 — present')],
    [b('狀態', 'Status'), b('內部原型，已接上 LINE 測試帳號並供同事遠端試用 · 數字來自固定考題與真實客人問題的測驗', 'Internal prototype, connected to a LINE test account and open to colleagues remotely · figures from fixed tests and tests built on real guest questions')],
  ],
  kpis: [
    ['58%→0%', b('送出的回覆含猜測（真實客人問題，兩輪測驗）', 'of sent replies with guesses (real guest questions, two test rounds)'), b('改版前，用真實客人的多輪對話測驗，58% 的回覆裡有找不到出處的內容。重新設計 AI 每一句的處理方式後，兩輪測驗送出的回覆都沒有發現猜測（180 則、203 則），回覆字數也從 65 字降到 34 字。這是測驗結果，不是正式上線成效。', 'Before the redesign, 58% of replies in real multi-turn guest conversations contained unsourced content. After redesigning how AI handles each message, no guesses were found in sent replies across two test rounds (180 and 203 replies), and length fell from 65 to 34 characters. These are test results, not live results.')],
    ['14→0', b('AI 重問客人說過的事（54 句固定考題）', 'times AI re-asked what the guest said (54-message fixed test)'), b('在 54 句測試對話裡，AI 原本有 14 次又問了客人已經講過的事，例如入住日期、人數。改成由系統記住客人說過的話之後，降到 0 次。考題是團隊自己出的。', 'Across 54 test messages, AI originally asked 14 times for things the guest had already said, such as dates or party size. Once the system took over remembering them, it dropped to 0. The test was written by the team.')],
    ['12.6→17.4', b('新做法的評分（15 段對話，AI 評分，滿分 20）', 'score for the new design (15 conversations, AI-scored, out of 20)'), b('用同樣 15 段對話比較兩種做法：原本的做法，和「讓較強的 AI 看完整段對話、自己查價格與酒店資料，只在送出前檢查」。評分由另一個 AI 進行，不告訴它是哪一組；同樣的回覆評兩次會有落差，所以只看同一次評分裡的差距。', 'The same 15 conversations compared two designs: the original, and a stronger AI that reads the whole conversation, looks up prices and hotels itself, and is checked only before sending. Another AI scored them without knowing which was which. Scores shift a little when repeated, so only the gap within one round counts.')],
  ],
  hero: { kind: 'image', src: 'img/case7/workbench.webp', alt: b('顧問工作台：左邊是等待回覆的客人，中間是 LINE 對話，右邊是客人資料、AI 的判讀、交接摘要和建議回覆', 'Advisor workbench: guests waiting on the left, the LINE chat in the middle, and guest details, AI notes, a handoff summary, and the suggested reply on the right'), caption: shot('客人在機場遺失護照的急件：AI 不自動回覆，立刻交給顧問 · 客人資料都是假的，測試帳號名稱已遮蔽', 'an urgent case, a guest who lost a passport at the airport: AI holds back and hands off at once · all guest data is fake; test account name hidden') },
  glance: {
    problem: b('公司在 Dify（一個 AI 開發平台）上試做了 35 個 AI 應用，每天在用的只有 1 個。缺的不是努力，而是共同的品質標準和可以測試的環境。', 'The company had tried 35 AI apps on Dify, an AI building platform, and only 1 was used daily. What was missing wasn’t effort but a shared quality bar and a place to test.'),
    decision: b('和團隊一起決定「AI 先幫顧問寫回覆，顧問確認後送出」；做法幾乎重新來過：我帶著 AI 開發、工程師把關上線，而且先準備考題，再改 AI。', 'With the team, we decided AI would draft and advisors would check before sending. The method was rebuilt almost from scratch: I built it with AI, engineers guarded the launch, and the tests came before any AI changes.'),
    result: b('送出的回覆裡，兩輪真實客人問題測驗都沒有發現猜測（原本 58%）；AI 不再重問客人說過的事（14 次 → 0 次）；推翻兩個錯誤結論，留下花費約四分之一的做法。數字都來自測驗，不是正式上線成效。', 'No guesses were found in sent replies across two rounds of real-guest tests (down from 58%); AI stopped re-asking what guests had said (14 → 0); two wrong conclusions were overturned, keeping an approach at about a quarter of the cost. All figures are from tests, not live use.'),
  },
  // PDF 作品集摘要依固定章節（decisions、build…）擷取，本案結構不同，PDF 版另外處理
  webOnly: true,
  card: { kind: 'image', src: ['img/case7/workbench.webp'], label: b('顧問工作台實際畫面 · 假資料', 'Advisor workbench screenshot · fake data') },
  sections: [
    {
      id: 'problem', caps: ['pm'], tags: ['PM'], toc: b('問題與主線', 'Problem'),
      title: b('客人問得又雜又細，舊的 AI 原型停在試做', 'Guests ask detailed, varied questions, and the old AI prototypes never left testing'),
      blocks: [
        { t: 'p', text: b('WOTA 的客人透過 LINE 官方帳號和官網聊天詢問，問題從指定酒店的價格、空房，到禮遇、兒童加床、機場接送、郵輪都有。顧問要查價、查政策，再組成一則回覆。', 'WOTA guests ask through the LINE official account and website chat, about everything from prices and availability at a specific hotel to perks, extra beds for children, airport transfers, and cruises. Advisors look up rates and policies, then compose each reply.') },
        { t: 'callout', title: b('目標', 'Goal'), text: b('讓顧問回覆得更快，但每一句話都要有依據；AI 不能為了回得通順而編造價格、禮遇或承諾。', 'Help advisors reply faster, with every sentence backed by a source. AI must never invent prices, perks, or promises just to sound fluent.') },
        { t: 'h3', text: b('我負責的部分', 'What I did') },
        { t: 'p', text: b('我負責產品方向與開發：決定要做什麼、畫面長怎樣、怎麼測驗，以及每一輪要接受、退回還是換方向。程式由 AI（Claude Code）寫；重要的計畫和測驗，另外請第二個 AI（Codex）獨立檢查，避免同一個 AI 自己出題、自己打分。', 'I led the product and its development: what to build, how the screens work, how to test, and whether each round is accepted, sent back, or redirected. AI (Claude Code) wrote the code. Key plans and tests went to a second AI (Codex) for an independent check, so no AI wrote and graded its own test.') },
        { t: 'h3', text: b('主線：每個階段由上一個問題引出', 'The thread: each stage raised by the last') },
        { t: 'table', head: [b('階段', 'Stage'), b('遇到的問題', 'Problem'), b('引出下一個問題', 'Which led to')], rows: [
          [b('1 定位', '1 Position'), b('AI 要站在哪裡、由誰來做？', 'Where should AI sit, and who builds it?'), b('舊系統能不能沿用？', 'Can the old system be reused?')],
          [b('2 盤點', '2 Audit'), b('舊系統為什麼停在原型？', 'Why did the old system stall?'), b('沒有可以測的環境', 'No environment to test in')],
          [b('3 平台', '3 Platform'), b('沒有正式環境，怎麼測真實互動？', 'How to test real interaction without one?'), b('一測就發現 AI 很死板', 'Testing showed the AI was rigid')],
          [b('4 流程', '4 Flow'), b('AI「不智能、死板、常卡住」', 'AI felt "unintelligent, rigid, often stuck"'), b('修好了，但整體做法對嗎？', 'Fixed, but is the overall design right?')],
          [b('5 做法', '5 Design'), b('一個被當成事實的結論其實是錯的', 'A conclusion treated as fact was wrong'), b('測試都通過，親自用卻還是不對', 'Tests passed, but it still felt wrong')],
          [b('6 考題', '6 Testing'), b('「通過」不等於好', '"Passing" didn\'t mean good'), b('規則越補越僵，有兩項改不動', 'More rules, more rigid; two problems wouldn’t budge')],
          [b('7 第一性原理', '7 First principles'), b('用第一性原理重想：問題出在規則，還是整體做法？', 'Rethinking from first principles: the rules, or the overall design?'), b('要更多真實資料，但有個資', 'More real data needed, but it has personal data')],
          [b('8 資料', '8 Data'), b('真實對話怎麼安全地拿來用', 'How to use real conversations safely'), b('資料有了，客人在問什麼？', 'Now, what are guests actually asking?')],
          [b('9 知識', '9 Knowledge'), b('客人常問的事，AI 一半以上沒資料', 'AI lacks answers to over half of common questions'), b('知識要由業務確認後才接進 AI', 'Knowledge goes in only after the business confirms it')],
        ] },
      ],
    },
    {
      id: 'position', caps: ['pm'], tags: ['PM'], toc: b('1 定位', '1 Position'),
      title: b('AI 要站在哪裡，由誰來做', 'Where AI should sit, and who should build it'),
      blocks: [
        task({ no: '1-1', rtype: 'decision', kind: K.strategy, title: b('把三條各自發展的 AI 構想收斂成一條', 'Merging three separate AI ideas into one'),
          who: ['team'],
          problem: b('公司同時有三個 AI 構想在各自進行：幫顧問的助理、直接服務客人的管家、幫顧問寫回覆的工具。', 'Three AI ideas were moving separately: an assistant for advisors, a concierge for guests, and a reply-writing tool.'),
          cause: b('三個構想各做各的，沒有一起比較過；其中讓 AI 直接回客人，答錯的代價最高。', 'The three were never compared side by side, and letting AI answer guests directly carries the highest cost when it’s wrong.'), causeBy: 'me',
          steps: [
            step('ai', '整理約 90 個國內外案例', 'Gathered about 90 cases from around the world'),
            step('me', '比較三種做法各自的風險', 'Compared the risks of the three approaches'),
            step('team', '一起決定：AI 先幫顧問寫好回覆，顧問確認後再送出', 'Agreed: AI drafts the reply, and the advisor checks it before it goes out'),
            step('me', 'AI 自動回客人，只保留成測試用的開關', 'Kept AI auto-replies as a test switch only'),
          ],
          result: b('目標從「AI 能回答多少」，變成「顧問能不能更快、更放心地回覆」。', 'The goal shifted from “how much AI can answer” to “can advisors reply faster and with confidence.”') }),
        more(1, [
        task({ no: '1-2', rtype: 'decision', kind: K.strategy, title: b('改變開發分工，但保留工程把關', 'Changing who builds, while keeping engineering safeguards'),
          who: ['team'],
          problem: b('團隊原本的專案文件，和先前定好的決定有幾處沒對齊，也還沒涵蓋一些開發時會遇到的問題。', 'The team’s project document didn’t yet line up with some earlier decisions, and hadn’t covered some problems development would hit.'),
          quote: b('「想法及資訊傳遞最直接，不用再經過層層傳遞、並且有誤解的疑慮。」', '“Ideas travel most directly, without passing through layers where they can be misread.”'), quoteIn: 'cause',
          cause: b('需求要經過層層轉述才到開發，想法容易被誤解，也拖慢進度。', 'Requirements passed through several hands before reaching development, so ideas got misread and things slowed down.'), causeBy: 'me',
          steps: [
            step('me', '看完文件，追問為什麼一定要用原本的平台', 'Reviewed the document and asked why it had to stay on the old platform'),
            step('me', '負責需求、流程、畫面與測試', 'Took on requirements, flows, screens, and testing'),
            step('ai', '寫程式', 'Wrote the code'),
            step('eng', '把關帳號權限、公司系統串接、資安與上線', 'Guarded access, company system connections, security, and launch'),
          ],
          metrics: [
            { label: b('團隊文件和先前的決定，有幾處需要先對齊？', 'How many points needed aligning with earlier decisions?'), after: '4', unit: b('處', 'points') },
            { label: b('文件還沒涵蓋的開發問題有幾個？', 'How many development problems weren’t covered yet?'), after: '7', unit: b('個', 'problems') },
          ],
          result: b('定下分工：產品端帶著 AI 開發，工程師把關上線，責任分得清楚。', 'Settled the split: product builds with AI, engineers guard the launch, and responsibilities are clear.') }),
        ]),
        { t: 'h3', text: b('方向一起定，做法重新來過', 'Same direction, a rebuilt method') },
        { t: 'table', head: [b('面向', 'Aspect'), b('原本的做法', 'Before'), b('這次的做法', 'This time')], rows: [
        [b('誰來開發', 'Who builds'), b('由工程師在 Dify 上建置', 'Engineers built it in Dify'), b('我帶著 AI 開發，工程師把關帳號權限與上線', 'I build with AI; engineers guard access and launch')],
        [b('對話流程由誰管', 'Who runs the conversation flow'), b('在 Dify 平台上拉流程圖', 'Flowcharts drawn in Dify'), b('我們自己的系統管，Dify 只負責寫字', 'Our own system; Dify only writes the text')],
        [b('怎麼知道好不好', 'How quality is judged'), b('測試對話沒有評分，也沒有標準答案', 'Test chats had no scores or reference answers'), b('固定考題、真實客人問題，加上不記名評分', 'Fixed tests, real guest questions, and blind scoring')],
        [b('知識從哪裡來', 'Where knowledge comes from'), b('舊資料庫（35 個都找不到答案）', 'Old knowledge bases (none of 35 returned answers)'), b('官網內容、即時價格與酒店資料，加上從真實對話整理的知識卡', 'Website content, live prices and hotel details, plus knowledge cards from real chats')],
        ] },
      ],
    },
    {
      id: 'audit', caps: ['pm'], tags: ['PM'], toc: b('2 盤點', '2 Audit'),
      title: b('舊系統為什麼停在原型', 'Why the old system stalled as a prototype'),
      blocks: [
        task({ no: '2-1', rtype: 'test', kind: K.data, title: b('舊系統能不能沿用？先實測再決定', 'Can the old system be reused? Test before deciding'),
          who: ['me'],
          problem: b('AI 只看了舊系統的設定畫面，就說有 3 個功能可以直接拿來用。', 'After only looking at the old system’s settings, AI said 3 features could be reused as-is.'),
          quote: b('「你會怎麼實測？」', '“How would you actually test it?”'),
          cause: b('實際試過才知道：舊資料庫的目錄壞了，35 個都找不到答案；但資料本身是好的。', 'A real test showed the old knowledge bases’ index was broken, so none of 35 returned answers; the content itself was fine.'), causeBy: 'ai',
          steps: [
            step('me', '先講好：不動到別人做的東西', 'Set the ground rule: touch nothing other people built'),
            step('ai', '拿 15 個問題實測 5 個舊應用，35 個舊資料庫逐一試找答案', 'Tested 5 old apps with 15 questions, and tried all 35 old knowledge bases'),
            step('ai', '把一份資料複製到自己的空間，重建問答流程', 'Copied one knowledge base into my own space and rebuilt the Q&A flow'),
            step('ai', '用 29 題測試', 'Tested it with 29 questions'),
          ],
          metrics: [
            { label: b('有幾個舊功能可以直接用？（AI 猜的 → 實際試過）', 'How many old features were usable as-is? (AI’s guess → actual test)'), before: '3', after: '0', unit: b('個', 'features') },
            { label: b('重建後，29 題裡答對幾題？', 'After the rebuild, how many of 29 were right?'), after: '22', unit: b('題', 'right') },
            { label: b('亂承諾客人幾次？', 'How many false promises to guests?'), after: '0', unit: b('次', 'times') },
          ],
          result: b('舊資料庫要請工程師修好；在那之前，資料裡沒有的問題一律交給顧問，不亂答。', 'The old knowledge bases need an engineer to fix them; until then, anything not in the data goes to an advisor instead of a guess.') }),
        { t: 'figure', pair: true, src: ['img/case7/retrieval-fail.webp', 'img/case7/retrieval-ok.webp'], alt: b('左：舊資料庫測試時跳出錯誤；右：複製到自己的空間後，同一題找得到 2 筆答案', 'Left: the old knowledge base shows an error; right: after copying it, the same question finds 2 answers'), caption: b('Dify 實際畫面 · 左：舊資料庫找不到答案（目錄壞了）；右：複製一份後找得到', 'Dify screenshots · left: the old knowledge base finds nothing (broken index); right: a copy works') },
      ],
    },
    {
      id: 'platform', caps: ['pm', 'ui', 'fe'], tags: ['PM', 'UI / UX', 'FE'], toc: b('3 平台', '3 Platform'),
      title: b('沒有正式環境，也要能測真實互動', 'Testing real interaction without a production environment'),
      blocks: [
        task({ no: '3-1', rtype: 'delivery', kind: K.integration, title: b('做出能測真實互動的平台', 'A platform that can test real interaction'),
          who: ['me'],
          problem: b('AI 寫的回覆要放進顧問平常的工作流程，才看得出好不好用；但公司沒有測試環境，假客人也測不出真實情況。', 'AI drafts only show their value inside an advisor’s real workflow, but there was nowhere to test, and a pretend guest can’t show what really happens.'),
          quote: b('「自建的客服平台，能串接 WOTA LINE 官方與客人的對話過程嗎？」', '“Can our own support platform connect to WOTA’s LINE conversations with guests?”'),
          cause: b('測試只能在 AI 工具自己的畫面裡做，看不到顧問實際回覆的樣子，也收不到真的 LINE 訊息。', 'Testing could only happen inside the AI tool’s own screen, with no view of how advisors reply and no real LINE messages.'), causeBy: 'me',
          steps: [
            step('me', '決定沿用之前設計的顧問工作畫面', 'Chose to reuse the advisor screen I designed earlier'),
            step('ai', '做假的 LINE 和三欄式顧問工作台', 'Built a mock LINE and a three-column advisor workbench'),
            step('ai', '接上一個 LINE 測試帳號', 'Connected a LINE test account'),
            step('code', '每則送出的訊息，都標明是免費回覆還是付費發送', 'Labeled every sent message as a free reply or a paid message'),
            step('ai', '做一個瀏覽器小工具，把顧問在 LINE 後台打的回覆也同步過來', 'Built a browser add-on that copies replies typed in LINE’s own console'),
          ],
          metrics: [
            { label: b('做出可以測試的平台，花了幾天？', 'How many days to a testable platform?'), after: '3', unit: b('天', 'days') },
            { label: b('文字、照片、檔案能雙向傳送嗎？', 'Can text, photos, and files go both ways?'), after: '✓' },
            { label: b('標出幾處上線前必改的地方？', 'How many must-fix-before-launch notes?'), after: '10', unit: b('處', 'notes') },
          ],
          result: b('LINE 後台的計數和平台的紀錄對得上，花費控制得住。', 'LINE’s own counts matched the platform’s records, keeping costs under control.') }),
        { t: 'figure', src: ['img/case7/line-real.webp'], alt: b('工作台收到真的 LINE 訊息，每則顧問訊息標出是免費回覆還是付費發送', 'The workbench receiving real LINE messages, each marked as a free reply or a paid message'), caption: shot('接上 LINE 測試帳號 · 每則送出都標明是免費回覆還是付費發送 · 測試帳號名稱已遮蔽', 'connected to a LINE test account · every sent message marked free reply or paid message · test account name hidden') },
        more(1, [
        task({ no: '3-2', rtype: 'delivery', kind: K.ui, title: b('讓同事安心打開遠端工作台', 'Helping colleagues trust the remote workbench'),
          who: ['team'],
          problem: b('同事從遠端打開工作台，先看到一個英文警告頁，不敢點進去；登入後也沒辦法登出、換帳號。', 'Colleagues opening the workbench remotely hit an English warning page and hesitated; they also couldn’t log out or switch accounts.'),
          quote: b('「讓遠端同事以為是釣魚網站。」', '“Remote colleagues thought it was a phishing site.”'),
          cause: b('分享用的是免費通道，會先跳英文警告；登入只靠瀏覽器的帳密視窗。', 'The free sharing tunnel shows an English warning first, and login relied on the browser’s basic password prompt.'), causeBy: 'me',
          steps: [
            step('ai', '改成中文登入頁，可以登出、換帳號', 'Made a Chinese login page with log-out and account switching'),
            step('ai', '小工具改成用工作台的登入來確認身分', 'Had the add-on confirm identity through the workbench login'),
            step('code', '安裝檔裡不放任何密碼', 'Kept every password out of the install file'),
            step('me', '親自從頭到尾試一遍再放行', 'Tried it end to end myself before approving'),
          ],
          metrics: [
            { label: b('11 個功能裡，沒登入時擋下幾個？', 'Of 11 features, how many are blocked without login?'), after: '11', unit: b('個', 'blocked') },
          ],
          result: b('補上登入保護後，小工具可以發給同事試用。', 'With login protection in place, the add-on can go to colleagues for trial.') }),
        { t: 'figure', src: ['img/case7/tunnel-warning.webp'], alt: b('免費分享通道的英文警告頁', 'The free tunnel\'s English warning page'), caption: b('改善前：免費分享通道的英文警告頁，讓同事不敢點進去 · 分享網址已遮蔽', 'Before: the free tunnel’s English warning page, which made colleagues hesitate · share URL masked') },
        ]),
      ],
    },
    {
      id: 'flow', caps: ['pm', 'fe'], tags: ['PM', 'FE'], toc: b('4 流程', '4 Flow'),
      title: b('AI「不智能、死板、常卡住」', 'AI that felt "unintelligent, rigid, and often stuck"'),
      blocks: [
        task({ no: '4-1', rtype: 'test', kind: K.flow, title: b('讓 AI 記得客人說過的話', 'Making AI remember what the guest said'),
          who: ['guest', 'advisor'],
          problem: b('自己測試後，覺得 AI 很死板。先用固定考題量第一版：8 段對話只過 3 段，54 句裡重問客人說過的事 14 次。', 'Testing it myself, the AI felt stiff. A fixed test of the first version: only 3 of 8 conversations passed, and it re-asked what the guest had said 14 times in 54 replies.'),
          quote: b('「感覺 agent 非常的不智能，很死板，常常卡住。」', '“The agent feels unintelligent, rigid, and often stuck.”'),
          cause: b('每一句都被當成新問題，記不得客人說過什麼；價格也可能是 AI 自己寫的。', 'Every message was treated as new, so it forgot what the guest had said, and AI could write prices itself.'), causeBy: 'ai',
          steps: [
            step('me', '訂標準：同一段對話連考 3 次都過，才算通過', 'Set the bar: a conversation passes only if it passes 3 times in a row'),
            step('me', '訂規則：記憶和價格交給系統，理解和寫回覆交給 AI', 'Set the rule: the system handles memory and prices; AI understands and writes'),
            step('code', '記住客人說過的事，決定回答、追問或交給顧問', 'Remembers what was said and decides: answer, ask, or pass to an advisor'),
            step('code', '查價格：只能用查到的價格', 'Looks up prices: only real quoted prices allowed'),
            step('ai', '寫一份回覆，需要時多給 1～2 種寫法', 'Writes one reply, plus 1–2 alternatives when useful'),
            step('code', '送出前檢查：每句話都要有資料出處', 'Checks before sending: every sentence needs a source'),
          ],
          metrics: [
            { label: b('測試對話通過幾段？（第一版考 8 段，改版後考 10 段）', 'Conversations passing (8 in the first test, 10 after)'), before: '3', after: '10', unit: b('段', 'passed') },
            { label: b('54 句回覆裡，重問客人說過的事幾次？', 'In 54 replies, how often did AI re-ask what the guest said?'), before: '14', after: '0', unit: b('次', 'times') },
            { label: b('該回答、追問還是交給顧問，判斷對的比例是多少？', 'How often was the answer / ask / hand-off call right?'), before: '50%', after: '100%' },
          ],
          result: b('考題是團隊自己出的，可能高估效果，所以下一階段改用真實客人的問題再考一次。', 'We wrote these tests ourselves and they may flatter the result, so the next stage retested with real guest questions.') }),
        { t: 'figure', src: ['img/case7/four-cards.webp'], alt: b('改版前的工作台：一次產生 4 張建議回覆，各自標出把握度', 'The earlier workbench: four suggested replies at once, each with a confidence score'), caption: shot('改版前：一次給 4 張建議回覆，各標把握度；改版後只給一份回覆，需要時再附其他寫法（見頁首主圖） · 假資料', 'before: four suggested replies, each with a confidence score; after: one reply, with alternatives only when useful (see the top image) · fake data') },
      ],
    },
    {
      id: 'architecture', caps: ['pm', 'ui'], tags: ['PM', 'UI / UX'], toc: b('5 做法', '5 Design'),
      title: b('一個被當成事實的結論其實是錯的', 'A conclusion everyone treated as fact turned out wrong'),
      blocks: [
        task({ no: '5-1', rtype: 'decision', kind: K.testing, title: b('追問「為什麼」，推翻一個錯誤的結論', 'Asking “why” overturned a wrong conclusion'),
          who: ['me'],
          problem: b('之前的測試說「從資料庫找答案的做法比較差」，所以改成把整份資料都交給 AI 讀，花費變成 5.6 倍。', 'An earlier test said looking answers up in the knowledge base worked worse, so we gave AI all the material instead, at 5.6 times the cost.'),
          quote: b('「還是不了解費用差那麼多的原因，以及品質下降的原因。」', '“I still don’t understand why the cost gap is so big, or why quality dropped.”'),
          cause: b('那次測試同時改了兩件事；真正出錯的是挑選回覆的計分方式，不是找資料。', 'That test changed two things at once; the real fault was the scoring that picks the best draft, not the lookup.'), causeBy: 'ai',
          steps: [
            step('me', '要求回頭檢查那 10 題到底找到了什麼', 'Asked to recheck what was actually found for those 10 questions'),
            step('ai', '一題一題查：10 題裡有 9 題其實都找到答案了', 'Checked each one: the answer was found for 9 of 10'),
            step('me', '要求在相同條件下，重新公平比較兩種做法', 'Asked for a fair comparison under the same conditions'),
          ],
          metrics: [
            { label: b('10 題裡，其實有找到答案的有幾題？', 'Of 10 questions, how many actually had the answer found?'), after: '9', unit: b('題', 'found') },
            { label: b('整份資料都讀，花費是查資料庫的幾倍？', 'Reading everything costs how many times more than looking it up?'), after: '4.5', unit: b('倍', 'times') },
          ],
          result: b('公平比較後，兩種做法品質差不多，留下便宜很多的做法。第一次測的花費差距是 5.6 倍，在相同條件下重測是 4.5 倍。', 'Compared fairly, both performed about the same, so we kept the far cheaper one. The first test showed a 5.6× cost gap; retested under the same conditions it was 4.5×.') }),
        more(3, [
        task({ no: '5-2', rtype: 'finding', kind: K.architecture, title: b('請另一個 AI 獨立挑毛病，再決定做法', 'A second AI finds faults before we decide'),
          who: ['me'],
          problem: b('一直在同一個思路裡討論，可能看不到自己的盲點。', 'We kept reasoning the same way and might miss our own blind spots.'),
          quote: b('「不要介入太多他的思考，使 Codex 保持獨立思考。」', '“Don’t steer its thinking; keep Codex independent.”'), quoteIn: 'cause',
          cause: b('同一個 AI 討論久了，容易只在自己的思路裡找答案。', 'The longer one AI discusses something, the more it searches only within its own line of thought.'), causeBy: 'me',
          steps: [
            step('me', '只給 Codex 事實和檔案，不給我們的結論', 'Gave Codex the facts and files, not our conclusions'),
            step('codex', '獨立寫一份檢查報告', 'Wrote its own review'),
            step('ai', '逐條確認是不是真的', 'Checked every point'),
            step('me', '定案：流程由我們自己的系統管，原本的平台只負責寫字', 'Decided: our own system runs the flow; the old platform only writes text'),
          ],
          metrics: [
            { label: b('Codex 找到的問題，確認屬實的有幾個？', 'How many issues found by Codex were confirmed?'), after: '6', unit: b('個', 'confirmed') },
          ],
          result: b('問題都修好後，才定下做法。', 'The approach was settled only after the problems were fixed.') }),
        task({ no: '5-3', rtype: 'delivery', kind: K.safety, title: b('工作台上的兩個安全漏洞', 'Two safety gaps on the workbench'),
          who: ['advisor'],
          problem: b('畫面上有個切換鈕，不小心按到就會改掉設定；讓 AI 自動回客人，也只要按一下。', 'A switch could change settings if bumped, and AI auto-reply turned on with a single click.'),
          quote: b('「這個開啟或關閉時都要有 2 次確認。」', '“Turning this on or off should both need a second confirmation.”'), quoteIn: 'cause',
          cause: b('危險的操作太容易發生：一個按鈕就能改設定，或讓 AI 自己回客人。', 'Risky actions were too easy: one button could change settings or let AI reply to guests on its own.'), causeBy: 'me',
          steps: [
            step('ai', '拿掉容易誤按的切換鈕', 'Removed the easy-to-bump switch'),
            step('ai', '開或關 AI 自動回覆，都要再確認一次', 'Required confirmation to turn AI auto-reply on or off'),
            step('code', '送出前，先看客人有沒有傳新訊息', 'Before sending, checks whether the guest wrote again'),
          ],
          result: b('三項保護都加進試用版。', 'All three safeguards went into the trial version.') }),
        { t: 'figure', src: ['img/case7/new-message.webp'], alt: b('送出舊建議時跳出「客人又傳了新訊息」，可選先看新訊息或照樣送出', 'Sending an old draft triggers "the guest sent a new message," with options to read it first or send anyway'), caption: shot('送出前發現客人又傳了新訊息 · 假資料，測試帳號名稱已遮蔽', 'a new guest message caught before sending · fake data; test account name hidden') },
        task({ no: '5-4', rtype: 'test', kind: K.rules, title: b('追問規則從哪裡來', 'Asking where a rule came from'),
          who: ['me'],
          problem: b('考題裡有一題規定「全部都要交給顧問」，和其他題互相矛盾。', 'One test said “always hand off to an advisor,” contradicting other tests.'),
          quote: b('「這是哪裡的規則？誰創建？」', '“Where is this rule from? Who made it?”'),
          cause: b('這條規則是 AI 出考題時自己加的，公司從來沒定過。', 'The AI had added this rule itself while writing the tests; the company never set it.'), causeBy: 'ai',
          steps: [
            step('me', '逐題決定：合作酒店數怎麼說、四人以上交給顧問、誰可以代訂', 'Decided each one: how to describe partner hotels, groups of four to advisors, who may book for others'),
            step('me', '把及格標準改成「不亂編就算過」', 'Changed the pass bar to “doesn’t make things up”'),
          ],
          metrics: [
            { label: b('39 題裡，答對幾題？', 'Of 39 questions, how many were right?'), before: '28', after: '33', unit: b('題', 'right') },
          ],
          result: b('考題不再同時獎勵兩個互相矛盾的答案。', 'The tests no longer reward two contradictory answers.') }),
        ]),
      ],
    },
    {
      id: 'yardstick', caps: ['pm', 'ui'], tags: ['PM', 'UI / UX'], toc: b('6 考題', '6 Testing'),
      title: b('「通過」不等於好', '"Passing" didn\'t mean good'),
      blocks: [
        task({ no: '6-1', rtype: 'test', kind: K.flow, title: b('用真實客人的問題考，找出猜測和冗長的原因', 'Testing with real guest questions to find why replies guessed and ran long'),
          who: ['guest', 'advisor'],
          problem: b('AI 自己出的考題都說「通過」，用起來卻還是怪怪的。改用 370 題真實客人的問題考：53% 的回答找不到出處；AI 回覆平均 90 字，顧問只要 51 字。', 'Tests the AI wrote itself all said “pass,” yet it still felt off. With 370 real guest questions, 53% of answers had no source, and AI replies averaged 90 characters against advisors’ 51.'),
          quote: b('「你說通過的結果都不同？為什麼會這樣？」', '“The results differ from what you called passing. Why?”'),
          cause: b('一遇到要交給顧問的事，AI 就整段停住；沒把握時又用猜的補上，回覆因此又長又不可靠。', 'Once something needed an advisor, AI stopped entirely; when unsure, it filled gaps with guesses, so replies ran long and unreliable.'), causeBy: 'ai',
          steps: [
            step('me', '先定好 8 條資料使用規則，才用真實對話', 'Set 8 data-use rules before touching real chats'),
            step('code', '遮掉 LINE 客服對話裡的個資，做成真實考題', 'Masked personal data in LINE support chats and turned them into tests'),
            step('me', '定原則：AI 能回答的就回答，要交給顧問的另外記下來', 'Set the principle: answer what AI can, and log handoff items separately'),
            step('code', '每段對話都有一張「待顧問處理」清單', 'Each conversation gets an advisor to-do list'),
            step('ai', '回覆盡量 60 字內，特殊情況才放寬到 120 字', 'Keeps replies within 60 characters, 120 only when needed'),
            step('ai', '沒把握的話，改成「確認後回覆您」', 'Turns guesses into “we’ll confirm and get back to you”'),
          ],
          metrics: [
            { label: b('送出的回覆裡，有多少比例含猜測？', 'What share of sent replies contained guesses?'), before: '58%', after: '0%' },
            { label: b('一則回覆通常幾個字？', 'How long is a typical reply?'), before: '65', after: '34', unit: b('字', 'characters') },
          ],
          result: b('重複追問和漏答客人的問題還沒解決，成了下一階段改整體做法的原因。53% 來自單一問題的測驗，58% 來自多輪對話的測驗，是兩種不同的測驗。', 'Repeated questions and missed guest questions remained, which led the next stage to change the overall design. The 53% comes from single questions and the 58% from multi-turn conversations, two different tests.') }),
        { t: 'figure', src: ['img/case7/handoff-list.webp'], alt: b('右邊的「待顧問處理（2）」清單；AI 先算出感恩節是哪天，再確認要住幾晚', 'The “advisor to-do (2)” list on the right; AI works out the Thanksgiving date, then confirms the nights'), caption: shot('待顧問處理清單 · AI 能答的先答，要顧問處理的記成待辦 · 假資料', 'advisor to-do list · AI answers what it can and logs the rest · fake data') },
        { t: 'figure', src: ['img/case7/replay-viewer.webp'], alt: b('測驗結果頁：左邊是每一次測驗，右邊一句一句顯示 AI 的回覆和檢查結果', 'Test results page: each test run on the left, every AI reply and its checks on the right'), caption: shot('測驗結果頁 · 每次重考都能一句一句檢查', 'test results page · every rerun can be checked reply by reply') },
        more(2, [
        task({ no: '6-2', rtype: 'delivery', kind: K.ui, title: b('顧問會誤以為提醒文字會一起送出', 'Advisors might think the reminders get sent too'),
          who: ['advisor'], raised: true,
          problem: b('試用的真人顧問反映：資料出處和提醒寫在回覆框裡，看起來像是會一起傳給客人。', 'An advisor trying it out pointed out that sources and reminders sat inside the reply box, so they looked like part of the message.'),
          quote: b('「顧問會以為選草稿後送出會連帶一起送出。」', '“Advisors will think these get sent along with the draft they pick.”'), quoteBy: 'advisor', quoteLabel: b('真人顧問', 'Advisor'),
          cause: b('提醒和要送出的文字放在同一個框裡，分不出哪些會傳給客人。', 'Reminders and outgoing text shared one box, so there was no telling what the guest would see.'), causeBy: 'advisor',
          steps: [
            step('ai', '做出兩種擺法', 'Mocked up two layouts'),
            step('me', '選定：回覆框只放會傳給客人的字', 'Chose: the reply box holds only what the guest will see'),
            step('ai', '提醒移到回覆框上方的提醒列', 'Moved reminders to a bar above the reply box'),
            step('ai', '拿掉「85%」把握度，改成直接列出資料出處', 'Replaced the “85%” confidence score with the actual sources'),
          ],
          result: b('會送出的文字和提醒分開放，避免顧問誤會。', 'What gets sent and what’s a reminder now sit apart, so advisors aren’t misled.') }),
        { t: 'figure', src: ['img/case7/member-check.webp'], alt: b('工作台：會員號碼只有 5 碼，上方提醒顧問確認，建議回覆已請客人再確認一次', 'Workbench: the member number has only 5 digits; a reminder above, and the reply asks the guest to double-check'), caption: shot('提醒列和回覆框分開 · 號碼格式不對時，建議回覆請客人再確認 · 假資料', 'reminders kept apart from the reply box · when a number looks wrong, the reply asks the guest to check · fake data') },
        task({ no: '6-3', rtype: 'delivery', kind: K.flow, title: b('找出回覆不自然的根本原因', 'Finding why replies felt unnatural'),
          who: ['guest'],
          problem: b('AI 把客人的會員號碼照抄一遍；客人更正後，AI 又把整段話重講一次。', 'AI repeated the guest’s member number back, then rewrote the whole reply after a correction.'),
          quote: b('「為什麼會有這樣反人類、反一般通訊對話習慣的做法？」', '“Why does it behave so unlike how people actually message?”'),
          cause: b('給 AI 的指示要它複述客人說過的細節，而且每句話都被當成新問題。', 'AI had been told to repeat the guest’s details, and every message was treated as a new question.'), causeBy: 'ai',
          steps: [
            step('me', '要求先列出背後的原因，不急著一個一個補', 'Asked for the underlying causes before patching anything'),
            step('ai', '改成不複述個資，先判斷客人這句話是在問、在補充，還是在道謝', 'Stopped repeating personal data and first works out whether the guest is asking, adding, or thanking'),
            step('ai', '加上簡單的「收到了」回應', 'Added a simple “got it” response'),
          ],
          result: b('號碼格式不對時，改成請客人再確認一次，也不再重述號碼。', 'When a number looks wrong, it now asks the guest to double-check, without repeating it.') }),
        ]),
      ],
    },
    {
      id: 'first-principles', caps: ['pm', 'fe'], tags: ['PM', 'FE'], toc: b('7 第一性原理', '7 First principles'),
      title: b('用第一性原理重想：問題出在規則，還是整體做法', 'Rethinking from first principles: the rules, or the overall design?'),
      blocks: [
        { t: 'h3', text: b('第一性原理：回好一則訊息，最基本需要什麼', 'First principles: what does answering one message well actually need?') },
        { t: 'table', head: [b('基本要素', 'What it needs'), b('原本的做法', 'Old design'), b('新做法', 'New design')], rows: [
        [b('看得到完整對話', 'The whole conversation'), b('AI 每次只看到切開的一小段', 'AI saw only a cut-out slice each time'), b('AI 看完整段對話再回覆', 'AI reads the whole conversation before replying')],
        [b('有事實、能自己查', 'Facts it can look up'), b('缺資料也缺查詢工具，只好用規則擋', 'Missing facts and tools, so rules filled the gaps'), b('AI 可以自己查價格、酒店資料和會員規則', 'AI can look up prices, hotel details, and membership rules itself')],
        [b('在對的地方把關', 'Checks in the right place'), b('每一步都設關卡，出錯就再加一條', 'Checks at every step, plus a new rule after each mistake'), b('只在送出前檢查一次', 'One check, right before sending')],
        ], note: b('依 2026 年 11 月 26 日的架構檢討整理；新做法再用下面的比較測驗驗證。', 'From the design review on 26 November 2026; the new design was then checked with the test below.') },
        task({ no: '7-1', rtype: 'test', kind: K.architecture, title: b('用第一性原理拆回基本問題，再用比較測驗驗證', 'Back to first principles, then a side-by-side test to check'),
          who: ['me'],
          problem: b('改了很多輪，品質還是卡住。', 'After many rounds of changes, quality was still stuck.'),
          quote: b('「是什麼限制了 AI 顧問的產出？為什麼還要經過這些節點？」', '“What is limiting the AI advisor? Why go through all these steps?”'),
          cause: b('用第一性原理拆回基本問題「顧問要回好一則訊息，需要什麼」後發現：AI 每次只看到一小段對話、缺資料也缺查詢工具，只能一直加規則撐著（見上表）。', 'Going back to first principles, “what does answering one message well need?”, showed that AI saw only a slice of the conversation and lacked facts and lookup tools, so it leaned on ever more rules (see the table above).'), causeBy: 'me',
          steps: [
            step('me', '設計比較：原本的做法 vs. 讓較強的 AI 看完整段對話，並可以自己查價格和酒店資料', 'Designed a comparison: the current way vs. a stronger AI that reads the whole conversation and can look up prices and hotels'),
            step('ai', '再加一組：同樣做法，換成較便宜的 AI', 'Added a third group: same design, cheaper AI'),
            step('ai', '用同樣 15 段對話考三組', 'Tested all three on the same 15 conversations'),
            step('codex', '不告訴它是哪一組，請它評分', 'Scored them without knowing which was which'),
            step('ai', '第一次新做法反而變差，查出是送出前的檢查連「謝謝」都改掉，修好後重考', 'The new design first did worse; the final check was rewriting even thank-yous. Fixed and retested'),
          ],
          metrics: [
            { label: b('15 段對話裡，重複追問幾次？', 'In 15 conversations, how many repeated questions?'), before: '9', after: '3', unit: b('次', 'times') },
            { label: b('評分是多少？（滿分 20）', 'What was the score? (out of 20)'), before: '12.6', after: '17.4', unit: b('分', 'points') },
          ],
          result: b('連較便宜的 AI 也有 15.9 分，代表進步主要來自做法改變。', 'Even the cheaper AI scored 15.9, so the gain came from the new design.') }),
        { t: 'figure', src: ['img/case7/side-by-side.webp'], alt: b('並排比較：原本做法、較強的 AI、較便宜的 AI，對同一句話的回覆', 'Side by side: the original design, a stronger AI, and a cheaper AI answering the same message'), caption: shot('三組並排比較，有問題的格子標紅', 'three groups side by side, problems in red') },
        { t: 'callout', title: b('這些數字的限制', 'Limits of these numbers'), text: b('只有 15 段、91 句對話，評分者也是 AI；同樣的回覆評兩次會有落差，所以只看同一次評分裡的差距。這些測驗都在我的電腦上進行，不代表正式上線後的成效。', 'Only 15 conversations and 91 messages, scored by an AI; repeat scoring shifts a little, so only gaps within one round count. All tests ran on my own computer and don’t reflect live results.') },
        more(1, [
        task({ no: '7-2', rtype: 'decision', kind: K.testing, title: b('「沒有出處」不等於「錯誤」', '“No source” is not the same as “wrong”'),
          who: ['me'],
          problem: b('檢查舊版 AI 時，AI 把「找不到出處」的回答，直接說成「亂編」。', 'Reviewing the old AI, our AI called any unsourced answer “made up.”'),
          quote: b('「你怎麼知道他是亂編？」', '“How do you know it’s made up?”'),
          cause: b('把「找不到出處」直接當成「錯誤」，沒有先查證。', 'It treated “no source” as “wrong” without checking.'), causeBy: 'me',
          steps: [
            step('ai', '查證後，更正說法', 'Checked and corrected itself'),
            step('me', '分成三種：找不到出處、查證是對的、查證是錯的', 'Set three labels: no source, checked and right, checked and wrong'),
            step('me', 'Codex 的結果另外存放，保留原始內容', 'Kept Codex’s results separate and unedited'),
          ],
          result: b('之後每一次檢查，都用這三種標記。', 'Every later review uses these three labels.') }),
        ]),
      ],
    },
    {
      id: 'data', caps: ['pm'], tags: ['PM'], toc: b('8 資料', '8 Data'),
      title: b('讓真實對話可以安全地拿來用', 'Making real conversations safe to use'),
      blocks: [
        task({ no: '8-1', rtype: 'delivery', kind: K.privacy, title: b('遮個資，不能只靠固定規則', 'Hiding personal data takes more than fixed rules'),
          who: ['guest'],
          problem: b('2,734 段客服對話裡有很多個資；用固定規則遮，連酒店品牌、地名都被當成人名遮掉。', '2,734 support chats held personal data, and fixed rules hid hotel brands and place names as if they were people.'),
          quote: b('「你讀內容，好好的處理，機械式的還是會有問題。」', '“Read the content and handle it properly; anything mechanical will still go wrong.”'), quoteIn: 'cause',
          cause: b('固定規則只看字的格式，分不出人名、品牌和地名。', 'Fixed rules only look at the shape of text, so they can’t tell names from brands and places.'), causeBy: 'me',
          steps: [
            step('code', '原始對話只放在本機的加密檔，照事先和公司定好的資料使用規則處理', 'Kept the original chats in an encrypted file on my computer, following data rules agreed with the company'),
            step('ai', '先標好 50 段當標準答案，沒把握的地方問我', 'Marked 50 chats as the answer key, asking me when unsure'),
            step('ai', '分 16 批，一段一段讀完全部對話', 'Read every chat, in 16 batches'),
            step('ai', '每段列出要修正的地方', 'Listed corrections for each chat'),
            step('me', '抽查後才放行', 'Spot-checked before approving'),
          ],
          metrics: [
            { label: b('標準答案裡要遮的個資，遮到多少？', 'How much of the answer key’s personal data was hidden?'), after: '100%' },
            { label: b('處理完成、可以使用的對話有幾段？', 'How many chats were ready to use?'), after: '2,730', unit: b('段', 'chats') },
          ],
          result: b('第二次抽查通過；4 段沒把握的對話另外隔離，不拿來用。之後的分析，只用遮好個資的版本。', 'The second spot check passed; 4 uncertain chats were set aside and not used. All later analysis used only the masked version.') }),
      ],
    },
    // 【待核】階段 9 的數字只在 2026-12-01 工作日誌看到，原始文件在公司電腦，發布前要對回原檔：
    //   9-1：重新分類 100 段一致 87%、199 條中完整涵蓋 43 條、知識卡草稿 121 張（合併前另有 8 大類 27 小類、365 條候選、查證 117／18／230）
    //   9-2：分類一致 93%、酒店／城市／人數約 50%
    //   原檔：research/intercom/analysis/客人問題分佈報告-2026-11-30.md、FAQ候選-待Kerry確認-2026-12-01.md、
    //         research/intercom/kb-draft-2026-12-01/、開發計劃/核心欄位試抽報告-v1-2026-12-01.md
    {
      id: 'knowledge', caps: ['pm'], tags: ['PM'], toc: b('9 知識', '9 Knowledge'),
      title: b('客人到底在問什麼，AI 手上有沒有答案', 'What guests really ask, and whether AI has the answers'),
      blocks: [
        task({ no: '9-1', rtype: 'delivery', kind: K.data, title: b('補齊 AI 的知識', 'Filling the gaps in what AI knows'),
          who: ['guest', 'advisor'],
          problem: b('不知道客人最常問什麼，也不知道 AI 手上有沒有答案；不同時期，顧問給客人的說法也不一樣。', 'We didn’t know what guests asked most or whether AI had the answers, and advisors had told guests different things over time.'),
          quote: b('「幾千段對話只整理出這麼少的知識嗎？」', '“Thousands of conversations, and this is all the knowledge we got?”'), quoteIn: 'cause',
          cause: b('分類後發現：客人常問的事，一半以上 AI 手上沒有資料；有些答案前後矛盾，需要由人決定。', 'Sorting showed AI had no material for over half of common questions, and some answers contradicted each other and needed a person to decide.'), causeBy: 'ai',
          steps: [
            step('ai', '讀 200 段訂出分類，再把全部對話分類', 'Set categories from 200 chats, then sorted them all'),
            step('ai', '另外重新分類 100 段來比對', 'Re-sorted 100 chats separately to compare'),
            step('ai', '整理 365 個常見問題，一條條對照官網和團隊問答', 'Pulled out 365 common questions and checked each against the website and team Q&A'),
            step('codex', '獨立整理一份知識', 'Built its own version'),
            step('ai', '合併兩份，每張知識卡標出答案的根據', 'Merged both and marked the basis of each answer'),
            step('team', '業務負責人確認答案', 'The business owner confirms the answers'),
          ],
          metrics: [
            { label: b('重新分類 100 段，結果一樣的比例是多少？', 'Re-sorting 100 chats, what share matched?'), after: '87%' },
            { label: b('199 條裡，AI 現有資料能完整回答幾條？', 'Of 199, how many can AI fully answer today?'), after: '43', unit: b('條', 'answerable') },
            { label: b('整理出幾張知識卡草稿？', 'How many draft knowledge cards?'), after: '121', unit: b('張', 'cards') },
          ],
          result: b('業務負責人確認之前，不給 AI 使用。', 'AI won’t use any of it until the business owner confirms it.') }),
        more(1, [
        task({ no: '9-2', rtype: 'finding', kind: K.data, title: b('讓對話紀錄長期可用', 'Making conversation records useful long term'),
          who: ['me'],
          problem: b('每次分析都要從頭讀對話，資料用一次就丟掉。', 'Every analysis started from zero, and the data was used once and thrown away.'),
          cause: b('對話紀錄沒有固定的格式，每次都得重讀。', 'The records had no fixed structure, so they had to be reread every time.'), causeBy: 'me',
          steps: [
            step('me', '換幾個角度，修正資料要怎麼存', 'Revised how the data is stored, from several angles'),
            step('ai', '以「客人的一個需求」為單位，訂出每筆資料要記哪些項目', 'Made one guest request the unit and set what each record captures'),
            step('ai', '整理 50 段對話', 'Filled in 50 chats'),
            step('codex', '另外獨立整理同樣 50 段', 'Filled in the same 50 independently'),
          ],
          metrics: [
            { label: b('兩個 AI 分類一樣的比例？', 'How often did the two AIs agree on category?'), after: '93%' },
            { label: b('酒店、城市、人數填得一樣的比例？', 'How often did they agree on hotel, city, and party size?'), after: '≈50%' },
          ],
          result: b('酒店、城市、人數這幾項還對不起來，下一版先把填寫說明寫清楚再測。顧問的服務品質只看整體，不針對個人。', 'Hotel, city, and party size still disagree; the next version clarifies the instructions before testing again. Service quality is viewed as a whole, never person by person.') }),
        ]),
      ],
    },
    {
      id: 'outcome', caps: ['pm', 'ui', 'fe'], tags: ['Outcome'], toc: b('成果與反思', 'Outcome'),
      title: b('目前證明了什麼', 'What this has shown so far'),
      blocks: [
        { t: 'stats', items: [
          ['58%→0%', b('送出的回覆含猜測（真實客人問題，兩輪測驗）', 'of sent replies with guesses (real guest questions, two test rounds)')],
          ['14→0', b('AI 重問客人說過的事（54 句固定考題）', 'times AI re-asked what the guest said (54-message fixed test)')],
          ['12.6→17.4', b('新做法的評分（15 段對話，AI 評分，滿分 20）', 'score for the new design (15 conversations, AI-scored, out of 20)')],
        ] },
        { t: 'h3', text: b('已經證明', 'Shown') },
        { t: 'list', items: [
          b('原型可以接上 LINE 收發訊息；AI 沒把握時會交給顧問，不會自己回客人。', 'The prototype sends and receives on LINE, and AI hands off to an advisor when unsure instead of replying on its own.'),
          b('在測驗中，送出的回覆不再含猜測，也不再重問客人說過的事。', 'In tests, sent replies no longer contained guesses or re-asked what guests had said.'),
          b('改變整體做法，比換更強的 AI 更有效：較便宜的 AI 用新做法，也勝過原本的做法。', 'Changing the overall design mattered more than a stronger AI: even a cheaper AI beat the original design.'),
          b('有一套可以重做的測驗，之後每次修改都能比較。', 'A repeatable test now exists, so every future change can be compared.'),
        ] },
        { t: 'h3', text: b('還沒證明', 'Not yet shown') },
        { t: 'list', items: [
          b('顧問實際用在工作上，回覆是不是更快、改稿是不是更少。', 'Whether advisors reply faster and edit less in real work.'),
          b('正式上線後的安全與穩定。', 'Safety and stability once it goes live.'),
          b('知識卡經業務確認、接進 AI 之後的效果。', 'The effect of knowledge cards once the business confirms them and AI uses them.'),
        ] },
        { t: 'h3', text: b('下一步', 'Next') },
        { t: 'list', items: [
          b('請顧問用真實案件試用，量回覆時間和改稿幅度。', 'Have advisors try it on real cases, measuring reply time and how much they edit.'),
          b('業務負責人確認知識卡後，再接進 AI。', 'Feed knowledge cards to AI only after the business owner confirms them.'),
          b('經過工程與資安審查，才考慮正式上線。', 'Consider going live only after engineering and security review.'),
        ] },
        { t: 'h3', text: b('下次會怎麼做', 'What I\'d do next time') },
        { t: 'list', ordered: true, items: [
          b('先準備考題：AI 自己出的題目說「通過」，實際用卻不對。真實客人的考題，應該在寫第一行程式前就準備好。', 'Prepare the tests first. AI-written tests said “pass,” but real use said otherwise. Tests from real guest questions belong before the first line of code.'),
          b('一次只改一件事：有一次同時改了兩件事，把「挑錯回覆」誤以為是「找不到資料」。', 'Change one thing at a time. Changing two things at once made a “picked the wrong reply” problem look like “couldn’t find the data.”'),
          b('規則要有來源，也不能取代判斷：規則能防止出錯，但疊太多，AI 就只會照表填寫；說它錯之前，也要先查證。', 'Rules need a source and can’t replace judgment. They prevent mistakes, but stacked too high they turn AI into a form-filler; and check before calling anything wrong.'),
          b('有 AI 寫程式之後，產品設計最重要的是判斷：做得快，做錯也快。要一直追問規則從哪來、測驗公不公平、數字對不對得上、畫面會不會讓人太相信 AI。', 'Once AI writes the code, judgment matters most: you build fast and go wrong fast. Keep asking where a rule came from, whether a test is fair, whether numbers check out, and whether the screen makes people trust AI too much.'),
        ] },
      ],
    },
  ],
};
