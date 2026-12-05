// Suggestion lists for the search boxes. Anything missing can still be typed in by hand.
// No entry may contain a comma, because several choices are saved as comma separated text.

const words = (text) => text.split('|').map(item => item.trim()).filter(Boolean);
const unique = (list) => [...new Set(list)].sort((a, b) => a.localeCompare(b));

// every two letter (ISO 639-1) language code, named by the browser
const CODES = ('aa ab ae af ak am an ar as av ay az ba be bg bi bm bn bo br bs ca ce ch co cr cs cu cv cy da de dv dz ee el en eo es et eu ' +
    'fa ff fi fj fo fr fy ga gd gl gn gu gv ha he hi ho hr ht hu hy hz ia id ie ig ii ik io is it iu ja jv ka kg ki kj kk kl km kn ko kr ks ku kv kw ky ' +
    'la lb lg li ln lo lt lu lv mg mh mi mk ml mn mr ms mt my na nb nd ne ng nl nn no nr nv ny oc oj om or os pa pi pl ps pt qu rm rn ro ru rw ' +
    'sa sc sd se sg si sk sl sm sn so sq sr ss st su sv sw ta te tg th ti tk tl tn to tr ts tt tw ty ug uk ur uz ve vi vo wa wo xh yi yo za zh zu').split(' ');

const names = new Intl.DisplayNames(['en'], { type: 'language', fallback: 'none' });

export const LANGUAGES = unique([
    ...CODES.map(code => names.of(code)).filter(Boolean).map(name => name.replaceAll(',', '')),
    ...words(`Bangla|Sylheti|Chittagonian|Rangpuri|Chakma|Marma|Garo|Santali|Mandarin Chinese|Cantonese|Hokkien|Hakka|Wu Chinese|
        Egyptian Arabic|Levantine Arabic|Bhojpuri|Maithili|Magahi|Chhattisgarhi|Rajasthani|Konkani|Manipuri|Dogri|Bodo|Tulu|Saraiki|Balochi|Dari|
        Cebuano|Hiligaynon|Ilocano|Minangkabau|Balinese|Acehnese|Tetum|Dzongkha|Hawaiian|Cherokee|Scots|Asturian|Occitan|Romani|Kabyle|Tamazight|
        Hmong|Karen|Shan|Rohingya|American Sign Language|British Sign Language|Bangla Sign Language|International Sign`),
]);

