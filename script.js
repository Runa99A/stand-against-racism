/* ==========================================================================
   STAND AGAINST RACISM — interactions & data
   The directory below preserves every organization, phone number, email,
   website and service description from the original resource brief.
   ========================================================================== */

/* ---------- i18n core ----------
   Static HTML text is translated by walking text nodes and matching them
   against the source string list. Dynamically rendered content uses t().
*/
const SOURCE = window.I18N_SOURCE || [];
const DICT = window.I18N || {};
const LANG_CODES = { en:'EN', de:'DE', 'zh-CN':'ZH', ja:'JA', ko:'KO', fr:'FR', es:'ES', hi:'HI', ur:'UR', ms:'MS', ar:'AR' };
let currentLang = 'en';
let tMap = new Map();
const originalNodes = new WeakMap();

const germanyText = {
 de:['Deutschland','Polizei','Feuerwehr und Rettungsdienst','Beratung zu Diskriminierung, deinen Rechten und Hilfsangeboten.','Finde Beratung vor Ort nach rassistischer, antisemitischer oder rechter Gewalt.','Telefonische Unterstützung für Betroffene von Straftaten.','Telefonische Unterstützung bei seelischen Belastungen auf Deutsch.','Asiatisch-deutsches Netzwerk für Begegnungen, Kultur und Medien.'],
  "en": [
    "Germany",
    "Police",
    "Fire & ambulance",
    "Advice on discrimination, your rights and available support.",
    "Find local counselling after racist, antisemitic or far-right violence.",
    "Telephone support for people affected by crime.",
    "Emotional support by phone in German.",
    "Asian German network for community events, culture and media."
  ],
  "zh-CN": [
    "德国",
    "报警",
    "消防和急救",
    "提供歧视问题咨询，介绍相关权利和求助渠道。",
    "查找当地为遭遇种族主义、反犹或极右翼暴力的人提供的咨询服务。",
    "为犯罪受害者提供电话支持。",
    "提供德语电话倾听与情绪支持。",
    "德国亚裔社群网络，关注社区活动、文化与媒体。"
  ],
  "ja": [
    "ドイツ",
    "警察",
    "消防・救急",
    "差別に関する権利や支援の相談。",
    "人種差別、反ユダヤ主義、極右による暴力の地域相談窓口。",
    "犯罪被害者の電話相談。",
    "ドイツ語による心の電話相談。",
    "ドイツのアジア系コミュニティの文化・メディア活動。"
  ],
  "ko": [
    "독일",
    "경찰",
    "소방 및 구급",
    "차별 관련 권리와 지원 상담.",
    "인종차별, 반유대주의 및 극우 폭력 피해 지역 상담소 찾기.",
    "범죄 피해자 전화 상담.",
    "독일어 정서 지원 전화.",
    "독일 아시아계 커뮤니티의 문화 및 미디어 네트워크."
  ],
  "fr": [
    "Allemagne",
    "Police",
    "Pompiers et secours",
    "Conseils sur les discriminations, vos droits et les aides.",
    "Trouver un soutien local après des violences racistes, antisémites ou d’extrême droite.",
    "Aide téléphonique aux victimes d’infractions.",
    "Écoute téléphonique en allemand.",
    "Réseau germano-asiatique pour la culture, les médias et les rencontres."
  ],
  "es": [
    "Alemania",
    "Policía",
    "Bomberos y ambulancia",
    "Orientación sobre discriminación, derechos y apoyo.",
    "Apoyo local tras violencia racista, antisemita o de extrema derecha.",
    "Atención telefónica a víctimas de delitos.",
    "Apoyo emocional por teléfono en alemán.",
    "Red asiático-alemana de cultura, medios y eventos comunitarios."
  ],
  "hi": [
    "जर्मनी",
    "पुलिस",
    "दमकल और एम्बुलेंस",
    "भेदभाव, अधिकारों और सहायता पर सलाह।",
    "नस्लवादी, यहूदी विरोधी या धुर दक्षिणपंथी हिंसा के बाद स्थानीय परामर्श खोजें।",
    "अपराध पीड़ितों के लिए फोन सहायता।",
    "जर्मन भाषा में फोन पर भावनात्मक सहायता।",
    "एशियाई जर्मन समुदाय का सांस्कृतिक और मीडिया नेटवर्क।"
  ],
  "ur": [
    "جرمنی",
    "پولیس",
    "فائر بریگیڈ اور ایمبولینس",
    "امتیازی سلوک، حقوق اور مدد سے متعلق مشورہ۔",
    "نسل پرستانہ، یہود مخالف یا انتہائی دائیں بازو کے تشدد کے بعد مقامی مشاورت تلاش کریں۔",
    "جرائم کے متاثرین کے لیے فون پر مدد۔",
    "جرمن زبان میں فون پر جذباتی مدد۔",
    "ایشین جرمن کمیونٹی کا ثقافتی اور میڈیا نیٹ ورک۔"
  ],
  "ms": [
    "Jerman",
    "Polis",
    "Bomba dan ambulans",
    "Nasihat tentang diskriminasi, hak dan sokongan.",
    "Cari kaunseling tempatan selepas keganasan perkauman, antisemitik atau pelampau kanan.",
    "Sokongan telefon untuk mangsa jenayah.",
    "Sokongan emosi melalui telefon dalam bahasa Jerman.",
    "Rangkaian komuniti Asia-Jerman untuk acara, budaya dan media."
  ],
  "ar": [
    "ألمانيا",
    "الشرطة",
    "الإطفاء والإسعاف",
    "مشورة بشأن التمييز والحقوق والدعم المتاح.",
    "ابحث عن استشارات محلية بعد التعرض لعنف عنصري أو معادٍ للسامية أو يميني متطرف.",
    "دعم هاتفي لضحايا الجرائم.",
    "دعم نفسي عبر الهاتف بالألمانية.",
    "شبكة آسيوية ألمانية للفعاليات المجتمعية والثقافة والإعلام."
  ]
};
const resourceText = {
  "en": [
    "Support for people who experience or witness hate incidents. The helpline only serves certain areas of the UK. Check local coverage before calling.",
    "Check local coverage",
    "This community reporting centre documents anti-Asian racism in Canada. Submitting a report here does not notify police or request emergency assistance.",
    "Community reporting centre"
  ],
  "zh-CN": [
    "为遭遇或目睹仇恨事件的人提供支持。热线仅覆盖英国部分地区，请在拨打前查询当地是否在服务范围内。",
    "查询服务覆盖地区",
    "这是加拿大收集和记录反亚裔歧视事件的社区渠道。在这里提交记录不会向警方报警，也不会呼叫紧急救援。",
    "社区事件记录中心"
  ],
  "de": [
    "Hilfe für Betroffene und Zeugen von Hassvorfällen. Die Hotline ist nur in Teilen des Vereinigten Königreichs verfügbar. Prüfe vor dem Anruf, ob dein Ort dazugehört.",
    "Verfügbarkeit vor Ort prüfen",
    "Diese Meldestelle der Community dokumentiert antiasiatischen Rassismus in Kanada. Eine Meldung hier alarmiert weder die Polizei noch den Rettungsdienst.",
    "Meldestelle der Community"
  ],
  "ja": [
    "ヘイト被害に遭った方や目撃した方を支援します。相談電話は英国の一部地域のみが対象です。電話の前に対象地域をご確認ください。",
    "対象地域を確認",
    "カナダでアジア系の人々に対する差別を収集・記録する地域の窓口です。ここでの報告は警察への通報や緊急救助の要請にはなりません。",
    "コミュニティの報告窓口"
  ],
  "ko": [
    "혐오 사건 피해자와 목격자를 지원합니다. 전화 상담은 영국 일부 지역에서만 제공됩니다. 전화하기 전에 해당 지역이 포함되는지 확인하세요.",
    "서비스 지역 확인",
    "캐나다에서 아시아계 차별 사례를 수집하고 기록하는 지역사회 창구입니다. 여기에 접수해도 경찰 신고나 긴급 구조 요청은 이루어지지 않습니다.",
    "지역사회 사례 접수처"
  ],
  "fr": [
    "Soutien aux victimes et témoins d’actes de haine. La ligne ne couvre que certaines zones du Royaume-Uni. Vérifiez la couverture locale avant d’appeler.",
    "Vérifier la couverture locale",
    "Ce centre communautaire recense les actes de racisme anti-asiatique au Canada. Un signalement ici ne prévient ni la police ni les secours.",
    "Centre de signalement communautaire"
  ],
  "es": [
    "Apoyo para víctimas y testigos de incidentes de odio. La línea solo cubre ciertas zonas del Reino Unido. Consulta la cobertura local antes de llamar.",
    "Consultar la cobertura local",
    "Este centro comunitario registra casos de racismo contra personas de origen asiático en Canadá. Informar aquí no avisa a la policía ni solicita ayuda de emergencia.",
    "Centro comunitario de registro"
  ],
  "hi": [
    "नफ़रत की घटनाओं से प्रभावित लोगों और गवाहों के लिए सहायता। हेल्पलाइन ब्रिटेन के कुछ ही इलाकों में उपलब्ध है। कॉल करने से पहले अपना इलाका जाँचें।",
    "सेवा क्षेत्र जाँचें",
    "यह सामुदायिक केंद्र कनाडा में एशियाई मूल के लोगों के खिलाफ भेदभाव की घटनाएँ दर्ज करता है। यहाँ रिपोर्ट करने से पुलिस को सूचना नहीं जाती और आपातकालीन मदद नहीं बुलाई जाती।",
    "सामुदायिक रिपोर्टिंग केंद्र"
  ],
  "ur": [
    "نفرت کے واقعات سے متاثرہ افراد اور گواہوں کے لیے مدد۔ ہیلپ لائن برطانیہ کے کچھ علاقوں میں دستیاب ہے۔ کال سے پہلے اپنے علاقے میں دستیابی دیکھیں۔",
    "علاقے میں دستیابی دیکھیں",
    "یہ کمیونٹی مرکز کینیڈا میں ایشیائی نژاد افراد کے خلاف امتیازی واقعات ریکارڈ کرتا ہے۔ یہاں رپورٹ کرنے سے پولیس کو اطلاع نہیں جاتی اور نہ ہی ہنگامی مدد طلب ہوتی ہے۔",
    "کمیونٹی رپورٹنگ مرکز"
  ],
  "ms": [
    "Sokongan untuk mangsa dan saksi insiden kebencian. Talian ini hanya meliputi kawasan tertentu di United Kingdom. Semak liputan setempat sebelum menelefon.",
    "Semak liputan setempat",
    "Pusat komuniti ini merekodkan kejadian diskriminasi terhadap orang Asia di Kanada. Laporan di sini tidak memaklumkan polis atau memanggil bantuan kecemasan.",
    "Pusat pelaporan komuniti"
  ],
  "ar": [
    "دعم لضحايا حوادث الكراهية والشهود عليها. يغطي الخط مناطق محددة فقط في المملكة المتحدة. تحقق من توفر الخدمة في منطقتك قبل الاتصال.",
    "تحقق من نطاق الخدمة",
    "يجمع هذا المركز المجتمعي بلاغات التمييز ضد الآسيويين في كندا ويوثقها. تقديم بلاغ هنا لا يُخطر الشرطة ولا يستدعي خدمات الطوارئ.",
    "مركز الإبلاغ المجتمعي"
  ]
};
function buildTranslationMap(){
  const arr = DICT[currentLang] || [];
  tMap = new Map();
  if(currentLang==="de") tMap=new Map(Object.entries(window.DE_TEXT));
  resourceText.en.forEach((key,i)=>tMap.set(key,resourceText[currentLang][i]));
  const local=germanyText[currentLang];
  germanyText.en.forEach((key,i)=>tMap.set(key,local[i]));
  tMap.set('GERMANY',local[0].toUpperCase());
  SOURCE.forEach((s,i)=>{ if(arr[i] && arr[i] !== s) tMap.set(s, arr[i]); });
}
function t(s){ return tMap.get(s) || s; }
function tpl(s, vars){
  let out = t(s);
  Object.keys(vars).forEach(k=>{ out = out.replace(new RegExp('\\{'+k+'\\}','g'), ()=>String(vars[k])); });
  return out;
}
function applyStaticTranslations(root){
  if(!document.createTreeWalker) return;
  const walker = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT);
  let node;
  while((node = walker.nextNode())){
    const raw = node.nodeValue;
    if(!raw || !raw.trim()) continue;
    const p = node.parentElement;
    if(!p || p.closest('[data-no-i18n]') || p.closest('[aria-hidden="true"]')) continue;
    if(!originalNodes.has(node)) originalNodes.set(node, raw);
    const orig = originalNodes.get(node);
    const key = orig.trim();
    const translated = tMap.get(key);
    const next = translated === undefined
      ? orig
      : orig.replace(key, ()=>translated);
    if(next !== node.nodeValue) node.nodeValue = next;
  }
}

