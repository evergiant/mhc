const cases = [
 {
  "zh": {
   "title": "海外健檢與就醫",
   "demand": "海外客戶希望到臺灣、日本等地健檢或就醫。",
   "supply": "當地醫療機構可說明接診條件與語言支援。",
   "task": "我們正在規劃跨境協調服務。行前先向院方確認接待人數、所需文件與口譯安排，再釐清到院當天的聯絡窗口，以及返國後取得報告的方式。是否接診由院方決定。",
   "next": "希望前往的地區、預計日期、語言需求",
   "needExample": "我們想趁海外同事來臺出差時安排團體健檢，能否引介可在同一天接待十人並提供英文報告的院所？",
   "offerExample": "我們是日本的健檢中心，可提供中文接待與英文報告，希望認識有意安排員工赴日健檢的海外企業。",
   "offerNext": "院所所在地、可接待人數、支援語言"
  },
  "en": {
   "title": "Care abroad",
   "demand": "International clients seek health checks or medical care in Taiwan, Japan or elsewhere.",
   "supply": "Local providers can explain their intake criteria and language support.",
   "task": "We are developing a coordination service for international visits. We plan to check group size, documents and interpreting needs with the provider, identify a contact for the day and clarify how visitors can receive reports after returning home. The provider decides whether to accept each request.",
   "next": "Preferred destination, dates and language needs",
   "needExample": "Could you introduce us to a clinic in Taiwan that could see ten of our visiting colleagues on the same day for health checks and issue reports in English?",
   "offerExample": "Our screening centre in Japan offers reception in Chinese and reports in English, and we would like to meet overseas employers considering staff health checks in Japan.",
   "offerNext": "Location, group capacity and languages supported"
  },
  "ja": {
   "title": "海外での健診・受診",
   "demand": "海外のお客様が台湾や日本などでの健診・受診を希望しています。",
   "supply": "現地の医療機関が受け入れ条件や対応言語を案内できます。",
   "task": "海外での健診・受診を支援するサービスを企画中です。渡航前に受け入れ人数、必要書類、通訳の手配を医療機関に確認し、当日の連絡先や帰国後の報告書の受け取り方を整理します。受け入れの可否は医療機関が判断します。",
   "next": "希望地域、希望日、必要な言語対応",
   "needExample": "海外拠点の社員が台湾に出張する際に、10人が同じ日に健診を受けられ、英文の結果報告書を発行できる施設をご紹介いただけますか。",
   "offerExample": "当センターは日本で中国語の受付と英文の健診結果報告書の発行に対応しており、日本での社員健診を検討する海外企業との交流を希望しています。",
   "offerNext": "施設の所在地、受け入れ可能な人数、対応言語"
  },
  "cn": {
   "title": "海外健检与就医",
   "demand": "海外客户希望到台湾、日本等地健检或就医。",
   "supply": "当地医疗机构可说明接诊条件与语言支援。",
   "task": "我们正在规划跨境协调服务。行前先向院方确认接待人数、所需文件与口译安排，再厘清到院当天的联络窗口，以及返国后取得报告的方式。是否接诊由院方决定。",
   "next": "希望前往的地区、预计日期、语言需求",
   "needExample": "我们想趁海外同事来台出差时安排团体健检，能否引介可在同一天接待十人并提供英文报告的院所？",
   "offerExample": "我们是日本的健检中心，可提供中文接待与英文报告，希望认识有意安排员工赴日健检的海外企业。",
   "offerNext": "院所所在地、可接待人数、支援语言"
  }
 },
 {
  "zh": {
   "title": "智慧健檢中心",
   "demand": "臺灣營運團隊希望引進智慧健檢技術與服務模式。",
   "supply": "海外健檢團隊具備 AI 影像判讀輔助技術與中心營運經驗。",
   "task": "我們正洽談在臺引進智慧健檢中心，協調海外團隊與場地提供方，比對設備配置、空間需求與候選場地條件。",
   "next": "候選場地所在區域、可用面積、設備需求",
   "needExample": "我們正在臺灣評估兩處健檢中心候選場地，想找有海外設點經驗的團隊，一起比較設備配置與受檢動線。",
   "offerExample": "我們在海外開發了輔助影像判讀的 AI 工具，想找臺灣健檢團隊討論如何配合現有設備與工作流程。",
   "offerNext": "可提供的場地或技術、使用條件、希望合作的對象"
  },
  "en": {
   "title": "Smart screening centres",
   "demand": "Operators in Taiwan seek new screening technology and service models.",
   "supply": "Overseas teams bring experience in AI-assisted image analysis and screening centre operations.",
   "task": "We are exploring a screening centre in Taiwan with overseas teams and local property owners. We compare equipment layouts and space requirements with potential sites.",
   "next": "Potential locations, available floor space and equipment needs",
   "needExample": "We are comparing two sites in Taiwan for a screening centre and would like a team with experience opening centres abroad to review equipment layouts and patient flow.",
   "offerExample": "Our team abroad would like to meet screening providers in Taiwan to explore how our AI tool for image interpretation could work with their current equipment and procedures.",
   "offerNext": "Site or technology offered, requirements and preferred partners"
  },
  "ja": {
   "title": "スマート健診センター",
   "demand": "台湾の事業者が海外の健診技術や運営モデルの導入を検討しています。",
   "supply": "海外の健診チームはAIによる読影支援技術と施設運営の経験を持っています。",
   "task": "台湾でのスマート健診センター開設に向けて協議中です。海外チームと物件所有者の間に立ち、機器の配置や必要な面積を候補物件の条件と照らし合わせています。",
   "next": "候補地域、利用可能な面積、必要な機器",
   "needExample": "台湾で健診センターの候補地2か所の機器配置と受診者の動線を比較するため、海外で健診施設を開設した経験のあるチームを探しています。",
   "offerExample": "海外で開発した当社のAI読影支援ツールを既存の機器や業務の流れにどう組み込めるか、台湾の健診チームと相談したいと考えています。",
   "offerNext": "提供できる物件や技術、利用条件、希望する提携先"
  },
  "cn": {
   "title": "智慧健检中心",
   "demand": "台湾运营团队希望引进智慧健检技术与服务模式。",
   "supply": "海外健检团队具备 AI 影像判读辅助技术与中心运营经验。",
   "task": "我们正洽谈在台引进智慧健检中心，协调海外团队与场地提供方，比对设备配置、空间需求与候选场地条件。",
   "next": "候选场地所在区域、可用面积、设备需求",
   "needExample": "我们正在台湾评估两处健检中心候选场地，想找有海外设点经验的团队，一起比较设备配置与受检动线。",
   "offerExample": "我们在海外开发了辅助影像判读的 AI 工具，想找台湾健检团队讨论如何配合现有设备与工作流程。",
   "offerNext": "可提供的场地或技术、使用条件、希望合作的对象"
  }
 },
 {
  "zh": {
   "title": "臺日醫療事業合作",
   "demand": "日本醫療集團計畫在臺灣發展健檢服務，希望找到熟悉當地需求的合作夥伴。",
   "supply": "臺灣醫師與營運團隊能說明在地就診習慣、人力配置及服務流程。",
   "task": "我們先了解日方希望引進哪些服務，再邀請臺灣團隊討論哪些流程可以沿用、哪些需要調整，並釐清雙方在人員培訓與日常營運上的分工。",
   "next": "預計發展的服務、目標地區、希望夥伴負責的工作",
   "needExample": "我們是日本醫療集團，想在臺灣發展健檢服務，希望與熟悉當地門診營運的團隊討論合作方式。",
   "offerExample": "我們在臺灣有健檢中心營運經驗，希望與日本醫療團隊共同規劃雙語接待和報告說明流程。",
   "offerNext": "服務地區、營運經驗、可投入的團隊與資源"
  },
  "en": {
   "title": "Taiwan–Japan partnerships",
   "demand": "Japanese healthcare groups looking to offer screening in Taiwan need partners who understand local demand.",
   "supply": "Physicians and local operators in Taiwan can explain patient expectations, staffing and clinic workflows.",
   "task": "We clarify which services the Japanese group wants to introduce, bring in a team in Taiwan to identify what needs adapting and help both sides agree on training and daily operations.",
   "next": "Planned services, target region and the role of a local partner",
   "needExample": "Our Japanese healthcare group wants to explore screening services in Taiwan. Could you introduce us to a team experienced in running local clinics?",
   "offerExample": "We have run screening centres in Taiwan and would like to work with a Japanese team on bilingual reception and explaining reports to visitors.",
   "offerNext": "Service area, operating experience and available staff"
  },
  "ja": {
   "title": "日台の医療事業連携",
   "demand": "台湾で健診事業を展開したい日本の医療グループが、現地のニーズに詳しい提携先を探しています。",
   "supply": "台湾の医師や運営チームは、現地の受診習慣や人員配置、業務の流れを説明できます。",
   "task": "日本側が導入したいサービスを伺い、台湾側と既存の手順を生かせる点や調整が必要な点を検討します。人材育成と日々の運営についても双方の役割を整理します。",
   "next": "導入したいサービス、対象地域、提携先に期待する役割",
   "needExample": "当グループは台湾での健診事業を検討しています。現地の外来運営に詳しいチームと提携について相談したいです。",
   "offerExample": "台湾で健診センターを運営した経験を生かし、日本の医療チームと二言語での受付や結果説明の流れを考えたいです。",
   "offerNext": "対応地域、運営経験、参加可能なチームと人員"
  },
  "cn": {
   "title": "台日医疗事业合作",
   "demand": "日本医疗集团计划在台湾发展健检服务，希望找到熟悉当地需求的合作伙伴。",
   "supply": "台湾医师与运营团队能说明在地就诊习惯、人力配置及服务流程。",
   "task": "我们先了解日方希望引进哪些服务，再邀请台湾团队讨论哪些流程可以沿用、哪些需要调整，并厘清双方在人员培训与日常运营上的分工。",
   "next": "预计发展的服务、目标地区、希望伙伴负责的工作",
   "needExample": "我们是日本医疗集团，想在台湾发展健检服务，希望与熟悉当地门诊运营的团队讨论合作方式。",
   "offerExample": "我们在台湾有健检中心运营经验，希望与日本医疗团队共同规划双语接待和报告说明流程。",
   "offerNext": "服务地区、运营经验、可投入的团队与资源"
  }
 },
 {
  "zh": {
   "title": "醫師交流與研修",
   "demand": "臺灣醫師希望赴日觀摩健檢流程，與當地醫師討論如何向受檢者說明報告。",
   "supply": "有意接待的醫療機構可提出交流主題、可觀摩的範圍及接待條件。",
   "task": "我們依醫師的專業和學習目標尋找交流對象，協調線上座談或實地參訪的內容、語言與時段。研修內容及接待安排須由院方確認。",
   "next": "專業領域、希望觀摩的主題、可參與的時段",
   "needExample": "我在臺灣負責健檢門診，希望赴日觀摩醫師如何說明健檢報告，能否協助聯繫願意交流的團隊？",
   "offerExample": "我們是日本的健檢團隊，願意透過線上座談分享健檢流程，希望認識對這個主題有興趣的臺灣醫師。",
   "offerNext": "可分享的主題、交流形式、可接待的人數與語言"
  },
  "en": {
   "title": "Physician exchanges",
   "demand": "Physicians in Taiwan would like to observe health screening in Japan and discuss how clinicians explain results.",
   "supply": "Interested host institutions can suggest topics, activities open to observers and conditions for visits.",
   "task": "We look for peers with relevant experience and discuss topics, languages and dates for an online meeting or visit. The host institution must confirm any training and visit arrangements.",
   "next": "Specialty, learning objectives and preferred dates",
   "needExample": "I run a screening clinic in Taiwan. Could you help me find a team in Japan willing to let me observe how physicians explain screening reports?",
   "offerExample": "Our screening team in Japan would like to share our workflow in an online discussion with interested physicians in Taiwan.",
   "offerNext": "Topics, meeting format, group size and languages supported"
  },
  "ja": {
   "title": "医師の交流・研修",
   "demand": "台湾の医師が日本の健診現場を見学し、結果の説明方法について現地の医師と意見交換を希望しています。",
   "supply": "受け入れを検討する医療機関は、交流のテーマや見学できる範囲、受け入れ条件を提示できます。",
   "task": "医師の専門分野や研修目的に合う交流先を探し、オンライン面談や施設見学の内容、言語、日程を調整します。研修内容や受け入れの可否は先方の医療機関が決定します。",
   "next": "専門分野、見学したい業務、参加可能な時期",
   "needExample": "台湾で健診外来を担当しています。日本の医師が健診結果を説明する様子を見学したいので、交流に応じてくださる施設を探しています。",
   "offerExample": "日本の健診チームとして、業務の流れをオンラインで紹介し、関心のある台湾の医師と意見交換を希望しています。",
   "offerNext": "共有できるテーマ、交流形式、受け入れ人数と対応言語"
  },
  "cn": {
   "title": "医师交流与研修",
   "demand": "台湾医师希望赴日观摩健检流程，与当地医师讨论如何向受检者说明报告。",
   "supply": "有意接待的医疗机构可提出交流主题、可观摩的范围及接待条件。",
   "task": "我们依医师的专业和学习目标寻找交流对象，协调在线座谈或实地参访的内容、语言与时段。研修内容及接待安排须由院方确认。",
   "next": "专业领域、希望观摩的主题、可参与的时段",
   "needExample": "我在台湾负责健检门诊，希望赴日观摩医师如何说明健检报告，能否协助联系愿意交流的团队？",
   "offerExample": "我们是日本的健检团队，愿意通过在线座谈分享健检流程，希望认识对这个主题有兴趣的台湾医师。",
   "offerNext": "可分享的主题、交流形式、可接待的人数与语言"
  }
 }
];

