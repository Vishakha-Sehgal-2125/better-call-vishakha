export type Case = {
  id: string; title: string; trouble: string; did: string; tools: string[];
  ongoing?: boolean; pictures?: string[]; caption?: string; video?: string;
  poster?: string; sound?: boolean; note?: string; linkNote?: string; value?: string;
  links?: {label:string; href:string}[]; diagram?: {label:string; mine?:boolean}[];
};
export type Service = {id:string; name:string; trouble:string; fix:string; art:string; cases:Case[]};
export type Channel = {number:number;title:string;shortName:string;text:string;detail?:string;note?:string;image?:string;video?:string;poster?:string;sound?:boolean;lines?:string[];links?:{label:string;href:string}[]};
export const content = {
  showReviews: true,
  showOriginalVideos: true,
  siteUrl: 'https://vishakha-sehgal-2125.github.io/better-call-vishakha',
  name: 'Vishakha Sehgal',
  title: 'Better Call Vishakha | AI and automation engineer',
  description: 'I build AI agents, automations, voice assistants, websites and AI videos that save businesses time and money. See the work and get in touch.',
  sectionLabels: {hero:'AI & AUTOMATION',about:'WHO I AM',services:'WHAT I DO',directory:'TOOLS AND SKILLS',reviews:'WHAT CLIENTS SAY',extras:'MORE ABOUT MY WORK',call:'CONTACT ME'},
  artAlt: {hero:'V in a black coat and yellow tie, holding a red receiver toward you in a desert office.',phone:'V offers a red telephone receiver, with dusk sky above her.'},
  contact: {
    email: 'vishakhasehgal2211@gmail.com', phone: '+919826700902', phoneDisplay: '+91 9826700902',
    whatsapp: 'https://wa.me/919826700902',
    linkedin: 'https://www.linkedin.com/in/vishakha-sehgal-0812ab234',
    github: 'https://github.com/Vishakha-Sehgal-2125', resume: '/resume.pdf',
  },
  nav: [{id:'who',label:'Who'},{id:'why',label:'Why'},{id:'tools',label:'Tools'},{id:'reviews',label:'Reviews'},{id:'extras',label:'Extras'}],
  hero: {
    headline: "Own a business? I'm the only woman you need.",
    text: 'AI agents, automations, voice assistants, websites and AI videos that save your business time and money.',
    call: 'Call V', see: 'See what I fix', tag: 'Go on. Take it.', greeting: 'V here. What broke?',
    answers: [{label:'I miss calls',service:'voice'},{label:'Too much manual work',service:'agents'},{label:'I lose leads',service:'automation'},{label:'My website is sad',service:'websites'},{label:"I'm hiring",target:'resume'}],
  },
  about: {
    headline: 'Everybody knows a guy. You know V.', role:'AI and automation engineer',
    text: "I look for the work that eats up your team's time and build a system that does it. I have already done it for a busy office, a marketing agency and a tech firm. Your business can have the same. I do the code, the calls, the website and the video myself. One person. No running around.",
    stamps:['15+ clients','8+ countries','1.5+ years'], resume:"Hiring for your team? Here's my resume.",
  },
  servicesHeadline: "Pick a problem. I'll fix it.",
  servicesAside: 'Real businesses already use what I build. Yours can too.',
  services: [
    {id:'agents',name:'AI agents',trouble:"Same work every day?",fix:"I've built AI helpers that answer, check and write. Hand them the repeat work and get those hours back.",art:'spine-agents',cases:[
      {id:'D1',value:"Your team stops answering the same questions, and no visitor is left waiting.",title:'The website that talks back',trouble:'Visitors ask your website a question and nobody answers.',did:"I built a helper that reads a business's own pages and answers from them, with links to the page. Not sure? It passes the visitor to a person.",tools:['Python','FastAPI','PostgreSQL','Supabase','Gemini'],video:'front-desk.mp4',poster:'front-desk.png',caption:'A made-up cafe. The answers are real.',note:"The first answer can take a minute or two. It's waking up.",links:[{label:'Try it on a cafe',href:'https://vishakha-sehgal-2125.github.io/deskmate-demo-sites/cafe/'},{label:'Try it on a dentist',href:'https://vishakha-sehgal-2125.github.io/deskmate-demo-sites/clinic/'}]},
      {id:'A1',value:"Mistakes get caught before they go live, and one person can check more in less time.",title:'The news desk',trouble:'A sports news site needed fresh, checked stories every day.',did:'The client had AI to find and write stories. I built the steps in between. They check facts, stop repeats and review each draft before a person sees it.',tools:['Claude Projects','WordPress'],diagram:[{label:'Find'},{label:'Hand over',mine:true},{label:'Check facts',mine:true},{label:'Write'},{label:'Review',mine:true},{label:'Person says yes'}]},
      {id:'A2',value:"Nobody writes the same instructions twice.",title:'My AI toolbox',trouble:'Good instructions get lost in old chats.',did:'I turned my best ways of working into skills that AI can use again and again: proposals, client replies, clean documents, short cartoons.',tools:['Claude skills'],pictures:['ai-skills.png']},
      {id:'A3',value:"People understand the plan without another long meeting.",title:'The plan you can click',trouble:'Long plans sit in a PDF and nobody reads them.',did:'I use Claude to turn a marketing plan into a simple web page you can click through. Choose a growth channel and open the steps for an online store.',tools:['Claude','HTML','CSS','JavaScript'],pictures:['clickable-plan.png']},
    ]},
    {id:'voice',name:'Voice assistants',trouble:"Missing calls after hours?",fix:"A missed call can be a lost customer. I've built an assistant that answers, talks and books.",art:'spine-voice',cases:[
      {id:'V1',value:"Calls get answered even when nobody is at the desk.",title:'The clinic that never sleeps',ongoing:true,trouble:'Patients call when the front desk is busy or closed.',did:'I planned the calls and chose the tools for an assistant that speaks Spanish and Basque. It is made to book the visit and send a WhatsApp message after the call.',tools:['Vapi','Deepgram','Azure voices','ElevenLabs','n8n'],pictures:['voice-call.png','voice-activity.png'],caption:'Demo in Spanish. All patients are made up.'},
    ]},
    {id:'automation',name:'Automation',trouble:"Leads and papers all over the place?",fix:"I've already fixed this for an office and an online academy. Everything in one place, and the next step happens by itself.",art:'spine-automation',cases:[
      {id:'C1',value:"HR stops chasing papers over calls and emails.",title:'New staff, no paper chase',ongoing:true,trouble:'New people bring many papers, and somebody has to chase them.',did:'Each person gets a private link, fills in one form and uploads the papers. The boss sees green for done and red for missing.',tools:['JavaScript','Netlify','Google Apps Script'],pictures:['onboarding-dashboard.png','onboarding-form.png','onboarding-documents.png'],caption:'Test people, not real ones.'},
      {id:'C2',value:"Your team calls the serious people first.",title:'The WhatsApp sorter',ongoing:true,trouble:'An online academy wanted to know which messages to call back first.',did:'I built a flow that asks a few questions, sorts the person and tells the team who to call.',tools:['GoHighLevel','WhatsApp'],pictures:['whatsapp-flow.png']},
      {id:'C3',value:"No more asking everyone for updates. An office runs on it, with more than 10,000 time entries so far.",title:'Who did what this week?',trouble:'A busy office needed to see who does what.',did:'I built one app to clock in, plan the week, log hours and see reports.',tools:['Google Apps Script','JavaScript','Supabase'],pictures:['trackly-week.png','trackly-report.png','trackly-team.png'],caption:'Real weeks. Names are covered.',links:[{label:'Open the app',href:'https://script.google.com/macros/s/AKfycbxEtYrfrYLz0fQHqU1f220Yg4w_2Q0fO6irVsoont0D2CT3_S4TxZCcGvzwubGgvSrF/exec'}],linkNote:'The team signs in with a PIN, so you will see the front door.'},
    ]},
    {id:'websites',name:'Websites',trouble:"Is your website bringing you work?",fix:"I've built sites for an agency, a tech firm and an AI company. All three are live. Yours can be next.",art:'spine-websites',cases:[
      {id:'W1',title:'Gold, from river to ring',trouble:'I wanted a shop page that feels like a film.',did:'You scroll down through a river, a waterfall, a mine and a fire until you reach the gold. The brand is made up. The code is real.',tools:['React','Three.js','GSAP'],pictures:['gold-river.webp','gold-waterfall.webp','gold-mine.webp','gold-fire.webp'],caption:'Scene pictures from a concept shop. Nothing is for sale.'},
      {id:'W2',value:"A visitor finds the right service fast, with everything in one place.",title:'A home for a marketing agency',trouble:'Many services, one website.',did:'I built and redesigned it: the look, the sections, the movement and new pages.',tools:['Next.js','React','GSAP'],pictures:['agency-website.png'],links:[{label:'See it live',href:'https://ashwaryainfotech.com/'}]},
      {id:'W3',value:"Visitors understand what the firm does before the first call.",title:'Clear pages for a tech firm',trouble:'A lot of hard topics to explain.',did:'I built the site so each topic has its own clear page.',tools:['WordPress'],pictures:['site-map.png'],links:[{label:'See it live',href:'https://daveronnetworking.com/'}]},
      {id:'W4',value:"One clear page, so the visitor knows exactly what to do next.",title:'One page, one job',trouble:'An AI company for trades like plumbing and roofing needed people to book a free call.',did:'I designed and built one page. It shows eight services in plain words and leads to one button: book the call.',tools:['GoHighLevel','HTML','CSS','JavaScript'],pictures:['landing-page.png'],links:[{label:'See it live',href:'https://elijahai.co/'}]},
    ]},
    {id:'video',name:'AI video',trouble:"Paying too much for video shoots?",fix:"No crew, no location, no actors to pay. I make the whole video with AI.",art:'spine-video',cases:[
      {id:'F1',value:"A new video without paying for a new shoot.",title:'One woman, five places',trouble:'A new video normally means a new shoot.',did:'One AI presenter, five places, no camera.',tools:['Google Flow','CapCut'],video:'five-places.mp4',poster:'five-places.webp',sound:true,caption:'Every person here is made with AI.'},
      {id:'F2',value:"A brand film on a small shop's budget.",title:'The small shop',trouble:'Small shops have big stories and no film crew.',did:'A short film about a shopkeeper, made with AI.',tools:['Google Flow','CapCut'],video:'small-shop.mp4',poster:'small-shop.webp',sound:true,caption:'Every person here is made with AI.'},
      {id:'F3',value:"Need a new script? You don't need a new shoot.",title:'Sweet talk',trouble:'A talking video needs actors, a shop and a day of filming.',did:'Two shopkeepers, one sweet shop, no filming at all.',tools:['Google Flow','CapCut'],video:'sweet-talk.mp4',poster:'sweet-talk.webp',sound:true,caption:'Every person here is made with AI.'},
    ]},
    {id:'ml',name:'Machine learning',trouble:"Too much to read or check?",fix:"I've trained tools that read it, sort it and point out what matters.",art:'spine-ml',cases:[
      {id:'M1',value:"Fair attendance without cards or registers.",title:'Your face is your key card',ongoing:true,trouble:'People sign in for friends who are still in bed.',did:'The camera checks that the face is real and live, then matches it to the right person.',tools:['Python','FastAPI','DeepFace','PostgreSQL','Next.js'],diagram:[{label:'Face'},{label:'Is it live?'},{label:'Is it you?'},{label:'Checked in'}]},
      {id:'D2',title:'Real news or fake?',trouble:'Fake stories look just like real ones.',did:'I trained a tool that reads a text, a link or a screenshot. It says if the writing looks misleading and shows which words gave it away.',tools:['Python','PyTorch','BERT','scikit-learn','Tesseract','Flask'],pictures:['story-checker.png'],note:"It judges the writing. It can't prove a story true or false."},
      {id:'D3',value:"Nobody has to type up notes after the meeting.",title:"It listens so you don't have to",trouble:'Long meeting, two languages, nobody took notes.',did:'I built live captions for meetings. It translates, writes the summary and keeps it all easy to search, on your own computer.',tools:['Python','Whisper','Flask','SQLite','Chrome extension'],video:'captions.mp4',poster:'captions.png',caption:'Test meetings, not real ones.'},
    ]},
  ] satisfies Service[],
  directory: {
    headline:'I know a tool for that.', aside:"And if I don't, I know a guy who knows a guy.", skills:['AI agents','Phone and voice','Websites and apps','Video and pictures'],
    groups:[
      {name:'AI',entries:[['Claude','thinks and writes'],['Gemini','answers questions'],['LangChain','joins AI steps'],['FAISS','finds the right text'],['PyTorch','trains models'],['Hugging Face','ready-made models'],['Whisper','turns speech into text']]},
      {name:'Voice',entries:[['Vapi','runs the call'],['Deepgram','listens'],['ElevenLabs','speaks'],['Azure voices','speaks more languages']]},
      {name:'Automation',entries:[['GoHighLevel','keeps your leads'],['n8n','connects your apps'],['Google Apps Script','makes sheets work'],['Supabase and PostgreSQL','store your data'],['ClickUp','keeps teams on track'],['HubSpot','remembers customers']]},
      {name:'Build and film',entries:[['Python',''],['JavaScript and TypeScript',''],['SQL',''],['React and Next.js',''],['Three.js',''],['WordPress',''],['FastAPI and Flask',''],['Google Flow',''],['Higgsfield',''],['CapCut','']]},
    ], star:'V. For everything else.', starHint:'Tap the star. It calls me.', starDesktopHint:'Click the star. It opens my WhatsApp.', save:'Save my number', starCallLabel:'Call V', starDesktopLabel:'Open V\'s WhatsApp in a new tab',
  },
  reviewsHeadline:'My clients do the talking.',
  // Real client messages. Shown as they are, no captions. alt is for screen readers only.
  reviews:[
    {image:'message-01.png',width:330,height:330,alt:'Client message: no complaints, it looks futuristic, likes the setup and the transitions, suggests adding an FAQ.'},
    {image:'message-02.png',width:330,height:330,alt:'Client message: appreciates the work put in, a very complete build, and can see the effort behind it.'},
    {image:'message-03.png',width:330,height:330,alt:'Chat about a landing page being half done. The client replies: amazing.'},
    {image:'message-04.png',width:330,height:330,alt:'Chat where V asks if the client likes it, and the client says it really fits.'},
    {image:'message-05.png',width:330,height:330,alt:'Client message: thank you so much for this relationship and the complete trust.'},
    {image:'message-06.png',width:330,height:330,alt:"Client message: you've put a lot of work into this, I appreciate your effort, get some rest."},
    {image:'message-07.png',width:330,height:330,alt:'Client message: praises the quality of work in machine learning, automation and web development. Highly recommended.'},
    {image:'message-08.png',width:330,height:330,alt:'Two client messages: it turned out even better than expected, and impressed with your knowledge of automation.'},
    {image:'message-09.png',width:330,height:330,alt:'Client message: impressed by how you simplify complex requirements. Excellent work and great professionalism.'},
    {image:'message-10.png',width:330,height:330,alt:'Client message: working with you was an amazing experience, the website is fantastic, looking forward to working again.'},
  ],
  extrasHeadline:'Also on my record.',
  extrasAside:'Turns out I had time for more.',
  footer: {alt:'V sitting on her desk, smiling, with a black cat beside her.',call:'Call V',copyright:'Vishakha Sehgal'},
  channels:[
    {number:2,title:'The paper',shortName:'The paper',text:'I wrote a research paper on how to trick AI, and how to stop it.',detail:'Navigating The Battleground: An Analysis Of Adversarial Threats And Protections In Deep Neural Networks',note:'IEEE ICTBIG 2024. First author.',links:[{label:'Read it',href:'https://doi.org/10.1109/ictbig64922.2024.10911402'},{label:'See the experiments',href:'https://github.com/Vishakha-Sehgal-2125/Adversarial_Attackks-Defences_in_DNN'}]},
    {number:3,title:'Yes, I did my homework.',shortName:'Homework',text:'Python, IIT Mumbai. SQL, Oracle Dev Gym. Power BI, Be10x. Modern Frontend, Udemy.'},
    {number:4,title:'The video wall',shortName:'Video wall',text:'I built a website just to keep my AI videos in order.',image:'video-wall.png',links:[{label:'Watch the videos',href:'https://ashwarya-infotech-video-gallery.tiiny.site/'}]},
    {number:5,title:'I speak Claude.',shortName:'Claude',text:'I build skills, set up projects and connect Claude to the tools a team already uses. Less typing, better work.',lines:["Skills: my way of working, saved and used again.","Projects: every client's rules in one place.","Connections: files, ads, design and CRM in one chat."],video:'claude-demo.mp4',poster:'claude-demo.webp',sound:true},
  ] as Channel[],
  call: {headline:'In a bind? Better call V.',text:"Tell me what takes up your time. I'll tell you what I'd build to save it, in plain words.",form:{name:'Your name',reply:'Email or phone',trouble:"What's the trouble?",button:'Open my mail app',status:"S'all good, man. Your mail app is open. Just press send."}},
  ui: {caseOpen:'Open the case',close:'Close case',trouble:'The trouble',did:'What I did',value:'How it helps you',tools:'Tools',proof:'Proof',closed:'CASE CLOSED',ongoing:'STILL ON IT',play:'Play video',playSound:'Play with sound',effects:'Sound effects',mute:'Mute effects',unmute:'Enable effects',previous:'Previous channel',next:'Next channel',skip:'Skip to the work',reviewOpen:'Open message',reviewClose:'Close message',reviewPrevious:'Previous message',reviewNext:'Next message',builtByMe:'built by me',mailSubject:'A little trouble for V'},
};