/* ---------- Organization directory ----------
   Fields: country, name, cats[], desc (EN), cn (original service note),
   phones:[{label,number}], email, web, extra:[{label,url}], note, verify, emergency
*/
const records = [
  /* ============ UNITED STATES ============ */
  { country:'us', name:'Stop AAPI Hate', cats:['emergency'],
    desc:'Reporting channel for anti-Asian hate incidents, data collection and related support resources.',
    cn:'提供针对亚裔仇恨事件的举报渠道、数据收集及相关支持资源。',
    web:'https://stopaapihate.org/' },
  { country:'us', name:'Stand Against Hatred', cats:['emergency'],
    desc:'Collects and documents hate incidents and discrimination experiences against Asian Americans.',
    cn:'收集和记录针对亚裔美国人的仇恨事件与歧视经历。',
    web:'https://www.standagainsthatred.org/' },
  { country:'us', name:'Asian Americans Advancing Justice – Southern California', cats:['legal','emergency'],
    desc:'Legal and community support for Asian community members who experience discrimination or unfair treatment.',
    cn:'为受到歧视或不公平对待的亚裔社区成员提供相关法律及社区支持。',
    phones:[{label:'English Hotline',number:'888-349-9695'},{label:'Chinese Hotline',number:'800-520-2356'}],
    web:'https://ajsocal.org/' },
  { country:'us', name:'U.S. Department of Justice – Civil Rights Division', cats:['legal','emergency','rights'],
    desc:'U.S. Department of Justice Civil Rights Division — information on and submission of civil rights violation complaints.',
    cn:'美国司法部民权部门，可用于了解及提交民权侵害相关投诉。',
    web:'https://civilrights.justice.gov/' },
  { country:'us', name:'VictimConnect Resource Center', cats:['emergency'],
    desc:'Confidential information, support and referrals for crime victims.',
    cn:'为犯罪受害者提供保密的信息、支持及资源转介。',
    phones:[{label:'Hotline',number:'1-855-484-2846'}],
    web:'https://victimconnect.org/' },
  { country:'us', name:'Chinese for Affirmative Action (CAA)', cats:['community','anti'],
    desc:'Promotes fairness, equality and social justice for Chinese and Asian communities.',
    cn:'致力于推动华人及亚裔社区的公平、平等和社会正义。',
    web:'https://caasf.org/' },
  { country:'us', name:'Asian Americans Advancing Justice – Asian Law Caucus', cats:['legal'],
    desc:'Legal aid, rights advocacy and related services for Asian and other underserved communities.',
    cn:'为亚裔及其他弱势社区提供法律援助、权益倡导及相关服务。',
    web:'https://www.advancingjustice-alc.org/' },
  { country:'us', name:'Asian Americans Advancing Justice – AAJC', cats:['legal','anti'],
    desc:'Advances civil rights and social equity for Asian Americans.',
    cn:'推动亚裔美国人的公民权利及社会公平。',
    web:'https://www.advancingjustice-aajc.org/' },
  { country:'us', name:'Asian American Legal Defense and Education Fund (AALDEF)', cats:['legal'],
    desc:'Protects Asian American rights through legal services, education and community action.',
    cn:'通过法律服务、教育和社区行动保护亚裔美国人的权利。',
    web:'https://www.aaldef.org/' },
  { country:'us', name:'Asian Law Alliance', cats:['legal'],
    desc:'Legal aid and rights support for Asian and low-income communities.',
    cn:'为亚裔及低收入社区提供法律援助和权益支持。',
    web:'https://asianlawalliance.org/' },
  { country:'us', name:'Chinese American Citizens Alliance', cats:['community'],
    desc:'Chinese community organization focused on Chinese rights, civic participation and community development.',
    cn:'华人社区组织，关注华人权益、公民参与及社区发展。',
    web:'https://cacanational.org/' },
  { country:'us', name:'AAPI Equity Alliance', cats:['anti','community'],
    desc:'Promotes social equity, rights protection and civic participation for AAPI communities.',
    cn:'推动亚太裔社区的社会公平、权益保护及社区参与。',
    web:'https://aapiequityalliance.org/' },
  { country:'us', name:'California Statewide Anti-Hate Hotline', cats:['emergency'],
    desc:'Statewide anti-hate incident reporting and support hotline.',
    cn:'加州反仇恨事件举报或求助渠道。',
    phones:[{label:'Phone',number:'833-866-4283'}] },
  { country:'us', name:'Santa Clara County Anti-Hate Hotline', cats:['emergency'],
    desc:'Local anti-hate incident reporting and support hotline.',
    cn:'地区反仇恨事件举报或求助渠道。',
    phones:[{label:'Phone',number:'408-279-0111'}] },
  { country:'us', name:'San Francisco Hate Crime Hotline', cats:['emergency'],
    desc:'Local hate crime reporting and support hotline.',
    cn:'地区仇恨犯罪举报或求助渠道。',
    phones:[{label:'Phone',number:'628-652-4311'}] },
  { country:'us', name:'Alameda County Stop Hate Crime Hotline', cats:['emergency'],
    desc:'Local hate crime reporting and support hotline.',
    cn:'地区仇恨犯罪举报或求助渠道。',
    phones:[{label:'Phone',number:'510-208-4824'}],
    web:'https://asianlawalliance.org/stop-asian-hate',
    extra:[{label:'Related resource page',url:'https://asianlawalliance.org/stop-asian-hate'}] },
  { country:'us', name:'Asian Resource Hub', cats:['community'],
    desc:'Resources and support information for Asian communities.',
    cn:'提供亚裔社区相关资源和支持信息。',
    web:'https://www.advancingjustice-aajc.org/asian-resource-hub' },

  /* ============ UNITED KINGDOM ============ */
  { country:'uk', name:'Stop Hate UK', cats:['emergency'],
    desc:resourceText.en[0], cn:resourceText['zh-CN'][0],
    extra:[{label:resourceText.en[1],url:'https://www.stophateuk.org/report-hate-crime/'}],
    phones:[{label:'Hotline',number:'0800 138 1625'}],
    web:'https://www.stophateuk.org/' },
  { country:'uk', name:'True Vision', cats:['emergency'],
    desc:'UK hate crime reporting platform — information and reporting of hate crimes.',
    cn:'英国仇恨犯罪举报平台，可用于了解和报告仇恨犯罪。',
    web:'https://www.report-it.org.uk/' },
  { country:'uk', name:'Victim Support', cats:['emergency'],
    desc:'Support and help for victims of crime.',
    cn:'为犯罪受害者提供支持和帮助。',
    phones:[{label:'Hotline',number:'0808 1689 111'}],
    web:'https://www.victimsupport.org.uk/' },
  { country:'uk', name:'Equality Advisory and Support Service (EASS)', cats:['legal','emergency'],
    desc:'Advice and support on equality rights and discrimination issues.',
    cn:'提供有关平等权利及歧视问题的建议和支持。',
    phones:[{label:'Hotline',number:'0808 800 0082'}],
    web:'https://www.equalityadvisoryservice.com/' },
  { country:'uk', name:'Tell MAMA', cats:['emergency'],
    desc:'Mainly focuses on hate and anti-Muslim incidents.',
    cn:'主要关注针对穆斯林群体的仇恨及反穆斯林事件。',
    phones:[{label:'Hotline',number:'0800 456 1226'}],
    web:'https://tellmamauk.org/' },
  { country:'uk', name:'The Monitoring Group', cats:['anti','emergency'],
    desc:'Focuses on racial discrimination, hate incidents and related social justice issues.',
    cn:'关注种族歧视、仇恨事件及相关社会公平问题。',
    phones:[{label:'Phone',number:'020 7582 7438'}],
    web:'https://www.tmg-uk.org/' },
  { country:'uk', name:'Chinese Community Wellbeing Society (CCWS)', cats:['community','health'],
    desc:'Support for the Chinese community, with English, Mandarin and Cantonese language support. Mainly serves Chinese communities in South West England.',
    cn:'为华人社区提供支持服务，涵盖英语、普通话和粤语等语言支持。服务主要面向英格兰西南部华人社区。',
    phones:[{label:'Hotline',number:'0808 802 0012'}],
    web:'https://chinesecws.org.uk/' },
  { country:'uk', name:'Southeast and East Asian Centre (SEEAC)', cats:['community'],
    desc:'Supports East and Southeast Asian communities with community resources, advocacy and related support.',
    cn:'支持东亚及东南亚社区，提供社区资源、倡导及相关支持。',
    email:'info@seeac.org.uk',
    web:'https://www.seeac.org.uk/' },
  { country:'uk', name:'Chinese Community Health and Wellbeing Services (CCHWS)', cats:['health','community'],
    desc:'Chinese community health and wellbeing services.',
    cn:'华人社区健康与福祉相关服务。',
    phones:[{label:'Phone',number:'07464 89002'}],
    verify:true },
  { country:'uk', name:'Chinese Welfare Trust', cats:['community'],
    desc:'Supports the wellbeing and community development of Chinese communities in the UK.',
    cn:'支持英国华人社区的福祉与社区发展。',
    web:'https://www.chinesewelfaretrust.org.uk/' },
  { country:'uk', name:'Kanlungan Migrant Centre', cats:['community'],
    desc:'Support for migrant communities, especially Filipino and other Southeast Asian migrants.',
    cn:'为移民社区，尤其是菲律宾及其他东南亚移民群体提供支持。',
    web:'https://www.kanlungan.org.uk/' },
  { country:'uk', name:'Protection Approaches', cats:['anti','rights'],
    desc:'Focuses on identity-based discrimination, hate, violence and social exclusion.',
    cn:'关注身份相关歧视、仇恨、暴力及社会排斥问题。',
    web:'https://protectionapproaches.org/' },

  /* ============ CANADA ============ */
  { country:'ca', name:'ACT2endracism – ACCT Foundation', cats:['emergency','anti'],
    desc:'Focuses on anti-Asian racism in Canada, with reporting and community support resources.',
    cn:'关注加拿大反亚裔种族歧视，提供相关举报及社区支持资源。',
    phones:[{label:'SMS',number:'1-587-507-3838'}],
    web:'https://act2endracism.ca/' },
  { country:'ca', name:'Project 1907', cats:['community'],
    desc:resourceText.en[2], cn:resourceText['zh-CN'][2],
    web:'https://www.project1907.org/',
    extra:[{label:resourceText.en[3],url:'https://www.project1907.org/reporting-centre'}] },
  { country:'ca', name:'Canadian Human Rights Commission', cats:['rights','legal'],
    desc:'Canada’s federal human rights commission — information on human rights and discrimination complaints.',
    cn:'加拿大联邦人权委员会，提供人权及歧视投诉相关信息。',
    web:'https://www.chrc-ccdp.gc.ca/' },
  { country:'ca', name:'Canadian Resource Centre for Victims of Crime', cats:['emergency'],
    desc:'Information, support and referrals for crime victims and their families.',
    cn:'为犯罪受害者及其家属提供信息、支持和资源转介。',
    phones:[{label:'Hotline',number:'1-877-232-2610'}],
    web:'https://crcvc.ca/' },
  { country:'ca', name:'Stop Anti-Asian Hate Crimes Advocacy Group', cats:['emergency'],
    desc:'Focuses on hate crimes against Asian communities.',
    cn:'关注针对亚裔群体的仇恨犯罪。',
    phones:[{label:'Phone',number:'1-877-912-3123'}],
    verify:true,
    note:'Organization information and phone number require further verification; official website not confirmed.' },
  { country:'ca', name:'Chinese Canadian National Council (CCNC)', cats:['community'],
    desc:'Chinese Canadian community organisation focused on Chinese rights and community participation.',
    cn:'华人加拿大人社区组织，关注华人权益及社区参与。',
    web:'https://ccncsj.ca/',
    verify:true,
    note:'The specific branch and name linked to this site need further confirmation.' },
  { country:'ca', name:'Chinese Canadian National Council Toronto Chapter', cats:['community'],
    desc:'Focuses on Chinese Canadian community rights, social participation and related issues.',
    cn:'关注加拿大华人社区权益、社会参与及相关议题。',
    web:'https://ccnctoronto.ca/' },

  { country:'ca', name:'Federation of Asian Canadian Lawyers (FACL)', cats:['legal'],
    desc:'Organisation of Asian Canadian legal professionals focused on legal fairness and Asian community rights.',
    cn:'亚裔加拿大法律专业人士组织，关注法律公平及亚裔社区权益。',
    web:'https://on.facl.ca/' },
  { country:'ca', name:'Chinese and Southeast Asian Legal Clinic (CSALC)', cats:['legal'],
    desc:'Legal services and support for Chinese and Southeast Asian communities.',
    cn:'为华人及东南亚社区提供法律相关服务和支持。',
    web:'https://csalc.ca/' },
  { country:'ca', name:'Asian Canadian Together to End Racism (ACCT)', cats:['anti','community'],
    desc:'Focuses on racism experienced by Asian communities in Canada and community support.',
    cn:'关注加拿大亚裔群体遭遇的种族歧视及社区支持。',
    web:'https://act2endracism.ca/' },

  /* ============ AUSTRALIA ============ */
  { country:'au', name:'Australian Human Rights Commission (AHRC)', cats:['rights'],
    desc:'Australia’s national human rights body — information on human rights and discrimination complaints.',
    cn:'澳大利亚国家级人权机构，提供人权及歧视投诉相关信息。',
    phones:[{label:'Phone',number:'1300 656 419'}],
    web:'https://humanrights.gov.au/' },
  { country:'au', name:'Anti-Discrimination NSW', cats:['legal'],
    desc:'Anti-discrimination body for New South Wales.',
    cn:'新南威尔士州反歧视机构。',
    phones:[{label:'Phone',number:'1800 670 812'}],
    web:'https://antidiscrimination.nsw.gov.au/' },
  { country:'au', name:'Victorian Equal Opportunity and Human Rights Commission', cats:['legal'],
    desc:'Victoria’s equal opportunity and human rights body.',
    cn:'维多利亚州平等机会及人权相关机构。',
    phones:[{label:'Phone',number:'1300 292 153'}],
    web:'https://www.humanrights.vic.gov.au/' },
  { country:'au', name:'Queensland Human Rights Commission', cats:['legal'],
    desc:'Queensland human rights and anti-discrimination services.',
    cn:'昆士兰州人权及反歧视相关服务。',
    phones:[{label:'Phone',number:'1300 130 670'}],
    web:'https://www.qhrc.qld.gov.au/' },
  { country:'au', name:'Equal Opportunity Commission of South Australia', cats:['legal'],
    desc:'Equal opportunity and discrimination services in South Australia.',
    cn:'南澳大利亚州平等机会及歧视问题相关服务。',
    phones:[{label:'Phone',number:'08 7322 7070'}],
    web:'https://www.eoc.sa.gov.au/' },
  { country:'au', name:'Equal Opportunity Tasmania', cats:['legal'],
    desc:'Equal opportunity and anti-discrimination services in Tasmania.',
    cn:'塔斯马尼亚州平等机会及反歧视相关服务。',
    phones:[{label:'Phone',number:'1300 305 062'}],
    web:'https://equalopportunity.tas.gov.au/' },
  { country:'au', name:'Northern Territory Anti-Discrimination Commission', cats:['legal'],
    desc:'Anti-discrimination services in the Northern Territory.',
    cn:'北领地反歧视相关服务。',
    phones:[{label:'Phone',number:'1800 813 846'}],
    web:'https://adc.nt.gov.au/' },
  { country:'au', name:'ACT Human Rights Commission', cats:['legal'],
    desc:'Human rights and discrimination services in the Australian Capital Territory.',
    cn:'澳大利亚首都领地人权及歧视问题相关服务。',
    phones:[{label:'Phone',number:'02 6205 2222'}],
    web:'https://hrc.act.gov.au/' },
  { country:'au', name:'WA Equal Opportunity Commission', cats:['legal'],
    desc:'Equal opportunity and anti-discrimination services in Western Australia.',
    cn:'西澳大利亚州平等机会及反歧视相关服务。',
    phones:[{label:'Phone',number:'1800 198 149'}],
    web:'https://www.wa.gov.au/organisation/equal-opportunity-commission' },
  { country:'au', name:'Asian Australian Alliance (AAA)', cats:['anti','community'],
    desc:'Focuses on the rights of Asian Australian communities and anti-racism.',
    cn:'关注澳大利亚亚裔社区权益及反种族歧视。',
    web:'https://asianaustralianalliance.net/' },
  { country:'au', name:'Asian Australian Studies Research Network', cats:['community'],
    desc:'Research network focused on the social, cultural and identity studies of Asian Australians.',
    cn:'关注亚裔澳大利亚人的社会、文化及身份研究。',
    web:'https://aasrn.wordpress.com/' },
  { country:'au', name:'Asian Mental Health Collective', cats:['health'],
    desc:'Mental health resources for Asian communities.',
    cn:'提供亚裔群体心理健康相关资源。',
    web:'https://www.asianmhc.org/',
    verify:true,
    note:'Confirm service coverage and whether it applies to users in Australia.' },
  { country:'au', name:'Maya Cares', cats:['health'],
    desc:'Community support and mental health resources.',
    cn:'提供相关社区支持及心理健康资源。',
    web:'https://mayacares.com.au/' },
  { country:'au', name:'Racism. It Stops With Me', cats:['anti'],
    desc:'National Australian anti-racism campaign encouraging the public to stand against racism.',
    cn:'澳大利亚全国性反种族歧视宣传倡议，鼓励公众共同反对种族主义。',
    web:'https://itstopswithme.humanrights.gov.au/' },
  { country:'au', name:'Reporting Racism Clearinghouse', cats:['anti'],
    desc:'Information about racism and related support resources.',
    cn:'提供与种族歧视及相关支持资源有关的信息。',
    web:'https://www.antiracism.art/find-support',
    verify:true,
    note:'Confirm the current content and authority of this page before publication.' },

  /* ============ NEW ZEALAND ============ */
  { country:'nz', name:'New Zealand Human Rights Commission', cats:['rights'],
    desc:'New Zealand Human Rights Commission — human rights and discrimination complaint information.',
    cn:'新西兰人权委员会，提供人权及歧视相关投诉信息。',
    phones:[{label:'Hotline',number:'0800 496 877'}],
    web:'https://tikatangata.org.nz/' },
  { country:'nz', name:'New Zealand Police', cats:['emergency'], emergency:true,
    desc:'Emergency and non-emergency police reporting.',
    cn:'紧急情况及非紧急警务事件报告。',
    phones:[{label:'Emergency',number:'111'},{label:'Non-emergency',number:'105'}],
    web:'https://www.police.govt.nz/' },
  { country:'nz', name:'Netsafe', cats:['emergency','health'],
    desc:'Support for online safety, online harassment and online harm.',
    cn:'提供网络安全、网络骚扰及网络伤害相关支持。',
    phones:[{label:'Phone',number:'0508 638 723'}],
    web:'https://netsafe.org.nz/' },
  { country:'nz', name:'Ministry for Ethnic Communities', cats:['community'],
    desc:'Information and support for New Zealand’s diverse ethnic communities.',
    cn:'为新西兰不同族裔社区提供相关信息及支持。',
    phones:[{label:'Phone',number:'0800 656 656'}],
    web:'https://www.ethniccommunities.govt.nz/',
    verify:true,
    note:'Phone number requires further confirmation.' },
  { country:'nz', name:'Asian Family Services', cats:['health'],
    desc:'Mental health and family support services for Asian communities.',
    cn:'为亚裔社区提供心理健康及家庭支持服务。',
    phones:[{label:'Hotline',number:'0800 862 342'}],
    web:'https://www.asianfamilyservices.nz/' },
  { country:'nz', name:'The Asian Network Inc. (TANI)', cats:['community'],
    desc:'Support and community connection for Asian communities in New Zealand.',
    cn:'为新西兰亚裔社区提供支持及社区联系服务。',
    phones:[{label:'Phone',number:'09 815 2338'}],
    email:'info@asiannetwork.org.nz',
    web:'https://www.asiannetwork.org.nz/' },
  { country:'nz', name:'Asian Family Services – Mandarin/Cantonese Support', cats:['health'],
    desc:'Support for Asian communities, including Mandarin and Cantonese language support.',
    cn:'为亚裔社区提供相关支持，包括普通话及粤语语言服务。',
    phones:[{label:'Hotline',number:'0800 862 342'}],
    web:'https://www.asianfamilyservices.nz/',
    note:'This is language support information for Asian Family Services, not a separate organization.' },
  { country:'nz', name:'New Zealand Chinese Association', cats:['community'],
    desc:'Chinese community organisation focused on community connection and development.',
    cn:'新西兰华人社区组织，关注华人社区联系及发展。',
    web:'https://www.nzchinese.org.nz/' },
  { country:'nz', name:'CNSST Foundation', cats:['community'],
    desc:'Formerly Chinese New Settlers Services Trust. Support for Chinese and migrant communities.',
    cn:'原 Chinese New Settlers Services Trust，为华人及移民社区提供支持。',
    phones:[{label:'Phone',number:'09 570 1188'}],
    web:'https://cnsst.org.nz/' },
  { country:'nz', name:'New Zealand Chinese Association — Community Resource', cats:['community'],
    desc:'Chinese community organisation resource.',
    cn:'新西兰华人社区组织资源。',
    web:'https://www.nzchinese.org.nz/' },
  { country:'nz', name:'The Asian Network Inc. (TANI) — Community Resource', cats:['community'],
    desc:'Asian community support and contact resource.',
    cn:'亚裔社区支持及联系资源。',
    phones:[{label:'Phone',number:'09 815 2338'}],
    email:'info@asiannetwork.org.nz',
    web:'https://www.asiannetwork.org.nz/' },

  /* ============ INTERNATIONAL ============ */
  {"country":"de","name":"Antidiskriminierungsstelle des Bundes","cats":["legal","rights"],"desc":"Advice on discrimination, your rights and available support.","cn":"提供歧视问题咨询，介绍相关权利和求助渠道。","web":"https://www.antidiskriminierungsstelle.de/"},
  {"country":"de","name":"VBRG","cats":["anti"],"desc":"Find local counselling after racist, antisemitic or far-right violence.","cn":"查找当地为遭遇种族主义、反犹或极右翼暴力的人提供的咨询服务。","web":"https://verband-brg.de/beratung/"},
  {"country":"de","name":"WEISSER RING – Opfer-Telefon","cats":["emergency"],"desc":"Telephone support for people affected by crime.","cn":"为犯罪受害者提供电话支持。","web":"https://weisser-ring.de/hilfe-fuer-opfer/opfer-telefon","phones":[{"label":"Hotline","number":"116 006"}]},
  {"country":"de","name":"TelefonSeelsorge Deutschland","cats":["health"],"desc":"Emotional support by phone in German.","cn":"提供德语电话倾听与情绪支持。","web":"https://www.telefonseelsorge.de/telefon/","phones":[{"label":"Hotline","number":"116 123"}]},
  {"country":"de","name":"korientation e.V.","cats":["community"],"desc":"Asian German network for community events, culture and media.","cn":"德国亚裔社群网络，关注社区活动、文化与媒体。","web":"https://www.korientation.de/"},
  { country:'intl', name:'United Nations Office of the High Commissioner for Human Rights (OHCHR)', cats:['rights'],
    desc:'UN human rights office — global human rights protection information.',
    cn:'联合国人权事务高级专员办事处，关注全球人权保护。',
    web:'https://www.ohchr.org/' },
  { country:'intl', name:'Human Rights Watch', cats:['rights'],
    desc:'International human rights organisation investigating and reporting on human rights issues worldwide.',
    cn:'国际人权组织，调查并关注世界各地的人权问题。',
    web:'https://www.hrw.org/' },
  { country:'intl', name:'Amnesty International', cats:['rights'],
    desc:'International movement promoting human rights protection and anti-discrimination action.',
    cn:'国际特赦组织，推动人权保护及反歧视行动。',
    web:'https://www.amnesty.org/' },
  { country:'intl', name:'Anti-Defamation League (ADL)', cats:['rights','anti'],
    desc:'Focuses on hate, bias, discrimination and extremism.',
    cn:'关注仇恨、偏见、歧视及极端主义问题。',
    web:'https://www.adl.org/' },
  { country:'intl', name:'Minority Rights Group International', cats:['rights'],
    desc:'Focuses on the protection of minority groups’ rights worldwide.',
    cn:'关注全球少数群体的权益保护。',
    web:'https://minorityrights.org/' },
  { country:'intl', name:'International Commission of Jurists (ICJ)', cats:['rights','legal'],
    desc:'Promotes the rule of law, human rights and judicial justice.',
    cn:'推动法治、人权及司法公正。',
    web:'https://www.icj.org/' }
];