const copy = {
 "zh": {
  "title": "EVER MHC｜國際醫療機構合作與個人醫療諮詢 · Ever Giant Trading",
  "summary": "Ever Giant Trading 協助醫療機構與醫師洽談跨國合作，也為個人與家族安排臺灣醫師的初步諮詢，並在客戶同意後協調海外轉介。",
  "fields": "機構合作",
  "project": "合作專題",
  "faq": "常見問題",
  "talk": "聯絡我們",
  "examples": "首次洽詢範例",
  "prepare": "初談前可準備",
  "projectTitle": "在臺灣籌劃智慧健檢中心",
  "projectIntro": "一個場地放得下檢查設備，受檢者和醫護人員也能順利進出嗎？我們正與海外健檢團隊洽談引進智慧健檢服務，把設備需求、現場條件與在地團隊的工作流程放在同一張平面圖上討論。",
  "stage": "目前正洽談合作並評估候選場地，尚未開放預約。",
  "projectAsk": "洽談健檢中心合作",
  "space": "場地方如何評估空間？",
  "spaceText": "場地方可先提供可用面積、平面圖和可勘察時段。從報到、候檢到檢查後諮詢，我們與團隊逐段檢視動線，找出需要調整的區域。",
  "tech": "技術團隊需要哪些設備？",
  "techText": "請海外團隊說明 AI 如何協助醫師判讀影像、需要搭配哪些設備。我們再與在地夥伴確認設備能否進場、安裝空間是否足夠。",
  "teams": "哪些工作由在地團隊承接？",
  "teamText": "從接待、操作設備到說明報告，逐項討論人力需求、訓練與日常營運分工。醫療評估與判斷由醫療團隊負責。",
  "qTravel": "想安排海外同事來臺健檢，可以先談哪些條件？",
  "aTravel": "先提供人數、停留城市、可安排的日期與語言。口譯和書面報告可以分開討論，例如當天需要日語口譯，返國後希望取得英文報告。跨境服務仍在規劃中，實際可接待的時段與報告形式須由院方確認。",
  "qOpinion": "想了解赴日就醫或第二意見，能直接預約嗎？",
  "aOpinion": "可以先預約個人醫療諮詢。由臺灣的醫師了解您的情況後，再判斷是否需要徵詢海外醫師的意見或轉介。預約時不必寄送病歷。是否接診與醫療判斷由接診機構負責。",
  "qTeam": "臺灣醫師想赴日參訪或研修，如何提出需求？",
  "aTeam": "請簡述專業背景、希望觀摩的工作與可參與的時間，例如想了解日本健檢團隊如何分工和說明報告。EVER 可先洽詢合適的交流對象。是否接待、研修內容及日期由院方確認，本頁不受理課程報名。",
  "qBusiness": "日本醫療集團想在臺灣發展，什麼階段可以洽談？",
  "aBusiness": "有初步構想就可以洽談。以健檢中心為例，請先說明希望服務的客群、預計設點的地區，以及想由臺灣夥伴承接的工作。EVER 會依需求尋找合適的醫療與營運團隊，協調雙方討論可行的合作方式。",
  "qPrivacy": "初次洽詢需要提供病歷或身分證件嗎？",
  "aPrivacy": "先說明希望了解的服務、地區、時間與語言即可。請勿透過本頁或洽詢郵件傳送病歷、檢查影像、證件或個人病情。若院方需要進一步資料，請依院方指定的方式提供。",
  "main": "連結全球醫療資源",
  "accent": "服務機構與個人",
  "intro": "我們協助醫療機構與醫師洽談跨國合作，也為個人與家族安排臺灣醫師的初步諮詢，並在您同意後協調海外轉介。",
  "find": "尋找醫療資源",
  "offer": "提供資源與技術",
  "fieldTitle": "醫療供需媒合",
  "hint": "選擇合作領域，了解我們如何協調雙方。",
  "needHint": "了解您能找到哪些合作夥伴。",
  "offerHint": "了解您的專業與技術能回應哪些需求。",
  "demand": "市場需求",
  "supply": "可媒合資源",
  "taskLabel": "商社如何協調",
  "ask": "洽談這項合作",
  "how": "從釐清需求到雙方洽談",
  "step1": "了解需求與條件",
  "step2": "尋找合適的對象",
  "step3": "安排雙方洽談",
  "desc1": "先了解您希望在哪裡接受服務或拓展業務、預計時程，以及想接洽的醫療團隊。",
  "desc2": "依專業領域、語言需求與接待條件，尋找合適的醫療機構、醫師或在地營運夥伴。",
  "desc3": "雙方有意合作後，我們安排交流，協調工作範圍、時間與分工，讓彼此知道下一步由誰負責。",
  "background": "EVER MHC 是 Ever Giant Trading 的醫療健康事業。我們以商社的跨國協調經驗，連結醫療機構、醫師與在地團隊，洽談跨境健檢、智慧健檢中心、臺日醫療合作與醫師交流。我們也為個人與家族安排醫師諮詢，並在客戶同意後協調海外轉介。",
  "company": "查看企業官網的醫療事業介紹",
  "talkTitle": "談談您的需求",
  "direct": "選擇洽詢類型並填寫內容，我們會幫您整理一封郵件。您也可以直接聯繫 Ever Giant Trading。",
  "intent": "合作意向",
  "area": "合作領域",
  "note": "補充說明（選填）",
  "privacy": "請勿填寫病歷、症狀或證件資料。本頁不會自動寄信，請在郵件程式中確認後送出。",
  "inspect": "預覽郵件草稿",
  "email": "開啟郵件草稿",
  "copy": "複製草稿",
  "copied": "草稿已複製，可貼入您的郵件程式。",
  "manual": "請選取上方草稿，手動複製。",
  "home": "企業官網",
  "policy": "隱私權政策",
  "salute": "Ever Giant Trading 團隊您好，",
  "request": "我想了解以下領域的資源與合作方式。",
  "provide": "我們有意提供相關資源，希望洽談市場合作。",
  "details": "希望討論的內容",
  "thanks": "期待與您討論下一步，謝謝。",
  "navPrivate": "個人醫療諮詢",
  "heroPartner": "機構與醫師合作",
  "heroPrivate": "個人醫療諮詢",
  "pTitle": "個人與家族的醫療諮詢",
  "pHint": "考慮到海外健檢或就醫時，先由臺灣的醫師了解您的情況，再決定下一步。",
  "pStep1": "預約諮詢",
  "pDesc1": "填寫預約表單，說明想了解的方向與方便的時段。這個階段不需要提供病歷。",
  "pWho1": "負責：EVER MHC 窗口",
  "pStep2": "臺灣醫師初步諮詢",
  "pDesc2": "由臺灣的執業醫師了解您的情況，說明可以考慮的方向。諮詢的形式與時間由醫師確認。",
  "pWho2": "負責：醫師",
  "pStep3": "多方意見",
  "pDesc3": "醫師認為有需要時，會建議再徵詢其他專科或海外醫師的第二、第三意見，讓您比較不同的做法。",
  "pWho3": "負責：醫師與受邀專家",
  "pStep4": "報價與同意",
  "pDesc4": "我們把建議的後續安排整理成書面報價單，列出各階段的內容與費用。您同意的項目才會進行。",
  "pWho4": "決定：您本人",
  "pStep5": "轉介與行程協調",
  "pDesc5": "經您同意後，我們聯繫接診機構，協調時程、語言與文件。是否接診及如何治療，由接診機構的醫療團隊決定。",
  "pWho5": "負責：EVER MHC 與接診機構",
  "pFee": "諮詢與後續各階段的費用，都會在進行前向您說明。後續安排以書面報價單為準，您同意後才開始。",
  "pBook": "預約個人醫療諮詢",
  "pRoles": "醫師與 EVER MHC 的分工",
  "pRolesText": "醫師負責醫療上的評估與建議。EVER MHC 是商社，負責聯繫與協調，不提供診斷或治療。",
  "docRole": "醫師負責",
  "doc1": "了解您的情況與既有的檢查資料",
  "doc2": "說明可以考慮的方向",
  "doc3": "判斷是否需要其他專科或海外意見",
  "doc4": "建議合適的轉介對象",
  "everRole": "EVER MHC 負責",
  "ever1": "安排諮詢的時間與形式",
  "ever2": "整理各階段的書面報價單",
  "ever3": "聯繫海外接診機構",
  "ever4": "協調語言、文件與行程",
  "docNote": "醫師名單與專長在預約後提供。",
  "pScope": "可以諮詢的方向",
  "pScopeText": "以下是常見的需求。實際的項目、所需天數與費用，由醫師依個人情況建議，並列在報價單上。",
  "s1": "健康檢查",
  "s1t": "在臺灣或海外安排健康檢查，事先確認語言、報告形式與時程。",
  "s2": "第二意見",
  "s2t": "已經有診斷或治療建議，希望再聽其他專科或海外醫師的看法。",
  "s3": "海外就醫評估",
  "s3t": "考慮到海外就醫之前，先了解可行性、所需時間與要準備的資料。",
  "s4": "返國後的銜接",
  "s4t": "在海外檢查或就醫之後，安排報告交接與後續追蹤的窗口。",
  "regionLabel": "可協調的地區",
  "regions": "臺灣、日本、美國。實際的轉介對象依醫師建議與接診機構的條件而定。",
  "pConsent": "每一步都由您決定",
  "c1": "先說明，再進行",
  "c1t": "每個階段的內容與費用，都在開始前向您說明。",
  "c2": "轉介需要您的同意",
  "c2t": "沒有您的同意，我們不會把您的資料交給任何機構，也不會安排後續醫療。",
  "c3": "醫療決定歸醫療團隊",
  "c3t": "診斷、是否接診與治療方式，由醫師和接診機構依專業判斷。",
  "c4": "可以隨時停止",
  "c4t": "您可以在任何階段決定不再繼續。",
  "salonText": "我們正在籌備小型的健康講座與交流活動，邀請醫師分享跨國醫療的觀念與經驗。活動採邀請制，資訊會提供給已預約諮詢的客戶。",
  "salonStage": "活動籌備中，尚未開放報名。",
  "qP1": "個人醫療諮詢要怎麼開始？",
  "aP1": "請在本頁填寫預約表單，說明想了解的方向、所在地區與方便的時段。窗口會與您聯絡，確認諮詢的醫師、形式與時間。",
  "qP2": "諮詢和後續安排如何收費？",
  "aP2": "費用依個人情況與所需的安排而不同，本頁不列價格。諮詢的費用會在確認預約時說明。醫師提出建議後，後續安排會整理成書面報價單，您同意的項目才會進行。",
  "qP3": "諮詢之後一定要到海外就醫嗎？",
  "aP3": "不一定。醫師會先說明可以考慮的方向，包括留在臺灣處理。是否徵詢其他意見、是否轉介到海外，都由您決定。",
  "qP4": "誰決定我接受什麼治療？",
  "aP4": "EVER MHC 是商社，不提供診斷或治療。醫療上的評估由醫師負責；是否接診與治療方式，由接診機構的醫療團隊決定。",
  "kindPartner": "機構合作洽詢",
  "kindPrivate": "個人醫療諮詢預約",
  "fName": "稱呼",
  "fContact": "聯絡方式（電話、Email 或通訊軟體帳號）",
  "fRegion": "所在地區",
  "fNeed": "想諮詢的方向",
  "fMode": "偏好的諮詢方式",
  "fTime": "方便的時段",
  "needs": [
   "健康檢查",
   "第二意見",
   "海外就醫評估",
   "返國後的銜接",
   "其他"
  ],
  "modes": [
   "面談",
   "視訊",
   "皆可"
  ],
  "pNext": "希望了解的主題。請勿填寫病情或檢查結果。",
  "agree": "我了解這是諮詢預約，不是醫療行為，並同意 Ever Giant Trading 以上述資料與我聯絡。",
  "required": "請填寫稱呼和聯絡方式，並勾選同意。",
  "emailP": "以郵件送出預約",
  "pRequest": "我想預約個人醫療諮詢。",
  "disclaimer": "EVER MHC 由 Ever Giant Trading 經營。Ever Giant Trading 是商社，不是醫療機構，不提供診斷或治療。醫療行為由醫師及醫療機構依法執行。"
 },
 "cn": {
  "title": "EVER MHC｜国际医疗机构合作与个人医疗咨询 · Ever Giant Trading",
  "summary": "Ever Giant Trading 协助医疗机构与医师洽谈跨国合作，也为个人与家族安排台湾医师的初步咨询，并在客户同意后协调海外转介。",
  "fields": "机构合作",
  "project": "合作专题",
  "faq": "常见问题",
  "talk": "联络我们",
  "examples": "首次洽询范例",
  "prepare": "初谈前可准备",
  "projectTitle": "在台湾筹划智慧健检中心",
  "projectIntro": "一个场地放得下检查设备，受检者和医护人员也能顺利进出吗？我们正与海外健检团队洽谈引进智慧健检服务，把设备需求、现场条件与在地团队的工作流程放在同一张平面图上讨论。",
  "stage": "目前正洽谈合作并评估候选场地，尚未开放预约。",
  "projectAsk": "洽谈健检中心合作",
  "space": "场地方如何评估空间？",
  "spaceText": "场地方可先提供可用面积、平面图和可勘察时段。从报到、候检到检查后咨询，我们与团队逐段检视动线，找出需要调整的区域。",
  "tech": "技术团队需要哪些设备？",
  "techText": "请海外团队说明 AI 如何协助医师判读影像、需要搭配哪些设备。我们再与在地伙伴确认设备能否进场、安装空间是否足够。",
  "teams": "哪些工作由在地团队承接？",
  "teamText": "从接待、操作设备到说明报告，逐项讨论人力需求、训练与日常运营分工。医疗评估与判断由医疗团队负责。",
  "qTravel": "想安排海外同事来台健检，可以先谈哪些条件？",
  "aTravel": "先提供人数、停留城市、可安排的日期与语言。口译和书面报告可以分开讨论，例如当天需要日语口译，返国后希望取得英文报告。跨境服务仍在规划中，实际可接待的时段与报告形式须由院方确认。",
  "qOpinion": "想了解赴日就医或第二意见，能直接预约吗？",
  "aOpinion": "可以先预约个人医疗咨询。由台湾的医师了解您的情况后，再判断是否需要征询海外医师的意见或转介。预约时不必寄送病历。是否接诊与医疗判断由接诊机构负责。",
  "qTeam": "台湾医师想赴日参访或研修，如何提出需求？",
  "aTeam": "请简述专业背景、希望观摩的工作与可参与的时间，例如想了解日本健检团队如何分工和说明报告。EVER 可先洽询合适的交流对象。是否接待、研修内容及日期由院方确认，本页不受理课程报名。",
  "qBusiness": "日本医疗集团想在台湾发展，什么阶段可以洽谈？",
  "aBusiness": "有初步构想就可以洽谈。以健检中心为例，请先说明希望服务的客群、预计设点的地区，以及想由台湾伙伴承接的工作。EVER 会依需求寻找合适的医疗与运营团队，协调双方讨论可行的合作方式。",
  "qPrivacy": "初次洽询需要提供病历或身份证件吗？",
  "aPrivacy": "先说明希望了解的服务、地区、时间与语言即可。请勿通过本页或洽询邮件传送病历、检查影像、证件或个人病情。若院方需要进一步资料，请依院方指定的方式提供。",
  "main": "连接全球医疗资源",
  "accent": "服务机构与个人",
  "intro": "我们协助医疗机构与医师洽谈跨国合作，也为个人与家族安排台湾医师的初步咨询，并在您同意后协调海外转介。",
  "find": "寻找医疗资源",
  "offer": "提供资源与技术",
  "fieldTitle": "医疗供需媒合",
  "hint": "选择合作领域，了解我们如何协调双方。",
  "needHint": "了解您能找到哪些合作伙伴。",
  "offerHint": "了解您的专业与技术能回应哪些需求。",
  "demand": "市场需求",
  "supply": "可媒合资源",
  "taskLabel": "商社如何协调",
  "ask": "洽谈这项合作",
  "how": "从厘清需求到双方洽谈",
  "step1": "了解需求与条件",
  "step2": "寻找合适的对象",
  "step3": "安排双方洽谈",
  "desc1": "先了解您希望在哪里接受服务或拓展业务、预计时程，以及想接洽的医疗团队。",
  "desc2": "依专业领域、语言需求与接待条件，寻找合适的医疗机构、医师或在地运营伙伴。",
  "desc3": "双方有意合作后，我们安排交流，协调工作范围、时间与分工，让彼此知道下一步由谁负责。",
  "background": "EVER MHC 是 Ever Giant Trading 的医疗健康事业。我们以商社的跨国协调经验，连接医疗机构、医师与在地团队，洽谈跨境健检、智慧健检中心、台日医疗合作与医师交流。我们也为个人与家族安排医师咨询，并在客户同意后协调海外转介。",
  "company": "查看企业官网的医疗事业介绍",
  "talkTitle": "谈谈您的需求",
  "direct": "选择洽询类型并填写内容，我们会帮您整理一封邮件。您也可以直接联系 Ever Giant Trading。",
  "intent": "合作意向",
  "area": "合作领域",
  "note": "补充说明（选填）",
  "privacy": "请勿填写病历、症状或证件资料。本页不会自动寄信，请在邮件程序中确认后送出。",
  "inspect": "预览邮件草稿",
  "email": "开启邮件草稿",
  "copy": "复制草稿",
  "copied": "草稿已复制，可贴入您的邮件程序。",
  "manual": "请选取上方草稿，手动复制。",
  "home": "企业官网",
  "policy": "隐私权政策",
  "salute": "Ever Giant Trading 团队您好，",
  "request": "我想了解以下领域的资源与合作方式。",
  "provide": "我们有意提供相关资源，希望洽谈市场合作。",
  "details": "希望讨论的内容",
  "thanks": "期待与您讨论下一步，谢谢。",
  "navPrivate": "个人医疗咨询",
  "heroPartner": "机构与医师合作",
  "heroPrivate": "个人医疗咨询",
  "pTitle": "个人与家族的医疗咨询",
  "pHint": "考虑到海外健检或就医时，先由台湾的医师了解您的情况，再决定下一步。",
  "pStep1": "预约咨询",
  "pDesc1": "填写预约表单，说明想了解的方向与方便的时段。这个阶段不需要提供病历。",
  "pWho1": "负责：EVER MHC 窗口",
  "pStep2": "台湾医师初步咨询",
  "pDesc2": "由台湾的执业医师了解您的情况，说明可以考虑的方向。咨询的形式与时间由医师确认。",
  "pWho2": "负责：医师",
  "pStep3": "多方意见",
  "pDesc3": "医师认为有需要时，会建议再征询其他专科或海外医师的第二、第三意见，让您比较不同的做法。",
  "pWho3": "负责：医师与受邀专家",
  "pStep4": "报价与同意",
  "pDesc4": "我们把建议的后续安排整理成书面报价单，列出各阶段的内容与费用。您同意的项目才会进行。",
  "pWho4": "决定：您本人",
  "pStep5": "转介与行程协调",
  "pDesc5": "经您同意后，我们联系接诊机构，协调时程、语言与文件。是否接诊及如何治疗，由接诊机构的医疗团队决定。",
  "pWho5": "负责：EVER MHC 与接诊机构",
  "pFee": "咨询与后续各阶段的费用，都会在进行前向您说明。后续安排以书面报价单为准，您同意后才开始。",
  "pBook": "预约个人医疗咨询",
  "pRoles": "医师与 EVER MHC 的分工",
  "pRolesText": "医师负责医疗上的评估与建议。EVER MHC 是商社，负责联系与协调，不提供诊断或治疗。",
  "docRole": "医师负责",
  "doc1": "了解您的情况与既有的检查资料",
  "doc2": "说明可以考虑的方向",
  "doc3": "判断是否需要其他专科或海外意见",
  "doc4": "建议合适的转介对象",
  "everRole": "EVER MHC 负责",
  "ever1": "安排咨询的时间与形式",
  "ever2": "整理各阶段的书面报价单",
  "ever3": "联系海外接诊机构",
  "ever4": "协调语言、文件与行程",
  "docNote": "医师名单与专长在预约后提供。",
  "pScope": "可以咨询的方向",
  "pScopeText": "以下是常见的需求。实际的项目、所需天数与费用，由医师依个人情况建议，并列在报价单上。",
  "s1": "健康检查",
  "s1t": "在台湾或海外安排健康检查，事先确认语言、报告形式与时程。",
  "s2": "第二意见",
  "s2t": "已经有诊断或治疗建议，希望再听其他专科或海外医师的看法。",
  "s3": "海外就医评估",
  "s3t": "考虑到海外就医之前，先了解可行性、所需时间与要准备的资料。",
  "s4": "返国后的衔接",
  "s4t": "在海外检查或就医之后，安排报告交接与后续追踪的窗口。",
  "regionLabel": "可协调的地区",
  "regions": "台湾、日本、美国。实际的转介对象依医师建议与接诊机构的条件而定。",
  "pConsent": "每一步都由您决定",
  "c1": "先说明，再进行",
  "c1t": "每个阶段的内容与费用，都在开始前向您说明。",
  "c2": "转介需要您的同意",
  "c2t": "没有您的同意，我们不会把您的资料交给任何机构，也不会安排后续医疗。",
  "c3": "医疗决定归医疗团队",
  "c3t": "诊断、是否接诊与治疗方式，由医师和接诊机构依专业判断。",
  "c4": "可以随时停止",
  "c4t": "您可以在任何阶段决定不再继续。",
  "salonText": "我们正在筹备小型的健康讲座与交流活动，邀请医师分享跨国医疗的观念与经验。活动采邀请制，信息会提供给已预约咨询的客户。",
  "salonStage": "活动筹备中，尚未开放报名。",
  "qP1": "个人医疗咨询要怎么开始？",
  "aP1": "请在本页填写预约表单，说明想了解的方向、所在地区与方便的时段。窗口会与您联络，确认咨询的医师、形式与时间。",
  "qP2": "咨询和后续安排如何收费？",
  "aP2": "费用依个人情况与所需的安排而不同，本页不列价格。咨询的费用会在确认预约时说明。医师提出建议后，后续安排会整理成书面报价单，您同意的项目才会进行。",
  "qP3": "咨询之后一定要到海外就医吗？",
  "aP3": "不一定。医师会先说明可以考虑的方向，包括留在台湾处理。是否征询其他意见、是否转介到海外，都由您决定。",
  "qP4": "谁决定我接受什么治疗？",
  "aP4": "EVER MHC 是商社，不提供诊断或治疗。医疗上的评估由医师负责；是否接诊与治疗方式，由接诊机构的医疗团队决定。",
  "kindPartner": "机构合作洽询",
  "kindPrivate": "个人医疗咨询预约",
  "fName": "称呼",
  "fContact": "联络方式（电话、Email 或通讯软件账号）",
  "fRegion": "所在地区",
  "fNeed": "想咨询的方向",
  "fMode": "偏好的咨询方式",
  "fTime": "方便的时段",
  "needs": [
   "健康检查",
   "第二意见",
   "海外就医评估",
   "返国后的衔接",
   "其他"
  ],
  "modes": [
   "面谈",
   "视频",
   "皆可"
  ],
  "pNext": "希望了解的主题。请勿填写病情或检查结果。",
  "agree": "我了解这是咨询预约，不是医疗行为，并同意 Ever Giant Trading 以上述资料与我联络。",
  "required": "请填写称呼和联络方式，并勾选同意。",
  "emailP": "以邮件送出预约",
  "pRequest": "我想预约个人医疗咨询。",
  "disclaimer": "EVER MHC 由 Ever Giant Trading 经营。Ever Giant Trading 是商社，不是医疗机构，不提供诊断或治疗。医疗行为由医师及医疗机构依法执行。"
 },
 "en": {
  "title": "EVER MHC | Healthcare partnerships and private medical consultations · Ever Giant Trading",
  "summary": "Ever Giant Trading helps healthcare institutions and physicians build cross-border partnerships. It also arranges initial consultations with physicians in Taiwan for individuals and families, and coordinates referrals abroad with the client’s consent.",
  "fields": "Partnerships",
  "project": "Project focus",
  "faq": "FAQ",
  "talk": "Contact us",
  "examples": "Sample enquiry",
  "prepare": "What to share first",
  "projectTitle": "Planning a smart screening centre in Taiwan",
  "projectIntro": "The equipment fits, but can visitors and staff move comfortably through the space? We are exploring a screening centre with an overseas team. A floor plan helps everyone compare equipment needs, site constraints and local working practices.",
  "stage": "Partnership discussions and site reviews are underway. Bookings are not open.",
  "projectAsk": "Discuss the screening centre",
  "space": "How would visitors move through the site?",
  "spaceText": "Property owners can share floor plans, usable space and times for a visit. We trace the route from reception through waiting and screening to a consultation, looking for areas that need adjustment.",
  "tech": "What does the technology require?",
  "techText": "We ask the overseas team how AI would assist clinicians in reviewing images and which devices it requires. Local partners help check delivery access and room for installation.",
  "teams": "Who would run the centre?",
  "teamText": "We discuss staffing, training and daily responsibilities for reception, equipment operation and explaining results. The clinical team makes all medical assessments and decisions.",
  "qTravel": "How do we plan health checks in Taiwan for visiting colleagues?",
  "aTravel": "Tell us the group size, city, dates and languages. Interpreting and written reports may have different requirements. For example, a group might need Japanese interpreting on site and reports in English after returning home. This service is in development. Providers must confirm availability and report formats.",
  "qOpinion": "Can I book care or request a second opinion in Japan here?",
  "aOpinion": "You can start by booking a private consultation. A physician in Taiwan reviews your situation and then judges whether an opinion from physicians abroad or a referral is needed. Please do not send medical records when you book. The receiving institution decides on acceptance and clinical matters.",
  "qTeam": "How can a physician in Taiwan enquire about a visit or training in Japan?",
  "aTeam": "Share your specialty, availability and what you hope to observe, such as how a screening team divides responsibilities and explains results. EVER can approach potential hosts. The institution confirms whether it can host a visit, the programme and the dates. This page does not accept course registrations.",
  "qBusiness": "When can a Japanese healthcare group discuss expansion into Taiwan?",
  "aBusiness": "You can start with an initial idea. For a screening centre, describe whom you want to serve, the region you have in mind and the responsibilities you want a local partner to take on. EVER looks for medical and operations teams in Taiwan and helps both sides explore how to work together.",
  "qPrivacy": "Should I include medical records or proof of identity?",
  "aPrivacy": "Start with the service, location, timing and languages you need. Please keep medical records, scans, identity documents and personal health details out of this page and your enquiry email. If a provider needs more information, follow its instructions for sharing it.",
  "main": "Connecting healthcare",
  "accent": "partners and families",
  "intro": "We help institutions and physicians partner across borders. For individuals and families, we arrange physician consultations in Taiwan and coordinate referrals abroad with your consent.",
  "find": "Find a partner",
  "offer": "Offer expertise",
  "fieldTitle": "Healthcare partnerships",
  "hint": "Choose an area to see how we bring both sides together.",
  "needHint": "Explore the partners who could meet your needs.",
  "offerHint": "See where your expertise could make a difference.",
  "demand": "Market needs",
  "supply": "Potential partners",
  "taskLabel": "Our role",
  "ask": "Discuss a partnership",
  "how": "How we bring partners together",
  "step1": "Understand the brief",
  "step2": "Identify potential partners",
  "step3": "Bring both sides together",
  "desc1": "We ask where you need care or plan to operate, when you hope to start and which healthcare teams you want to meet.",
  "desc2": "We look for providers, physicians or local operating partners that match your specialty, language and hosting needs.",
  "desc3": "When both sides are interested, we arrange a discussion about scope, responsibilities, timelines and next steps.",
  "background": "EVER MHC is Ever Giant Trading’s healthcare initiative. We bring healthcare institutions, physicians and local teams together to explore cross-border screening, smart screening centres, Taiwan–Japan partnerships and physician exchanges. We also arrange physician consultations for individuals and families, and coordinate referrals abroad with the client’s consent.",
  "company": "Healthcare at Ever Giant Trading",
  "talkTitle": "Tell us what you need",
  "direct": "Choose the type of enquiry and fill in the details to prepare an email. You can also contact Ever Giant Trading directly.",
  "intent": "Your goal",
  "area": "Area of interest",
  "note": "Project details (optional)",
  "privacy": "Do not include medical records, symptoms or ID details. Nothing is sent until you review and send your email.",
  "inspect": "Preview email draft",
  "email": "Open email draft",
  "copy": "Copy draft",
  "copied": "Draft copied. Paste it into your email app.",
  "manual": "Select and copy the draft above.",
  "home": "Company website",
  "policy": "Privacy policy",
  "salute": "Dear Ever Giant Trading team,",
  "request": "I am looking for partners in the following area.",
  "provide": "We would like to offer our expertise and discuss potential markets.",
  "details": "Discussion points",
  "thanks": "I look forward to discussing next steps.",
  "navPrivate": "Private clients",
  "heroPartner": "For institutions",
  "heroPrivate": "For private clients",
  "pTitle": "Medical consultations for individuals and families",
  "pHint": "Before you travel for a health check or treatment, a physician in Taiwan reviews your situation and helps you decide what comes next.",
  "pStep1": "Request a consultation",
  "pDesc1": "Complete the booking form with your area of interest and preferred times. No medical records are needed at this stage.",
  "pWho1": "Handled by: EVER MHC",
  "pStep2": "Initial consultation in Taiwan",
  "pDesc2": "A licensed physician in Taiwan reviews your situation and explains the options worth considering. The physician confirms the format and time.",
  "pWho2": "Handled by: the physician",
  "pStep3": "Further opinions",
  "pDesc3": "Where useful, the physician suggests a second or third opinion from another specialty or from physicians abroad, so you can compare approaches.",
  "pWho3": "Handled by: the physician and invited specialists",
  "pStep4": "Quotation and consent",
  "pDesc4": "We set out the suggested next steps in a written quotation that lists each stage and its cost. Only the items you approve go ahead.",
  "pWho4": "Decided by: you",
  "pStep5": "Referral and coordination",
  "pDesc5": "With your consent, we contact the receiving institution and coordinate dates, languages and documents. Its clinical team decides whether to accept the case and how to treat it.",
  "pWho5": "Handled by: EVER MHC and the receiving institution",
  "pFee": "We explain the cost of the consultation and of every later stage before it begins. Later arrangements follow the written quotation and start only after you agree.",
  "pBook": "Book a private consultation",
  "pRoles": "What the physician does and what EVER MHC does",
  "pRolesText": "The physician is responsible for the medical assessment and advice. EVER MHC is a trading company. We handle communication and coordination, and we do not diagnose or treat.",
  "docRole": "The physician",
  "doc1": "Reviews your situation and existing test results",
  "doc2": "Explains the options worth considering",
  "doc3": "Judges whether another specialty or an overseas opinion is needed",
  "doc4": "Suggests suitable institutions for referral",
  "everRole": "EVER MHC",
  "ever1": "Arranges the time and format of the consultation",
  "ever2": "Prepares the written quotation for each stage",
  "ever3": "Contacts receiving institutions abroad",
  "ever4": "Coordinates languages, documents and schedules",
  "docNote": "We share the physicians’ names and specialties after you book.",
  "pScope": "What you can ask about",
  "pScopeText": "These are common requests. The physician recommends the actual items, the time required and the cost for your situation, and we list them in the quotation.",
  "s1": "Health checks",
  "s1t": "Arrange a health check in Taiwan or abroad, with languages, report formats and dates confirmed in advance.",
  "s2": "Second opinions",
  "s2t": "You already have a diagnosis or a treatment plan and want to hear from another specialty or from physicians abroad.",
  "s3": "Assessing care abroad",
  "s3t": "Before you decide to seek care abroad, learn what is feasible, how long it takes and what to prepare.",
  "s4": "Continuity after you return",
  "s4t": "After a health check or care abroad, arrange who receives the reports and who follows up.",
  "regionLabel": "Regions we coordinate",
  "regions": "Taiwan, Japan and the United States. The actual referral depends on the physician’s advice and the receiving institution’s conditions.",
  "pConsent": "You decide at every step",
  "c1": "Explained before it starts",
  "c1t": "We explain the content and cost of each stage before it begins.",
  "c2": "Referral needs your consent",
  "c2t": "Without your consent, we do not pass your information to any institution or arrange further care.",
  "c3": "Medical decisions stay with clinicians",
  "c3t": "The physician and the receiving institution decide on diagnosis, acceptance of a case and treatment.",
  "c4": "You can stop at any time",
  "c4t": "You may decide not to continue at any stage.",
  "salonText": "We are preparing small health talks and gatherings where physicians share perspectives on cross-border care. Events are by invitation, and details go to clients who have booked a consultation.",
  "salonStage": "In preparation. Registration is not open.",
  "qP1": "How do I start a private consultation?",
  "aP1": "Complete the booking form on this page with your area of interest, your location and your preferred times. Our team will contact you to confirm the physician, the format and the time.",
  "qP2": "How are the consultation and later arrangements charged?",
  "aP2": "Costs depend on your situation and the arrangements required, so this page lists no prices. We explain the consultation fee when we confirm your booking. After the physician gives advice, we set out later arrangements in a written quotation, and only the items you approve go ahead.",
  "qP3": "Do I have to seek care abroad after the consultation?",
  "aP3": "No. The physician first explains the options, including care in Taiwan. You decide whether to seek further opinions or a referral abroad.",
  "qP4": "Who decides what treatment I receive?",
  "aP4": "EVER MHC is a trading company and does not diagnose or treat. The physician is responsible for the medical assessment. The clinical team at the receiving institution decides whether to accept the case and how to treat it.",
  "kindPartner": "Partnership enquiry",
  "kindPrivate": "Private consultation",
  "fName": "Name",
  "fContact": "Contact (phone, email or messaging ID)",
  "fRegion": "Where you are based",
  "fNeed": "Area of interest",
  "fMode": "Preferred format",
  "fTime": "Preferred times",
  "needs": [
   "Health check",
   "Second opinion",
   "Assessing care abroad",
   "Continuity after return",
   "Other"
  ],
  "modes": [
   "In person",
   "Video call",
   "Either"
  ],
  "pNext": "Topics you want to discuss. Do not include symptoms or test results.",
  "agree": "I understand that this is a consultation booking, not medical care, and I agree that Ever Giant Trading may contact me with the details above.",
  "required": "Enter your name and contact details, and tick the consent box.",
  "emailP": "Send booking by email",
  "pRequest": "I would like to book a private medical consultation.",
  "disclaimer": "EVER MHC is operated by Ever Giant Trading. Ever Giant Trading is a trading company, not a medical institution, and does not diagnose or treat. Physicians and medical institutions provide medical care under the applicable laws."
 },
 "ja": {
  "title": "EVER MHC｜医療機関の国際連携と個人向け医療相談 · Ever Giant Trading",
  "summary": "Ever Giant Trading は、医療機関や医師の国際連携を支援します。個人やご家族には台湾の医師による初回相談を手配し、ご本人の同意のうえで海外の医療機関への紹介を調整します。",
  "fields": "機関連携",
  "project": "事業紹介",
  "faq": "よくあるご質問",
  "talk": "お問い合わせ",
  "examples": "初回のお問い合わせ例",
  "prepare": "最初にお知らせいただきたいこと",
  "projectTitle": "台湾でのスマート健診センター開設構想",
  "projectIntro": "機器を置くスペースがあっても、受診者やスタッフは無理なく移動できるでしょうか。海外の健診チームと台湾への導入を協議し、同じ平面図を見ながら、機器の要件と物件の条件、現地の業務手順を照らし合わせます。",
  "stage": "現在は提携協議と候補物件の検討を進めており、予約は受け付けていません。",
  "projectAsk": "健診センターの事業提携について相談する",
  "space": "受診者の動線をどう確保するか",
  "spaceText": "物件の所有者に有効面積、平面図、内覧可能な日時を伺います。受付、待合、検査、結果説明までの動線をたどり、調整が必要な箇所を洗い出します。",
  "tech": "どのような機器や設備が必要か",
  "techText": "海外の技術チームに、AIが医師の読影をどう支援するか、どの機器が必要かを伺います。現地のパートナーと搬入経路や設置スペースを確認します。",
  "teams": "現地チームがどの業務を担うか",
  "teamText": "受付から機器の操作、結果説明まで、業務ごとに必要な人員、研修、運営上の役割分担を話し合います。医学的な評価と判断は医療チームが行います。",
  "qTravel": "海外拠点の社員が台湾で健診を受けたい場合、何を伝えればよいですか？",
  "aTravel": "人数、滞在都市、希望日、必要な言語をお知らせください。当日は日本語通訳、帰国後は英文の報告書など、通訳と報告書の言語は分けてご相談いただけます。現在はサービスの企画段階で、受け入れ日程や報告書の形式は医療機関への確認が必要です。",
  "qOpinion": "日本での受診やセカンドオピニオンを予約できますか？",
  "aOpinion": "まず個人向け医療相談をご予約ください。台湾の医師が状況を伺ったうえで、海外の医師の意見や紹介が必要かを判断します。ご予約の際に診療記録を送る必要はありません。受け入れの可否や医学的な判断は、受け入れ先の医療機関が担います。",
  "qTeam": "台湾の医師が日本での施設見学や研修を希望する場合、何を伝えればよいですか？",
  "aTeam": "専門分野、見学したい業務、参加できる時期をお知らせください。健診チームの役割分担や結果説明の方法など、ご希望に合う施設に EVER が打診します。受け入れの可否、研修内容、日程は先方が決定します。当サイトでは受講の申し込みは受け付けていません。",
  "qBusiness": "台湾での医療事業は、どの段階から相談できますか？",
  "aBusiness": "構想の段階からご相談いただけます。健診センターの場合は、対象となる方々、開設を検討している地域、現地の提携先に任せたい業務をお知らせください。EVER が台湾の医療・運営チームを探し、双方の話し合いを調整します。",
  "qPrivacy": "初回の相談に診療記録や身分証明書は必要ですか？",
  "aPrivacy": "ご希望のサービス、地域、時期、言語をお知らせください。このページやお問い合わせメールには、診療記録、検査画像、身分証明書、個人の病状を記載・添付しないでください。追加の資料が必要な場合は、医療機関の指定する方法でご提出ください。",
  "main": "世界の医療資源をつなぐ",
  "accent": "機関にも、個人にも",
  "intro": "医療機関や医師の国際連携を支援します。個人やご家族には台湾の医師による初回相談を手配し、ご同意のうえで海外への紹介を調整します。",
  "find": "提携先を探す",
  "offer": "技術・サービスを提供",
  "fieldTitle": "医療分野の事業連携",
  "hint": "分野を選び、具体的な連携方法をご覧ください。",
  "needHint": "ご希望に合う提携先をご覧ください。",
  "offerHint": "専門性や技術を生かせるニーズをご覧ください。",
  "demand": "市場のニーズ",
  "supply": "提携先の候補",
  "taskLabel": "商社の役割",
  "ask": "この分野のご相談",
  "how": "ニーズの確認から商談まで",
  "step1": "ご要望を確認",
  "step2": "提携先の候補を選定",
  "step3": "双方の商談を調整",
  "desc1": "受診や事業展開を希望する地域、時期、相談したい医療チームについて伺います。",
  "desc2": "専門分野、対応言語、受け入れ条件をもとに、医療機関や医師、現地の運営パートナーを探します。",
  "desc3": "双方の意向を確認し、商談を手配します。業務範囲や役割分担、日程を調整し、次の取り組みを具体化します。",
  "background": "EVER MHC は Ever Giant Trading の医療・ヘルスケア事業です。商社としての国際調整の経験を生かし、医療機関、医師、現地の運営チームをつなぎ、海外での健診、スマート健診センター、日台の事業連携、医師交流を支援します。個人やご家族には医師による相談を手配し、ご同意のうえで海外への紹介を調整します。",
  "company": "企業サイトで医療事業を見る",
  "talkTitle": "ご要望をお聞かせください",
  "direct": "お問い合わせの種類を選び、内容を入力するとメールの下書きが作成されます。Ever Giant Trading への直接のお問い合わせも承ります。",
  "intent": "ご希望",
  "area": "連携分野",
  "note": "ご相談内容（任意）",
  "privacy": "病歴、症状、身分証明書の情報は入力しないでください。自動送信はされません。メールアプリで確認のうえ送信してください。",
  "inspect": "下書きを確認",
  "email": "メールを作成",
  "copy": "下書きをコピー",
  "copied": "コピーしました。メールアプリに貼り付けてください。",
  "manual": "上の下書きを選択してコピーしてください。",
  "home": "企業サイト",
  "policy": "プライバシーポリシー",
  "salute": "Ever Giant Trading ご担当者様",
  "request": "下記の分野で提携先を探しています。",
  "provide": "当方の技術やサービスを提供し、市場開拓についてご相談したく存じます。",
  "details": "相談内容",
  "thanks": "どうぞよろしくお願いいたします。",
  "navPrivate": "個人向け医療相談",
  "heroPartner": "機関・医師の連携",
  "heroPrivate": "個人向け医療相談",
  "pTitle": "個人・ご家族向けの医療相談",
  "pHint": "海外での健診や受診を考えるとき、まず台湾の医師が状況を伺い、次の進め方を一緒に検討します。",
  "pStep1": "相談の予約",
  "pDesc1": "予約フォームに、相談したい内容とご都合のよい時間帯をご記入ください。この段階で診療記録は不要です。",
  "pWho1": "担当：EVER MHC 窓口",
  "pStep2": "台湾の医師による初回相談",
  "pDesc2": "台湾で診療を行う医師が状況を伺い、考えられる選択肢を説明します。相談の形式と日時は医師が確認します。",
  "pWho2": "担当：医師",
  "pStep3": "複数の意見",
  "pDesc3": "必要に応じて、医師が他の診療科や海外の医師によるセカンドオピニオン、サードオピニオンを提案します。複数の方法を比較できます。",
  "pWho3": "担当：医師と招いた専門家",
  "pStep4": "見積と同意",
  "pDesc4": "提案された今後の手配を書面の見積書にまとめ、段階ごとの内容と費用を記載します。同意いただいた項目のみ進めます。",
  "pWho4": "決定：ご本人",
  "pStep5": "紹介と日程調整",
  "pDesc5": "ご同意のうえで受け入れ先の医療機関に連絡し、日程、言語、書類を調整します。受け入れの可否と治療方法は、受け入れ先の医療チームが判断します。",
  "pWho5": "担当：EVER MHC と受け入れ先の医療機関",
  "pFee": "相談とその後の各段階の費用は、開始前にご説明します。その後の手配は書面の見積書に基づき、ご同意後に開始します。",
  "pBook": "個人向け医療相談を予約する",
  "pRoles": "医師と EVER MHC の役割分担",
  "pRolesText": "医学的な評価と助言は医師が担います。EVER MHC は商社であり、連絡と調整を担当します。診断や治療は行いません。",
  "docRole": "医師の役割",
  "doc1": "状況と既存の検査資料を確認する",
  "doc2": "考えられる選択肢を説明する",
  "doc3": "他の診療科や海外の意見が必要かを判断する",
  "doc4": "適切な紹介先を提案する",
  "everRole": "EVER MHC の役割",
  "ever1": "相談の日時と形式を手配する",
  "ever2": "段階ごとの見積書を作成する",
  "ever3": "海外の受け入れ先に連絡する",
  "ever4": "言語、書類、日程を調整する",
  "docNote": "医師の氏名と専門分野は、ご予約後にお知らせします。",
  "pScope": "ご相談いただける内容",
  "pScopeText": "以下はよくあるご要望です。実際の項目、必要な日数、費用は、医師が個別の状況に応じて提案し、見積書に記載します。",
  "s1": "健康診断",
  "s1t": "台湾または海外での健診を手配し、言語、報告書の形式、日程を事前に確認します。",
  "s2": "セカンドオピニオン",
  "s2t": "すでに診断や治療方針があり、他の診療科や海外の医師の見解も聞きたい場合にご相談ください。",
  "s3": "海外受診の検討",
  "s3t": "海外での受診を決める前に、実現性、必要な期間、準備する資料を確認します。",
  "s4": "帰国後の引き継ぎ",
  "s4t": "海外での健診や受診の後、報告書の引き継ぎと経過観察の窓口を整えます。",
  "regionLabel": "調整できる地域",
  "regions": "台湾、日本、米国。実際の紹介先は、医師の助言と受け入れ先の条件によって決まります。",
  "pConsent": "すべての段階でご本人が決定",
  "c1": "始める前に説明",
  "c1t": "各段階の内容と費用を、開始前にご説明します。",
  "c2": "紹介には同意が必要",
  "c2t": "ご同意なしに、情報を医療機関へ渡すことも、その後の医療を手配することもありません。",
  "c3": "医療上の判断は医療チーム",
  "c3t": "診断、受け入れの可否、治療方法は、医師と受け入れ先の医療機関が判断します。",
  "c4": "いつでも中止できます",
  "c4t": "どの段階でも、継続しないと決めることができます。",
  "salonText": "小規模な健康セミナーと交流会を準備しています。医師が国際医療の考え方や経験を紹介します。招待制で、相談を予約されたお客様にご案内します。",
  "salonStage": "準備中です。お申し込みは受け付けていません。",
  "qP1": "個人向け医療相談はどのように始めますか？",
  "aP1": "このページの予約フォームに、相談したい内容、お住まいの地域、ご都合のよい時間帯をご記入ください。担当者からご連絡し、医師、形式、日時を確認します。",
  "qP2": "相談とその後の手配の費用はどうなりますか？",
  "aP2": "費用は状況と必要な手配によって異なるため、このページには価格を掲載していません。相談の費用はご予約の確認時にご説明します。医師の助言の後、その後の手配を書面の見積書にまとめ、同意いただいた項目のみ進めます。",
  "qP3": "相談の後、必ず海外で受診する必要がありますか？",
  "aP3": "いいえ。医師はまず、台湾での対応を含めた選択肢を説明します。他の意見を求めるか、海外へ紹介を受けるかは、ご本人が決めます。",
  "qP4": "どの治療を受けるかは誰が決めますか？",
  "aP4": "EVER MHC は商社であり、診断や治療は行いません。医学的な評価は医師が担います。受け入れの可否と治療方法は、受け入れ先の医療チームが判断します。",
  "kindPartner": "事業連携のご相談",
  "kindPrivate": "個人向け医療相談",
  "fName": "お名前",
  "fContact": "連絡先（電話・メール・メッセージID）",
  "fRegion": "お住まいの地域",
  "fNeed": "相談したい内容",
  "fMode": "ご希望の形式",
  "fTime": "ご都合のよい時間帯",
  "needs": [
   "健康診断",
   "セカンドオピニオン",
   "海外受診の検討",
   "帰国後の引き継ぎ",
   "その他"
  ],
  "modes": [
   "対面",
   "ビデオ通話",
   "どちらでも"
  ],
  "pNext": "相談したいテーマ。病状や検査結果は記入しないでください。",
  "agree": "これは相談の予約であり、医療行為ではないことを理解し、Ever Giant Trading が上記の情報で連絡することに同意します。",
  "required": "お名前と連絡先を入力し、同意欄にチェックしてください。",
  "emailP": "メールで予約を送る",
  "pRequest": "個人向け医療相談の予約を希望します。",
  "disclaimer": "EVER MHC は Ever Giant Trading が運営しています。Ever Giant Trading は商社であり、医療機関ではありません。診断や治療は行いません。医療行為は、医師および医療機関が法令に基づいて行います。"
 }
};