export const SKILLS = unique(words(`
    JavaScript|TypeScript|Python|Java|C|C++|C#|Go|Rust|PHP|Ruby|Swift|Kotlin|Dart|Scala|R|MATLAB|Perl|Lua|Haskell|Elixir|Erlang|Clojure|Julia|
    Objective-C|Assembly|COBOL|Fortran|Solidity|Shell Scripting|Bash|PowerShell|VBA|Groovy|F#|
    HTML|CSS|Sass|Less|Tailwind CSS|Bootstrap|DaisyUI|Material UI|React|Next.js|Redux|TanStack Query|Vue.js|Nuxt.js|Angular|Svelte|jQuery|Astro|
    Node.js|Express.js|NestJS|Django|Flask|FastAPI|Spring Boot|Hibernate|Laravel|Symfony|CodeIgniter|Ruby on Rails|ASP.NET Core|.NET|GraphQL|REST API|gRPC|
    WebSocket|Microservices|WordPress|Shopify|Magento|Drupal|Webflow|
    Android Development|iOS Development|React Native|Flutter|Xamarin|Ionic|SwiftUI|Jetpack Compose|Unity|Unreal Engine|Godot|Game Design|
    MongoDB|MySQL|PostgreSQL|SQLite|Oracle Database|Microsoft SQL Server|Redis|Firebase|Supabase|Cassandra|DynamoDB|Elasticsearch|Neo4j|SQL|Database Design|
    AWS|Microsoft Azure|Google Cloud|Docker|Kubernetes|Jenkins|GitHub Actions|GitLab CI|Terraform|Ansible|Nginx|Apache|Linux|Windows Server|DevOps|
    System Administration|Git|GitHub|Jira|Postman|Vercel|Netlify|
    Data Structures|Algorithms|Object Oriented Programming|System Design|Software Architecture|Agile|Scrum|Kanban|Unit Testing|Manual Testing|
    Automation Testing|Selenium|Cypress|Playwright|Jest|JUnit|Quality Assurance|Debugging|
    Machine Learning|Deep Learning|Artificial Intelligence|Natural Language Processing|Computer Vision|TensorFlow|PyTorch|Keras|scikit-learn|Pandas|NumPy|
    OpenCV|Prompt Engineering|Large Language Models|Data Analysis|Data Science|Data Engineering|Data Visualization|Power BI|Tableau|Apache Spark|Hadoop|
    Apache Kafka|Statistics|SPSS|Stata|SAS|Business Intelligence|
    Cyber Security|Ethical Hacking|Penetration Testing|Network Security|Cryptography|Digital Forensics|Networking|CCNA|Cloud Security|
    Blockchain|Smart Contracts|Internet of Things|Embedded Systems|Arduino|Raspberry Pi|Robotics|PLC Programming|VLSI Design|PCB Design|Circuit Design|
    UI Design|UX Design|UX Research|Figma|Adobe XD|Sketch|Wireframing|Prototyping|Graphic Design|Adobe Photoshop|Adobe Illustrator|Adobe InDesign|
    Canva|CorelDRAW|Logo Design|Branding|Typography|Illustration|Motion Graphics|Adobe After Effects|Adobe Premiere Pro|Video Editing|DaVinci Resolve|
    Final Cut Pro|Photography|Videography|Animation|Blender|Autodesk Maya|3ds Max|3D Modeling|
    AutoCAD|SolidWorks|CATIA|ANSYS|Revit|SketchUp|STAAD Pro|ETABS|Primavera P6|Civil Engineering|Structural Analysis|Surveying|Estimating and Costing|
    Site Management|Construction Management|Mechanical Design|CNC Machining|Welding|HVAC|Electrical Wiring|Power Systems|Quality Control|Lean Manufacturing|
    Six Sigma|Industrial Safety|Textile Technology|Merchandising|Pattern Making|Garment Production|
    Accounting|Bookkeeping|Financial Analysis|Financial Modeling|Auditing|Taxation|VAT|Budgeting|Payroll|Tally|QuickBooks|Xero|SAP|Oracle ERP|Banking|
    Investment Analysis|Risk Management|Insurance|Actuarial Science|
    Digital Marketing|Social Media Marketing|Search Engine Optimization|Search Engine Marketing|Google Ads|Facebook Ads|Google Analytics|Email Marketing|
    Content Marketing|Content Writing|Copywriting|Technical Writing|Creative Writing|Blogging|Marketing Strategy|Market Research|Brand Management|
    Public Relations|Sales|B2B Sales|Telemarketing|Negotiation|Customer Service|Customer Relationship Management|Salesforce|HubSpot|E-commerce|Dropshipping|
    Human Resource Management|Recruitment|Talent Acquisition|Training and Development|Performance Management|Employee Relations|Labor Law|
    Project Management|Product Management|Operations Management|Supply Chain Management|Logistics|Procurement|Inventory Management|Business Development|
    Business Analysis|Strategic Planning|Entrepreneurship|Event Management|Administration|Office Management|
    Microsoft Office|Microsoft Word|Microsoft Excel|Microsoft PowerPoint|Microsoft Outlook|Google Workspace|Google Sheets|Data Entry|Typing|Virtual Assistance|
    Teaching|Tutoring|Curriculum Development|Lesson Planning|Classroom Management|Research|Academic Writing|Translation|Interpretation|Proofreading|Editing|
    Journalism|News Reporting|Broadcasting|Voice Over|Music Production|
    Nursing|Patient Care|First Aid|CPR|Pharmacy|Medical Coding|Laboratory Techniques|Radiology|Physiotherapy|Nutrition|Public Health|Counseling|Social Work|
    Legal Research|Contract Drafting|Compliance|Litigation|
    Cooking|Baking|Food Safety|Housekeeping|Hotel Management|Tourism|Barista|Driving|Tailoring|Fashion Design|Interior Design|Architecture|Agriculture|
    Fisheries|Poultry Farming|Environmental Management|GIS|ArcGIS|QGIS|
    Communication|Leadership|Teamwork|Problem Solving|Critical Thinking|Time Management|Adaptability|Creativity|Decision Making|Public Speaking|
    Presentation|Conflict Resolution|Emotional Intelligence|Attention to Detail|Multitasking|Work Ethic|Collaboration|Mentoring|Analytical Thinking|Self Motivation
`));

// "B.Sc. in" + each subject, and so on
const degrees = (prefixes, subjects) => words(prefixes).flatMap(prefix => words(subjects).map(subject => `${prefix} in ${subject}`));

const SCIENCE = `Computer Science and Engineering (CSE)|Computer Science|Software Engineering|Information Technology|Information and Communication Technology|
    Data Science|Artificial Intelligence|Cyber Security|Electrical and Electronic Engineering (EEE)|Electronics and Communication Engineering|
    Civil Engineering|Mechanical Engineering|Industrial and Production Engineering|Chemical Engineering|Textile Engineering|Aeronautical Engineering|
    Aerospace Engineering|Automobile Engineering|Biomedical Engineering|Environmental Engineering|Materials and Metallurgical Engineering|
    Marine Engineering|Naval Architecture|Petroleum and Mining Engineering|Mechatronics Engineering|Urban and Regional Planning|Architecture|
    Physics|Chemistry|Mathematics|Applied Mathematics|Statistics|Biology|Zoology|Botany|Microbiology|Biochemistry and Molecular Biology|Biotechnology|
    Genetic Engineering|Pharmacy|Nursing|Public Health|Nutrition and Food Science|Food Engineering|Agriculture|Fisheries|Forestry|Veterinary Science|
    Soil Science|Environmental Science|Geography|Geology|Oceanography|Disaster Management|Psychology`;