const countryLabels = { all:'ALL COUNTRIES', us:'UNITED STATES', uk:'UNITED KINGDOM', ca:'CANADA', au:'AUSTRALIA', nz:'NEW ZEALAND', de:'GERMANY', intl:'INTERNATIONAL' };
const categoryLabels = { emergency:'EMERGENCY & REPORTING', anti:'ANTI-RACISM', community:'ASIAN & CHINESE COMMUNITY', legal:'LEGAL SUPPORT', health:'MENTAL HEALTH', rights:'HUMAN RIGHTS' };

let activeCountry = 'all';
let activeCat = 'all';
let activeQuery = '';

/* ---------- Render directory ---------- */
// Group services by website within each country. Keep the source records for review.
const directory = new Map();
for (const entry of records) {
  const key = entry.country + ':' + (entry.web || entry.name);
  const item = directory.get(key);
  if (!item) {
    directory.set(key, {...entry, phones:entry.verify ? [] : entry.phones,
      extra:entry.extra?.filter(link=>link.url!==entry.web), services:[]});
  } else {
    item.cats = [...new Set([...item.cats,...entry.cats])];
    if (!entry.name.endsWith('Community Resource')) item.services.push(entry);
    if (!entry.verify && !item.verify) {
      item.email ||= entry.email;
      item.phones = [...new Map([...(item.phones||[]),...(entry.phones||[])].map(p=>[p.number,p])).values()];
    }
  }
}
const organizations = [...directory.values()];
function escapeHTML(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}

