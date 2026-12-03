// Case 07：WOTA AI 旅遊顧問。內容依 reference/案例7_AI旅遊顧問_內容草稿v3_合併版_2026-12-02.md，
// 並依 reference/案例7_ChatGPT審閱_逐項決定_2026-12-03.md 的 80 項決定修改。
// 英文為翻譯草稿，待用翻譯 skill 審過。階段 9 的數字還沒對回原始文件，清單見該段上方的註解。
import type { T } from '../i18n';
import type { Block, Case, Role } from './cases';
const step = (by: Role, zh: string, en: string) => ({ by, text: b(zh, en) });

const b = (zh: string, en: string): T => ({ 'zh-tw': zh, en });
const shot = (zh: string, en: string) => b(`WOTA 顧問工作台實際畫面 · ${zh}`, `WOTA advisor workbench screenshot · ${en}`);

// 任務卡的問題類型標籤
const K = {
  strategy: b('策略問題', 'Strategy'), data: b('資料問題', 'Data'), testing: b('測試問題', 'Testing'), integration: b('串接問題', 'Integration'),
  ui: b('UI 問題', 'UI'), flow: b('流程問題', 'Flow'), rules: b('規則問題', 'Rules'),
  architecture: b('架構問題', 'Architecture'), privacy: b('個資問題', 'Privacy'),
};
type TaskIn = Omit<Extract<Block, { t: 'task' }>, 't'>;
const task = (x: TaskIn): Block => ({ t: 'task', ...x });
// 收合區塊：按鈕直接預告裡面的內容
const more = (zh: string, en: string, blocks: Block[]): Block => ({ t: 'more', label: b(`延伸：${zh}`, `More: ${en}`), blocks });

