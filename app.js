'use strict';

const cases = [
  {
    "id": "logistics-analysis",
    "number": "01",
    "phase": "改善を実施",
    "category": "物流・見える化",
    "topics": [
      "logistics",
      "digital"
    ],
    "title": "構内物流の分析とフォークリフト台数の削減",
    "sector": "電気機械器具製造業",
    "summary": "カメラ映像からフォークリフトの動きを分析し、構内物流を改善しました。必要な台数を見直し、台数削減につなげました。",
    "problem": "構内物流のムダを把握し、必要なフォークリフト台数を検討する必要がありました。",
    "action": "カメラ映像をAIで分析するツールを導入し、フォークリフトの動きから構内物流のムダを調べました。",
    "outcome": "分析結果をもとに改善を進め、フォークリフトの台数を削減しました。",
    "note": ""
  },
  {
    "id": "leader-development",
    "number": "02",
    "phase": "育成を実施",
    "category": "現場改善・人材育成",
    "topics": [
      "people"
    ],
    "title": "海外製造拠点の改善リーダー育成",
    "sector": "生産用機械器具製造業",
    "summary": "海外製造拠点でトヨタ生産方式・5Sの講義と実践指導を行い、改善リーダー3名を育成しました。",
    "problem": "海外製造拠点で改善活動を進めるため、現場のリーダー育成が必要でした。",
    "action": "リーダー候補者にトヨタ生産方式・5Sを教え、現場で改善を実践する指導を行いました。",
    "outcome": "改善活動を担うリーダー3名を育成しました。",
    "note": ""
  },
  {
    "id": "production-planning",
    "number": "03",
    "category": "生産計画・需要予測",
    "topics": [
      "planning",
      "digital"
    ],
    "phase": "分析・運用設計",
    "title": "内示・受注データを使った生産計画の見直し",
    "sector": "電子部品関連製造業",
    "summary": "内示と受注実績から受注確定率を算出し、必要在庫量を概算しました。生産計画の作り方とExcel処理の見直しを支援しました。",
    "problem": "内示どおりに生産すると在庫が余り、生産管理に使うExcelの計算にも時間がかかっていました。",
    "action": "内示に対する受注の比率を求め、季節や市況による変化に応じて見直す方法を提案しました。品種別の出荷傾向から必要在庫量を概算し、Excelのデータ処理やVBA・Power Queryの使い方も検討しました。",
    "outcome": "受注確定率の算出と月初に必要な在庫量の概算を行い、生産量の判断とExcel処理の見直し方針をまとめました。",
    "note": "VBA化は支援終了時点で未実施です。"
  },
  {
    "id": "smart-factory",
    "number": "04",
    "category": "業務改革・ローコード",
    "topics": [
      "digital",
      "people"
    ],
    "phase": "構想・試作",
    "title": "既存システムの活用方針と現場入力アプリの試作",
    "sector": "電気機械器具製造業",
    "summary": "生産管理・図面管理システムとExcel業務を見直し、現場入力アプリの試作まで支援しました。",
    "problem": "導入済みのシステムが十分に使われず、営業・設計・製造の各部門でExcelによる個別管理が残っていました。",
    "action": "受注・設計・生産情報の管理方法と改善課題を確認し、実施計画を作成しました。Power Appsによる作業の着手・完了入力と、Power Queryによるデータ抽出・加工を提案し、実務に沿って操作を指導しました。部門をまたいで改善を進める担当者の育成も助言しました。",
    "outcome": "各部門で改善課題と実施計画を共有し、企業側で現場入力アプリの試作品を作成しました。",
    "note": "納品リストの自動生成と全社展開は、支援終了時点で未完了です。"
  },
  {
    "id": "inventory-design",
    "number": "05",
    "category": "在庫管理・ERP活用",
    "topics": [
      "planning",
      "logistics",
      "digital"
    ],
    "phase": "運用の試行",
    "title": "既存ERPを使った部品在庫管理の試行",
    "sector": "電気機械器具製造業",
    "summary": "既存ERPで部品の入出庫管理を試行しました。約2週間の試行対象では、棚卸時にデータと現物の数量が一致しました。",
    "problem": "調達リードタイムの長期化に伴い、部品の見込み発注が必要になりました。在庫データと現物のずれが、組立の遅れや余分な発注につながっていました。",
    "action": "重点管理する部品を選び、マスターデータ、入出庫の登録方法、倉庫での管理方法、担当部門の役割を決めました。追加システムの費用と運用負荷を比較し、既存ERPで管理する方法を選びました。",
    "outcome": "約2週間の試行対象では、棚卸時にデータと現物の数量が一致しました。管理した数量は納期回答にも活用しました。",
    "note": "バーコードの活用と対象品種の拡大は、今後の改善として提案しました。"
  },
  {
    "id": "automation-investment",
    "number": "06",
    "category": "工程自動化・投資判断",
    "topics": [
      "investment"
    ],
    "phase": "対象選定・投資計画",
    "title": "工程自動化の対象選定と投資効果の算出",
    "sector": "電子部品関連製造業",
    "summary": "生産量・作業時間・材料の扱いやすさから自動化の対象工程と候補装置を選び、投資額の検討を支援しました。",
    "problem": "人手不足に対応するため、どの工程を自動化し、いくら投資するかを決める必要がありました。柔軟な材料を扱うなど、技術面の制約もありました。",
    "action": "品種別の生産量と作業工数を調べ、手作業を残す部分も含めて自動化の範囲を検討しました。標準時間と時間当たり費用から効果額を算出し、回収期間から投資可能額を見積もる方法を助言しました。装置メーカーとの検討、品質確認、発注までの計画も作成しました。",
    "outcome": "対象工程と候補装置を選び、効果額を算出しました。予算規模の判断と、メーカーとの詳細検討に使う計画をまとめました。",
    "note": "装置導入前の計画支援です。"
  },
  {
    "id": "cutting-investment",
    "number": "07",
    "category": "設備投資・事業計画",
    "topics": [
      "investment"
    ],
    "phase": "計画策定",
    "title": "カッティング工程の設備投資計画",
    "sector": "サイン製作・施工関連業",
    "summary": "手作業のカッティング工程についてNC設備の導入を検討し、技術習得から量産化までの事業計画策定を支援しました。",
    "problem": "印刷に比べて手作業のカッティング工程の能力が低く、全体の生産量を制約していました。厚い素材や複雑な形状への対応と、安全性の改善も課題でした。",
    "action": "工程ごとの処理時間と加工上の制約を調べ、NC設備で改善できる点を確認しました。加工できる素材・形状の拡大や新製品開発も含めて、技術習得と量産化の計画づくりを支援しました。",
    "outcome": "設備の必要性、期待効果、実施体制とスケジュールを事業計画にまとめました。",
    "note": "設備導入前の計画支援です。"
  },
  {
    "id": "integrated-production",
    "number": "08",
    "category": "生産体制・事業計画",
    "topics": [
      "investment",
      "planning"
    ],
    "phase": "計画策定",
    "title": "金型から成形までの一貫生産計画",
    "sector": "金型製造業",
    "summary": "顧客側で行っていた成形テストを自社で担うため、成形機の導入と技術習得、量産化の計画策定を支援しました。",
    "problem": "金型完成後に顧客の設備でテストするため、輸送や日程調整による待ち時間が発生していました。成形品の納入要望に応えるには、成形技術と量産体制も必要でした。",
    "action": "自社に成形機を導入する計画について、金型設計から試作・量産までの工程を確認しました。設備、技術習得、顧客・設備メーカーとの連携方法と立ち上げ日程を事業計画にまとめる支援を行いました。",
    "outcome": "金型開発の待ち時間を減らし、成形品を供給するための設備・実施体制・スケジュールをまとめました。",
    "note": "設備導入前の計画支援です。"
  },
  {
    "id": "new-product-production",
    "number": "09",
    "category": "新製品・量産化計画",
    "topics": [
      "investment"
    ],
    "phase": "計画策定",
    "title": "新製品の量産化と販路展開の事業計画",
    "sector": "金属加工業",
    "summary": "新製品の加工条件と顧客の要求を確認し、設備投資から技術開発・量産・販売までの事業計画策定を支援しました。",
    "problem": "新製品を事業化するため、加工品質を安定させ、試作から量産供給へ移る計画が必要でした。",
    "action": "設備の導入目的と顧客の要求を確認し、設備メーカー・商社との技術開発、顧客向け試作、量産化、販路開拓の計画づくりを支援しました。収益計画との整合性も確認しました。",
    "outcome": "技術開発から販売までの実施体制、工程、収益計画を事業計画にまとめました。",
    "note": "量産化・販売開始前の計画支援です。"
  }
];