function contactList(o){
  const rows = [];
  (o.phones||[]).forEach(p=>{
    const digits = p.number.replace(/[^\d+]/g,'');
    rows.push(`<li><span class="ico">TEL</span><span><span style="color:var(--muted)">${escapeHTML(t(p.label))}: </span><a href="tel:${digits}">${escapeHTML(p.number)}</a></span></li>`);
  });
  if(o.email){
    rows.push(`<li><span class="ico">@</span><span><a href="mailto:${escapeHTML(o.email)}">${escapeHTML(o.email)}</a></span></li>`);
  }
  if(o.web){
    rows.push(`<li><span class="ico">WEB</span><span><a href="${escapeHTML(o.web)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('Visit official website'))} ↗</a></span></li>`);
  }
  (o.extra||[]).forEach(x=>{
    rows.push(`<li><span class="ico">→</span><span><a href="${escapeHTML(x.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(t(x.label))} ↗</a></span></li>`);
  });
  return rows.length ? `<ul class="org-card__contacts">${rows.join('')}</ul>` : '';
}

function orgCard(o){
  const primary = o.emergency ? 'emergency' : o.cats[0];
  const tags = o.cats.slice(0,2).map(c=>`<span class="tag${c==='emergency'?' tag--emergency':''}">${escapeHTML(t(categoryLabels[c]||c))}</span>`).join('');
  const verifyTag = o.verify ? `<span class="tag tag--verify">${escapeHTML(t('TO BE VERIFIED'))}</span>` : '';
  const note = o.note ? `<p class="org-card__note">${escapeHTML(t('Note'))}: ${escapeHTML(t(o.note))}</p>` : '';

  // Show only the description in the active language — no bilingual second line,
  // otherwise English UI leaks the original Chinese service notes.
  let descPrimary;
  if(currentLang === 'en'){
    descPrimary = o.desc;
  }else if(currentLang === 'zh-CN'){
    descPrimary = o.cn || t(o.desc);
  }else{
    descPrimary = t(o.desc);
  }

  for(const service of o.services) descPrimary += " " + (currentLang==="zh-CN" ? service.cn || t(service.desc) : t(service.desc));
  const countryText = t(countryLabels[o.country]);
  const catText = escapeHTML(primary==='emergency' ? t('EMERGENCY & REPORTING') : t(categoryLabels[primary]||''));
  return `<article class="org-card${o.emergency?' org-card--emergency':''}" data-country="${o.country}" data-cats="${o.cats.join(' ')}">
    <div class="org-card__tags">${tags}${verifyTag}</div>
    <p class="org-card__country">${escapeHTML(countryText)} · ${catText}</p>
    <h4>${escapeHTML(o.name)}</h4>
    <p class="org-card__desc">${escapeHTML(descPrimary)}</p>
    ${contactList(o)}
    ${note}
  </article>`;
}