const byId = id => document.getElementById(id);
const topics = [...document.querySelectorAll('[data-case]')];
const language = byId('language');
const topic = byId('topic');
const role = byId('role');
const details = byId('details');
const feedback = byId('feedback');
const draft = byId('draft');
const agree = byId('agree');
const contactLink = document.querySelector('#contact .email');
const htmlLang = {zh:'zh-Hant',cn:'zh-Hans',en:'en',ja:'ja'};
const personal = ['name','reach','region','wish','mode','time'].map(byId);
const labels = ['fName','fContact','fRegion','fNeed','fMode','fTime'];
let index = 0;
let chosen = false;
let copyRequest = 0;
let kind = 'partner';
const notes = {partner:'',private:''};

const valueOf = el => el.tagName === 'SELECT' ? (el.selectedOptions[0] || {text:''}).text : el.value.trim();

function privateDraft(t) {
  const rows = personal.map((el,i) => valueOf(el) && t[labels[i]] + ' — ' + valueOf(el)).filter(Boolean);
  const message = details.value.trim();
  if (message) rows.push(t.details + ' — ' + message);
  return {
    subject: ['EVER MHC',t.kindPrivate,valueOf(byId('wish'))].join(' | '),
    body: [t.salute,'',t.pRequest,...rows,'',...(agree.checked ? [t.agree] : []),t.thanks].join('\n')
  };
}

