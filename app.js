'use strict';

const cases = [
  {id:'logistics-analysis',number:'01',phase:'改善を実施',category:'物流・見える化',topics:['logistics','digital'],title:'構内物流の分析とフォークリフト台数の削減',sector:'電気機械器具製造業',summary:'カメラ映像からフォークリフトの動きを分析して構内物流のムダを確認し、その結果をもとに改善を進めました。フォークリフトの台数削減につながった事例です。',result:'フォークリフトの台数削減を実現',problem:'構内物流のどこにムダがあるかを調べ、必要な設備台数を検討することが課題でした。',action:'カメラ映像をAIで分析する現場生産性分析ツールを導入しました。フォークリフトの動きを分析し、構内物流のムダを抽出しました。',outcome:'分析結果を基に改善を進め、フォークリフト台数の削減を実現しました。',note:'削減台数・削減率は非掲載です。'},
  {id:'leader-development',number:'02',phase:'育成を実施',category:'現場改善・人材育成',topics:['people'],title:'海外製造拠点の改善リーダー育成',sector:'生産用機械器具製造業',summary:'海外製造拠点のリーダー候補者に、トヨタ生産方式や5Sの講義と現場での実践指導を行いました。この取り組みを通じて、改善活動を担うキーパーソン3名を育成しました。',result:'改善キーパーソン3名を育成',problem:'海外製造現場で改善活動を進めるため、現場のリーダー候補者への指導が必要でした。',action:'製造現場のリーダー候補者を対象に、トヨタ生産方式・5Sの講義と、現場での実践指導を行いました。',outcome:'改善キーパーソン3名を育成しました。',note:'企業名・実施年は非掲載です。'},
  {"id": "production-planning", "number": "03", "category": "生産計画・需要予測", "topics": ["planning", "digital"], "phase": "分析・運用設計", "title": "内示・受注データを使った生産計画の見直し", "sector": "電子部品関連製造業", "summary": "内示と実際の受注量の違いを調べ、受注確定率を算出し、必要な在庫量を概算しました。季節や市況による変化も考慮し、生産量の決め方と見直しの手順を検討しました。", "result": "受注確定率の算出・必要在庫の概算を実施", "problem": "顧客の内示より実際の受注が少なく、内示通りに生産すると在庫過多になる状況でした。また、生産管理に用いるExcelの計算が重く、日々の計画作成にも負荷がかかっていました。", "action": "内示に対する実際の受注の比率から受注確定率を算出し、生産量を予測する方式を検討しました。季節変動や市況の変化を考慮し、予測と実績のずれを監視して見直す運用を助言しました。品種別の月内出荷傾向から必要在庫を概算し、Excelについてはデータの流れの整理、VBA化・Power Query活用の方針を提案しました。", "outcome": "過去データに基づく受注確定率の算出と、月初に必要となる在庫量の概算を実施しました。生産量・在庫水準の判断と、Excel処理の見直しに向けた方針を具体化しました。", "deliverables": ["受注確定率と実績の比較方法", "品種別の出荷傾向・必要在庫の概算", "Excel処理を見直すためのデータフロー"], "note": "支援終了時点でVBA化は未実施です。在庫削減や処理時間短縮の実績値としては掲載していません。"},
  {"id": "smart-factory", "number": "04", "category": "業務改革・ローコード", "topics": ["digital", "people"], "phase": "構想・試作", "title": "既存システムの活用方針と現場入力アプリの試作", "sector": "電気機械器具製造業", "summary": "導入済みの生産管理・図面管理システムと部門ごとのExcel業務を確認し、活用方針と実施計画を整理しました。企業側で現場入力アプリを試作する段階まで支援しました。", "result": "部門間で方針を共有し、Power Appsの試作に着手", "problem": "生産管理・図面管理システムを導入していた一方、十分に活用しきれず、営業・設計・製造で個別のExcel業務が残っていました。何をつなぎ、どこから改善するかを共有する必要がありました。", "action": "現状のヒアリングから課題リストを作成し、受注・設計・生産情報をつなぐ将来像と実施スケジュールを整理しました。Power Appsによる現場の着手・完了入力、Power Queryによるデータ抽出・加工を提案し、実務を題材に操作を指導しました。部門を越えて学ぶキーパーソンの育成も助言しました。", "outcome": "目指す姿と取り組む課題の認識をそろえ、実施計画を具体化しました。現場入力アプリは、企業側で動作する試作品を作る段階まで進みました。", "deliverables": ["システム活用の将来像・課題リスト", "段階的な実施スケジュール", "現場入力アプリの試作・データ加工の実践指導"], "note": "試作段階の事例です。納品リストの自動生成や全社への本格展開は、支援終了時点で未完了です。"},
  {"id": "inventory-design", "number": "05", "category": "在庫管理・ERP活用", "topics": ["planning", "logistics", "digital"], "phase": "運用の試行", "title": "既存ERPを使った部品在庫管理の試行", "sector": "電気機械器具製造業", "summary": "追加システムの導入費用と運用負荷を比較し、既存ERPを使って重点管理品の入出庫管理を試行しました。約2週間の試行範囲では、棚卸時にデータと現物の数量が一致することを確認しました。", "result": "試行対象で、棚卸時の在庫差異がないことを確認", "problem": "調達リードタイムが長期化し、部品の見込み発注に対応する必要がありました。在庫データと現物のずれは、組立の遅れや余分な発注につながっていました。", "action": "重点管理する部品を選び、マスターデータ、入出庫の登録方法、倉庫の現品管理、担当部門の役割を整理しました。追加システムの導入費・維持費も比較し、既存ERPの在庫管理機能で始める方法を選択しました。入出庫リストや部品表を用いた運用を試行し、継続できる手順を検討しました。", "outcome": "約2週間の試行範囲では、棚卸でデータと現物の在庫差異がないことを確認。重点管理品の数量を把握する運用を開始し、納期回答にも活用する流れを整えました。", "deliverables": ["重点管理品の選定・マスター整備", "入出庫登録と現品管理の運用手順", "試行後の棚卸確認・今後の改善方針"], "note": "差異がなかったのは試行対象・試行期間の範囲です。バーコード活用と対象品種の拡大は、今後の改善として提案しました。"},
  {"id": "automation-investment", "number": "06", "category": "工程自動化・投資判断", "topics": ["investment"], "phase": "対象選定・投資計画", "title": "工程自動化の対象選定と投資効果の算出", "sector": "電子部品関連製造業", "summary": "品種別の生産量や作業時間、材料の扱いやすさを調べ、自動化する工程と導入候補装置を選びました。効果額の算出と投資回収期間の考え方を通じて、予算規模を検討する支援を行いました。", "result": "対象工程・導入候補装置・投資判断の道筋を整理", "problem": "製造人材の確保が難しい中で、自動化を進めたいものの、どの工程から始めるか、いくら投資できるかを判断しにくい状況でした。柔軟な材料の取り扱いなど、技術面の制約もありました。", "action": "品種別の生産量と作業工数を把握し、改善効果の大きい対象工程を選定しました。手作業を残す部分も含めて実現しやすい自動化範囲を検討しました。作業標準時間と時間当たり費用から効果額を算出し、回収期間を使って投資可能額を見積もる方法を助言しました。装置メーカーとの検討・品質確認・発注までの進め方を整理しました。", "outcome": "自動化の対象と導入候補装置を選定し、効果額を算出しました。社内で予算規模を判断し、メーカーとの詳細検討へ進むための計画を具体化しました。", "deliverables": ["品種・工程別の自動化候補の整理", "標準時間に基づく効果額・投資判断方法", "装置導入に向けた実施スケジュール"], "note": "CASE 03と同じ支援先で扱った別テーマです。装置導入後の省人化・投資回収の実績を示す事例ではありません。"},
  {"id": "cutting-investment", "number": "07", "category": "設備投資・事業計画", "topics": ["investment"], "phase": "計画策定", "title": "カッティング工程の設備投資計画", "sector": "サイン製作・施工関連業", "summary": "手作業のカッティング工程で生産能力が不足していたため、NC設備の導入を検討しました。設備の機能と改善効果の関係を整理し、技術習得から量産化までを事業計画にまとめる支援を行いました。", "result": "設備投資の必要性・期待効果・実施計画を整理", "problem": "印刷に比べて手作業のカッティング工程の能力が低く、生産のボトルネックとなっていました。厚みのある素材や複雑な形状への対応、作業負荷・安全面の改善も課題でした。", "action": "工程ごとの処理時間と加工上の制約を整理し、NC設備の機能と課題の対応関係を明確にしました。既存製品の生産性改善に加え、加工できる素材・形状の拡大、新製品開発、技術習得と量産化までを事業計画として整理する支援を行いました。", "outcome": "設備導入の必要性と期待効果を整理し、技術習得から量産化までの実施体制・取り組みの順序を事業計画として具体化しました。", "deliverables": ["現状工程とボトルネックの整理", "設備機能と改善効果の対応づけ", "設備投資・技術習得・事業化の計画"], "note": "計画策定支援の事例です。計画書の生産性向上目標を、導入後の達成実績としては掲載していません。"},
  {"id": "integrated-production", "number": "08", "category": "生産体制・事業計画", "topics": ["investment", "planning"], "phase": "計画策定", "title": "金型から成形までの一貫生産計画", "sector": "金型製造業", "summary": "顧客の設備で行っていた成形テストを自社で担うため、成形機の導入と技術習得の計画を検討しました。金型開発の待ち時間を減らすことと、成形品の供給体制を作ることの両面から事業計画を整理しました。", "result": "設備・技術習得・試作・量産をつなぐ計画を整理", "problem": "金型の製造後、顧客の設備でテストするため、輸送や日程調整による待ち時間が発生していました。成形品の納入要望に応えるには、設備だけでなく成形技術と量産体制も必要でした。", "action": "自社に成形機を導入する構想について、金型設計から試作・量産までの工程を整理しました。設備の役割、技術習得、顧客・設備メーカーとの連携、立ち上げのスケジュールを事業計画にまとめる支援を行いました。", "outcome": "金型開発のリードタイム短縮と成形品の供給を目指し、必要設備・実施体制・段階的な進め方を計画として具体化しました。", "deliverables": ["一貫生産に向けた工程・設備構成", "成形技術の習得と外部連携の体制", "試作から量産への移行スケジュール"], "note": "計画策定支援の事例です。設備導入完了、リードタイム短縮の達成実績としては掲載していません。"},
  {"id": "new-product-production", "number": "09", "category": "新製品・量産化計画", "topics": ["investment"], "phase": "計画策定", "title": "新製品の量産化と販路展開の事業計画", "sector": "金属加工業", "summary": "新製品の加工上の課題と顧客ニーズを結びつけ、設備投資から技術開発、試作、量産までの段取りを整理しました。", "result": "技術開発・量産化・販路展開の計画策定を支援", "problem": "新たな用途に向けた製品を事業化するため、加工品質を安定させる設備と技術を確立し、試作から量産供給へ移る道筋を示す必要がありました。", "action": "加工設備の導入目的と顧客の要求を整理しました。設備メーカー・商社との技術開発、顧客向け試作、量産体制の構築、その後の販路展開を段階的な取り組みとしてまとめ、収益計画と整合する事業計画の策定を支援しました。", "outcome": "技術開発と事業化をつなぐ実施体制・工程・収益計画を整理し、新たな市場への展開を進めるための事業計画を具体化しました。", "deliverables": ["設備投資と製品・市場ニーズの整理", "技術開発・試作・量産化の段階計画", "販路展開と収益計画の整理"], "note": "計画策定支援の事例です。計画書に記載された売上目標や量産化後の効果を、達成済みの実績としては掲載していません。"}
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
    "description": "内示・受注・出荷などのデータを調べ、生産量や在庫水準の決め方を検討します。計画を作成する手順や発注方法も確認し、必要に応じてERP・MESなどの既存システムを使った運用を見直します。",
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
    "description": "人・設備・モノがどのように動いているかを現場で確認し、待ち時間や移動などのムダを調べます。必要に応じてIoTやAIを使った分析も行い、その結果をもとに作業手順や設備の使い方を検討します。",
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
    "description": "5S・IE・リーンの考え方を説明し、現場で起きている問題を題材に改善を進めます。講義だけでなく、担当者の方が実際に分析や改善を行う時間を設け、社内で活動を続けるための進め方を指導します。",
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
    "description": "現在の業務手順とデータの流れを確認し、どの作業を変えると負担を減らせるかを検討します。Excel・クラウド・ローコードツール・生成AIなどの中から業務に合う方法を選び、試作や使い方の指導を行います。",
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
  [['取り組んだ課題',item.problem],['支援・実務の内容',item.action],['成果・支援した範囲',item.outcome]].forEach(([heading,text])=>{
    const h=document.createElement('h3');h.textContent=heading;
    const p=document.createElement('p');p.textContent=text;
    content.append(h,p);
  });
  if(item.deliverables?.length){
    const heading=document.createElement('h3');heading.textContent='具体化したこと';
    const list=document.createElement('ul');
    item.deliverables.forEach(text=>{const li=document.createElement('li');li.textContent=text;list.append(li);});
    content.append(heading,list);
  }
  const note=document.createElement('p');note.className='dialog-note';note.textContent=item.note;content.append(note);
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
  showContact.innerHTML=open?'フォームを閉じる <span aria-hidden="true">−</span>':'お問い合わせフォームを開く <span aria-hidden="true">↗</span>';
  const iframe=document.querySelector('#google-form');
  if(open&&!iframe.hasAttribute('src'))iframe.src=iframe.dataset.src;
  if(open)form.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
});
document.querySelector('#copyright-year').textContent=new Date().getFullYear();
renderCases();
