/* CBSE Class X, academic session 2026–27.
   Subject headings and unit/chapter scope are seeded from CBSE curriculum sources.
   Individual checkable learning points are deliberately concise study checkpoints,
   not verbatim reproduction of NCERT textbook content. */
export const subjects = [
  {
    id:'SCI', name:'Science', subtitle:'Science · 086', icon:'⚗', color:'#29c3b5', sourceStatus:'CBSE 2026–27 curriculum PDF',
    groups:[
      {name:'Chemical Substances — Nature and Behaviour', chapters:[
        ['Chemical Reactions and Equations',['Chemical reactions and chemical equations','Balanced chemical equations','Combination and decomposition reactions','Displacement and double displacement reactions','Precipitation reactions','Exothermic and endothermic reactions','Oxidation and reduction']],
        ['Acids, Bases and Salts',['Acids and bases in terms of H⁺ and OH⁻ ions','Indicators and properties of acids and bases','Neutralisation reaction','pH scale and everyday importance of pH','Preparation and uses of sodium hydroxide','Bleaching powder and baking soda','Washing soda and Plaster of Paris']],
        ['Metals and Non-metals',['Physical and chemical properties','Reactivity series','Formation and properties of ionic compounds','Basic metallurgical processes','Corrosion and its prevention']],
        ['Carbon and its Compounds',['Covalent bonding and properties','Versatile nature of carbon','Saturated and unsaturated hydrocarbons','Homologous series and nomenclature','Functional groups: halogens, alcohols, ketones and aldehydes','Combustion, oxidation, addition and substitution','Ethanol and ethanoic acid: properties and uses','Soaps and detergents']]
      ]},
      {name:'World of Living',chapters:[
        ['Life Processes',['Nutrition in plants and animals','Respiration','Transportation in plants and animals','Excretion in plants and animals']],
        ['Control and Coordination',['Tropic movements in plants','Plant hormones','Human nervous system','Voluntary, involuntary and reflex actions','Hormonal coordination in animals']],
        ['How do Organisms Reproduce?',['Asexual reproduction','Sexual reproduction in flowering plants','Human reproductive system','Reproductive health']]
      ]},
      {name:'Natural Phenomena',chapters:[
        ['Light — Reflection and Refraction',['Reflection by spherical mirrors','Image formation and mirror formula','Refraction and laws of refraction','Refractive index','Refraction through spherical lenses','Lens formula and magnification','Power of a lens']],
        ['The Human Eye and the Colourful World',['Parts and working of the human eye','Defects of vision and their correction','Refraction through a prism','Dispersion of white light','Atmospheric refraction and scattering']]
      ]},
      {name:'Effects of Current',chapters:[
        ['Electricity',['Electric current and potential difference','Ohm’s law','Resistance and resistivity','Factors affecting resistance','Series and parallel combinations','Heating effect of electric current','Electric power and relations between P, V, I and R']],
        ['Magnetic Effects of Electric Current',['Magnetic field and field lines','Magnetic field due to a current-carrying conductor','Right-hand thumb rule','Force on a current-carrying conductor','Domestic electric circuits']]
      ]},
      {name:'Natural Resources',chapters:[
        ['Our Environment',['Ecosystem and its components','Food chains and trophic levels','Environmental problems','Ozone depletion','Waste production and solutions','Biodegradable and non-biodegradable substances']]
      ]},
      {name:'Portfolio / formative learning (not year-end assessed)',chapters:[
        {title:'Additional curriculum reading — not assessed in the year-end examination',topics:['Periodic Classification of Elements','Heredity and Evolution','Electric Effects of Electric Current'],assessment:'portfolio'}
      ]}
    ]
  },
  {
    id:'SST',name:'Social Science',subtitle:'History · Geography · Political Science · Economics',icon:'🌍',color:'#f0a44d',sourceStatus:'CBSE 2026–27 Social Science curriculum PDF',
    groups:[
      {name:'History — India and the Contemporary World II',chapters:[
        ['The Rise of Nationalism in Europe',['The French Revolution and the idea of the nation','Making of nationalism in Europe','Conservatism and the Treaty of Vienna','The age of revolutions','Unification of Germany and Italy','Visualising the nation','Nationalism and imperialism']],
        ['Nationalism in India',['The First World War and the new economic and political situation','Satyagraha and the idea of non-violence','The Rowlatt Act and Jallianwala Bagh','Non-Cooperation and Civil Disobedience','Different groups and the movement','The sense of collective belonging']],
        ['The Making of a Global World',['The pre-modern world','The nineteenth-century world economy','The inter-war economy','Rebuilding the world economy'] ],
        ['The Age of Industrialisation',['Before the Industrial Revolution','Hand labour and steam power','Industrialisation in the colonies','Factories and workers','Market for goods']],
        ['Print Culture and the Modern World',['The first printed books','Print comes to Europe','The print revolution and its impact','The reading mania','Print culture and the French Revolution','Print and censorship']]
      ]},
      {name:'Geography — Contemporary India II',chapters:[
        ['Resources and Development',['Types of resources','Resource planning in India','Land resources and land use','Soil types and soil erosion','Conservation of resources']],
        ['Forest and Wildlife Resources',['Biodiversity and its conservation','Flora and fauna in India','Causes of depletion','Conservation measures and community participation']],
        ['Water Resources',['Water scarcity and need for conservation','Multipurpose river projects','Rainwater harvesting']],
        ['Agriculture',['Types of farming','Cropping seasons','Major crops','Technological and institutional reforms','Contribution of agriculture']],
        ['Minerals and Energy Resources',['Mode of occurrence of minerals','Ferrous and non-ferrous minerals','Non-metallic minerals','Conventional sources of energy','Non-conventional sources of energy','Conservation of minerals and energy']],
        ['Manufacturing Industries',['Importance of manufacturing','Factors affecting industrial location','Major industries','Industrial pollution and environmental degradation','Control of environmental degradation']],
        ['Lifelines of National Economy',['Roadways, railways and pipelines','Waterways and airways','Communication','International trade','Tourism as a trade']]
      ]},
      {name:'Political Science — Democratic Politics II',chapters:[
        ['Power-sharing',['Case studies of Belgium and Sri Lanka','Major forms of power-sharing','Why power-sharing is desirable']],
        ['Federalism',['What is federalism?','Features of federalism','How is federalism practised?','Decentralisation in India']],
        ['Gender, Religion and Caste',['Gender and politics','Religion, communalism and politics','Caste inequalities and politics']],
        ['Political Parties',['Why do we need political parties?','How many parties should we have?','National and state parties','Challenges to political parties','Reforming political parties']],
        ['Outcomes of Democracy',['Accountable, responsive and legitimate government','Economic growth and development','Reduction of inequality and poverty','Accommodation of social diversity','Dignity and freedom of citizens']]
      ]},
      {name:'Economics — Understanding Economic Development',chapters:[
        ['Development',['Different people and development goals','Income and other goals','National development','Comparing development between countries','Public facilities and sustainability']],
        ['Sectors of the Indian Economy',['Primary, secondary and tertiary sectors','Comparing the three sectors','Employment and underemployment','Organised and unorganised sectors','Public and private sectors']],
        ['Money and Credit',['Money as a medium of exchange','Modern forms of money','Loan activities of banks','Terms of credit','Formal and informal sources of credit','Self-help groups']],
        ['Globalisation and the Indian Economy',['Production across countries','Interlinking production across countries','Foreign trade and integration of markets','Factors that enabled globalisation','Impact of globalisation in India']],
        ['Consumer Rights',['Consumer in the marketplace','Consumer movement','Rights and responsibilities of consumers','Consumer redressal and standardisation']]
      ]}
    ]
  },
  {
    id:'MATH',name:'Mathematics',subtitle:'Mathematics · Standard / Basic',icon:'∑',color:'#a78bfa',sourceStatus:'CBSE 2026–27 Mathematics curriculum PDF',
    groups:[
      {name:'Number Systems',chapters:[
        ['Real Numbers',['Fundamental Theorem of Arithmetic — statement','Applications of the Fundamental Theorem of Arithmetic','Proof of irrationality of √2','Proof of irrationality of √3','Proof of irrationality of √5']]
      ]},
      {name:'Algebra',chapters:[
        ['Polynomials',['Geometrical meaning of zeroes','Relationship between zeroes and coefficients of a quadratic polynomial']],
        ['Pair of Linear Equations in Two Variables',['Graphical method of solution','Consistency and inconsistency','Algebraic conditions for number of solutions','Algebraic methods of solving a pair of equations']],
        ['Quadratic Equations',['Standard form of a quadratic equation','Solutions by factorisation','Quadratic formula','Discriminant and nature of roots','Applications of quadratic equations']],
        ['Arithmetic Progressions',['Recognising an arithmetic progression','Derivation of the nth term','Derivation of the sum of first n terms','Applications of arithmetic progressions']]
      ]},
      {name:'Coordinate Geometry',chapters:[
        ['Coordinate Geometry',['Review of coordinate geometry','Distance formula','Section formula — internal division']]
      ]},
      {name:'Geometry',chapters:[
        ['Triangles',['Similar triangles','Basic Proportionality Theorem and converse','Criteria for similarity: AA, SSS and SAS','Areas of similar triangles','Pythagoras theorem and converse']],
        ['Circles',['Tangent at a point of a circle','Tangent perpendicular to radius at point of contact','Equal tangents from an external point']]
      ]},
      {name:'Trigonometry',chapters:[
        ['Introduction to Trigonometry',['Trigonometric ratios of an acute angle','Well-defined trigonometric ratios','Trigonometric ratios of 30°, 45° and 60°','Relationships between trigonometric ratios']],
        ['Some Applications of Trigonometry',['Line of sight','Angle of elevation and angle of depression','Heights and distances using 30°, 45° and 60°']]
      ]},
      {name:'Mensuration',chapters:[
        ['Areas Related to Circles',['Circumference and area of a circle','Perimeter and area of a sector','Area of a segment and related problems']],
        ['Surface Areas and Volumes',['Surface area of combinations of solids','Volume of combinations of solids','Problems involving cylinders, cones and spheres']]
      ]},
      {name:'Statistics and Probability',chapters:[
        ['Statistics',['Mean of grouped data','Median of grouped data','Mode of grouped data']],
        ['Probability',['Classical definition of probability','Simple problems on finding probability']]
      ]}
    ]
  },
  {
    id:'IT',name:'Information Technology',subtitle:'IT · Code 402',icon:'⌘',color:'#56a8f5',sourceStatus:'Official CBSE Skill Education 2026–27 IT Code 402 PDF',
    groups:[
      {name:'Part A — Employability Skills',chapters:[
        ['Communication Skills-II',['Methods of communication','Verbal and non-verbal communication','Feedback and communication barriers','Writing skills']],
        ['Self-Management Skills-II',['Stress management','Self-awareness and self-motivation','Goal setting','Time management']],
        ['ICT Skills-II',['Basic ICT skills','Computer maintenance and security','Working with files and folders']],
        ['Entrepreneurial Skills-II',['Entrepreneurship and society','Qualities and functions of an entrepreneur','Entrepreneurial opportunities']],
        ['Green Skills-II',['Sustainable development','Our role in sustainable development','Green economy and green jobs']]
      ]},
      {name:'Part B — Subject-Specific Skills',chapters:[
        ['Digital Documentation (Advanced) — LibreOffice Writer',['Introduction to styles','Working with images','Advanced document features','Templates and document review / collaboration']],
        ['Electronic Spreadsheet (Advanced) — LibreOffice Calc',['Analyse data using scenarios','Goal Seek','Linking spreadsheet data','Macros and automation','Sharing and reviewing spreadsheets']],
        ['Database Management System — LibreOffice Base',['Database concepts and tables','Creating and modifying tables','Queries and relationships','Forms and reports','Data integrity']],
        ['Maintain Healthy, Safe and Secure Working Environment',['Workplace health and safety','Workplace hazards and risk assessment','Emergency procedures','Security and safe working practices']]
      ]},
      {name:'Practical / Project Work',chapters:[
        ['Practical work and portfolio',['Writer practical work','Calc practical work','Base practical work','Viva voce preparation','Interdisciplinary case-study project','Practical file / portfolio']]
      ]}
    ]
  },
  {
    id:'HINDI',name:'Hindi',subtitle:'Hindi Course B · 085',icon:'अ',color:'#e68db8',sourceStatus:'Official CBSE Hindi Course B 2026–27 PDF',
    groups:[
      {name:'स्पर्श भाग–2 — गद्य खंड',chapters:[
        ['बड़े भाई साहब',['पाठ का अध्ययन','मुख्य पात्र और संबंध','कथ्य और संदेश']],['डायरी का एक पन्ना',['ऐतिहासिक संदर्भ','घटनाक्रम','मुख्य विचार']],['तताँरा-वामीरो कथा',['लोककथा का स्वरूप','पात्र और घटनाएँ','सामाजिक संदेश']],['तीसरी कसम के शिल्पकार शैलेंद्र',['शैलेंद्र का व्यक्तित्व','फिल्म और साहित्य','रचनात्मक दृष्टि']],['अब कहाँ दूसरों के दुख से दुखी होने वाले',['संवेदना और मानवीयता','लेख का केंद्रीय विचार']],['पतझर में टूटी पत्तियाँ',['गिन्नी का सोना','झेन की देन','जीवन-दृष्टि']],['कारतूस',['ऐतिहासिक परिवेश','पात्र और संवाद','नाटक का उद्देश्य']]
      ]},
      {name:'स्पर्श भाग–2 — काव्य खंड',chapters:[
        ['कबीर — साखी',['साखियों का भावार्थ','भाषा और काव्य-सौंदर्य']],['मीरा — पद',['भक्ति-भाव','पदों का भावार्थ']],['मनुष्यता',['मानवता का संदेश','कविता का भावार्थ']],['पर्वत प्रदेश में पावस',['प्रकृति-चित्रण','काव्य-सौंदर्य']],['तोप',['प्रतीक और व्यंग्य','कविता का संदेश']],['कर चले हम फ़िदा',['देशभक्ति का भाव','काव्य-सौंदर्य']],['आत्मत्राण',['आत्मबल और प्रार्थना','कविता का भावार्थ']]
      ]},
      {name:'संचयन भाग–2 — पूरक पाठ्यपुस्तक',chapters:[
        ['हरिहर काका',['कथानक और पात्र','सामाजिक समस्या','कहानी का संदेश']],['सपनों के-से दिन',['बाल्यकाल के अनुभव','संस्मरण की विशेषताएँ']],['टोपी शुक्ला',['मित्रता और सामाजिक सद्भाव','पात्र-चित्रण','कहानी का संदेश']]
      ]},
      {name:'व्यावहारिक व्याकरण',chapters:[
        ['पदबंध',['पदबंध की पहचान और प्रकार','वाक्य में पदबंध का प्रयोग']],['रचना के आधार पर वाक्य रूपांतरण',['वाक्य के भेद','सरल, संयुक्त और मिश्र वाक्य में रूपांतरण']],['समास',['समास की पहचान','समास-विग्रह','समास के प्रकार']],['मुहावरे',['मुहावरों के अर्थ','वाक्य में उचित प्रयोग']]
      ]},
      {name:'रचनात्मक लेखन',chapters:[
        ['अनुच्छेद लेखन',['संकेत-बिंदुओं के आधार पर अनुच्छेद']],['औपचारिक पत्र लेखन',['पत्र का प्रारूप','विषय-वस्तु और भाषा']],['सूचना लेखन',['संक्षिप्त और स्पष्ट सूचना']],['विज्ञापन लेखन',['आकर्षक शीर्षक और मुख्य जानकारी']],['ई-मेल / लघुकथा लेखन',['औपचारिक ई-मेल','दिए गए विषय पर लघुकथा']]
      ]},
      {name:'अपठित बोध और भाषा कौशल',chapters:[
        ['अपठित गद्यांश',['दो अपठित गद्यांश पढ़ना','बोध, चिंतन और विश्लेषण आधारित प्रश्न']]
      ]}
    ],
    notes:['CBSE excludes questions from बिहारी-दोहे (पूरा पाठ), मधुर-मधुर मेरे दीपक जल (पूरा पाठ), and गिरगिट (पूरा पाठ, Anton Chekhov) for this examination syllabus.','संचयन भाग–2 में कोई पाठ नहीं हटाया गया है.']
  },
  {
    id:'ENG',name:'English',subtitle:'Language & Literature · 184',icon:'Aa',color:'#ee8e74',sourceStatus:'CBSE Class X 2026–27 subject listing; detailed syllabus text in linked PDF is internally headed 2025–26 (see verification note)',
    groups:[
      {name:'First Flight — Prose',chapters:[
        ['A Letter to God',['Plot and setting','Character and theme','Text-based questions']],['Nelson Mandela: Long Walk to Freedom',['Apartheid and freedom','Mandela’s ideals','Key ideas and vocabulary']],['Two Stories about Flying',['His First Flight','The Black Aeroplane','Themes and narrative']],['From the Diary of Anne Frank',['Diary form','Anne’s voice and character','Themes']],['Glimpses of India',['A Baker from Goa','Coorg','Tea from Assam']],['Mijbil the Otter',['Narrative and description','Mijbil’s behaviour','Themes']],['Madam Rides the Bus',['Valli’s character','Journey and observations','Themes']],['The Sermon at Benares',['Buddha’s teaching','Kisa Gotami','Central message']],['The Proposal',['Play structure','Characters and conflict','Humour and satire']]
      ]},
      {name:'First Flight — Poems',chapters:[
        ['Dust of Snow',['Central idea','Imagery and symbolism']],['Fire and Ice',['Theme and contrast','Poetic devices']],['A Tiger in the Zoo',['Contrast and imagery','Poetic devices']],['How to Tell Wild Animals',['Humour and poetic devices']],['The Ball Poem',['Loss and responsibility','Imagery']],['Amanda!',['Imagination and freedom','Tone and repetition']],['The Trees',['Symbolism and imagery','Central idea']],['Fog',['Extended metaphor','Imagery']],['The Tale of Custard the Dragon',['Ballad form','Character and humour']],['For Anne Gregory',['Theme and poetic devices']]
      ]},
      {name:'Footprints Without Feet — Supplementary Reader',chapters:[
        ['A Triumph of Surgery',['Characters and plot','Theme']],['The Thief’s Story',['Hari Singh and Anil','Trust and transformation']],['The Midnight Visitor',['Ausable and Max','Suspense and wit']],['A Question of Trust',['Horace Danby','Irony and deception']],['Footprints Without Feet',['Griffin','Science and responsibility']],['The Making of a Scientist',['Richard Ebright','Curiosity and perseverance']],['The Necklace',['Matilda and irony','Appearance and reality']],['Bholi',['Character development','Education and dignity']],['The Book that Saved the Earth',['Play structure','Humour and satire']]
      ]},
      {name:'Grammar and Writing',chapters:[
        ['Grammar',['Tenses','Modals','Subject–verb concord','Determiners','Reported speech: statements, questions and commands']],['Formal Letter Writing',['Letter to the Editor','Complaint / enquiry / placing an order (as prescribed by current paper pattern)']],['Analytical Paragraph',['Interpreting data, charts or cues','Organising comparison and inference']]
      ]},
      {name:'Reading and Workbook',chapters:[
        ['Reading Comprehension',['Discursive passage','Case-based factual passage']],['Words and Expressions–II',['Workbook Units 1–4','Workbook Units 7–11']]
      ]}
    ]
  }
];