function partnerDraft(t) {
  const item = cases[index][language.value];
  const needs = role.value === 'need';
  const message = details.value.trim();
  return {
    subject: ['EVER MHC',item.title,needs ? t.find : t.offer].join(' | '),
    body: [t.salute,'',needs ? t.request : t.provide,item.title,
      message ? t.details + ' — ' + message : '','',t.thanks].join('\n')
  };
}

function updateDraft() {
  copyRequest++;
  const t = copy[language.value];
  const mail = kind === 'private' ? privateDraft(t) : partnerDraft(t);
  draft.value = mail.body;
  byId('mail').href = missingField() ? '#contact' : contactLink.href + '?subject='
    + encodeURIComponent(mail.subject) + '&body=' + encodeURIComponent(mail.body);
  feedback.textContent = '';
  feedback.className = '';
}

function refreshForm() {
  const t = copy[language.value];
  const item = cases[index][language.value];
  const isPrivate = kind === 'private';
  byId('partnerFields').hidden = isPrivate;
  byId('privateFields').hidden = !isPrivate;
  byId('agreeRow').hidden = !isPrivate;
  byId('mailLabel').textContent = isPrivate ? t.emailP : t.email;
  details.placeholder = isPrivate ? t.pNext : role.value === 'need' ? item.next : item.offerNext;
  document.querySelectorAll('#kind button').forEach(btn =>
    btn.setAttribute('aria-pressed',String(btn.dataset.kind === kind)));
  updateDraft();
}