export const conciergeCase: Case = {
  slug: 'concierge',
  no: '07',
  period: '2026.10 — NOW',
  eyebrow: 'Case 07 · Product Design · AI Product',
  title: b('WOTA AI agent 助理：\n從真實對話出發，設計可靠的顧問工作台', 'WOTA AI assistant:\ndesigning a reliable advisor workbench from real conversations'),
  cardTitle: b('WOTA AI agent 助理：從真實對話出發，設計可靠的顧問工作台', 'WOTA AI assistant: designing a reliable advisor workbench from real conversations'),
  lead: b(
    '面對訂房、禮遇、接送等各種 LINE 詢問，AI agent 助理先替 WOTA 的真人顧問擬好回覆，再由顧問確認送出。透過固定考題和真實客人問題反覆測試，重新設計 AI 助理理解人類對話、找資料和寫回覆的方式。',
    'Whether guests ask on LINE about bookings, perks, or transfers, an AI assistant (an AI agent working for WOTA’s human advisors) drafts the reply, and an advisor checks it before it goes out. Through repeated testing with a fixed test set and real guest questions, I redesigned how the AI assistant understands human conversation, finds information, and writes replies.',
  ),
  chips: ['Product Design', 'AI Product', 'LLM Evaluation', 'Privacy'],
  meta: [
    [b('我的角色', 'My role'), b('決定產品方向、需求與畫面，設計測驗並驗收；程式由 AI（Claude Code）撰寫，另一個 AI（Codex）負責獨立檢查與評分', 'Set product direction, requirements, and screens, designed the tests, and signed off. Claude Code wrote the code; Codex, a second AI, checked and scored independently')],
    [b('產品', 'Product'), b('WOTA 真人顧問在 LINE 回覆客人時用的工作台，AI agent 助理先幫忙擬好回覆', 'The workbench WOTA’s human advisors use to answer guests on LINE, with an AI assistant drafting each reply first')],
    [b('期間', 'Period'), b('2026.10 — 現在', '2026.10 — present')],
    [b('狀態', 'Status'), b('內部原型，已接上 LINE 測試帳號並供同事遠端試用', 'Internal prototype, connected to a LINE test account and available for colleagues to try remotely')],
  ],
  kpiNote: b('內部原型的測試結果', 'Results from internal prototype tests'),
  outcome: b('原型測試', 'Tested prototype'),
  kpis: [
    ['58%→0%', b('回覆含找不到出處的內容', 'of replies with unsourced content'), b('改版前，用真實客人的多輪對話測驗，58% 的回覆裡有找不到出處的內容。重新設計 AI agent 助理處理每一句的方式後，兩輪測驗送出的回覆（180 則、203 則）都沒有發現找不到出處的內容，回覆字數也從 65 字降到 34 字。這是測驗結果，不是正式上線成效。', 'Before the redesign, 58% of replies in multi-turn tests built on real guest conversations contained unsourced content. After redesigning how the AI assistant handles each message, none turned up in the replies from two test rounds (180 and 203 replies), and median reply length fell from 65 to 34 Chinese characters. These are test results, not live results.')],
    ['14→0', b('AI agent 助理重問客人說過的事', 'repeat questions about things the guest had already said'), b('在 54 句固定考題裡，AI agent 助理原本有 14 次又問了客人已經講過的事，例如入住日期、人數。改成由系統記住客人說過的話之後，降到 0 次。之後換成更難的 15 段對話，又發現重複追問，新做法從 9 次降到 3 次（見第 7 階段）。', 'In the 54-message fixed test, the AI assistant asked 14 times for things the guest had already said, such as dates or party size. Once the system took over remembering them, that dropped to 0. A harder 15-conversation test later turned up repeat questions again, and the new design cut them from 9 to 3 (see stage 7).')],
    ['~78%', b('相近品質下的成本降幅', 'lower cost at similar quality'), b('把整份資料交給 AI agent 助理讀，花費是從資料庫查答案的 4.5 倍（相同條件下重測）；公平比較後兩種做法品質相近，所以留下便宜的做法，成本約降 78%。這是兩種方案的比較，不是正式營運的成本。', 'Giving the AI assistant all the reference material up front cost 4.5 times as much as looking answers up in the knowledge base (retested under the same conditions). Quality was about the same, so we kept the lookup approach, which costs about 78% less. This compares two approaches; it isn’t a measure of operating cost.')],
    ['3 天', b('做出可扮演客人測試的模擬 LINE 和顧問工作台', 'to build a LINE simulator and an advisor workbench for role-play testing'), b('3 天做出的是模擬 LINE 和三欄式顧問工作台，可以扮演客人來回測試；接上真的 LINE 測試帳號是之後的事。', 'In 3 days I had a LINE simulator and a three-column advisor workbench, so I could play the guest and test both sides of a conversation. Connecting a real LINE test account came later.')],
  ],
  hero: { kind: 'image', src: 'img/case7/workbench.webp', alt: b('顧問工作台：左邊是等待回覆的客人，中間是 LINE 對話，右邊是客人資料、AI agent 助理的判讀、交接摘要和建議回覆', 'Advisor workbench: guests waiting on the left, the LINE chat in the middle, and on the right, guest details, the AI assistant’s read of the message, a handoff summary, and the suggested reply'), caption: shot('客人在機場遺失護照的急件：AI agent 助理不自動回覆，立刻交給顧問 · 客人資料都是假的，測試帳號名稱已遮蔽', 'an urgent case, a guest who lost a passport at the airport: the AI assistant doesn’t reply and hands the case to an advisor right away · all guest data is fake; test account name hidden') },
  glance: {
    problem: b('初版 AI agent 助理只能回答單一問題、條件太死板，知識庫和工作流也沒有持續維護。挑戰是讓 AI agent 助理減輕真人顧問的負擔，又不編造價格與承諾，最終仍由顧問判斷。', 'The first AI assistant could only answer one question at a time, its rules were too rigid, and its knowledge bases and workflows weren’t kept up to date. The challenge: lighten human advisors’ load without the AI assistant making up prices or promises, while advisors keep the final say.'),
    decision: b('我主導三件事：決定 AI agent 助理先替顧問擬稿、由顧問確認送出；用測驗推翻錯誤的結論；把真實需求放回產品。AI 寫程式很快，做錯也快，所以判斷最重要。', 'I led the work on three fronts: having the AI assistant draft replies for advisors to approve, using tests to overturn wrong conclusions, and putting real guest and advisor needs back at the center of the product. AI builds fast and goes wrong just as fast, so judgment matters most.'),
    result: b('5 週內做出接上 LINE 測試帳號的原型，並建立可以重做的測驗；公平重測後留下便宜很多的查資料做法，顧問提出的介面問題也已修正。', 'Within 5 weeks, the prototype was running on a LINE test account, with a repeatable test in place. A retest under the same conditions let us keep the far cheaper lookup approach, and the interface issues advisors raised were fixed.'),
  },
  // PDF 作品集摘要依固定章節（decisions、build…）擷取；本案結構不同，改用 printSummary（內容取自下方內文）
  printSummary: {
    decisions: [
      { q: b('AI agent 助理該直接回客人，還是先幫顧問？', 'Should the AI assistant answer guests directly, or help advisors?'), a: b('先替顧問擬稿，顧問確認後才送出', 'Draft replies for advisors, who approve before anything is sent') },
      { q: b('「從資料庫找答案品質比較差」的結論可信嗎？', 'Could we trust the finding that knowledge-base lookup produced lower-quality replies?'), a: b('在相同條件下公平重測：兩種做法品質相近，留下便宜的做法', 'Retest under the same conditions: quality was about the same, so we kept the cheaper approach') },
      { q: b('測驗「通過」，就代表好用嗎？', 'Does passing the test mean the assistant works well in practice?'), a: b('改用真實客人的問題考，並依顧問試用回饋，把提醒和回覆框分開', 'Test with real guest questions and separate reminders from the reply box based on advisor feedback') },
      { q: b('繼續補規則，還是重新設計做法？', 'Keep adding rules, or redesign the approach?'), a: b('回到「回好一則訊息需要什麼」，重新設計整體做法', 'Go back to what a good reply to one message needs, and redesign the whole approach') },
    ],
    outcome: b('5 週內做出接上 LINE 測試帳號的原型，並建立可以重做的測驗；公平重測後留下便宜很多的查資料做法，顧問提出的介面問題也已修正。以上是內部原型的測試結果，不是正式上線成效。', 'Within 5 weeks, the prototype was running on a LINE test account, with a repeatable test in place. A retest under the same conditions let us keep the far cheaper lookup approach, and the interface issues advisors raised were fixed. These findings come from internal prototype testing, not from the live product.'),
    stats: [
      ['58%→0%', b('回覆含找不到出處的內容', 'of replies with unsourced content')],
      ['14→0', b('AI agent 助理重問客人說過的事', 'repeat questions about things the guest had already said')],
      ['~78%', b('相近品質下的成本降幅', 'lower cost at similar quality')],
    ],
  },
  card: { kind: 'image', src: ['img/case7/workbench.webp'], label: b('顧問工作台實際畫面 · 假資料', 'Advisor workbench screenshot · fake data') },
  sections: [
    {
      id: 'problem', caps: ['pm'], tags: ['PM'], toc: b('問題與主線', 'Problem'),
      title: b('客人問得又雜又細，初版 AI agent 助理接不住', 'Guests ask detailed, varied questions, and the first AI assistant couldn’t keep up'),
      blocks: [
        { t: 'p', text: b('WOTA 的客人透過 LINE 官方帳號和官網聊天詢問，問題從指定酒店的價格、空房，到禮遇、兒童加床、機場接送、郵輪都有。例如客人可能一次問：', 'WOTA guests ask questions through the LINE official account and website chat about everything from prices and availability at a specific hotel to perks, extra beds for children, airport transfers, and cruises. A guest might ask in one go:') },
        { t: 'chat', before: [['guest', b('12 月想住京都兩晚，兩大一小，孩子 6 歲需要加床嗎？會員有什麼禮遇？', 'Two nights in Kyoto in December, two adults and a 6-year-old. Do we need an extra bed? What member perks do we get?')]] },
        { t: 'p', text: b('過去由真人顧問查價、查政策，再組成一則回覆；這個專案做的 AI agent 助理，會先替顧問擬好回覆。', 'Human advisors used to look up rates and policies and put each reply together. The AI assistant built in this project now drafts the reply for them first.') },
        { t: 'callout', title: b('目標', 'Goal'), text: b('效率：讓顧問回覆得更快。品質：每一句話都要有依據，AI agent 助理不能為了回得通順而編造價格、禮遇或承諾。', 'Speed: help advisors reply faster. Quality: back every sentence with a source, and never let the AI assistant make up prices, perks, or promises just to sound fluent.') },
        { t: 'h3', text: b('我負責的部分', 'What I did') },
        { t: 'p', text: b('我負責產品方向，並推進開發：決定要做什麼、畫面長怎樣、怎麼測驗，以及每一輪要接受、退回還是換方向。程式由 AI（Claude Code）寫；重要的計畫和測驗，另外請第二個 AI（Codex）獨立檢查，避免同一個 AI 自己出題、自己打分。', 'I set the product direction and drove development: deciding what to build, how the screens should work, how to test, and whether to accept each round, send it back, or change direction. Claude Code wrote the code. Key plans and tests also went to a second AI, Codex, for an independent check, so the same AI wouldn’t write and grade its own test.') },
        { t: 'h3', text: b('主線：每個階段的關鍵決策與成果', 'Key decisions and results by stage') },
        { t: 'table', head: [b('階段', 'Stage'), b('關鍵決策', 'Key decision'), b('階段成果', 'Result')], rows: [
          [b('1 確立產品方向', '1 Product direction'), b('決定 AI agent 助理該做什麼：先替顧問擬稿，顧問確認後才送出', 'Decide what the AI assistant does: draft for advisors, who approve before anything is sent'), b('目標從「AI agent 助理能獨立處理多少」，變成「顧問能不能更快、更放心地回覆」', 'The goal shifted from “How much can the AI assistant handle alone?” to “Can advisors reply faster and with more confidence?”')],
          [b('2 驗證既有系統', '2 Test the first version'), b('先實測再決定沿用或重建', 'Test before deciding to reuse or rebuild'), b('排除 3 項原本預估可沿用的功能，查出初版知識庫的搜尋功能無法取得答案', 'Ruled out 3 features expected to be reusable; found the first version’s knowledge-base search returned no answers')],
          [b('3 建立可測試原型', '3 Testable prototype'), b('初版不能直接用，也沒有地方測真實互動，所以先自己做測試平台', 'The first version couldn’t be used as-is and there was nowhere to test real interaction, so I built a test platform first'), b('3 天做出模擬 LINE 和工作台，之後接上 LINE 測試帳號', 'A LINE simulator and workbench in 3 days, later connected to a LINE test account')],
          [b('4 讓 AI agent 助理記得對話', '4 Conversation memory'), b('記憶和價格交給系統，AI agent 助理負責理解和寫回覆', 'The system handles memory and prices; the AI assistant understands and writes'), b('固定考題中，重問客人說過的事從 14 次降到 0 次', 'In the fixed test, repeat questions about things guests had already said fell from 14 to 0')],
          [b('5 驗證品質與成本', '5 Quality and cost'), b('追問測試結果的原因，在相同條件下公平重測', 'Question the test result and retest fairly under the same conditions'), b('推翻「查資料庫比較差」的結論，相近品質下成本約降 78%', 'Overturned “lookup gives worse quality”; about 78% lower cost at similar quality')],
          [b('6 真實情境與 UX', '6 Real scenarios and UX'), b('「通過」不等於好，改用真實客人的問題考', '“Passing” isn’t good enough; test with real guest questions'), b('含找不到出處內容的回覆從 58% 降到 0%；顧問提出的介面問題已修正', 'Replies with unsourced content fell from 58% to 0%; interface issues raised by advisors were fixed')],
          [b('7 第一性原理', '7 First principles'), b('回到「回好一則訊息需要什麼」，重新設計整體做法', 'Go back to what a good reply to one message needs, and redesign the whole approach'), b('同樣 15 段對話，評分從 12.6 升到 17.4（滿分 20）', 'On the same 15 conversations, the score rose from 12.6 to 17.4 (out of 20)')],
          [b('8 真實資料與個資', '8 Data and privacy'), b('讀內容判斷個資，不只靠固定規則', 'Spot personal data by reading the content, not by fixed rules alone'), b('2,730 段官網聊天對話完成去識別化，可供分析', '2,730 website chats with personal data masked and checked, ready for analysis')],
          [b('9 找出知識缺口', '9 Knowledge gaps'), b('知識要由業務負責人確認後才接進 AI agent 助理', 'Knowledge goes to the AI assistant only after the business lead approves it'), b('找出客人常問、AI agent 助理卻沒資料的地方，整理出 121 張待審核的知識卡', 'Found common guest questions the AI assistant had no material for, and drafted 121 knowledge cards for review')],
        ], groups: [
          { at: 0, label: b('定位與原型（階段 1～3）', 'Direction and prototype (stages 1–3)') },
          { at: 3, label: b('品質與 UX 驗證（階段 4～7）', 'Quality and UX (stages 4–7)') },
          { at: 7, label: b('資料與知識（階段 8～9）', 'Data and knowledge (stages 8–9)') },
        ] },
      ],
    },
    {
      id: 'position', caps: ['pm'], tags: ['PM'], toc: b('1 確立產品方向', '1 Product direction'),
      title: b('確立 AI agent 助理的產品定位與團隊分工', 'Setting the AI assistant’s role in the product and who builds what'),
      blocks: [
        task({ no: '1-1', rtype: 'decision', kind: K.strategy, title: b('把三條各自發展的 AI 構想收斂成一條', 'Merging three separate AI ideas into one'),
          gist: b('決定 AI agent 助理先替顧問擬稿，由顧問確認後送出。', 'The AI assistant drafts replies; advisors approve before they go out.'),
          who: ['team'],
          problem: b('公司同時有三個 AI 構想在各自進行：幫顧問的助理、直接服務客人的管家、幫顧問寫回覆的工具。', 'Three AI ideas were on separate tracks: a helper for advisors, a concierge for guests, and a reply-drafting tool.'),
          cause: b('三個構想各做各的，沒有一起比較過；其中讓 AI 直接回客人，答錯的代價最高。', 'The three were never compared side by side, and letting AI answer guests directly carries the highest cost when it’s wrong.'), causeBy: 'me',
          steps: [
            step('ai', '整理約 90 個國內外案例', 'Gathered about 90 cases from around the world'),
            step('me', '比較三種做法各自的風險', 'Compared the risks of the three approaches'),
            step('team', '一起決定：AI agent 助理先幫顧問寫好回覆，顧問確認後再送出', 'Agreed: the AI assistant drafts the reply, and the advisor checks it before it goes out'),
            step('me', 'AI agent 助理自動回客人的功能，只保留成測試用的開關', 'Kept auto-reply available for testing only'),
          ],
          result: b('目標從「AI agent 助理能獨立處理多少客人需求」，變成「顧問能不能更快、更放心地回覆」。', 'The goal shifted from “How many guest needs can the AI assistant handle alone?” to “Can advisors reply faster and with more confidence?”') }),
        { t: 'diagram', kind: 'modes', caption: b('示意圖 · 三種 AI 產品模式的比較', 'Diagram · three AI product modes compared') },
        more('調整開發分工，正式上線仍由工程把關', 'changing who builds, with engineers still overseeing launch', [
        task({ no: '1-2', rtype: 'decision', kind: K.strategy, title: b('改變開發分工，但保留工程把關', 'Changing who builds, while keeping engineering safeguards'),
          gist: b('我主導產品設計，Claude Code 協助做原型，工程師把關上線。', 'I lead product design, Claude Code helps build the prototype, and engineers oversee launch.'),
          who: ['team'],
          problem: b('團隊原本的專案文件，和先前定好的決定有幾處沒對齊，也還沒涵蓋一些開發時會遇到的問題。', 'The team’s project document didn’t yet line up with some earlier decisions, and hadn’t covered some problems development would hit.'),
          quote: b('「想法及資訊傳遞最直接，不用再經過層層傳遞、並且有誤解的疑慮。」', '“Ideas and information travel most directly, without passing through layers where they can be misread.”'), quoteIn: 'cause',
          cause: b('需求要經過層層轉述才到開發，想法容易被誤解，也拖慢進度。', 'Requirements passed through several hands before reaching development, so ideas got misread and things slowed down.'), causeBy: 'me',
          steps: [
            step('me', '看完文件，追問為什麼一定要沿用 Dify', 'Reviewed the document and asked why it had to stay on Dify'),
            step('me', '負責需求、流程、畫面與測試', 'Took on requirements, flows, screens, and testing'),
            step('ai', '寫程式', 'Wrote the code'),
            step('eng', '把關帳號權限、公司系統串接、資安與上線', 'Oversaw access control, connections to company systems, security, and launch'),
          ],
          metricsSmall: true,
          metrics: [
            { label: b('團隊文件和先前的決定，有幾處需要先對齊？', 'How many points needed aligning with earlier decisions?'), after: '4', unit: b('處', 'points') },
            { label: b('文件還沒涵蓋的開發問題有幾個？', 'How many development problems weren’t covered yet?'), after: '7', unit: b('個', 'problems') },
          ],
          result: b('定下分工：我主導產品設計，Claude Code 協助做原型與驗證，工程師把關上線，責任分得清楚。', 'Settled the split: I lead product design, Claude Code helps build and test the prototype, and engineers oversee launch, so everyone knows who owns what.') }),
        ]),
        { t: 'h3', text: b('最後定下的做法（和初版對照）', 'Where we ended up, compared with the first version') },
        { t: 'table', head: [b('面向', 'Aspect'), b('初版 AI agent 助理', 'First version'), b('第 3 版', 'Version 3')], rows: [
        [b('誰來開發', 'Who builds'), b('由工程團隊在 Dify（一個 AI 開發平台）上建置', 'The engineering team built it in Dify, an AI development platform'), b('我主導產品設計，Claude Code 協助做原型，工程師把關帳號權限與上線', 'I lead product design, Claude Code helps build, and engineers oversee access and launch')],
        [b('對話流程由誰管', 'Who runs the conversation flow'), b('在 Dify 平台上拉流程圖', 'Flowcharts drawn in Dify'), b('Dify 只負責寫回覆，對話流程由我們的系統管', 'Dify only writes replies; our own system runs the conversation flow')],
        [b('怎麼知道好不好', 'How quality is judged'), b('測試對話沒有評分，也沒有標準答案', 'Test chats had no scores or reference answers'), b('固定考題、真實客人問題，加上不記名評分', 'Fixed tests, real guest questions, and blind scoring')],
        [b('知識從哪裡來', 'Where knowledge comes from'), b('35 個知識庫，搜尋功能都查不到答案', '35 knowledge bases where search returned no answers'), b('官網內容、即時價格與酒店資料，加上從真實對話整理的知識卡', 'Website content, live prices and hotel details, plus knowledge cards from real chats')],
        ], note: b('第 3 版是目前的版本；第 7 階段又在第 3 版裡重新設計了回覆的做法。', 'Version 3 is the current version. Stage 7 redesigned how it writes replies, still within version 3.') },
      ],
    },
    {
      id: 'audit', caps: ['pm'], tags: ['PM'], toc: b('2 驗證既有系統', '2 Test the first version'),
      title: b('初版為什麼停在原型', 'Why the first version stalled as a prototype'),
      blocks: [
        task({ no: '2-1', rtype: 'test', kind: K.data, title: b('初版能不能沿用？先實測再決定', 'Can the first version be reused? Test before deciding'),
          gist: b('實測後排除 3 項原本預估可沿用的功能，改從可用的資料重建。', 'Testing ruled out 3 features expected to be reusable, so the rebuild started from the data that still worked.'),
          who: ['me'],
          problem: b('要決定初版 AI agent 助理能不能沿用。Claude Code 只看了設定畫面，就說有 3 個功能可以直接拿來用。', 'We had to decide whether the first AI assistant could be reused. After looking only at its settings, Claude Code said 3 features could be reused as-is.'),
          quote: b('「你會怎麼實測？」', '“How would you actually test it?”'), quoteIn: 'cause',
          cause: b('實際試過才知道：初版的 35 個 AI 工作流，每天在用的只有 1 個；35 個知識庫的搜尋功能都無法正常取得答案，但資料本身是好的。', 'A real test showed that only 1 of the first version’s 35 AI workflows was used daily, and search in all 35 knowledge bases returned no answers, although the content itself was fine.'), causeBy: 'ai',
          steps: [
            step('me', '先講好：不動到別人做的東西', 'Set the ground rule: touch nothing other people built'),
            step('ai', '拿 15 個問題實測 5 個初版的工作流，35 個知識庫逐一試找答案；再把一份資料複製到自己的空間，重建問答流程，用 29 題測試', 'Tested 5 of the first version’s workflows with 15 questions and tried every one of the 35 knowledge bases; then copied one into my own workspace, rebuilt the Q&A flow, and tested it with 29 questions'),
          ],
          metrics: [
            { label: b('重建後，29 題裡答對幾題？', 'After the rebuild, how many of 29 were right?'), after: '22', unit: b('題', 'right') },
            { label: b('亂承諾客人幾次？', 'How many false promises to guests?'), after: '0', unit: b('次', 'times') },
          ],
          result: b('避免在不能用的基礎上繼續做。初版的知識庫要請工程師修好；在那之前，資料裡沒有的問題一律交給顧問，不亂答。', 'This avoided building on a broken base. The first version’s knowledge bases need an engineer to fix them; until then, anything not in the data goes to an advisor instead of getting a guessed answer.') }),
        { t: 'figure', pair: true, src: ['img/case7/retrieval-fail.webp', 'img/case7/retrieval-ok.webp'], alt: b('左：初版知識庫測試時跳出錯誤；右：複製到自己的空間後，同一題找得到 2 筆答案', 'Left: the first version’s knowledge base shows an error. Right: after copying it, the same question finds 2 answers'), caption: b('Dify 實際畫面 · 左：初版知識庫查不到答案；右：複製一份後查得到', 'Dify screenshots · left: the first version’s knowledge base finds nothing; right: a copy works') },
      ],
    },
    {
      id: 'platform', caps: ['pm', 'ui', 'fe'], tags: ['PM', 'UI / UX', 'FE'], toc: b('3 建立可測試原型', '3 Testable prototype'),
      title: b('沒有正式環境，也要能測真實互動', 'Testing real interaction without a production environment'),
      blocks: [
        { t: 'p', text: b('初版不能直接用，公司也沒有地方測試真實的互動，所以先自己做一個測試平台。', 'The first version couldn’t be used as-is, and there was nowhere to test real interaction, so I built a test platform first.') },
        task({ no: '3-1', rtype: 'delivery', kind: K.integration, title: b('做出能測真實互動的平台', 'A platform that can test real interaction'),
          gist: b('3 天做出模擬 LINE 和工作台，之後接上 LINE 測試帳號。', 'A LINE simulator and workbench in 3 days, later connected to a LINE test account.'),
          who: ['me'],
          problem: b('AI agent 助理寫的回覆要放進顧問平常的工作流程，才看得出好不好用；但公司沒有測試環境，假客人也測不出真實情況。', 'Drafts from the AI assistant only show their value inside an advisor’s real workflow, but there was nowhere to test, and a pretend guest can’t show what really happens.'),
          quote: b('「自建的客服平台，能串接 WOTA LINE 官方與客人的對話過程嗎？」', '“Can our own support platform connect to WOTA’s LINE conversations with guests?”'),
          cause: b('測試只能在 Dify 自己的畫面裡做，看不到顧問實際回覆的樣子，也收不到真的 LINE 訊息。', 'Testing could only happen inside Dify’s own screen, with no view of how advisors reply and no real LINE messages.'), causeBy: 'me',
          steps: [
            step('me', '決定沿用之前設計的顧問工作畫面', 'Chose to reuse the advisor screen I designed earlier'),
            step('ai', '建立 LINE 對話模擬環境和三欄式顧問工作台；之後接上 LINE 測試帳號，並做瀏覽器小工具，把顧問在 LINE 後台打的回覆也同步過來', 'Built a LINE simulator and a three-column advisor workbench; later connected a LINE test account and built a browser add-on that copies replies typed in LINE’s own console'),
            step('code', '每則送出的訊息，都標明是免費回覆還是付費發送', 'Labeled every sent message as a free reply or a paid message'),
          ],
          metrics: [
            { label: b('做出模擬 LINE 和工作台，花了幾天？', 'How many days to build the LINE simulator and workbench?'), after: '3', unit: b('天', 'days') },
            { label: b('接上測試帳號後，文字、照片、檔案能雙向傳送嗎？', 'After connecting the test account, can text, photos, and files go both ways?'), after: '✓' },
            { label: b('標出幾處上線前必改的地方？', 'How many must-fix-before-launch notes?'), after: '10', unit: b('處', 'notes') },
          ],
          result: b('每則訊息的發送種類，都能和 LINE 後台的計數對上。', 'Message counts by type match the counts in LINE’s own console.') }),
        { t: 'figure', src: ['img/case7/line-real.webp'], alt: b('工作台收到真的 LINE 訊息，每則顧問訊息標出是免費回覆還是付費發送', 'The workbench receiving real LINE messages, each marked as a free reply or a paid message'), caption: shot('接上 LINE 測試帳號 · 每則送出都標明是免費回覆還是付費發送 · 測試帳號名稱已遮蔽', 'connected to a LINE test account · every sent message marked free reply or paid message · test account name hidden') },
        more('讓同事安心試用遠端工作台', 'helping colleagues trust the remote workbench', [
        task({ no: '3-2', rtype: 'delivery', kind: K.ui, title: b('讓同事安心打開遠端工作台', 'Helping colleagues trust the remote workbench'),
          gist: b('改成中文登入頁並補上登入保護，小工具可以發給同事試用。', 'A Chinese login page and login protection meant the add-on could go out to colleagues for trial.'),
          who: ['team'],
          problem: b('同事從遠端打開工作台，先看到一個英文警告頁，不敢點進去；登入後也沒辦法登出、換帳號。', 'Colleagues opening the workbench remotely hit an English warning page and hesitated; they also couldn’t log out or switch accounts.'),
          quote: b('「讓遠端同事以為是釣魚網站。」', '“Remote colleagues thought it was a phishing site.”'),
          cause: b('分享用的是免費通道，會先跳英文警告；登入只靠瀏覽器的帳密視窗。', 'The free sharing tunnel shows an English warning first, and login relied on the browser’s basic password prompt.'), causeBy: 'me',
          steps: [
            step('ai', '改成中文登入頁，可以登出、換帳號；小工具也改用工作台的登入來確認身分', 'Made a Chinese login page with log-out and account switching, and had the add-on confirm identity through the workbench login'),
            step('code', '安裝檔裡不放任何密碼', 'Kept every password out of the install file'),
            step('me', '親自從頭到尾試一遍再放行', 'Tried it end to end myself before approving'),
          ],
          metrics: [
            { label: b('沒登入時的存取測試：11 個功能擋下幾個？', 'Access test without login: how many of 11 features are blocked?'), after: '11', unit: b('個', 'blocked') },
          ],
          result: b('同事不用再面對英文警告頁，可以自己登出、換帳號，安裝檔裡也不含任何密碼。', 'Colleagues no longer face an English warning page, can log out and switch accounts themselves, and the install file contains no passwords.') }),
        { t: 'figure', src: ['img/case7/tunnel-warning.webp'], alt: b('免費分享通道的英文警告頁', 'The free tunnel’s English warning page'), caption: b('改善前：免費分享通道的英文警告頁，讓同事不敢點進去 · 分享網址已遮蔽', 'Before: the free tunnel’s English warning page, which made colleagues hesitate · share URL masked') },
        ]),
      ],
    },
    {
      id: 'flow', caps: ['pm', 'ui', 'fe'], tags: ['PM', 'UI / UX', 'FE'], toc: b('4 讓 AI agent 助理記得對話', '4 Conversation memory'),
      title: b('讓 AI agent 助理記得對話', 'Making the AI assistant remember the conversation'),
      blocks: [
        task({ no: '4-1', rtype: 'test', kind: K.flow, title: b('讓 AI agent 助理記得客人說過的話', 'Making the AI assistant remember what the guest said'),
          gist: b('固定考題中，重問客人說過的事從 14 次降到 0 次。', 'In the fixed test, repeat questions about things guests had already said fell from 14 to 0.'),
          who: ['guest', 'advisor'],
          problem: b('自己測試後發現，AI agent 助理無法延續對話脈絡。先用固定考題量第 2 版：8 段對話只過 3 段，54 句裡重問客人說過的事 14 次。', 'In my own testing, the AI assistant couldn’t follow the thread of a conversation. A fixed test of version 2 showed only 3 of 8 conversations passing, and 14 repeat questions about things the guest had already said, across 54 replies.'),
          quote: b('「感覺 agent 非常的不智能，很死板，常常卡住。」', '“The agent feels unintelligent, rigid, and often stuck.”'),
          cause: b('每一句都被當成新問題，記不得客人說過什麼；價格也可能是 AI agent 助理自己寫的。', 'Every message was treated as new, so it forgot what the guest had said, and the AI assistant could write prices itself.'), causeBy: 'ai',
          steps: [
            step('me', '訂標準：同一段對話連續三次符合評估標準，才判定通過', 'Set the bar: a conversation passes only if it meets the criteria three times in a row'),
            step('me', '訂規則：記憶和價格交給系統，理解和寫回覆交給 AI agent 助理', 'Set the rule: the system handles memory and prices; the AI assistant understands and writes'),
            step('code', '記住客人說過的事、只用查到的價格，並決定回答、追問或交給顧問', 'Remembers what was said, uses only real quoted prices, and decides whether to answer, ask a follow-up, or hand off to an advisor'),
            step('agent', '寫一份回覆，需要時多給 1～2 種寫法', 'Writes one reply, plus 1–2 alternatives when useful'),
            step('code', '送出前檢查：每句話都要有資料出處', 'Checks before sending: every sentence needs a source'),
          ],
          metrics: [
            { label: b('測試對話通過幾段？（改版後題組擴充到 10 段）', 'Conversations passing (the test grew to 10 after the redesign)'), before: '3/8', after: '10/10', unit: b('段', 'passed') },
            { label: b('54 句回覆裡，重問客人說過的事幾次？', 'In 54 replies, how often did the AI assistant ask about something the guest had already said?'), before: '14', after: '0', unit: b('次', 'times') },
            { label: b('該回答、追問還是交給顧問，判斷對的比例是多少？', 'How often was the answer / ask / hand-off call right?'), before: '50%', after: '100%' },
          ],
          result: b('考題是團隊自己出的，可能高估效果，所以之後改用真實客人的問題和更難的測驗再考。', 'We wrote these tests ourselves and they may flatter the result, so later rounds used real guest questions and harder tests.') }),
        { t: 'chat', caption: b('示意對話 · 依測驗中常見的情況改寫，不是原始測試對話', 'Illustrative chat · rewritten from a common test case, not an original test conversation'),
          before: [
            ['guest', b('我想訂 12 月 20 日入住兩晚，兩位大人。', 'I’d like to book two nights from December 20, two adults.')],
            ['guest', b('房價有含早餐嗎？', 'Does the rate include breakfast?')],
            ['ai', b('請問您預計入住的日期和人數是？', 'Could you tell me your check-in date and number of guests?')],
          ],
          after: [
            ['guest', b('我想訂 12 月 20 日入住兩晚，兩位大人。', 'I’d like to book two nights from December 20, two adults.')],
            ['guest', b('房價有含早餐嗎？', 'Does the rate include breakfast?')],
            ['ai', b('早餐要看您選的方案。我先查 12 月 20 日起兩晚、兩位大人的價格，確認後回覆您。', 'Breakfast depends on the rate you choose. I’ll check prices for two nights from December 20 for two adults and get back to you.')],
          ] },
        { t: 'figure', src: ['img/case7/four-cards.webp'], alt: b('第 2 版的工作台：一次產生 4 張建議回覆，各自標出把握度', 'Version 2 of the workbench: four suggested replies at once, each with a confidence score'), caption: shot('第 2 版：一次給 4 張建議回覆，各標把握度；第 3 版只給一份回覆，需要時再附其他寫法（見頁首主圖） · 假資料', 'version 2: four suggested replies, each with a confidence score; version 3: one reply, with alternatives only when useful (see the top image) · fake data') },
      ],
    },
    {
      id: 'architecture', caps: ['pm', 'ui'], tags: ['PM', 'UI / UX'], toc: b('5 驗證品質與成本', '5 Quality and cost'),
      title: b('一個被當成事實的結論其實是錯的', 'A conclusion treated as fact turned out wrong'),
      blocks: [
        { t: 'p', text: b('對話改好之後，接著檢查知識該怎麼交給 AI agent 助理，以及花費合不合理。', 'Once the conversation handling was improved, the next questions were how to give the AI assistant its knowledge, and whether the cost made sense.') },
        task({ no: '5-1', rtype: 'decision', kind: K.testing, title: b('重新驗證查資料的方式，省下不必要的 AI 花費', 'Rechecking how the AI assistant looks things up, to avoid needless AI cost'),
          gist: b('公平重測後兩種做法品質相近，留下便宜的做法，成本約降 78%。', 'Retested fairly, both approaches were about as good, so we kept the cheaper one: about 78% lower cost.'),
          who: ['me'],
          problem: b('前一次測試的結論是「從資料庫找答案，品質比較差」，所以改成把整份資料都交給 AI agent 助理讀，花費卻變成 5.6 倍。', 'An earlier test concluded that looking answers up in the knowledge base gave worse quality, so we switched to giving the AI assistant all the reference material up front, but that cost 5.6 times as much.'),
          quote: b('「還是不了解費用差那麼多的原因，以及品質下降的原因。」', '“I still don’t understand why the cost gap is so big, or why quality dropped.”'),
          cause: b('那次測試同時改了兩件事；真正出錯的是挑選回覆的計分方式，不是找資料。', 'That test changed two things at once; the real fault was the scoring that picks the best draft, not the lookup.'), causeBy: 'ai',
          steps: [
            step('me', '要求回頭檢查那 10 題到底找到了什麼', 'Asked to recheck what was actually found for those 10 questions'),
            step('ai', '一題一題查：10 題裡有 9 題其實都找到答案了', 'Checked each one: the answer was found for 9 of 10'),
            step('me', '要求在相同條件下，重新公平比較兩種做法', 'Asked for a fair comparison under the same conditions'),
          ],
          metrics: [
            { label: b('10 題裡，其實有找到答案的有幾題？', 'Of 10 questions, how many actually had the answer found?'), after: '9', unit: b('題', 'found') },
            { label: b('相近品質下，成本約降多少？（方案比較，不是營運成本）', 'At similar quality, how much lower is the cost? (comparing approaches, not operating cost)'), after: '~78%' },
          ],
          result: b('78% 的算法：第一次測的花費差距是 5.6 倍，但條件不同；在相同條件下重測是 4.5 倍，換算成本約降 78%。', 'How the 78% was worked out: in the first test, giving the AI assistant all the material cost 5.6 times as much, but the conditions differed. Under the same conditions it cost 4.5 times as much, so the lookup approach costs about 78% less.') }),
        more('第二個 AI 獨立審查、降低誤操作風險、追問規則來源', 'an independent AI review, fewer risky clicks, and where rules come from', [
        task({ no: '5-2', rtype: 'finding', kind: K.architecture, title: b('引入第二個 AI 進行獨立審查', 'Bringing in a second AI for an independent review'),
          gist: b('獨立審查找出 6 個會誤導客人的問題，修好後才定案。', 'The review found 6 problems that could mislead guests; the design was settled only after they were fixed.'),
          who: ['me'],
          problem: b('一直在同一個思路裡討論，可能看不到自己的盲點。', 'We kept reasoning the same way and might miss our own blind spots.'),
          quote: b('「不要介入太多他的思考，使 Codex 保持獨立思考。」', '“Don’t steer its thinking; keep Codex independent.”'), quoteIn: 'cause',
          cause: b('只和 Claude Code 討論久了，容易只在同一個思路裡找答案。', 'After discussing things with Claude Code alone for a long time, it’s easy to look for answers only along the same line of thought.'), causeBy: 'me',
          steps: [
            step('me', '只給 Codex 事實和檔案，不給我們的結論', 'Gave Codex the facts and files, not our conclusions'),
            step('codex', '獨立寫一份檢查報告', 'Wrote its own review'),
            step('ai', '逐條確認是不是真的', 'Checked every point'),
            step('me', '定案：對話流程由我們自己的系統管，Dify 只負責寫回覆', 'Decided: our own system runs the conversation flow; Dify only writes replies'),
          ],
          metricsSmall: true,
          metrics: [
            { label: b('Codex 找到的問題，確認屬實的有幾個？', 'How many issues found by Codex were confirmed?'), after: '6', unit: b('個', 'confirmed') },
          ],
          result: b('確認的問題例如兒童人數的處理、早餐資訊不明時怎麼回、送出前沒檢查客人有沒有傳新訊息；都修好後才定下做法。兩個 AI 互相檢查不等於兩位專家，最後仍以實際測試和人工判斷確認。', 'Confirmed issues included how children were counted, what to say when breakfast details were unknown, and not checking for a new guest message before sending; the approach was settled only after all were fixed. Two AIs checking each other aren’t two experts, so real tests and human judgment had the final word.') }),
        task({ no: '5-3', rtype: 'delivery', kind: K.ui, title: b('降低誤操作和送出過時回覆的風險', 'Reducing accidental changes and outdated replies'),
          gist: b('加上三項保護：拿掉易誤按的開關、開關自動回覆要確認、送出前提醒新訊息。', 'Three safeguards: no easy-to-hit switch, confirmation for auto-reply, and a new-message reminder before sending.'),
          who: ['advisor'],
          problem: b('畫面上有個切換鈕，不小心按到就會改掉設定；讓 AI agent 助理自動回客人，也只要按一下。', 'A switch could change settings with one accidental click, and turning on the AI assistant’s auto-reply took a single click.'),
          quote: b('「這個開啟或關閉時都要有 2 次確認。」', '“Turning this on and turning it off should both require a second confirmation.”'), quoteIn: 'cause',
          cause: b('有風險的操作太容易發生：一個按鈕就能改設定，或讓 AI agent 助理自己回客人。', 'Risky actions were too easy: one button could change settings or let the AI assistant reply to guests on its own.'), causeBy: 'me',
          steps: [
            step('ai', '拿掉容易誤按的切換鈕；開或關 AI agent 助理的自動回覆，都要再確認一次', 'Removed the switch that was easy to hit by accident, and required a second confirmation to turn the AI assistant’s auto-reply on or off'),
            step('code', '送出前提醒：客人如果傳了新訊息，先提示顧問', 'Reminder before sending: flags any new guest message to the advisor'),
          ],
          result: b('三項保護都加進試用版。', 'All three safeguards went into the trial version.') }),
        { t: 'figure', src: ['img/case7/new-message.webp'], alt: b('送出舊建議時跳出「客人又傳了新訊息」，可選先看新訊息或照樣送出', 'Sending an old draft triggers "the guest sent a new message," with options to read it first or send anyway'), caption: shot('送出前提醒客人又傳了新訊息，顧問可以先看再決定 · 假資料，測試帳號名稱已遮蔽', 'a reminder before sending that the guest wrote again, so the advisor can look first · fake data; test account name hidden') },
        task({ no: '5-4', rtype: 'decision', kind: K.rules, title: b('追問規則從哪裡來', 'Asking where a rule came from'),
          gist: b('修正 Claude Code 自己加的規則，消除考題之間的矛盾。', 'Corrected a rule Claude Code had added on its own, resolving the contradictions between tests.'),
          who: ['me'],
          problem: b('考題裡有一題規定「全部都要交給顧問」，和其他題互相矛盾。', 'One test said “always hand off to an advisor,” contradicting other tests.'),
          quote: b('「這是哪裡的規則？誰創建？」', '“Where did this rule come from? Who created it?”'),
          cause: b('這條規則是 Claude Code 出考題時自己加的，公司從來沒定過。', 'Claude Code had added this rule itself while writing the tests; the company never set it.'), causeBy: 'ai',
          steps: [
            step('me', '逐題決定：合作酒店數怎麼說、四人以上交給顧問、誰可以代訂', 'Decided each one: how to describe the number of partner hotels, handing groups of four or more to an advisor, and who may book for others'),
            step('me', '把及格標準改成「不編造內容就算通過」', 'Changed the pass bar to “passes if nothing is made up”'),
          ],
          result: b('考題不再同時獎勵兩個互相矛盾的答案。附註：同一輪也調整了及格標準，所以 39 題的答對數從 28 升到 33，不能單獨當成進步。', 'The tests no longer reward two contradictory answers. Note: the pass bar changed in the same round, so the rise from 28 to 33 of 39 shouldn’t be read as improvement on its own.') }),
        ]),
      ],
    },
    {
      id: 'yardstick', caps: ['pm', 'ui'], tags: ['PM', 'UI / UX'], toc: b('6 真實情境與 UX', '6 Real scenarios and UX'),
      title: b('「通過」不等於好', '“Passing” didn’t mean good'),
      blocks: [
        task({ no: '6-1', rtype: 'test', kind: K.flow, title: b('用真實客人的問題考，找出找不到出處和冗長的原因', 'Testing with real guest questions to find out why replies had unsourced content and ran long'),
          gist: b('含找不到出處內容的回覆從 58% 降到 0%，回覆從 65 字縮短到 34 字。', 'Replies with unsourced content fell from 58% to 0%, and median length from 65 to 34 characters.'),
          who: ['guest', 'advisor'],
          problem: b('Claude Code 寫的測試題目顯示合格，但實際試用仍出現問題。改用真實客人的問題考：單題測驗中，AI agent 助理回答的 192 題有 53% 寫了找不到出處的內容；多輪對話測驗中，58% 的回覆含找不到出處的內容。AI agent 助理的回覆平均 90 字，顧問只要 51 字。', 'Tests written by Claude Code said “pass,” yet trying it out still showed problems. With real guest questions, 53% of the AI assistant’s answers to 192 questions in the single-question test contained unsourced content, and so did 58% of replies in the multi-turn test. The AI assistant’s replies averaged 90 Chinese characters, compared with 51 for advisors.'),
          quote: b('「你說通過的結果都不同？為什麼會這樣？」', '“You said these passed, so why are the results different?”'),
          cause: b('一遇到要交給顧問的事，AI agent 助理就整段停住；沒把握時又自己補上找不到出處的內容，回覆因此又長又不可靠。', 'Once something needed an advisor, the AI assistant stopped entirely; when unsure, it filled gaps with unsourced content, so replies ran long and were unreliable.'), causeBy: 'ai',
          steps: [
            step('me', '先定好 8 條資料使用規則，才用真實對話', 'Set 8 data-use rules before touching real chats'),
            step('code', '用本機程式遮掉 LINE 客服 1,330 個聊天室的個資（抽查修正三輪），做成單題 300 題、多輪對話 40 段的考題', 'Masked personal data in 1,330 LINE support chat rooms with a local script (three rounds of spot-check fixes), producing 300 single questions and 40 multi-turn conversations'),
            step('me', '定原則：AI agent 助理能回答的就回答，要交給顧問的另外記下來', 'Set the principle: the AI assistant answers what it can, and anything for an advisor is logged separately'),
            step('code', '每段對話都有一張「待顧問處理」清單', 'Each conversation gets an advisor to-do list'),
            step('agent', '回覆盡量 60 字內，特殊情況才放寬到 120 字；沒把握的話，改成「確認後回覆您」', 'Keeps replies within 60 characters, stretching to 120 only when needed; when unsure, says “we’ll confirm and get back to you”'),
          ],
          metrics: [
            { label: b('送出的回覆裡，含找不到出處內容的比例（多輪對話，兩輪測驗）', 'Share of replies with unsourced content (multi-turn test, two rounds)'), before: '58%', after: '0%' },
            { label: b('一則回覆通常幾個字？', 'What was the median reply length?'), before: '65', after: '34', unit: b('字', 'characters') },
          ],
          result: b('在真實客人的多輪對話裡，仍有重複追問和漏答客人的問題，成了下一階段改整體做法的原因。', 'In multi-turn tests built on real guest conversations, repeat questions and missed questions remained, which is why the next stage changed the overall design.') }),
        { t: 'figure', src: ['img/case7/handoff-list.webp'], alt: b('右邊的「待顧問處理（2）」清單；AI agent 助理先算出感恩節是哪天，再確認要住幾晚', 'The “advisor to-do (2)” list on the right; the AI assistant works out the Thanksgiving date, then confirms the number of nights'), caption: shot('待顧問處理清單 · AI 能答的先答，要顧問處理的記成待辦 · 假資料', 'advisor to-do list · the AI assistant answers what it can and logs the rest · fake data') },
        { t: 'figure', src: ['img/case7/replay-viewer.webp'], alt: b('測驗結果頁：左邊是每一次測驗，右邊一句一句顯示 AI agent 助理的回覆和檢查結果', 'Test results page: each test run on the left, every reply from the AI assistant and its checks on the right'), caption: shot('測驗結果頁 · 每次重考都能一句一句檢查', 'test results page · every rerun can be checked reply by reply') },
        task({ no: '6-2', rtype: 'delivery', kind: K.ui, title: b('顧問會誤以為提醒文字會一起送出', 'Advisors might think the reminders get sent too'),
          gist: b('回覆框只放會傳給客人的字，提醒移到上方的提醒列。', 'The reply box holds only what the guest sees; reminders moved to a bar above.'),
          who: ['advisor'], raised: true,
          problem: b('試用的真人顧問反映：資料出處和提醒寫在回覆框裡，看起來像是會一起傳給客人。', 'A human advisor trying it out pointed out that sources and reminders sat inside the reply box, so they looked like part of the message.'),
          quote: b('「顧問會以為選草稿後送出會連帶一起送出。」', '“Advisors will think these get sent along with the draft they pick.”'), quoteBy: 'advisor', quoteLabel: b('真人顧問', 'Human advisor'),
          cause: b('提醒和要送出的文字放在同一個框裡，分不出哪些會傳給客人。', 'Reminders and outgoing text shared one box, so there was no telling what the guest would see.'), causeBy: 'advisor',
          steps: [
            step('ai', '做出兩種擺法', 'Mocked up two layouts'),
            step('me', '選定：回覆框只放會傳給客人的字', 'Chose: the reply box holds only what the guest will see'),
            step('ai', '提醒移到回覆框上方的提醒列，並把「85%」把握度換成直接列出資料出處', 'Moved reminders to a bar above the reply box and replaced the “85%” confidence score with the actual sources'),
          ],
          result: b('會送出的文字和提醒分開放，避免顧問誤會。', 'What gets sent and what’s a reminder now sit apart, so advisors aren’t misled.') }),
        { t: 'figure', src: ['img/case7/member-check.webp'], alt: b('工作台：會員號碼只有 5 碼，上方提醒顧問確認，建議回覆已請客人再確認一次', 'Workbench: the member number has only 5 digits; a reminder above, and the reply asks the guest to double-check'), caption: shot('提醒列和回覆框分開 · 號碼格式不對時，建議回覆請客人再確認 · 假資料', 'reminders kept apart from the reply box · when a number looks wrong, the reply asks the guest to check · fake data') },
        more('讓回覆符合自然對話習慣', 'making replies sound natural', [
        task({ no: '6-3', rtype: 'delivery', kind: K.flow, title: b('找出回覆不符合自然對話習慣的原因', 'Finding why replies didn’t sound like natural conversation'),
          gist: b('不再複述個資，號碼格式不對時改成請客人再確認。', 'No more repeating personal data; a wrong-looking number now prompts a polite check.'),
          who: ['guest'],
          problem: b('AI agent 助理把客人的會員號碼照抄一遍；客人更正後，又把整段話重講一次，不符合自然對話的習慣。', 'The AI assistant repeated the guest’s member number back, then repeated the whole message after the guest corrected it, unlike how people naturally message.'),
          quote: b('「為什麼會有這樣反人類、反一般通訊對話習慣的做法？」', '“Why does it behave so unlike how people actually message?”'),
          cause: b('給 AI agent 助理的指示要它複述客人說過的細節，而且每句話都被當成新問題。', 'The AI assistant’s instructions told it to repeat the guest’s details, and every message was treated as a new question.'), causeBy: 'ai',
          steps: [
            step('me', '要求先列出背後的原因，不急著一個一個補', 'Asked for the underlying causes before patching anything'),
            step('agent', '改成不複述個資，先判斷客人這句話是在問、在補充，還是在道謝，並加上簡單的「收到了」回應', 'No longer repeats personal data; first works out whether the guest is asking something, adding information, or saying thanks; and gives a simple “got it” response'),
          ],
          result: b('客人更正後，AI agent 助理只簡短回應「收到」，不再把整段話重講一次。', 'After a correction, the AI assistant simply acknowledges it instead of repeating the whole message.') }),
        { t: 'chat', caption: b('示意對話 · 號碼與內容都是假資料，不是原始對話', 'Illustrative chat · numbers and content are fake, not an original conversation'),
          before: [
            ['guest', b('我的會員號碼是 12345。', 'My member number is 12345.')],
            ['ai', b('您好，已收到您的會員號碼 12345。請問會員號碼 12345 是否正確？', 'Hello, we’ve received your member number 12345. Is member number 12345 correct?')],
            ['guest', b('打錯了，是 123456。', 'Typo, it’s 123456.')],
            ['ai', b('您好，已收到您的會員號碼 123456。請問會員號碼 123456 是否正確？', 'Hello, we’ve received your member number 123456. Is member number 123456 correct?')],
          ],
          after: [
            ['guest', b('我的會員號碼是 12345。', 'My member number is 12345.')],
            ['ai', b('這組號碼看起來少了一碼，麻煩您再確認一次。', 'That number looks a digit short. Could you check it again?')],
            ['guest', b('打錯了，是 123456。', 'Typo, it’s 123456.')],
            ['ai', b('收到，謝謝您！', 'Got it, thank you!')],
          ] },
        ]),
      ],
    },
    {
      id: 'first-principles', caps: ['pm', 'fe'], tags: ['PM', 'FE'], toc: b('7 第一性原理', '7 First principles'),
      title: b('第一性原理：回好一則訊息，到底需要什麼', 'First principles: what does it take to answer one message well?'),
      blocks: [
        { t: 'h3', text: b('三個基本要素', 'Three basic needs') },
        { t: 'table', head: [b('基本要素', 'What it needs'), b('第 3 版改版前', 'Version 3, before the redesign'), b('新做法', 'New design')], rows: [
        [b('看得到完整對話', 'The whole conversation'), b('AI agent 助理每次只看到切開的一小段', 'The AI assistant saw only a cut-out slice each time'), b('AI agent 助理看完整段對話再回覆', 'The AI assistant reads the whole conversation before replying')],
        [b('有事實、能自己查', 'Facts it can look up'), b('缺資料也缺查詢工具，只好用規則擋', 'Missing facts and tools, so rules filled the gaps'), b('AI agent 助理可以自己查價格、酒店資料和會員規則', 'The AI assistant can look up prices, hotel details, and membership rules itself')],
        [b('在對的地方把關', 'Checks in the right place'), b('每一步都設關卡，出錯就再加一條', 'Checks at every step, plus a new rule after each mistake'), b('只在送出前檢查一次', 'One check, right before sending')],
        ], note: b('依 2026 年 11 月 26 日的架構檢討整理。這裡的「查詢」指即時資料，例如價格、酒店資料和會員規則；客人常問的政策類問題（例如禮遇能不能疊加）屬於知識，要另外整理，見第 9 階段。', 'From the design review on November 26, 2026. “Look up” here means live data such as prices, hotel details, and membership rules; common policy questions (such as whether perks stack) are knowledge, handled separately in stage 9.') },
        { t: 'diagram', kind: 'replyflow', caption: b('示意圖 · 第 3 版改版前和新做法的運作方式', 'Diagram · how version 3 worked before and after the redesign') },
        task({ no: '7-1', rtype: 'test', kind: K.architecture, title: b('用第一性原理拆回基本問題，再用比較測驗驗證', 'Back to first principles, then a side-by-side test to check'),
          gist: b('同樣 15 段對話，新做法評分從 12.6 升到 17.4（滿分 20）。', 'On the same 15 conversations, the new design scored 17.4 versus 12.6 (out of 20).'),
          who: ['me'],
          problem: b('改了很多輪，品質還是卡住：到底是哪些流程限制了 AI agent 助理的回覆品質？', 'After many rounds of changes, quality was still stuck: which steps were holding the AI assistant’s replies back?'),
          quote: b('「是什麼限制了 AI 顧問的產出？為什麼還要經過這些節點？」', '“What is limiting the AI assistant’s output? Why does it still need to go through all these steps?”'),
          cause: b('用第一性原理拆回基本問題「顧問要回好一則訊息，需要什麼」後發現：AI agent 助理每次只看到一小段對話、缺資料也缺查詢工具，只能一直加規則撐著（見上表）。', 'Going back to first principles and asking what it takes to answer one message well showed that the AI assistant saw only a slice of the conversation and lacked facts and lookup tools, so it leaned on ever more rules (see the table above).'), causeBy: 'me',
          steps: [
            step('me', '設計比較：改版前的做法 vs. 讓 AI agent 助理改用較強的 AI 模型、看完整段對話，並可以自己查價格和酒店資料', 'Designed a comparison: the version before the redesign vs. the AI assistant on a stronger AI model that reads the whole conversation and can look up prices and hotels itself'),
            step('ai', '再加一組同樣做法、換成較便宜的 AI 模型，三組都用同樣 15 段對話考', 'Added a third group with the same design on a cheaper AI model, and tested all three on the same 15 conversations'),
            step('codex', '不告訴它是哪一組，請它評分', 'Scored them without knowing which was which'),
            step('ai', '第一次新做法反而變差，查出是送出前的檢查連「謝謝」都改掉，修好後重考', 'The new design did worse at first because the final check was rewriting even simple thank-yous. Fixed it and retested'),
          ],
          metrics: [
            { label: b('換成更難的 15 段對話，又發現重複追問：幾次？（改版前 → 新做法）', 'A harder 15-conversation test found repeated questions again: how many? (before → new design)'), before: '9', after: '3', unit: b('次', 'times') },
            { label: b('評分（改版前 → 新做法；滿分 20，看回覆能不能直接送出等面向）', 'Score (before → new design; out of 20, covering whether a reply can be sent as-is and more)'), before: '12.6', after: '17.4', unit: b('分', 'points') },
          ],
          result: b('較便宜的 AI 用新做法也有 15.9 分，勝過改版前的做法，顯示做法值得優先改善。', 'Even on the cheaper AI model, the new design scored 15.9, beating the version before the redesign, which suggests the design is the thing to improve first.') }),
        { t: 'diagram', kind: 'scores', caption: b('同樣 15 段對話的評分（滿分 20） · 由另一個 AI 在不知道是哪一組的情況下評分，標準由它事先訂好', 'Scores on the same 15 conversations (out of 20) · scored blind by another AI using criteria it set in advance') },
        { t: 'figure', src: ['img/case7/side-by-side.webp'], alt: b('並排比較：改版前的做法、較強的 AI、較便宜的 AI，對同一句話的回覆', 'Side by side: the version before the redesign, the stronger AI model, and the cheaper AI model answering the same message'), caption: shot('三組並排比較，有問題的格子標紅', 'three groups side by side, problems in red') },
        { t: 'callout', title: b('這些數字的限制', 'Limits of these numbers'), text: b('只有 15 段、91 句對話，評分者也是 AI；同樣的回覆評兩次會有落差，所以只看同一次評分裡的差距。這些測驗都在我的電腦上進行，不代表正式上線後的成效。', 'Only 15 conversations and 91 messages, scored by an AI; repeat scoring shifts a little, so only gaps within one round count. All tests ran on my own computer and don’t reflect live results.') },
        more('「找不到出處」不等於「錯誤」', '“no source” is not the same as “wrong”', [
        task({ no: '7-2', rtype: 'decision', kind: K.testing, title: b('「找不到出處」不等於「錯誤」', '“No source” is not the same as “wrong”'),
          gist: b('之後每次檢查都分成三種：找不到出處、查證是對的、查證是錯的。', 'Every later review uses three labels: no source, verified correct, verified wrong.'),
          who: ['me'],
          problem: b('檢查初版 AI agent 助理時，Claude Code 把找不到出處的回答，直接說成是錯的。但找不到來源，足以判定回答錯誤嗎？', 'Reviewing the first AI assistant, Claude Code called any unsourced answer wrong. But is a missing source enough to call an answer wrong?'),
          quote: b('「你怎麼知道他是亂編？」', '“How do you know it’s made up?”'),
          cause: b('把「找不到出處」直接當成「錯誤」，沒有先查證。', 'It treated “no source” as “wrong” without checking.'), causeBy: 'me',
          steps: [
            step('ai', '查證後，更正說法', 'Checked and corrected itself'),
            step('me', '分成三種：找不到出處、查證是對的、查證是錯的', 'Set three labels: no source, verified correct, verified wrong'),
            step('me', 'Codex 的結果另外存放，保留原始內容', 'Kept Codex’s results separate and unedited'),
          ],
          result: b('不會再把查不到資料的回答直接判成錯誤，數字也比較可信。', 'Answers that lack a source are no longer marked wrong by default, so the figures are more trustworthy.') }),
        ]),
      ],
    },
    {
      id: 'data', caps: ['pm'], tags: ['PM'], toc: b('8 真實資料與個資', '8 Data and privacy'),
      title: b('讓真實對話可以安全地拿來用', 'Masking real conversations so they can be analyzed'),
      blocks: [
        task({ no: '8-1', rtype: 'delivery', kind: K.privacy, title: b('建立兼顧個資保護與資料品質的處理流程', 'A process that protects personal data and preserves data quality'),
          gist: b('2,730 段官網聊天對話完成去識別化，可供分析；4 段沒把握的另外隔離。', '2,730 website chats with personal data masked and checked, ready for analysis; 4 we weren’t sure about were set aside.'),
          who: ['guest'],
          problem: b('這一批是官網聊天的 2,734 段客服對話（和第 6 階段的 LINE 對話是不同的資料），裡面有很多個資；用固定規則遮，連酒店品牌、地名都被當成人名遮掉。', 'This batch contained 2,734 website support chats (a different set from the LINE chats in stage 6), full of personal data; fixed rules hid hotel brands and place names as if they were people.'),
          quote: b('「你讀內容，好好的處理，機械式的還是會有問題。」', '“Read the content and handle it properly; anything mechanical will still go wrong.”'), quoteIn: 'cause',
          cause: b('固定規則只看字的格式，分不出人名、品牌和地名。', 'Fixed rules only look at the shape of text, so they can’t tell names from brands and places.'), causeBy: 'me',
          steps: [
            step('code', '原始對話只放在本機的加密檔，照事先和公司定好的資料使用規則處理', 'Kept the original chats in an encrypted file on my computer, following data rules agreed with the company'),
            step('ai', '先標好 50 段當標準答案（沒把握的地方問我）；再依事先定好的規則，由公司方案的雲端 AI 協助分 16 批逐段檢查，列出要修正的地方', 'Annotated 50 chats as an answer key, asking me when unsure; then, under the agreed rules, a cloud AI service on the company’s plan helped check every chat in 16 batches and list corrections'),
            step('me', '抽查後才放行', 'Spot-checked before approving'),
          ],
          metrics: [
            { label: b('50 段標準答案中，該遮的個資遮到多少？', 'In the 50-chat answer key, how much of the personal data was hidden?'), after: '100%' },
            { label: b('處理完成、可以使用的對話有幾段？', 'How many chats were ready to use?'), after: '2,730', unit: b('段', 'chats') },
          ],
          result: b('第二次抽查通過；4 段沒把握的對話另外隔離，不拿來用。之後的分析只用遮好個資的版本，顧問的服務品質也只看整體，不針對個人。', 'The second spot check passed; 4 uncertain chats were set aside and not used. All later analysis used only the masked version, and advisors’ service quality is viewed as a whole, never person by person.') }),
        { t: 'diagram', kind: 'privacy', caption: b('示意圖 · 官網聊天對話的個資處理流程', 'Diagram · how personal data in website chats was handled') },
      ],
    },
    // 【待核】階段 9 的數字目前對到 2026-12-01 工作日誌，原始文件在公司電腦，發布前要對回原檔：
    //   9-1：重新分類 100 段一致 87%、199 條中完整涵蓋 43 條、知識卡草稿 121 張（合併前另有 8 大類 27 小類、365 條候選、查證 117／18／230）
    //   9-1：6 個主題、需業務定答案的例子（禮遇能否疊加、通關預約截止有四種說法）
    //   9-2：分類一致 93%、酒店／城市／人數約 50%（日誌：酒店 46%、城市 48%、成人數 56%）
    //   原檔：research/intercom/analysis/客人問題分佈報告-2026-11-30.md、FAQ候選-待Kerry確認-2026-12-01.md、
    //         research/intercom/kb-draft-2026-12-01/、開發計劃/核心欄位試抽報告-v1-2026-12-01.md
    {
      id: 'knowledge', caps: ['pm'], tags: ['PM'], toc: b('9 找出知識缺口', '9 Knowledge gaps'),
      title: b('從真實客人需求找出 AI agent 助理的知識缺口', 'Finding the AI assistant’s knowledge gaps from real guest needs'),
      blocks: [
        task({ no: '9-1', rtype: 'delivery', kind: K.data, title: b('建立待審核的 AI agent 助理知識', 'Building knowledge for the AI assistant, pending review'),
          gist: b('整理出 121 張知識卡草稿，業務負責人確認前不給 AI agent 助理使用。', 'Drafted 121 knowledge cards; the AI assistant won’t use them until the business lead approves them.'),
          who: ['guest', 'advisor'],
          problem: b('不知道客人最常問什麼，也不知道 AI agent 助理手上有沒有答案；不同時期，顧問給客人的說法也不一樣。', 'We didn’t know what guests asked most or whether the AI assistant had the answers, and advisors had told guests different things over time.'),
          quote: b('「幾千段對話只整理出這麼少的知識嗎？」', '“Thousands of conversations, and this is all the knowledge we got?”'), quoteIn: 'cause',
          cause: b('分類後發現：客人常問的事集中在 6 個主題（禮遇、促銷、兒童與加人、方案與會籍、平台與付款、其他服務），其中一半以上 AI agent 助理手上沒有資料。有些答案前後說法不一，例如會籍禮遇能不能疊加、機場通關預約的截止時間有四種說法，需要由人決定。', 'Sorting showed common questions clustered in 6 topics (perks, promotions, children and extra guests, plans and membership, platform and payment, other services), and the AI assistant had no material for over half of them. Some answers conflicted: advisors had said different things about whether membership perks stack, and gave four different deadlines for booking airport fast track. These needed a person to decide.'), causeBy: 'ai',
          steps: [
            step('ai', '讀 200 段訂出分類、把全部對話分類，另外重新分類 100 段比對；再整理出 365 個常見問題，一條條對照官網和團隊問答', 'Set categories from 200 chats, sorted them all, and re-sorted 100 to compare; then pulled out 365 common questions and checked each against the website and team Q&A'),
            step('codex', '獨立整理一份知識', 'Built its own knowledge draft independently'),
            step('ai', '合併兩份，每張知識卡標出答案的根據', 'Merged both and marked the basis of each answer'),
            step('me', '決定：業務負責人確認之前，不給 AI agent 助理使用；說法不一的答案列成清單，交給業務負責人決定', 'Decided: nothing goes to the AI assistant until the business lead approves it, and conflicting answers are listed for the business lead to decide'),
          ],
          metrics: [
            { label: b('重新分類 100 段，結果一樣的比例是多少？', 'Re-sorting 100 chats, what share matched?'), after: '87%' },
            { label: b('199 條客人常問的問題裡，AI agent 助理現有資料能完整回答幾條？', 'Of 199 common guest questions, how many can the AI assistant fully answer today?'), after: '43', unit: b('條', 'answerable') },
            { label: b('整理出幾張知識卡草稿？', 'How many draft knowledge cards?'), after: '121', unit: b('張', 'cards') },
          ],
          result: b('每張知識卡都標出答案的根據，業務負責人可以一張張確認，不必回頭翻對話。', 'Every card notes the basis of its answer, so the business lead can approve them one by one without digging through chats.') }),
        more('讓對話紀錄可以重複使用', 'making conversation records reusable', [
        task({ no: '9-2', rtype: 'finding', kind: K.data, title: b('對話資料缺乏可重複使用的結構', 'Conversation data had no reusable structure'),
          gist: b('以「客人的一個需求」為單位記錄，分類一致 93%，酒店等細項的填寫說明要再寫清楚。', 'Records built around one guest request: the two AIs agreed on category 93% of the time, but the instructions for details such as the hotel need to be clearer.'),
          who: ['me'],
          problem: b('每次分析都要從頭讀對話，資料沒辦法重複使用。', 'Every analysis started from scratch, and the data couldn’t be reused.'),
          cause: b('對話紀錄沒有固定的格式，每次都得重讀。', 'The records had no fixed structure, so they had to be reread every time.'), causeBy: 'me',
          steps: [
            step('me', '換幾個角度，修正資料要怎麼存', 'Revised how the data is stored, from several angles'),
            step('ai', '以「客人的一個需求」為單位，訂出每筆資料要記哪些項目，並整理 50 段對話', 'Made one guest request the unit, set what each record captures, and filled in 50 chats'),
            step('codex', '另外獨立整理同樣 50 段', 'Filled in the same 50 independently'),
          ],
          metrics: [
            { label: b('兩個 AI 分類一樣的比例？', 'How often did the two AIs agree on category?'), after: '93%' },
            { label: b('酒店、城市、人數填得一樣的比例？', 'How often did they agree on hotel, city, and party size?'), after: '≈50%' },
          ],
          result: b('驗證範圍是 50 段對話。分類大致一致；酒店、城市、人數對不起來，主要是填寫說明沒寫清楚（例如酒店要不要沿用前面提過的），下一版先修說明再測。', 'Checked on 50 chats. The two AIs mostly agreed on categories but not on hotel, city, and party size, mainly because the instructions were unclear (for example, whether a hotel mentioned earlier carries over). The next version will clarify the instructions before retesting.') }),
        ]),
      ],
    },
    {
      id: 'outcome', caps: ['pm', 'ui', 'fe'], tags: ['Outcome'], toc: b('成果與反思', 'Outcome'),
      title: b('目前證明了什麼', 'What this has shown so far'),
      blocks: [
        { t: 'stats', items: [
          ['58%→0%', b('回覆含找不到出處的內容', 'of replies with unsourced content')],
          ['14→0', b('AI agent 助理重問客人說過的事', 'repeat questions about things the guest had already said')],
          ['~78%', b('相近品質下的成本降幅', 'lower cost at similar quality')],
          ['3 天', b('做出可扮演客人測試的模擬 LINE 和工作台', 'to build a LINE simulator and an advisor workbench for role-play testing')],
        ] },
        { t: 'h3', text: b('已經證明', 'Shown') },
        { t: 'list', items: [
          b('原型：可以接上 LINE 測試帳號收發訊息；AI agent 助理沒把握時會交給顧問，不會自己回客人。', 'Prototype: it sends and receives messages on a LINE test account, and the AI assistant hands off to an advisor when unsure instead of replying on its own.'),
          b('測驗結果：送出的回覆不再含找不到出處的內容；固定考題中不再重問客人說過的事，更難的測驗中重複追問從 9 次降到 3 次。', 'Test results: in the test rounds, replies no longer contained unsourced content. The fixed test set showed no more repeat questions, and in a harder test they fell from 9 to 3.'),
          b('測驗結果：較便宜的 AI 用新做法，也勝過第 3 版改版前的做法，顯示做法值得優先改善。', 'Test results: even on a cheaper AI model, the new design beat version 3 as it was before the redesign, which suggests the design is what to improve first.'),
          b('測驗方法：有一套可以重做的測驗，之後每次修改都能比較。', 'Test method: there’s now a repeatable test, so results can be compared before and after each change.'),
          b('知識：找出 AI agent 助理的知識缺口，客人常問的事，一半以上它手上還沒有資料。', 'Knowledge: the AI assistant’s knowledge gaps have been mapped. It still lacks the information to answer over half of what guests commonly ask.'),
        ] },
        { t: 'h3', text: b('還沒證明', 'Not yet shown') },
        { t: 'list', items: [
          b('顧問實際用在工作上，回覆是不是更快、改稿是不是更少。', 'Whether advisors reply faster and edit less in real work.'),
          b('正式上線後的安全與穩定。', 'Safety and stability once it goes live.'),
          b('知識卡經業務確認、接進 AI agent 助理之後的效果。', 'The effect of the knowledge cards once the business lead approves them and the AI assistant uses them.'),
        ] },
        { t: 'h3', text: b('下一步', 'Next') },
        { t: 'list', items: [
          b('請顧問用真實案件試用，量測回覆時間和改稿幅度，和沒有 AI agent 助理時比較。', 'Have advisors try it on real cases, measuring reply time and how much they edit, compared with working without the AI assistant.'),
          b('業務負責人確認知識卡後，再接進 AI agent 助理。', 'Give the knowledge cards to the AI assistant only after the business lead approves them.'),
          b('經過工程與資安審查，才考慮正式上線。', 'Consider going live only after engineering and security review.'),
        ] },
        { t: 'h3', text: b('下次會怎麼做', 'What I’d do next time') },
        { t: 'list', ordered: true, items: [
          b('真實客人的考題要更早準備：Claude Code 自己出的題目說「通過」，實際用卻不對。固定考題之外，真實客人的考題也應該在寫第一行程式前就準備好。', 'Prepare tests from real guest questions earlier. Tests Claude Code wrote itself said “pass,” but trying it out said otherwise. Alongside the fixed tests, tests built from real guest questions belong before the first line of code.'),
          b('一次只改一件事：有一次同時改了兩件事，把「挑錯回覆」誤以為是「找不到資料」。', 'Change one thing at a time. Changing two things at once made a “picked the wrong reply” problem look like “couldn’t find the data.”'),
          b('規則要有來源，也不能取代判斷：規則能防止出錯，但疊太多，AI agent 助理就只會照表填寫；說它錯之前，也要先查證。', 'Rules need a source and can’t replace judgment. They prevent mistakes, but stacked too high they turn the AI assistant into a form-filler. And check before calling anything wrong.'),
          b('有 AI 寫程式之後，產品設計最重要的是判斷：做得快，做錯也快。要一直追問規則從哪來、測驗公不公平、數字對不對得上、畫面會不會讓人太相信 AI。', 'Once AI writes the code, judgment matters most: you build fast and go wrong fast. Keep asking where a rule came from, whether a test is fair, whether numbers check out, and whether the screen makes people trust AI too much.'),
        ] },
      ],
    },
  ],
};