export const curriculumSources = [
  {label:'CBSE Curriculum 2026–27 (Class X)',url:'https://cbseacademic.nic.in/curriculum_2027.html',note:'Official curriculum landing page.'},
  {label:'CBSE Information Technology Code 402 · 2026–27',url:'https://cbseacademic.nic.in/web_material/Curriculum27/sec/402-IT-X.pdf',note:'Official Department of Skill Education PDF.'},
  {label:'CBSE Hindi Course B · 2026–27',url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Hindi_B_SecP1_2026-27.pdf',note:'Official syllabus PDF. Three listed literature selections excluded from exam questions.'},
  {label:'CBSE Mathematics · 2026–27',url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Maths_SecP1X_2026-27.pdf',note:'Official Class X mathematics syllabus PDF.'},
  {label:'CBSE Science · 2026–27',url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/Science_SecP1_2026-27.pdf',note:'Official Class X science syllabus PDF.'},
  {label:'CBSE Social Science · 2026–27',url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/SocialScience_SecP1X_2026-27.pdf',note:'Official Class X social science syllabus PDF.'},
  {label:'CBSE English Language & Literature · Class X (linked 2026–27 collection)',url:'https://cbseacademic.nic.in/web_material/CurriculumMain27/SecPart1/English_LL_SecP1_2026-27.pdf',note:'The PDF is hosted in the 2026–27 curriculum collection, but the detailed pages containing the chapter, grammar and workbook lists are internally headed 2025–26. The English checklist is therefore provisional pending a clearly labelled 2026–27 detailed syllabus or school confirmation.'}
];
