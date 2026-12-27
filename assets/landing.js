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
    }
  }
];

const copy = {
  zh: {
    title:'EVER MHC｜國際醫療供需媒合 · Ever Giant Trading',
    summary:document.querySelector('meta[name="description"]').content,
    fields:'媒合領域',project:'合作專題',process:'合作流程',faq:'常見問題',talk:'洽談合作',
    examples:'首次洽詢範例',prepare:'初談前可準備',
    projectTitle:'在臺灣籌劃智慧健檢中心',
    projectIntro:'一個場地放得下檢查設備，受檢者和醫護人員也能順利進出嗎？我們正與海外健檢團隊洽談引進智慧健檢服務，把設備需求、現場條件與在地團隊的工作流程放在同一張平面圖上討論。',
    stage:'目前正洽談合作並評估候選場地，尚未開放預約。',
    projectAsk:'洽談健檢中心合作',
    space:'場地方如何評估空間？',
    spaceText:'場地方可先提供可用面積、平面圖和可勘察時段。從報到、候檢到檢查後諮詢，我們與團隊逐段檢視動線，找出需要調整的區域。',
    tech:'技術團隊需要哪些設備？',
    techText:'請海外團隊說明 AI 如何協助醫師判讀影像、需要搭配哪些設備。我們再與在地夥伴確認設備能否進場、安裝空間是否足夠。',
    teams:'哪些工作由在地團隊承接？',
    teamText:'從接待、操作設備到說明報告，逐項討論人力需求、訓練與日常營運分工。醫療評估與判斷由醫療團隊負責。',
    qTravel:'想安排海外同事來臺健檢，可以先談哪些條件？',
    aTravel:'先提供人數、停留城市、可安排的日期與語言。口譯和書面報告可以分開討論，例如當天需要日語口譯，返國後希望取得英文報告。跨境服務仍在規劃中，實際可接待的時段與報告形式須由院方確認。',
    qOpinion:'想了解赴日就醫或第二意見，能直接預約嗎？',
    aOpinion:'赴日合作仍在洽談，本站尚未受理轉介、第二意見申請或預約。現階段可先說明希望了解的服務、地區和語言，不必寄送病歷。接診與醫療判斷由院方負責。',
    qTeam:'臺灣醫師想赴日參訪或研修，如何提出需求？',
    aTeam:'請簡述專業背景、希望觀摩的工作與可參與的時間，例如想了解日本健檢團隊如何分工和說明報告。EVER 可先洽詢合適的交流對象。是否接待、研修內容及日期由院方確認，本頁不受理課程報名。',
    qBusiness:'日本醫療集團想在臺灣發展，什麼階段可以洽談？',
    aBusiness:'有初步構想就可以洽談。以健檢中心為例，請先說明希望服務的客群、預計設點的地區，以及想由臺灣夥伴承接的工作。EVER 會依需求尋找合適的醫療與營運團隊，協調雙方討論可行的合作方式。',
    qPrivacy:'初次洽詢需要提供病歷或身分證件嗎？',
    aPrivacy:'先說明希望了解的服務、地區、時間與語言即可。請勿透過本頁或洽詢郵件傳送病歷、檢查影像、證件或個人病情。若院方需要進一步資料，請依院方指定的方式提供。',
    main:'連結全球醫療資源',accent:'媒合市場供需',
    intro:'我們為海外客戶尋找合適的健檢與就醫窗口，也協助醫療機構和醫師洽談跨國合作。',
    find:'尋找醫療資源',offer:'提供資源與技術',
    fieldTitle:'醫療供需媒合',hint:'選擇合作領域，了解我們如何協調雙方。',needHint:'了解您能找到哪些合作夥伴。',offerHint:'了解您的專業與技術能回應哪些需求。',
    demand:'市場需求',supply:'可媒合資源',taskLabel:'商社如何協調',ask:'洽談這項合作',
    how:'從釐清需求到雙方洽談',step1:'了解需求與條件',step2:'尋找合適的對象',step3:'安排雙方洽談',
    desc1:'先了解您希望在哪裡接受服務或拓展業務、預計時程，以及想接洽的醫療團隊。',
    desc2:'依專業領域、語言需求與接待條件，尋找合適的醫療機構、醫師或在地營運夥伴。',
    desc3:'雙方有意合作後，我們安排交流，協調工作範圍、時間與分工，讓彼此知道下一步由誰負責。',
    background:'EVER MHC 是 Ever Giant Trading 的醫療健康事業。我們以商社的跨國協調經驗，連結海外客戶、醫療機構與在地團隊。從跨境健檢、智慧健檢中心籌劃，到臺日醫療合作與醫師交流，我們協助各方找到合作對象，釐清需求與分工。',
    company:'查看企業官網的醫療事業介紹',talkTitle:'談談您的合作構想',
    direct:'選擇您需要或能提供的資源，我們會幫您整理一封洽詢草稿。您也可以直接聯繫 Ever Giant Trading。',
    intent:'合作意向',area:'合作領域',note:'補充說明（選填）',privacy:'請勿填寫病歷、症狀或證件資料。本頁不會自動寄信，請在郵件程式中確認後送出。',
    inspect:'預覽郵件草稿',email:'開啟郵件草稿',copy:'複製草稿',copied:'草稿已複製，可貼入您的郵件程式。',manual:'請選取上方草稿，手動複製。',
    home:'企業官網',policy:'隱私權政策',salute:'Ever Giant Trading 團隊您好，',request:'我想了解以下領域的資源與合作方式。',provide:'我們有意提供相關資源，希望洽談市場合作。',details:'希望討論的內容',thanks:'期待與您討論下一步，謝謝。'
  },
  en: {
    title:'EVER MHC | Healthcare partnerships · Ever Giant Trading',
    summary:'Ever Giant Trading connects international clients and healthcare teams for care abroad, smart screening centres, Taiwan–Japan partnerships and physician exchanges.',
    fields:'What we do',project:'Project focus',process:'How we work',faq:'FAQ',talk:'Get in touch',
    examples:'Sample enquiry',prepare:'What to share first',
    projectTitle:'Planning a smart screening centre in Taiwan',
    projectIntro:'The equipment fits, but can visitors and staff move comfortably through the space? We are exploring a screening centre with an overseas team. A floor plan helps everyone compare equipment needs, site constraints and local working practices.',
    stage:'Partnership discussions and site reviews are underway. Bookings are not open.',
    projectAsk:'Discuss the screening centre',
    space:'How would visitors move through the site?',
    spaceText:'Property owners can share floor plans, usable space and times for a visit. We trace the route from reception through waiting and screening to a consultation, looking for areas that need adjustment.',
    tech:'What does the technology require?',
    techText:'We ask the overseas team how AI would assist clinicians in reviewing images and which devices it requires. Local partners help check delivery access and room for installation.',
    teams:'Who would run the centre?',
    teamText:'We discuss staffing, training and daily responsibilities for reception, equipment operation and explaining results. The clinical team makes all medical assessments and decisions.',
    qTravel:'How do we plan health checks in Taiwan for visiting colleagues?',
    aTravel:'Tell us the group size, city, dates and languages. Interpreting and written reports may have different requirements. For example, a group might need Japanese interpreting on site and reports in English after returning home. This service is in development. Providers must confirm availability and report formats.',
    qOpinion:'Can I book care or request a second opinion in Japan here?',
    aOpinion:'We are still discussing partnerships in Japan. We do not currently accept referrals, second opinion requests or bookings here. You can tell us the service, region and language you are interested in. Please omit medical records. Providers decide on acceptance and clinical matters.',
    qTeam:'How can a physician in Taiwan enquire about a visit or training in Japan?',
    aTeam:'Share your specialty, availability and what you hope to observe, such as how a screening team divides responsibilities and explains results. EVER can approach potential hosts. The institution confirms whether it can host a visit, the programme and the dates. This page does not accept course registrations.',
    qBusiness:'When can a Japanese healthcare group discuss expansion into Taiwan?',
    aBusiness:'You can start with an initial idea. For a screening centre, describe whom you want to serve, the region you have in mind and the responsibilities you want a local partner to take on. EVER looks for medical and operations teams in Taiwan and helps both sides explore how to work together.',
    qPrivacy:'Should I include medical records or proof of identity?',
    aPrivacy:'Start with the service, location, timing and languages you need. Please keep medical records, scans, identity documents and personal health details out of this page and your enquiry email. If a provider needs more information, follow its instructions for sharing it.',
    main:'Connecting healthcare',accent:'needs and expertise',
    intro:'We connect international clients with healthcare providers and help medical teams explore partnerships across borders.',
    find:'Find a partner',offer:'Offer expertise',
    fieldTitle:'Healthcare partnerships',hint:'Choose an area to see how we bring both sides together.',needHint:'Explore the partners who could meet your needs.',offerHint:'See where your expertise could make a difference.',
    demand:'Market needs',supply:'Potential partners',taskLabel:'Our role',ask:'Discuss a partnership',
    how:'How we bring partners together',step1:'Understand the brief',step2:'Identify potential partners',step3:'Bring both sides together',
    desc1:'We ask where you need care or plan to operate, when you hope to start and which healthcare teams you want to meet.',
    desc2:'We look for providers, physicians or local operating partners that match your specialty, language and hosting needs.',
    desc3:'When both sides are interested, we arrange a discussion about scope, responsibilities, timelines and next steps.',
    background:'EVER MHC is Ever Giant Trading’s healthcare initiative. We bring international clients, healthcare providers and local teams together to explore cross-border care, plan smart screening centres and develop partnerships and physician exchanges between Taiwan and Japan.',
    company:'Healthcare at Ever Giant Trading',talkTitle:'Tell us about your project',
    direct:'Choose what you need or can offer to prepare an email draft. You can also contact Ever Giant Trading directly.',
    intent:'Your goal',area:'Area of interest',note:'Project details (optional)',privacy:'Do not include medical records, symptoms or ID details. Nothing is sent until you review and send your email.',
    inspect:'Preview email draft',email:'Open email draft',copy:'Copy draft',copied:'Draft copied. Paste it into your email app.',manual:'Select and copy the draft above.',
    home:'Company website',policy:'Privacy policy',salute:'Dear Ever Giant Trading team,',request:'I am looking for partners in the following area.',provide:'We would like to offer our expertise and discuss potential markets.',details:'Discussion points',thanks:'I look forward to discussing next steps.'
  },
  ja: {
    title:'EVER MHC｜国際医療のビジネスマッチング · Ever Giant Trading',
    summary:'Ever Giant Trading は、海外での健診・受診、スマート健診センターの開設構想、日台の医療事業連携、医師の交流・研修に関する相談を受け、提携先探しを支援します。',
    fields:'連携分野',project:'事業紹介',process:'提携の流れ',faq:'よくあるご質問',talk:'お問い合わせ',
    examples:'初回のお問い合わせ例',prepare:'最初にお知らせいただきたいこと',
    projectTitle:'台湾でのスマート健診センター開設構想',
    projectIntro:'機器を置くスペースがあっても、受診者やスタッフは無理なく移動できるでしょうか。海外の健診チームと台湾への導入を協議し、同じ平面図を見ながら、機器の要件と物件の条件、現地の業務手順を照らし合わせます。',
    stage:'現在は提携協議と候補物件の検討を進めており、予約は受け付けていません。',
    projectAsk:'健診センターの事業提携について相談する',
    space:'受診者の動線をどう確保するか',
    spaceText:'物件の所有者に有効面積、平面図、内覧可能な日時を伺います。受付、待合、検査、結果説明までの動線をたどり、調整が必要な箇所を洗い出します。',
    tech:'どのような機器や設備が必要か',
    techText:'海外の技術チームに、AIが医師の読影をどう支援するか、どの機器が必要かを伺います。現地のパートナーと搬入経路や設置スペースを確認します。',
    teams:'現地チームがどの業務を担うか',
    teamText:'受付から機器の操作、結果説明まで、業務ごとに必要な人員、研修、運営上の役割分担を話し合います。医学的な評価と判断は医療チームが行います。',
    qTravel:'海外拠点の社員が台湾で健診を受けたい場合、何を伝えればよいですか？',
    aTravel:'人数、滞在都市、希望日、必要な言語をお知らせください。当日は日本語通訳、帰国後は英文の報告書など、通訳と報告書の言語は分けてご相談いただけます。現在はサービスの企画段階で、受け入れ日程や報告書の形式は医療機関への確認が必要です。',
    qOpinion:'日本での受診やセカンドオピニオンを予約できますか？',
    aOpinion:'日本での提携は協議中です。当サイトでは紹介、セカンドオピニオンの申し込み、予約を受け付けていません。現段階では希望するサービス、地域、言語のみお知らせください。診療記録は不要です。受け入れの可否や医学的な判断は医療機関が担います。',
    qTeam:'台湾の医師が日本での施設見学や研修を希望する場合、何を伝えればよいですか？',
    aTeam:'専門分野、見学したい業務、参加できる時期をお知らせください。健診チームの役割分担や結果説明の方法など、ご希望に合う施設に EVER が打診します。受け入れの可否、研修内容、日程は先方が決定します。当サイトでは受講の申し込みは受け付けていません。',
    qBusiness:'台湾での医療事業は、どの段階から相談できますか？',
    aBusiness:'構想の段階からご相談いただけます。健診センターの場合は、対象となる方々、開設を検討している地域、現地の提携先に任せたい業務をお知らせください。EVER が台湾の医療・運営チームを探し、双方の話し合いを調整します。',
    qPrivacy:'初回の相談に診療記録や身分証明書は必要ですか？',
    aPrivacy:'ご希望のサービス、地域、時期、言語をお知らせください。このページやお問い合わせメールには、診療記録、検査画像、身分証明書、個人の病状を記載・添付しないでください。追加の資料が必要な場合は、医療機関の指定する方法でご提出ください。',
    main:'世界の医療ニーズと',accent:'専門技術をつなぐ',
    intro:'海外のお客様の健診・受診に関する窓口を探し、医療機関や医師の国際連携を支援します。',
    find:'提携先を探す',offer:'技術・サービスを提供',
    fieldTitle:'医療分野の事業連携',hint:'分野を選び、具体的な連携方法をご覧ください。',needHint:'ご希望に合う提携先をご覧ください。',offerHint:'専門性や技術を生かせるニーズをご覧ください。',
    demand:'市場のニーズ',supply:'提携先の候補',taskLabel:'商社の役割',ask:'この分野のご相談',
    how:'ニーズの確認から商談まで',step1:'ご要望を確認',step2:'提携先の候補を選定',step3:'双方の商談を調整',
    desc1:'受診や事業展開を希望する地域、時期、相談したい医療チームについて伺います。',
    desc2:'専門分野、対応言語、受け入れ条件をもとに、医療機関や医師、現地の運営パートナーを探します。',
    desc3:'双方の意向を確認し、商談を手配します。業務範囲や役割分担、日程を調整し、次の取り組みを具体化します。',
    background:'EVER MHC は Ever Giant Trading の医療・ヘルスケア事業です。商社としての国際調整の経験を生かし、海外のお客様と医療機関、現地の運営チームをつなぎます。海外での健診・受診、スマート健診センターの開設構想、日台の事業連携や医師交流について、提携先探しと役割分担の調整を支援します。',
    company:'企業サイトで医療事業を見る',talkTitle:'事業提携のご相談',direct:'ご希望の内容を選ぶとメールの下書きが作成されます。Ever Giant Trading への直接のお問い合わせも承ります。',
    intent:'ご希望',area:'連携分野',note:'ご相談内容（任意）',privacy:'病歴、症状、身分証明書の情報は入力しないでください。自動送信はされません。メールアプリで確認のうえ送信してください。',
    inspect:'下書きを確認',email:'メールを作成',copy:'下書きをコピー',copied:'コピーしました。メールアプリに貼り付けてください。',manual:'上の下書きを選択してコピーしてください。',
    home:'企業サイト',policy:'プライバシーポリシー',salute:'Ever Giant Trading ご担当者様',request:'下記の分野で提携先を探しています。',provide:'当方の技術やサービスを提供し、市場開拓についてご相談したく存じます。',details:'相談内容',thanks:'どうぞよろしくお願いいたします。'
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
const contactLink = document.querySelector('#contact .email');
let index = 0;
let chosen = false;
let copyRequest = 0;

function updateDraft() {
  copyRequest++;
  const t = copy[language.value];
  const item = cases[index][language.value];
  const needs = role.value === 'need';
  const subject = ['EVER MHC',item.title,needs ? t.find : t.offer].join(' | ');
  const message = details.value.trim();
  draft.value = [t.salute, '', needs ? t.request : t.provide, item.title,
    message ? t.details + ' — ' + message : '', '', t.thanks].join('\n');
  byId('mail').href = contactLink.href + '?subject=' + encodeURIComponent(subject)
    + '&body=' + encodeURIComponent(draft.value);
  feedback.textContent = '';
}

function setCase(i) {
  index = i;
  topic.value = String(i);
  const t = copy[language.value];
  const item = cases[i][language.value];
  for (const k of ['supply','demand','task']) byId(k).textContent = item[k];
  const needs = role.value === 'need';
  byId('example').textContent = needs ? item.needExample : item.offerExample;
  details.placeholder = needs ? item.next : item.offerNext;
  byId('checklist').textContent = details.placeholder;
  document.querySelectorAll('[data-intent]').forEach(btn =>
    btn.setAttribute('aria-pressed',String(btn.dataset.intent === role.value)));
  topics.forEach((btn,n) => btn.setAttribute('aria-pressed',String(n === i)));
  byId('hint').textContent = chosen ? t[role.value+'Hint'] : t.hint;
  byId('pair').dataset.role = chosen ? role.value : '';
  updateDraft();
}

function renderLanguage() {
  const lang = language.value;
  const t = copy[lang];
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : lang;
  document.title = t.title;
  document.querySelector('meta[name="description"]').content = t.summary;
  document.querySelectorAll('[data-t]').forEach(el => el.textContent=t[el.dataset.t]);
  topics.forEach((btn,i) => {
    const title = cases[i][lang].title;
    btn.querySelector('span').textContent = title;
    topic.options[i] = new Option(title,String(i));
  });
  setCase(index);
}

function setRole(value) {
  chosen = true;
  role.value = value;
  setCase(index);
}
topics.forEach((el,i) => el.addEventListener('click',()=>setCase(i)));
document.querySelectorAll('a[data-role]').forEach(el => {
  el.addEventListener('click',()=>setRole(el.dataset.role));
});
topic.addEventListener('change',()=>setCase(Number(topic.value)));
byId('projectLink').addEventListener('click',()=>setCase(1));
document.querySelectorAll('[data-intent]').forEach(btn => {
  btn.addEventListener('click',()=>setRole(btn.dataset.intent));
});
language.addEventListener('change',renderLanguage);
role.addEventListener('change',()=>setRole(role.value));
details.addEventListener('input',updateDraft);
byId('copy').addEventListener('click',async()=>{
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