function setKind(value) {
  notes[kind] = details.value;
  kind = value;
  details.value = notes[kind];
  refreshForm();
}

function missingField() {
  if (kind !== 'private') return null;
  return [byId('name'),byId('reach')].find(el => !el.value.trim()) || (agree.checked ? null : agree);
}

function blocked() {
  const missing = missingField();
  if (!missing) return false;
  feedback.textContent = copy[language.value].required;
  feedback.className = 'warn';
  missing.focus();
  return true;
}

function setCase(i) {
  index = i;
  topic.value = String(i);
  const t = copy[language.value];
  const item = cases[i][language.value];
  for (const k of ['supply','demand','task']) byId(k).textContent = item[k];
  const needs = role.value === 'need';
  byId('example').textContent = needs ? item.needExample : item.offerExample;
  byId('checklist').textContent = needs ? item.next : item.offerNext;
  document.querySelectorAll('[data-intent]').forEach(btn =>
    btn.setAttribute('aria-pressed',String(btn.dataset.intent === role.value)));
  topics.forEach((btn,n) => btn.setAttribute('aria-pressed',String(n === i)));
  byId('hint').textContent = chosen ? t[role.value+'Hint'] : t.hint;
  byId('pair').dataset.role = chosen ? role.value : '';
  refreshForm();
}