const solutions = {
  "planning": {
    "problem": "生産計画・在庫管理のご相談",
    "items": [
      "生産計画の作成や修正に時間がかかっている",
      "過剰在庫がある一方で、欠品も起きている",
      "調達リードタイムの変化に対応する必要がある"
    ],
    "support": "生産計画と在庫管理の見直し",
    "description": "内示・受注・出荷データから、生産量や在庫水準の決め方を検討します。計画作成や発注の手順、ERP・MESの運用も見直します。",
    "tags": [
      "生産計画",
      "在庫管理",
      "ERP・MES"
    ]
  },
  "logistics": {
    "problem": "構内物流・倉庫業務のご相談",
    "items": [
      "人や設備の動きと作業時間を把握したい",
      "倉庫や構内物流の運用を見直したい",
      "稼働実態を基に必要な設備台数を検討したい"
    ],
    "support": "動線・稼働状況の分析と改善",
    "description": "人・設備・モノの動きから、待ち時間や余分な移動を調べます。IoTやAIによる分析も使い、作業手順や設備の使い方を見直します。",
    "tags": [
      "構内物流",
      "稼働分析",
      "IoT・AI"
    ]
  },
  "people": {
    "problem": "改善活動・人材育成のご相談",
    "items": [
      "5Sに取り組んでいるが、活動が定着しない",
      "改善を担当する現場リーダーを育てたい",
      "海外拠点でも改善活動を進めたい"
    ],
    "support": "現場での実践指導とリーダー育成",
    "description": "5S・IE・リーンの講義と、現場での実践指導を行います。担当者の方が分析から改善まで経験し、社内で活動を続けられるよう指導します。",
    "tags": [
      "5S・IE",
      "改善リーダー育成",
      "海外現場指導"
    ]
  },
  "digital": {
    "problem": "IT活用・業務効率化のご相談",
    "items": [
      "Excelの集計や資料作成に時間がかかっている",
      "導入済みのシステムを十分に活用できていない",
      "担当者が自分で使い続けられるツールを作りたい"
    ],
    "support": "業務の確認とIT活用の検討",
    "description": "業務手順とデータの流れを確認し、集計や入力の手間を減らします。Excel・クラウド・ローコードツール・生成AIなどを使い、試作と操作指導を行います。",
    "tags": [
      "Excel・クラウド",
      "ローコード・生成AI",
      "業務設計"
    ]
  }
};