const more = document.getElementById('more');
let limit = 9;
more.onclick = () => {limit += 9; renderDirectory(false);};
function renderDirectory(reset=true){
  if(reset) limit=9;
  const q = activeQuery.trim().toLowerCase();
  const list = organizations.filter(o=>{
    if(activeCountry!=='all' && o.country!==activeCountry) return false;
    if(activeCat!=='all' && !o.cats.includes(activeCat)) return false;
    if(q){
      const hay = [o.country==="de"?"Deutschland Germany 德国":"",o.services.map(s=>[s.name,s.desc,s.cn,t(s.desc)].join(" ")).join(" "),o.name,o.desc,o.cn,t(o.desc),countryLabels[o.country],t(countryLabels[o.country]),
        o.cats.map(c=>categoryLabels[c]).join(' '),o.cats.map(c=>t(categoryLabels[c])).join(' '),
        (o.phones||[]).map(p=>p.number+' '+p.label).join(' '),o.email||''].join(' ').toLowerCase();
      if(!hay.includes(q)) return false;
    }
    return true;
  });
  const grid = document.getElementById('orgGrid');
  const empty = document.getElementById('emptyState');
  grid.innerHTML = list.slice(0,limit).map(orgCard).join('');
  more.hidden = list.length <= limit;
  more.textContent = prompts[currentLang][3] + ' (' + Math.max(0,list.length-limit) + ')';
  if(!reset && grid.children[limit-9]){
    grid.children[limit-9].tabIndex=-1;
    grid.children[limit-9].focus({preventScroll:true});
  }
  empty.hidden = list.length>0;
  const countText = list.length===organizations.length
    ? tpl('Showing all {n} organizations', {n:organizations.length})
    : tpl('Showing {n} of {m} organizations', {n:list.length, m:organizations.length});
  document.getElementById('resultCount').textContent = limit < list.length ? Math.min(limit,list.length)+" / "+list.length : countText;
  document.getElementById('emptyState').textContent = t('No organizations match your search. Try a different keyword or category.');
  observeReveals(grid);
}