function fillSelect(el,items) {
  const selected = Math.max(el.selectedIndex,0);
  el.replaceChildren(...items.map((text,i) => new Option(text,String(i))));
  el.selectedIndex = selected;
}

function renderLanguage() {
  const lang = language.value;
  const t = copy[lang];
  document.documentElement.lang = htmlLang[lang];
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.summary;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent=t[el.dataset.t]);
  topics.forEach((btn,i) => {
    const title = cases[i][lang].title;
    btn.querySelector('span').textContent = title;
    topic.options[i] = new Option(title,String(i));
  });
  fillSelect(byId('wish'),t.needs);
  fillSelect(byId('mode'),t.modes);
  setCase(index);
}

function setRole(value) {
  chosen = true;
  role.value = value;
  setCase(index);
}
topics.forEach((el,i) => el.addEventListener('click',()=>setCase(i)));
topic.addEventListener('change',()=>setCase(Number(topic.value)));
byId('projectLink').addEventListener('click',()=>{ setKind('partner'); setCase(1); });
byId('discuss').addEventListener('click',()=>setKind('partner'));
document.querySelectorAll('[data-intent]').forEach(btn => {
  btn.addEventListener('click',()=>setRole(btn.dataset.intent));
});
document.querySelectorAll('[data-kind]').forEach(el => {
  el.addEventListener('click',()=>setKind(el.dataset.kind));
});
language.addEventListener('change',renderLanguage);
role.addEventListener('change',()=>setRole(role.value));
details.addEventListener('input',updateDraft);
personal.forEach(el => el.addEventListener('input',updateDraft));
agree.addEventListener('change',updateDraft);
byId('mail').addEventListener('click',e=>{
  if (blocked()) e.preventDefault();
});
byId('copy').addEventListener('click',async()=>{
  if (blocked()) return;
  const request = ++copyRequest;
  const t = copy[language.value];
  try {
    await navigator.clipboard.writeText(draft.value);
    if (request === copyRequest) feedback.textContent = t.copied;
  } catch {
    if (request !== copyRequest) return;
    byId('review').open = true;
    draft.focus();
    draft.select();
    feedback.textContent = t.manual;
  }
});

const menu = byId('menu');
const burger = byId('burger');
function showMenu(open) {
  burger.setAttribute('aria-expanded',String(open));
  menu.classList.toggle('open',open);
  if (open) menu.querySelector('a').focus();
}
burger.addEventListener('click',()=>showMenu(!menu.classList.contains('open')));
document.addEventListener('focusin',e=>{
  if (menu.classList.contains('open') && !menu.contains(e.target) && e.target !== burger) showMenu(false);
});
document.addEventListener('click',e=>{
  if(!burger.contains(e.target)) showMenu(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && menu.classList.contains('open')) {
    showMenu(false);
    burger.focus();
  }
});
renderLanguage();