const grid = document.querySelector('#case-grid');
const dialog = document.querySelector('#case-dialog');
let selectedTopic = 'planning';
let caseTrigger = null;

function renderCases(filter='all') {
  const shown = cases.filter(item => filter==='all'||item.topics.includes(filter));
  grid.replaceChildren(...shown.map(item => {
    const article = document.createElement('article');
    article.className = 'case-card';
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-haspopup','dialog');
    button.setAttribute('aria-label',`${item.title} 詳細を見る`);
    button.innerHTML = `<div class="case-heading"><p class="case-label">${item.category} ／ ${item.phase}</p><h3>${item.title}</h3><p class="case-sector">${item.sector}</p></div><div class="case-description"><p>${item.summary}</p><span class="case-detail-link">詳しく読む</span></div>`;
    button.addEventListener('click',()=>openCase(item,button));
    article.append(button);
    return article;
  }));
  document.querySelector('#case-count').textContent=shown.length;
  document.querySelectorAll('[data-filter]').forEach(button=>{
    const active=button.dataset.filter===filter;
    button.classList.toggle('active',active);
    button.setAttribute('aria-pressed',String(active));
  });
}

function selectTopic(topic,focus=false) {
  if(!solutions[topic]) return;
  selectedTopic=topic;
  document.querySelectorAll('[data-topic]').forEach(button=>{
    const active=button.dataset.topic===topic;
    button.setAttribute('aria-selected',String(active));
    button.tabIndex=active?0:-1;
    if(active&&focus) button.focus();
  });
  const item=solutions[topic];
  document.querySelector('#solution-panel').setAttribute('aria-labelledby',`tab-${topic}`);
  document.querySelector('#problem-title').innerHTML=item.problem;
  document.querySelector('#problem-list').replaceChildren(...item.items.map(text=>{
    const li=document.createElement('li');li.textContent=text;return li;
  }));
  document.querySelector('#support-title').innerHTML=item.support;
  document.querySelector('#support-description').textContent=item.description;
  document.querySelector('#support-tags').replaceChildren(...item.tags.map(text=>{
    const span=document.createElement('span');span.textContent=text;return span;
  }));
}