/* ---------- Directory controls ---------- */
document.getElementById('countryTabs').addEventListener('click',e=>{
  const btn = e.target.closest('.tab'); if(!btn) return;
  document.querySelectorAll('.tab').forEach(t=>{t.classList.remove('is-active');t.setAttribute('aria-selected','false');});
  btn.classList.add('is-active'); btn.setAttribute('aria-selected','true');
  activeCountry = btn.dataset.filter;
  renderDirectory();
});
document.getElementById('catFilters').addEventListener('click',e=>{
  const btn = e.target.closest('.chip'); if(!btn) return;
  document.querySelectorAll('.chip').forEach(c=>c.classList.remove('is-active'));
  btn.classList.add('is-active');
  activeCat = btn.dataset.cat;
  renderDirectory();
});
document.getElementById('orgSearch').addEventListener('input',e=>{
  activeQuery = e.target.value;
  renderDirectory();
});
/* ---------- Emergency contacts ---------- */
const emergencies = [
  {country:'United States',number:'911'},{country:'Canada',number:'911'},
  {country:'United Kingdom',number:'999'},{country:'Australia',number:'000'},
  {country:'New Zealand',number:'111'}, {country:'Germany',number:'110',service:'Police'}
];
function renderDynamic(){
const emergencyLabel=e=>escapeHTML(t(e.country)+(e.service?' · '+t(e.service):''));
document.getElementById('emergencyGrid').innerHTML = emergencies.map(e=>
  `<div class="emergency-item"><span>${escapeHTML(t(e.country))}</span><strong><a aria-label="${emergencyLabel(e)} ${e.number}" href="tel:${e.number}"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4q0 2-3 2C10 21 3 14 2 6q0-3 2-3Z"/></svg>${e.number}</a></strong></div>`
).join('');

/* ---------- Rights authorities ---------- */
const authorities = [
  {country:'UNITED STATES',name:'U.S. Department of Justice – Civil Rights Division',web:'https://civilrights.justice.gov/',role:'Federal civil rights division — information and complaints about civil rights violations.',num:'01'},
  {country:'UNITED KINGDOM',name:'Equality Advisory and Support Service (EASS)',web:'https://www.equalityadvisoryservice.com/',role:'Advice and support on equality rights and discrimination.',num:'02'},
  {country:'CANADA',name:'Canadian Human Rights Commission',web:'https://www.chrc-ccdp.gc.ca/',role:'Federal human rights commission — rights and discrimination complaint information.',num:'03'},
  {country:'AUSTRALIA',name:'Australian Human Rights Commission',web:'https://humanrights.gov.au/',role:'National human rights body — rights and discrimination complaint information.',num:'04'},
  {country:'NEW ZEALAND',name:'New Zealand Human Rights Commission',web:'https://tikatangata.org.nz/',role:'National human rights commission — rights and complaint information.',num:'05'},
  {"country":"GERMANY","name":"Antidiskriminierungsstelle des Bundes","web":"https://www.antidiskriminierungsstelle.de/","role":"Advice on discrimination, your rights and available support.","num":"06"}
];
document.getElementById('rightsGrid').innerHTML = authorities.map(a=>
  `<article class="info-card"><span class="info-card__num">${a.num}</span><p class="org-card__country">${escapeHTML(t(a.country))}</p><h4>${escapeHTML(a.name)}</h4><p>${escapeHTML(t(a.role))}</p><p class="phrase"><em><a href="${a.web}" target="_blank" rel="noopener noreferrer">${escapeHTML(t('Official website'))} ↗</a></em></p></article>`
).join('');

/* ---------- Verification notes ---------- */
const verificationNotes = [
  ['United States','Check whether regional Anti-Hate Hotlines are still operating, their hours and coverage. Verify the VictimConnect phone number and current service method.'],
  ['United Kingdom','Verify the CCHWS phone number 07464 89002 and official website. Confirm hotline opening hours and language support.'],
  ['Canada','Verify the Stop Anti-Asian Hate Crimes Advocacy Group phone number 1-877-912-3123. Confirm the CCNC branch and website correspondence. Confirm the formal names and coverage of legal aid organizations.'],
  ['Australia','Verify phone numbers for state and territory anti-discrimination bodies. Confirm whether Asian Mental Health Collective serves Australian users directly. Confirm the Reporting Racism Clearinghouse page and resources.'],
  ['New Zealand','Verify the Ministry for Ethnic Communities phone number 0800 656 656. Confirm community organization phone numbers, language support and service coverage.'],
  ['All countries','Confirm phone numbers, emails and websites are working. Confirm organizations are still operating. Confirm services cover international students or minors. Distinguish emergency help, legal complaints, hate incident reporting and general community support.']
];
document.getElementById('verifyNotes').innerHTML = verificationNotes.map(([h,items])=>
  `<div class="verify-group"><h5>${escapeHTML(t(h))}</h5><ul><li>${escapeHTML(t(items))}</li></ul></div>`
).join('');
}