const ARTS = `Bangla|English|Arabic|History|Islamic History and Culture|Islamic Studies|Philosophy|Linguistics|Literature|Fine Arts|Graphic Design|
    Music|Theatre and Performance Studies|Film and Television|Journalism and Media Studies|Mass Communication|Library and Information Science|
    Education|Fashion Design|Interior Design|Sanskrit|Persian|Urdu|French|Japanese|Chinese`;
const SOCIAL = `Economics|Political Science|Sociology|Anthropology|Public Administration|International Relations|Social Work|Development Studies|
    Population Sciences|Criminology|Peace and Conflict Studies|Women and Gender Studies`;
const BUSINESS = `Accounting|Finance|Banking and Insurance|Marketing|Management|Human Resource Management|Management Information Systems|
    International Business|Supply Chain Management|Entrepreneurship|Tourism and Hospitality Management|Business Analytics`;

export const DEGREES = [...new Set([
    ...words(`PSC (Primary School Certificate)|JSC (Junior School Certificate)|JDC (Junior Dakhil Certificate)|SSC (Secondary School Certificate)|
        Dakhil|SSC (Vocational)|HSC (Higher Secondary Certificate)|Alim|HSC (Vocational)|HSC (Business Management)|O Level|A Level|IGCSE|
        International Baccalaureate (IB)|High School Diploma|GED|Fazil|Kamil|Dawra-e-Hadith`),
    ...degrees('Diploma', `Computer Technology|Civil Technology|Electrical Technology|Electronics Technology|Mechanical Technology|Power Technology|
        Textile Technology|Architecture Technology|Automobile Technology|Marine Technology|Agriculture|Nursing and Midwifery|Medical Technology|
        Pharmacy|Business Studies|Graphic Design|Hotel Management`),
    ...degrees('B.Sc.', SCIENCE),
    ...degrees('Bachelor of Arts (BA)', ARTS),
    ...degrees('Bachelor of Social Science (BSS)', SOCIAL),
    ...degrees('Bachelor of Business Administration (BBA)', BUSINESS),
    ...words(`BA (Pass Course)|BSS (Pass Course)|B.Sc. (Pass Course)|BBS (Pass Course)|BCA (Bachelor of Computer Applications)|
        B.Tech (Bachelor of Technology)|B.E. (Bachelor of Engineering)|B.Com (Bachelor of Commerce)|BFA (Bachelor of Fine Arts)|
        B.Arch (Bachelor of Architecture)|B.Ed (Bachelor of Education)|B.Pharm (Bachelor of Pharmacy)|LLB (Bachelor of Laws)|
        MBBS (Bachelor of Medicine and Surgery)|BDS (Bachelor of Dental Surgery)|DVM (Doctor of Veterinary Medicine)|
        BPT (Bachelor of Physiotherapy)|BHMS (Homoeopathic Medicine and Surgery)|BUMS (Unani Medicine and Surgery)|BAMS (Ayurvedic Medicine and Surgery)|
        Associate of Arts|Associate of Science|Associate of Applied Science`),
    ...degrees('M.Sc.', SCIENCE),
    ...degrees('Master of Arts (MA)', ARTS),
    ...degrees('Master of Social Science (MSS)', SOCIAL),
    ...degrees('Master of Business Administration (MBA)', BUSINESS),
    ...words(`MBA (Master of Business Administration)|EMBA (Executive MBA)|MBS (Master of Business Studies)|M.Com (Master of Commerce)|
        MCA (Master of Computer Applications)|M.Tech (Master of Technology)|M.Eng (Master of Engineering)|MFA (Master of Fine Arts)|
        M.Arch (Master of Architecture)|M.Ed (Master of Education)|M.Pharm (Master of Pharmacy)|LLM (Master of Laws)|
        MPH (Master of Public Health)|MPA (Master of Public Administration)|MDS (Master of Dental Surgery)|MS (Master of Surgery)|
        MD (Doctor of Medicine)|FCPS|MRCP|FRCS|M.Phil|PhD (Doctor of Philosophy)|DBA (Doctor of Business Administration)|
        EdD (Doctor of Education)|PharmD (Doctor of Pharmacy)|JD (Juris Doctor)|DSc (Doctor of Science)|DEng (Doctor of Engineering)|Postdoctoral Research|
        PGD (Postgraduate Diploma)|PGD in Information Technology|PGD in Human Resource Management|
        CA (Chartered Accountancy)|CMA (Cost and Management Accounting)|ACCA|CPA|CFA (Chartered Financial Analyst)|CS (Chartered Secretaryship)|
        Bar-at-Law|PMP (Project Management Professional)|Professional Certificate|Vocational Training Certificate`),
])];