function openCase(item,trigger) {
  caseTrigger=trigger;
  document.querySelector('#dialog-category').textContent=`事例 ${item.number} ／ ${item.category}`;
  document.querySelector('#dialog-title').textContent=item.title;
  document.querySelector('#dialog-sector').textContent=item.sector;
  const content=document.querySelector('#dialog-content');
  content.replaceChildren();
  [['課題',item.problem],['支援内容',item.action],['結果',item.outcome]].forEach(([heading,text])=>{
    const h=document.createElement('h3');h.textContent=heading;
    const p=document.createElement('p');p.textContent=text;
    content.append(h,p);
  });

  if(item.note){const note=document.createElement('p');note.className='dialog-note';note.textContent=item.note;content.append(note);}
  dialog.showModal();document.body.classList.add('modal-open');dialog.scrollTop=0;
  document.querySelector('.dialog-close').focus();
}

function closeCase(){if(dialog.open) dialog.close();}
dialog.addEventListener('close',()=>{document.body.classList.remove('modal-open');caseTrigger?.focus();});
dialog.querySelector('.dialog-close').addEventListener('click',closeCase);
dialog.addEventListener('click',event=>{
  if(event.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)closeCase();
});
dialog.querySelector('.dialog-contact').addEventListener('click',()=>{closeCase();document.querySelector('#show-contact').focus({preventScroll:true});});

document.querySelectorAll('[data-topic]').forEach(button=>{
  button.addEventListener('click',()=>selectTopic(button.dataset.topic));
  button.addEventListener('keydown',event=>{
    const keys=['ArrowLeft','ArrowRight','Home','End'];if(!keys.includes(event.key))return;
    event.preventDefault();
    const tabs=[...document.querySelectorAll('[data-topic]')];let index=tabs.indexOf(button);
    if(event.key==='Home')index=0;else if(event.key==='End')index=tabs.length-1;else index=(index+(event.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length;
    selectTopic(tabs[index].dataset.topic,true);
  });
});
document.querySelectorAll('[data-topic-link]').forEach(link=>link.addEventListener('click',()=>selectTopic(link.dataset.topicLink)));
document.querySelector('.related-link').addEventListener('click',()=>renderCases(selectedTopic));
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>renderCases(button.dataset.filter)));

const menuToggle=document.querySelector('.menu-toggle');
const navigation=document.querySelector('#navigation');
function closeMenu(){menuToggle.setAttribute('aria-expanded','false');menuToggle.setAttribute('aria-label','メニューを開く');navigation.classList.remove('is-open');}
menuToggle.addEventListener('click',()=>{
  const open=menuToggle.getAttribute('aria-expanded')!=='true';
  menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'メニューを閉じる':'メニューを開く');navigation.classList.toggle('is-open',open);
});
navigation.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&menuToggle.getAttribute('aria-expanded')==='true'){closeMenu();menuToggle.focus();}});
window.addEventListener('resize',()=>{if(window.innerWidth>800)closeMenu();});

const showContact=document.querySelector('#show-contact');
showContact.addEventListener('click',()=>{
  const form=document.querySelector('#contact-form');
  const open=showContact.getAttribute('aria-expanded')!=='true';
  form.hidden=!open;showContact.setAttribute('aria-expanded',String(open));
  showContact.textContent=open?'フォームを閉じる':'お問い合わせフォームを開く';
  const iframe=document.querySelector('#google-form');
  if(open&&!iframe.hasAttribute('src'))iframe.src=iframe.dataset.src;
  if(open)form.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
document.querySelector('#copyright-year').textContent=new Date().getFullYear();
renderCases();