/* ---------- Mobile menu ---------- */
const toggle = document.getElementById('navToggle');
const menu = document.getElementById('navMenu');
toggle.addEventListener('click',()=>{
  const open = menu.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',t(open?'Close menu':'Open menu'));
});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded','false');
}));

/* ---------- Scrollspy ---------- */
const sectionIds = ['home','find-support','rights','understand','take-action','about'];
const navLinks = [...document.querySelectorAll('.nav-link')];
const sections = sectionIds.map(id=>document.getElementById(id)).filter(Boolean);
function spy(){
  let current = 'home';
  sections.forEach(s=>{ if(s.getBoundingClientRect().top <= 120) current = s.id; });
  navLinks.forEach(l=>l.classList.toggle('is-active',l.dataset.nav===current));
}
window.addEventListener('scroll',spy,{passive:true});
spy();

/* ---------- Reveal on scroll ---------- */
let observer;
function observeReveals(root=document){
  const items = root.querySelectorAll('.reveal:not(.is-visible)');
  if(!('IntersectionObserver' in window)){
    items.forEach(i=>i.classList.add('is-visible'));
    return;
  }
  if(!observer){
    observer = new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.isIntersecting){ entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
      });
    },{threshold:0,rootMargin:'0px 0px 30px 0px'});
  }
  items.forEach(i=>observer.observe(i));
}
observeReveals();

/* ---------- Language switcher ---------- */
const language = document.getElementById('language');
const backTop = document.getElementById('backTop');
const labels = {
 de:['Sprache','Nach oben'],
 en:['Translate','Back to top'], 'zh-CN':['翻译','回到顶部'], ja:['翻訳','ページ上部へ'],
 ko:['번역','맨 위로'],fr:['Traduire','Retour en haut'],es:['Traducir','Volver arriba'],
 hi:['अनुवाद','ऊपर जाएँ'],ur:['ترجمہ','اوپر جائیں'],ms:['Terjemah','Kembali ke atas'],ar:['ترجمة','العودة للأعلى']
};
const emergencyCopy={
 de:['Notrufnummern','Bei akuter Gefahr wähle den örtlichen Notruf. Für Deutschland ist hier der Polizeinotruf angegeben.'],
 en:['Emergency contacts','In immediate danger? Call the emergency number for your location.'],
 'zh-CN':['紧急求助电话','如有紧急危险，请拨打你所在国家的紧急电话。'],
 ja:['緊急通報先','差し迫った危険がある場合は、現在地の緊急番号に電話してください。'],
 ko:['긴급 연락처','즉각적인 위험에 처했다면 현재 위치의 긴급 번호로 전화하세요.'],
 fr:['Numéros d’urgence','En cas de danger immédiat, appelez le numéro d’urgence local.'],
 es:['Teléfonos de emergencia','Si hay peligro inmediato, llama al número de emergencias local.'],
 hi:['आपातकालीन संपर्क','तत्काल खतरे में अपने क्षेत्र के आपातकालीन नंबर पर कॉल करें।'],
 ur:['ہنگامی رابطے','فوری خطرے کی صورت میں اپنے علاقے کے ہنگامی نمبر پر کال کریں۔'],
 ms:['Nombor kecemasan','Jika anda dalam bahaya segera, hubungi nombor kecemasan setempat.'],
 ar:['أرقام الطوارئ','في حال وجود خطر فوري، اتصل برقم الطوارئ في موقعك الحالي.']
};
function openLesson(){
 const topic=document.getElementById(location.hash.slice(1));
 if(topic?.matches('details.lesson')) topic.open=true;
}
window.addEventListener('hashchange',openLesson);
document.querySelectorAll('a[href="#myths"]').forEach(a=>a.addEventListener('click',()=>document.getElementById('myths').open=true));
openLesson();
function setLanguage(lang){
  currentLang = DICT[lang] ? lang : 'en';
  try{ localStorage.setItem('sar-lang', currentLang); }catch(e){}
  document.documentElement.lang = currentLang;
  document.documentElement.dir = (currentLang === 'ar' || currentLang === 'ur') ? 'rtl' : 'ltr';
  buildTranslationMap();

  language.value=currentLang;
  const [translate,topLabel]=labels[currentLang];
  document.getElementById('translateLabel').textContent=translate;
  language.setAttribute('aria-label',translate+' · Language');
  backTop.title=topLabel;
  backTop.setAttribute('aria-label',topLabel);
  document.title = t(SOURCE[0] || 'STAND AGAINST RACISM');
  document.getElementById('orgSearch').placeholder = t('Search by organization, country, support type or language…');
  document.getElementById('countryTabs').setAttribute('aria-label', t('Filter by country'));
  document.getElementById('catFilters').setAttribute('aria-label', t('Filter by category'));
  document.querySelector('.nav').setAttribute('aria-label', t('Main navigation'));
  toggle.setAttribute('aria-label', t('Open menu'));

  document.querySelectorAll('.help-topics summary h3').forEach((heading,i)=>heading.textContent=prompts[currentLang][i]);
  applyStaticTranslations(document.body);
  document.getElementById('emergencyTitle').textContent=emergencyCopy[currentLang][0];
  document.getElementById('emergencyNote').textContent=emergencyCopy[currentLang][1];
  renderDirectory();
  renderDynamic();

}

language.addEventListener('change',()=>{
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded','false');
  setLanguage(language.value);
});
const readingProgress=document.getElementById('readingProgress');
function updateTopButton(){
  backTop.hidden=window.scrollY<320;
  const distance=document.documentElement.scrollHeight-innerHeight;
  readingProgress.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,distance)))+')';
}
if('ResizeObserver' in window) new ResizeObserver(updateTopButton).observe(document.body);
window.addEventListener('scroll',updateTopButton,{passive:true});
updateTopButton();
backTop.addEventListener('click',()=>{
  menu.classList.remove('is-open');
  toggle.setAttribute('aria-expanded','false');
  document.getElementById('language').focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'instant'});
});

/* ---------- Initial render ---------- */
const prompts={
 de:['Ich habe Rassismus erlebt','Ich habe Rassismus beobachtet','Ich brauche Hilfe in der Schule','Mehr anzeigen'],
 en:['I experienced racism','I witnessed racism','I need help at school','Show more'],
 'zh-CN':['我遭遇了种族歧视','我目睹了种族歧视','我需要校园帮助','显示更多'],
 ja:['差別を受けた','差別を目撃した','学校で相談したい','もっと見る'],
 ko:['차별을 겪었어요','차별을 목격했어요','학교에서 도움이 필요해요','더 보기'],
 fr:['J’ai subi du racisme','J’ai été témoin de racisme','Aide à l’école','Voir plus'],
 es:['He sufrido racismo','He presenciado racismo','Ayuda en la escuela','Ver más'],
 hi:['मेरे साथ नस्लवाद हुआ','मैंने नस्लवाद देखा','स्कूल में मदद चाहिए','और देखें'],
 ur:['مجھے نسل پرستی کا سامنا ہوا','میں نے نسل پرستی دیکھی','اسکول میں مدد چاہیے','مزید دیکھیں'],
 ms:['Saya mengalami perkauman','Saya menyaksikan perkauman','Bantuan di sekolah','Lihat lagi'],
 ar:['تعرضت للعنصرية','شهدت موقفًا عنصريًا','أحتاج إلى مساعدة في المدرسة','عرض المزيد']
};
let savedLang = 'en';
try{ savedLang = localStorage.getItem('sar-lang') || 'en'; }catch(e){}
setLanguage(savedLang);


