const detailView = document.querySelector('.detail-view');
const detailTitle = document.querySelector('#service-detail-title');
const detailVisual = document.querySelector('#service-detail-visual');
const detailMetadata = document.querySelector('#service-detail-metadata');
const detailProjectLink = document.querySelector('[data-detail-project-link]');
const detailDescription = document.querySelector('#service-detail-description');
const detailCapabilities = document.querySelector('#service-detail-capabilities');
const detailSectionHeading = document.querySelector('#service-detail-capabilities-heading');
const detailAboutHeading = document.querySelector('#service-detail-heading');
const projectImageGallery = document.querySelector('#project-detail-gallery');
const projectImageGalleryGrid = document.querySelector('#project-detail-gallery-grid');
const projectImageGalleryHeading = document.querySelector('#project-detail-gallery-heading');
const featuredVideo = document.querySelector('#featured-project-video');
const featuredVideoAudio = document.querySelector('#featured-video-audio');
const featuredAudioTrack = document.querySelector('#featured-project-audio');
const servicePortalVideo = document.querySelector('#service-portal-video');
const servicePortalAudio = document.querySelector('#service-portal-audio');
const whoMotionVideo = document.querySelector('#who-motion-video');
const whoMotionAudio = document.querySelector('#who-motion-audio');
const serviceCards = [...document.querySelectorAll('[data-service]')];
const services = [
  {
    id: 'ai-commercial',
    title: 'AI commercial production',
    mediaAlt: 'Woman working in Blender during an AI commercial production workflow',
    metadata: [['Production', 'Directed and hybrid AI'], ['Scope', 'Multi-location commercials'], ['Finish', 'Compositing, AI post, 8K-to-4K']],
    paragraphs: [
      'We build commercials around a clear visual idea, then direct each frame to carry it through.',
      'AI-led worlds can stretch across locations. Hybrid production brings a real product into those worlds through compositing and careful post.'
    ],
    capabilities: [
      ['01 / Direction', 'Start with the idea', [
        'Every commercial begins with a central idea: what the audience should notice, understand, and remember. We work from that point to define the tone and visual direction before the images are made.',
        'Framing, pacing, color, and atmosphere are considered as one language. That gives each shot a clear role and helps the finished film feel like a deliberate story rather than a collection of striking moments.'
      ]],
      ['02 / Worldbuilding', 'Make every location belong', [
        'A film can move through several places and still feel as if it belongs to one world. We develop a consistent visual logic for the environments, from their palette and light to the textures and details that appear in each scene.',
        'Transitions are planned alongside the locations themselves, so changes in setting build the story and preserve its point of view. This makes multi-location work feel connected from the opening frame to the last.'
      ]],
      ['03 / Product integration', 'Keep the real product real', [
        'When a commercial needs to show a real product inside an imagined environment, the product remains the visual reference. Its proportions, surface, and defining details guide the way the surrounding world is created.',
        'We composite the product into the scene and refine perspective, scale, light, shadow, and movement so it sits naturally in the frame. The result lets the setting become extraordinary while keeping the product recognizable.'
      ]],
      ['04 / Finish', 'Bring every frame together', [
        'Generated footage is reviewed and refined shot by shot. Compositing and AI post help resolve edges, transitions, and visual details, while the overall grade keeps scenes feeling like part of the same film.',
        'We plan the finishing workflow around the final use, including an 8K-to-4K path when the project calls for it. Each sequence is prepared as a considered piece of the larger commercial.'
      ]]
    ]
  },
  {
    id: 'commercial-production',
    title: 'Commercial production',
    mediaAlt: 'Editorial fashion image for a commercial production service',
    metadata: [['Production', 'Commercial photography and video'], ['Setting', 'Studio and location'], ['Team', 'Models, talent, and production crew']],
    paragraphs: [
      'From the first production plan to the final edit, we make commercial images with a coherent point of view.',
      'Studio or on location, we bring the right people, wardrobe, and environment together around the idea.'
    ],
    capabilities: [
      ['01 / Capture', 'Still and moving image', [
        'Commercial photography and videography give a campaign its visual evidence: the product in use, the character of a place, or the quality of a human moment. We define what each frame needs to communicate before choosing how to capture it.',
        'Stills and motion can be developed as one visual family, with a shared approach to light, composition, and color. This makes it easier for a campaign to move between formats while keeping a recognizable character.'
      ]],
      ['02 / Production', 'The right setting for the idea', [
        'Some ideas need the control of a studio; others become more convincing in a real location. We consider the brief, the image, and the practical needs of the shoot to decide which setting will serve the work best.',
        'Production planning connects that choice to the schedule, crew, equipment, and sequence of the day. A clear plan gives the team room to focus on the frame while keeping the shoot organized.'
      ]],
      ['03 / Cast & craft', 'Build the frame with care', [
        'People and environments shape how a commercial feels. We support casting for models and talent, then consider wardrobe and the setting together so the people in the frame feel at home in the visual world.',
        'Custom wardrobe and environment design bring specificity to the work. Each choice is made in relation to the idea, helping the image feel composed without losing its sense of life.'
      ]],
      ['04 / Finish', 'Shape the final material', [
        'Editing gives captured material its rhythm and emphasis. We shape stills and sequences into a clear progression, keeping the original direction present through selection, pacing, and final treatment.',
        'Graphic design and art direction bring the surrounding campaign materials into the same visual language. Together, the finished pieces feel connected across the places they are seen.'
      ]]
    ]
  },
  {
    id: 'brand-digital',
    title: 'Brand & digital',
    mediaAlt: 'Brand and digital product interface for a synthetic materials collection',
    metadata: [['Focus', 'Brand identity and campaign creative'], ['Sectors', 'Real estate, hospitality, retail'], ['Touchpoints', 'Digital products and point-of-sale']],
    paragraphs: [
      'We make brand identity and campaign work that moves with intention across every surface.',
      'From sales creative for real estate, hospitality, and retail to digital products and point-of-sale, every touchpoint belongs to the same visual world.'
    ],
    capabilities: [
      ['01 / Identity', 'Give the brand a point of view', [
        'A brand identity starts with what makes the organization or offer distinct. We use that perspective to shape a creative direction, then build a visual language that gives it a recognizable presence.',
        'The system can include imagery, typography, color, and graphic elements, all considered in relation to one another. Its purpose is to help the brand stay coherent while giving each expression room to feel alive.'
      ]],
      ['02 / Campaigns', 'Turn the idea into a campaign', [
        'Campaign work connects a clear message to the people it needs to reach. We shape the visual approach and creative assets around the audience, the offer, and the feeling the campaign should leave behind.',
        'Advertising and sales-led creative can then move across formats while retaining a common point of view. The work is designed to make the proposition easier to notice, understand, and act on.'
      ]],
      ['03 / Sectors', 'Design for the place and its people', [
        'Real estate, hospitality, and retail each ask people to imagine an experience: a place to live, a place to stay, or a place to discover something. We begin with the character of that offer and the audience it is meant to reach.',
        'Imagery and language are developed to express that character with clarity. The result helps each property, destination, or retail experience feel specific rather than interchangeable.'
      ]],
      ['04 / Touchpoints', 'Carry the system into use', [
        'Digital products and point-of-sale materials bring a brand into the moments where people browse, compare, choose, and interact. We carry the established identity into those spaces without treating them as afterthoughts.',
        'The experience, visual hierarchy, and content are considered together so the touchpoint feels clear to use and unmistakably part of the wider brand world.'
      ]]
    ]
  },
  {
    id: 'investor-systems',
    title: 'Investor worlds & AI systems',
    mediaAlt: 'Connected system linking brand, content, digital, and AI',
    metadata: [['Audience', 'Investors and stakeholders'], ['Format', 'Presentation worlds and connected systems'], ['Build', 'Brand, digital, and AI automation']],
    paragraphs: [
      'We make complex ideas legible, memorable, and ready to meet the room, creating investor-facing worlds where brand, story, and information work as one.',
      'Then we shape the systems beneath them, connecting digital touchpoints with AI-powered automation designed to make the experience more reliable and easier to grow.'
    ],
    capabilities: [
      ['01 / Investor world', 'Make the opportunity clear', [
        'An investor presentation has to make a complex proposition understandable without flattening what makes it different. We organize the story around the essential idea, the opportunity, and the evidence that helps people follow it.',
        'The visual world gives that story a memorable form. Image, typography, pacing, and information are composed to help investors and stakeholders move through the opportunity with clarity and confidence.'
      ]],
      ['02 / Connected systems', 'Make every part work together', [
        'A strong presentation can become the starting point for a wider system. We connect its brand language and content to the digital touchpoints that carry the same story beyond the room.',
        'Shared visual and structural principles make the parts feel related, even when they serve different purposes. The result is a system that can communicate consistently as the project develops.'
      ]],
      ['03 / AI automation', 'Make repeatable work more useful', [
        'We look for recurring tasks and handoffs where AI automation could make work clearer or more consistent. The aim is to connect useful tools to a real workflow, rather than adding automation for its own sake.',
        'Each workflow is shaped around the people who use it, the information it handles, and the decisions it should support. This creates a more dependable process while leaving the important judgment with the team.'
      ]],
      ['04 / Scale', 'Build for what comes next', [
        'Systems need to stay understandable as more content, channels, and collaborators are added. We create reusable structures and clear visual rules so new parts can join the experience without losing its character.',
        'That foundation is designed to grow with the project. It helps keep the presentation, brand, and connected workflows coherent as the idea moves from its first telling into its next stage.'
      ]]
    ]
  }
];
const projects = [
  {
    id: 'unreal-render',
    title: 'Unreal Render',
    mediaAlt: 'Unreal Engine interactive real estate visualization showing a rendered development, amenities, and unit search interface',
    metadata: [['Title', 'Unreal Render'], ['Project', 'Real estate visualization'], ['Format', '3D property walkthrough'], ['Platform', 'Unreal Engine'], ['Runtime', '1:37']],
    paragraphs: [
      'An Unreal Engine walkthrough turns a planned development into a navigable 3D place before construction begins. Instead of relying on plans alone, prospective buyers can see how the buildings, outdoor spaces, and amenities fit together.',
      'The on-screen interface offers ways to explore the property, including its gallery, surroundings, amenities, and unit search. This helps people get oriented, compare areas, and picture the experience of being there while the project is still in development.'
    ],
    capabilities: [
      ['01 / Enter', 'See the whole development', [
        'A rendered overview introduces the scale and setting of the project, giving buyers context that is difficult to get from a floor plan or static image.'
      ]],
      ['02 / Explore', 'Move through spaces and amenities', [
        'Navigation and amenity views let visitors inspect the shared areas, outdoor routes, and surrounding environment from different perspectives.'
      ]],
      ['03 / Decide', 'Find and compare units', [
        'A unit search gives people a way to focus on individual property options. Together, the walkthrough and unit information can make early conversations clearer before anything is built.'
      ]]
    ]
  },
  {
    id: 'moon-valley',
    title: 'Moon Valley',
    mediaAlt: 'Isometric 3D visualization of a furnished Moon Valley residence in Nairobi',
    website: 'https://projectskevvinvestor.vercel.app/Moonvalley/index.html',
    websiteLabel: 'Visit Moon Valley',
    metadata: [['Project', 'Property visualization'], ['Location', 'Nairobi, Kenya'], ['Experience', 'Interactive residence selector']],
    paragraphs: [
      'A digital property experience for Moon Valley Residences, designed to help prospective buyers explore the development and its apartments.',
      'The experience moves from a building overview into apartment plans and room details, making the property easier to understand before a visit.'
    ],
    capabilities: [
      ['01 / Explore', 'Choose a residence', [
        'The tower view introduces the building and lets visitors explore available apartments through a clear, interactive overview.'
      ]],
      ['02 / Understand', 'See the apartment layout', [
        'Each apartment page presents the plan, key property details, and an isometric furnished view to make the layout easier to picture.'
      ]],
      ['03 / Look closer', 'Move between rooms', [
        'Room markers open focused views of the selected space, helping visitors inspect the residence one room at a time.'
      ]]
    ]
  },
  {
    id: 'in-common-with',
    title: 'In Common With',
    mediaAlt: 'Geometric blue crystal pendant light for In Common With',
    website: 'https://projectskevvinvestor.vercel.app/Moonvalley/in-common-with/index.html',
    websiteLabel: 'Visit In Common With',
    metadata: [['Project', 'Lighting e-commerce experience'], ['Brand', 'In Common With · Brooklyn'], ['Focus', 'Product discovery and catalog']],
    paragraphs: [
      'A digital storefront concept for In Common With, built around the character of the lighting collection and the way each fixture changes a room.',
      'Product imagery presents each design in both unlit and illuminated states, giving visitors a quick sense of its material and atmosphere.'
    ],
    capabilities: [
      ['01 / Discover', 'Browse the lighting collection', [
        'A considered catalog organizes pendants, sconces, and other fixtures so visitors can move through the range with ease.'
      ]],
      ['02 / Compare', 'See each fixture in two states', [
        'Paired imagery shows the product with its light off and on, bringing its finish and the atmosphere it creates into view.'
      ]],
      ['03 / Shop', 'Keep product details close', [
        'Product information, pricing, and cart actions sit alongside the imagery, connecting discovery to the next step.'
      ]]
    ]
  },
  {
    id: 'aurora-assistant',
    title: 'Aurora Assistant',
    mediaAlt: 'Aurora AI assistant workspace with project chat and research tools',
    website: 'https://aurora-ai-assistant-1012164065236.europe-west2.run.app/',
    websiteLabel: 'Visit Aurora Assistant',
    metadata: [['Project', 'AI assistant workspace'], ['Platform', 'Morphosis AI Studio'], ['Focus', 'Research, writing, and collaboration']],
    paragraphs: [
      'An AI workspace for research and creative work, centered on a conversational assistant that helps move from a prompt to a structured response.',
      'The video shows project chat, shared threads, a research catalogue, and workspace links for email, calendar, and team collaboration.'
    ],
    capabilities: [
      ['01 / Ask', 'Start with a prompt', [
        'A project thread gives the assistant context for a request, then turns the conversation into a focused response that can be refined.'
      ]],
      ['02 / Research', 'Bring useful resources together', [
        'The workspace places research materials, saved sources, and the conversation in one view, keeping supporting information close to the work.'
      ]],
      ['03 / Collaborate', 'Keep the work connected', [
        'Shared threads and links to team, email, and calendar tools help the assistant fit into a wider project workflow.'
      ]]
    ]
  },
  {
    id: 'service-portal',
    title: 'Projectskevv Service Portal',
    mediaAlt: 'Walkthrough video for the Projectskevv Service Portal',
    website: 'https://projectskevvservice.vercel.app',
    websiteLabel: 'Visit Projectskevv Service Portal',
    metadata: [['Project', 'Client and team workspace'], ['Format', 'Collaboration platform'], ['Focus', 'Shared project communication and coordination']],
    paragraphs: [
      'The Projectskevv Service Portal is a shared working space for clients and the Projectskevv team. Alongside introducing the studio’s services, it gives both sides a place to stay connected as a project moves forward.',
      'As a collaboration platform, it brings project communication, shared materials, feedback, and next steps into one coordinated experience, helping everyone understand the work and stay aligned.'
    ],
    capabilities: [
      ['01 / Workspace', 'A shared place to work', [
        'Clients and the Projectskevv team can use the portal as a common project space, with the service context and project conversation brought together.'
      ]],
      ['02 / Collaboration', 'Keep communication connected', [
        'The platform gives both sides a shared context for discussing the work, exchanging materials, and aligning decisions as a project develops.'
      ]],
      ['03 / Project flow', 'Make it easier to move forward', [
        'By bringing service information and collaboration into one experience, the portal helps everyone understand what is happening and what comes next.'
      ]]
    ]
  },
  {
    id: 'superpower-health',
    title: 'Superpower Health',
    mediaAlt: 'Superpower health app dashboard with daily health metrics, wellness features, records, and sharing tools',
    metadata: [['Product', 'Mobile health and wellness app'], ['UX focus', 'Daily health insights and personal records'], ['Visual system', 'Soft gradients and clear metric cards']],
    paragraphs: [
      'Superpower is a health app concept designed to make personal health information feel approachable and useful in everyday life. The screens bring a daily overview, activity, health records, and sharing into a single visual language.',
      'The design pairs quiet, soft-focus backgrounds with high-contrast metric cards. That contrast gives key numbers a clear place to land while keeping the overall experience calm. The central challenge is making several kinds of health information feel connected without turning the home screen into a wall of data.'
    ],
    gallery: [
      ...Array.from({ length: 7 }, (_, index) => ({
        src: `ASSETS/UIUX/superpower-${String(index + 2).padStart(2, '0')}.jpg`,
        alt: [
          'Daily activity progress and health status',
          'A personal wellness feature presented in the app',
          'Health record upload and connection controls',
          'Metric cards arranged in the dashboard',
          'Health overview shown in a hand-held device',
          'A shareable wellness prompt',
          'Detailed dashboard view on a phone'
        ][index]
      })),
      { type: 'video', src: 'ASSETS/UIUX/superpower-health-app.mp4', alt: 'Short animated preview of the Superpower health dashboard' }
    ],
    capabilities: [
      ['01 / Orient', 'Start with a calm daily snapshot', ['A focused overview helps people see how they are doing before they move into specific records or metrics.']],
      ['02 / Understand', 'Make the numbers feel human', ['Rounded cards and soft color shifts separate metric groups and make the data easier to scan without making the interface feel clinical.']],
      ['03 / Continue', 'Connect tracking to action', ['Records, activity, and sharing features extend the experience beyond a single dashboard, helping health information stay useful across the day.']]
    ]
  },
  {
    id: 'runaway-training',
    title: 'RunAway Training',
    mediaAlt: 'RunAway running app showing a route map, marathon distance, pace, and training metrics',
    metadata: [['Product', 'Running and marathon training app'], ['UX focus', 'Training plans, route tracking, and progress'], ['Visual system', 'Luminous gradients and map-led metrics']],
    paragraphs: [
      'RunAway is a marathon training app concept that turns a long-term goal into a daily practice. Its interface brings route, distance, pace, and progress together so runners can move from preparing for a session to understanding how it went.',
      'The soft, luminous palette gives the metrics a sense of energy, while the route line keeps the experience grounded in the run itself. The design challenge is balancing motivation with useful detail: the next step should feel clear, while deeper training data remains easy to find.'
    ],
    gallery: Array.from({ length: 10 }, (_, index) => ({
      src: `ASSETS/UIUX/runaway-${String(index + 2).padStart(2, '0')}.jpg`,
      alt: [
        'RunAway training progress shown on a phone',
        'A route map and distance summary',
        'Workout summary with pace and duration',
        'Training metrics in a soft-gradient card system',
        'A close view of route progress',
        'Recovery and health balance indicators',
        'RunAway app displayed across two phones',
        'A marathon distance and route card',
        'Running dashboard shown in a hand-held phone',
        'Training overview with the route map in focus'
      ][index]
    })),
    capabilities: [
      ['01 / Prepare', 'Turn a big goal into a plan', ['Training becomes easier to follow when a marathon goal is translated into clear, manageable sessions.']],
      ['02 / Track', 'Keep the run in view', ['The route and live metrics work together to show where the runner is and how the effort is progressing.']],
      ['03 / Reflect', 'Make progress visible', ['After a session, distance, pace, and other signals can help runners understand their effort and build confidence over time.']]
    ]
  },
  {
    id: 'vexto-fleet',
    title: 'Vexto Fleet',
    mediaAlt: 'Vexto fleet app concept moving from a vehicle overview through damage documentation to a structured crash report',
    metadata: [['Product', 'Fleet monitoring and incident reporting concept'], ['UX focus', 'Fast, structured vehicle damage capture'], ['Sequence', 'Locate · document · submit']],
    paragraphs: [
      'Vexto imagines a fleet workspace where an incident can be reported from the same place a team monitors its vehicles. The short screen sequence moves from a vehicle overview into damage documentation and a structured crash report.',
      'The design story is about reducing the effort and uncertainty that follow an incident. Clear prompts, visual damage cues, and a step-by-step report give drivers a route through the task, while giving fleet teams a more consistent record to review. The key UX challenge is gathering useful evidence quickly without overwhelming someone at a stressful moment.'
    ],
    capabilities: [
      ['01 / Locate', 'Start with the vehicle context', ['A fleet overview helps the driver or operator identify the relevant vehicle before opening an incident report.']],
      ['02 / Document', 'Make damage easier to describe', ['Guided prompts and visual damage references can help people capture the condition of a vehicle in a consistent way.']],
      ['03 / Submit', 'Turn the report into a clear handoff', ['A structured summary keeps incident details together so the fleet team can review what happened and decide what comes next.']]
    ]
  },
  {
    id: 'ugc-fashion-lookbook',
    title: 'Interior Fashion Lookbook',
    mediaAlt: 'Two models presenting contrasting fashion looks in an interior walkway',
    metadata: [['Project', 'Fashion UGC lookbook'], ['Setting', 'Modern interior walkway'], ['Cut', '22.23 seconds · portrait video']],
    paragraphs: [
      'A two-look fashion feature that pairs a dark denim outfit with an olive-layered streetwear look. The edit moves from a shared full-length view into model portraits and styling details.',
      'The railing, timber ceiling, and planter give the indoor setting depth while the models bring different energy to the same frame.'
    ],
    capabilities: [
      ['01 / Establish', 'Show both looks together', ['A wide opening gives context for the location and makes the contrast between the outfits immediately clear.']],
      ['02 / Direct', 'Build detail through movement', ['Individual portraits, turns, and hair or jacket movement add personality and give the edit natural cut points.']],
      ['03 / Manage', 'Balance a reflective interior', ['Glass, mixed daylight, warm surfaces, and a narrow walkway call for steady framing and consistent exposure across the looks.']]
    ]
  },
  {
    id: 'menswear-office-look',
    title: 'Menswear Office Look',
    mediaAlt: 'Model in a dark suit and patterned teal tie in a glass-fronted office setting',
    metadata: [['Project', 'Menswear fashion feature'], ['Setting', 'Glass-fronted office interior'], ['Cut', '10.90 seconds · portrait video']],
    paragraphs: [
      'A concise menswear feature built around a dark suit, white shirt, and vivid teal tie. The coverage moves from a posed portrait into close views of the tie, jacket, and belt.',
      'The teal pattern gives the look a clear color anchor against the neutral office backdrop.'
    ],
    capabilities: [
      ['01 / Frame', 'Lead with the full silhouette', ['A clean full-length view helps viewers read the fit before the sequence moves closer.']],
      ['02 / Detail', 'Use the tie as a visual anchor', ['Close coverage of the tie, lapel, shirt, and belt turns the outfit into a short product story.']],
      ['03 / Refine', 'Clean up the transition', ['The opening has visible ghosting. If it is not intentional, a clean portrait and controlled detail shots would give the edit a more polished start.']]
    ]
  },
  {
    id: 'formalwear-editorial-teaser',
    title: 'Formalwear Editorial Teaser',
    mediaAlt: 'Editorial fashion teaser featuring a flowing pale blush gown',
    metadata: [['Project', 'Formalwear editorial teaser'], ['Visual', 'Pale blush gown · portrait and full-length'], ['Cut', '2.58 seconds · portrait video']],
    paragraphs: [
      'A brief fashion visual that moves between the flowing silhouette of a pale blush gown and a closer portrait, with Projectskevv Creatives branding.',
      'The polished, composed imagery reads as a designed or AI-assisted fashion plate. The production method should be confirmed before presenting it as live-action footage.'
    ],
    capabilities: [
      ['01 / Shape', 'Keep the gown in focus', ['Full-length and portrait views make the garment’s silhouette and styling the central idea.']],
      ['02 / Maintain', 'Keep visual details consistent', ['Face, fabric, hem, and sleeve details need to stay coherent as the composition changes.']],
      ['03 / Edit', 'Use the cut as a teaser', ['At 2.58 seconds, this plays best as a brief opener or transition sting alongside longer campaign coverage.']]
    ]
  },
  {
    id: 'outdoor-streetwear-lookbook',
    title: 'Outdoor Streetwear Lookbook',
    mediaAlt: 'Models presenting blue and denim streetwear on an outdoor commercial walkway',
    metadata: [['Project', 'Outdoor streetwear lookbook'], ['Setting', 'Commercial walkway'], ['Cut', '14.88 seconds · portrait video']],
    paragraphs: [
      'A street-style fashion feature using a broad outdoor walkway as a casual runway. Blue and denim-led looks move between full-body views and closer outfit details.',
      'The public setting gives the clothes an everyday context, while the darker building and planters frame the models.'
    ],
    capabilities: [
      ['01 / Locate', 'Use the walkway as a runway', ['A wide establishing shot gives viewers a sense of place before the camera moves closer to the outfits.']],
      ['02 / Cover', 'Keep each look readable', ['Consistent camera height and distance help the edit compare the outfits without losing full-body coverage.']],
      ['03 / Manage', 'Work with changing daylight', ['Hard sun, deep entrance shadows, pedestrians, and background activity can compete with the model and shift exposure.']]
    ]
  },
  {
    id: 'foton-pickup-walkaround',
    title: 'Foton Pickup Walkaround',
    mediaAlt: 'Presenter-led walkaround of a blue Foton pickup at a vehicle lot, including engine-bay detail',
    metadata: [['Project', 'Automotive walkaround'], ['Subject', 'Blue Foton pickup'], ['Cut', '35.24 seconds · portrait video']],
    paragraphs: [
      'A presenter-led vehicle feature that moves from an introduction in the lot to exterior details and an open-hood engine view.',
      'The sequence has the shape of a practical sales walkaround: establish the vehicle, show the body and front end, then get closer to the mechanical detail.'
    ],
    capabilities: [
      ['01 / Introduce', 'Connect presenter and vehicle', ['A short introduction sets up the walkaround and gives the audience a person to follow through the feature.']],
      ['02 / Demonstrate', 'Move from exterior to engine', ['A clear order—three-quarter hero, front and side details, then engine bay—helps viewers understand what each shot is showing.']],
      ['03 / Control', 'Manage a bright, busy lot', ['Hard sunlight, reflections in the paint, nearby vehicles, signage, and possible wind or traffic noise are the main on-location considerations.']]
    ]
  },
  {
    id: 'skincare-beauty-film',
    title: 'Skincare Beauty Film',
    mediaAlt: 'Close-up skincare and makeup application followed by a composed beauty portrait',
    metadata: [['Project', 'Beauty and skincare film'], ['Format', 'Close-up portrait video'], ['Cut', '7.04 seconds · portrait']],
    paragraphs: [
      'A compact beauty sequence that moves from skin and eye detail into a composed portrait. The hand-to-face gesture and makeup application give the viewer a close, personal point of entry.',
      'The direction is built around texture and expression. Macro framing makes focus, soft light, and natural skin detail especially important, while the final portrait gives the edit a clean finish.'
    ],
    capabilities: [
      ['01 / Detail', 'Bring the viewer close', ['Tight shots draw attention to the skin, eye, and application gesture, so the image needs to feel intimate without losing clarity.']],
      ['02 / Light', 'Keep skin tones natural', ['Soft, even light helps preserve complexion and makeup detail across close framing, where small exposure changes are easy to see.']],
      ['03 / Finish', 'Land on a clear portrait', ['The final composed look gives the short edit a human endpoint after the application details.']]
    ]
  },
  {
    id: 'modern-menswear-editorial',
    title: 'Modern Menswear Editorial',
    mediaAlt: 'Model walking and adjusting a tailored black suit outside a modern building',
    metadata: [['Project', 'Menswear fashion editorial'], ['Setting', 'Modern stone-and-glass exterior'], ['Cut', '8.66 seconds · portrait']],
    paragraphs: [
      'A short menswear feature follows a model in a tailored black suit through a walk and a few restrained styling gestures. The pale architectural backdrop keeps the silhouette and fit at the center of the frame.',
      'The shoot balances a polished fashion image with natural movement. Consistent framing and attention to changing daylight help the dark fabric retain shape and detail against the bright exterior.'
    ],
    capabilities: [
      ['01 / Silhouette', 'Read the full look first', ['Full-length movement establishes the suit before the edit moves closer to the model and its styling.']],
      ['02 / Movement', 'Keep the gestures considered', ['A walk and small adjustments create motion while keeping the tailoring readable from shot to shot.']],
      ['03 / Exposure', 'Hold detail in dark fabric', ['Bright stone, reflective windows, and a black suit create a wide contrast range that needs careful exposure.']]
    ]
  },
  {
    id: 'residences-at-dusk',
    title: 'The Residences at Dusk',
    mediaAlt: 'Evening residential property film featuring a lit entrance, rooftop pool, and city skyline',
    metadata: [['Project', 'Residential property campaign'], ['Format', 'Architectural visualization film'], ['Cut', '15.63 seconds · landscape']],
    paragraphs: [
      'An evening property film introduces a residential development through its warmly lit entrance, then opens onto a rooftop pool and the surrounding skyline. The on-screen title frames the sequence as a showcase for the residences.',
      'The visual direction uses twilight color and practical lighting to make the property feel inviting. The challenge is preserving detail across bright windows, illuminated interiors, reflective water, and a darker city view.'
    ],
    capabilities: [
      ['01 / Establish', 'Make the arrival feel clear', ['The lit entrance gives the viewer a first sense of scale, material, and welcome before the wider amenity views.']],
      ['02 / Reveal', 'Open onto the rooftop', ['The move to the pool and skyline broadens the story from the building itself to the lifestyle around it.']],
      ['03 / Balance', 'Hold the dusk contrast', ['Warm architectural lights, reflective water, and a deepening sky need balanced exposure and color so no one element overwhelms the others.']]
    ]
  },
  {
    id: 'textured-outerwear-editorial',
    title: 'Textured Outerwear Editorial',
    mediaAlt: 'Studio fashion edit featuring black tailoring and a plum textured coat',
    metadata: [['Project', 'Studio fashion editorial'], ['Focus', 'Tailoring, texture, and silhouette'], ['Cut', '7.08 seconds · portrait']],
    paragraphs: [
      'A studio fashion edit contrasts a sharp black tailored look with a voluminous plum coat. Individual poses lead into a group composition, making the garments’ different shapes and surface textures the main story.',
      'A bright, uncluttered set keeps attention on styling. The direction relies on controlled posing and soft shadows so the dark tailoring stays defined and the coat’s pile remains visible.'
    ],
    capabilities: [
      ['01 / Contrast', 'Give each look its own shape', ['The fitted suit and oversized coat create a strong visual contrast that reads quickly in a short edit.']],
      ['02 / Texture', 'Keep the fabric tactile', ['Soft, directional studio light helps the dark and plush materials hold depth instead of flattening into a single tone.']],
      ['03 / Compose', 'Move from solo to group', ['A final ensemble view connects the separate looks and gives the editorial a deliberate closing frame.']]
    ]
  },
  {
    id: 'eveningwear-collection',
    title: 'Eveningwear Collection',
    mediaAlt: 'Studio eveningwear collection shown in ivory, pale blue, and deep red gowns',
    metadata: [['Project', 'Eveningwear collection film'], ['Setting', 'Neutral studio'], ['Cut', '7.04 seconds · portrait']],
    paragraphs: [
      'A studio collection film moves across distinct evening looks: an ivory gown with long gloves, a pale blue dress, and a deep red silhouette. The neutral background gives each color and shape room to register.',
      'The editorial challenge is making the cuts feel like one collection while giving each garment its own moment. Clean transitions, restrained movement, and consistent light keep attention on the clothes.'
    ],
    capabilities: [
      ['01 / Introduce', 'Give each garment a moment', ['The changing looks let the edit present range without losing the collection’s composed studio character.']],
      ['02 / Color', 'Separate each palette clearly', ['Ivory, blue, and red need neutral, consistent lighting so fabric color remains distinct across the sequence.']],
      ['03 / Pace', 'Make a short edit feel complete', ['Measured transitions allow the viewer to read each silhouette before the next look appears.']]
    ]
  },
  {
    id: 'fine-jewelry-campaign',
    title: 'Fine Jewelry Campaign',
    mediaAlt: 'Warm beauty portrait with close views of earrings and layered necklaces',
    metadata: [['Project', 'Beauty and jewelry campaign'], ['Format', 'Portrait product film'], ['Cut', '7.04 seconds · portrait']],
    paragraphs: [
      'A beauty-led jewelry feature moves between close views of an earring and a warm portrait with layered necklaces. The model’s face and the jewelry share the frame, connecting product detail with the way the pieces are worn.',
      'Small reflective surfaces make light and focus the central production challenge. The camera needs to reveal the jewelry clearly while keeping skin tone, makeup, and expression natural.'
    ],
    capabilities: [
      ['01 / Product', 'Make the jewelry easy to see', ['Close framing gives the earring and necklaces enough presence to read as the subject, not just styling.']],
      ['02 / Reflection', 'Shape light on metal and skin', ['Careful light placement keeps reflections controlled while maintaining dimensional skin and a warm beauty tone.']],
      ['03 / Portrait', 'Connect detail to the wearer', ['The final portrait brings the product back into context and gives the edit a clear emotional finish.']]
    ]
  },
  {
    id: 'resortwear-lookbook',
    title: 'Resortwear Lookbook',
    mediaAlt: 'Outdoor resortwear feature with an ivory outfit, wide-brim hat, handbag, and styling details',
    metadata: [['Project', 'Resortwear fashion lookbook'], ['Setting', 'Garden and outdoor terrace'], ['Cut', '5.08 seconds · portrait']],
    paragraphs: [
      'An outdoor lookbook presents an ivory resortwear outfit with a wide-brim hat, handbag, and black heels. The edit moves between a full look, accessories, and a relaxed portrait in a garden and terrace setting.',
      'The natural surroundings add atmosphere, while the styling remains the focus. Changing daylight, greenery, and reflective surfaces make consistent exposure and clear accessory detail important.'
    ],
    capabilities: [
      ['01 / Style', 'Build a complete resort look', ['The hat, bag, shoes, and outfit are treated together so the viewer can read the full styling.']],
      ['02 / Location', 'Use the outdoors as context', ['Garden and terrace views suggest a relaxed destination while leaving the clothing as the main subject.']],
      ['03 / Coverage', 'Balance the full look and detail', ['A brief sequence needs to establish the silhouette, then make room for the accessories and portrait.']]
    ]
  }
];
let lastServiceTrigger = null;
let detailReturnScrollY = 0;

function syncVideoAudioButton(video, button, audioTrack = null) {
  if (!video || !button) return;
  const soundOn = audioTrack ? !audioTrack.muted && !audioTrack.paused : !video.muted;
  button.setAttribute('aria-pressed', String(soundOn));
  button.setAttribute('aria-label', soundOn ? 'Turn sound off' : 'Turn sound on');
  button.querySelector('span').textContent = soundOn ? 'Sound on' : 'Sound off';
}

function bindVideoAudio(video, button, audioTrack = null) {
  if (!video || !button) return;
  video.muted = true;
  video.defaultMuted = true;
  if (audioTrack) {
    audioTrack.muted = true;
    audioTrack.loop = true;
  }
  syncVideoAudioButton(video, button, audioTrack);
  button.addEventListener('click', async () => {
    if (audioTrack) {
      if (audioTrack.muted || audioTrack.paused) {
        audioTrack.muted = false;
        const playAudio = async () => {
          try {
            audioTrack.currentTime = video.currentTime;
            await audioTrack.play();
          } catch {
            audioTrack.pause();
            audioTrack.muted = true;
            syncVideoAudioButton(video, button, audioTrack);
          }
        };
        if (audioTrack.readyState >= 1) await playAudio();
        else {
          audioTrack.addEventListener('loadedmetadata', playAudio, { once: true });
          audioTrack.load();
        }
      } else {
        audioTrack.pause();
        audioTrack.muted = true;
      }
      syncVideoAudioButton(video, button, audioTrack);
      return;
    }
    video.muted = !video.muted;
    syncVideoAudioButton(video, button);
    if (!video.muted) {
      try { await video.play(); }
      catch { video.muted = true; syncVideoAudioButton(video, button); }
    }
  });
  if (audioTrack) {
    const syncPosition = () => {
      if (audioTrack.paused || audioTrack.muted || audioTrack.readyState < 1) return;
      if (video.currentTime < .5 && audioTrack.currentTime > 1) audioTrack.currentTime = 0;
      else if (Math.abs(audioTrack.currentTime - video.currentTime) > .6) audioTrack.currentTime = video.currentTime;
    };
    video.addEventListener('timeupdate', syncPosition);
    video.addEventListener('seeked', syncPosition);
    audioTrack.addEventListener('play', () => syncVideoAudioButton(video, button, audioTrack));
    audioTrack.addEventListener('volumechange', () => syncVideoAudioButton(video, button, audioTrack));
    audioTrack.addEventListener('pause', () => syncVideoAudioButton(video, button, audioTrack));
  } else {
    video.addEventListener('volumechange', () => syncVideoAudioButton(video, button));
  }
}

bindVideoAudio(featuredVideo, featuredVideoAudio, featuredAudioTrack);
bindVideoAudio(whoMotionVideo, whoMotionAudio);
bindVideoAudio(servicePortalVideo, servicePortalAudio);

function setDetailVisible(visible) {
  document.body.classList.toggle('detail-open', visible);
  detailView?.setAttribute('aria-hidden', String(!visible));
  if (visible) detailView?.removeAttribute('hidden');
  else {
    detailView?.setAttribute('hidden', '');
    if (lastServiceTrigger?.isConnected) lastServiceTrigger.focus();
  }
}

function restoreDetailReturnPosition() {
  requestAnimationFrame(() => {
    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, detailReturnScrollY);
    root.style.scrollBehavior = previousScrollBehavior;
  });
}

function renderDetail(id, type) {
  const collection = type === 'project' ? projects : services;
  const entry = collection.find((item) => item.id === id);
  if (!entry || !detailView) return false;

  detailView.classList.toggle('project-detail-view', type === 'project');
  detailView.setAttribute('aria-label', type === 'project' ? 'Project details' : 'Service details');
  detailView.dataset.detailType = type;
  detailTitle.textContent = entry.title;
  document.title = `${entry.title} | Projectskevv`;
  detailAboutHeading.textContent = type === 'project' ? 'About this project' : 'About this service';
  detailSectionHeading.textContent = type === 'project' ? 'Project details' : 'Each part, considered';
  if (detailProjectLink) {
    const showProjectLink = type === 'project' && Boolean(entry.website);
    detailProjectLink.hidden = !showProjectLink;
    if (showProjectLink) {
      detailProjectLink.href = entry.website;
      detailProjectLink.textContent = `${entry.websiteLabel} ↗`;
    } else {
      detailProjectLink.removeAttribute('href');
    }
  }
  detailView.querySelector('.collection-back').textContent = type === 'project' ? '← Projects' : '← Services';
  detailView.querySelector('.collection-back').setAttribute('href', type === 'project' ? '#featured-works' : '#services');

  const card = type === 'project'
    ? document.querySelector(`[data-project="${id}"]`)
    : serviceCards.find((item) => item.dataset.service === id);
  const media = type === 'project'
    ? card?.querySelector('img, video')
    : card?.querySelector('.service-frame img, .service-frame video, .service-frame svg');
  detailVisual.replaceChildren();
  if (media) {
    const detailMedia = media.cloneNode(true);
    if (detailMedia instanceof HTMLImageElement) detailMedia.loading = 'eager';
    if (detailMedia instanceof HTMLVideoElement) {
      detailMedia.autoplay = true;
      detailMedia.loop = true;
      detailMedia.muted = true;
      detailMedia.playsInline = true;
    }
    detailMedia.setAttribute('aria-label', entry.mediaAlt);
    detailVisual.append(detailMedia);
  }

  detailMetadata.replaceChildren();
  entry.metadata.forEach(([label, value]) => {
    const row = document.createElement('div');
    const term = document.createElement('dt');
    const description = document.createElement('dd');
    term.textContent = label;
    description.textContent = value;
    row.append(term, description);
    detailMetadata.append(row);
  });

  detailDescription.replaceChildren(...entry.paragraphs.map((copy) => {
    const paragraph = document.createElement('p');
    paragraph.textContent = copy;
    return paragraph;
  }));

  if (projectImageGallery && projectImageGalleryGrid) {
    const galleryItems = type === 'project' && Array.isArray(entry.gallery) ? entry.gallery : [];
    projectImageGallery.hidden = galleryItems.length === 0;
    projectImageGalleryGrid.replaceChildren();
    if (projectImageGalleryHeading && galleryItems.length) {
      projectImageGalleryHeading.textContent = entry.title === 'Superpower Health' || entry.title === 'RunAway Training'
        ? 'More screens and moments'
        : 'Project screens';
    }
    galleryItems.forEach((item) => {
      const figure = document.createElement('figure');
      if (item.type === 'video') {
        const video = document.createElement('video');
        video.src = item.src;
        video.controls = true;
        video.muted = true;
        video.playsInline = true;
        video.preload = 'metadata';
        video.setAttribute('aria-label', item.alt);
        figure.append(video);
      } else {
        const image = document.createElement('img');
        image.src = item.src;
        image.alt = item.alt;
        image.loading = 'lazy';
        figure.append(image);
      }
      projectImageGalleryGrid.append(figure);
    });
  }

  detailCapabilities.replaceChildren(...entry.capabilities.map(([label, title, description]) => {
    const row = document.createElement('div');
    const index = document.createElement('span');
    const heading = document.createElement('h3');
    const copy = document.createElement('div');
    copy.className = 'capability-copy';
    index.textContent = label;
    heading.textContent = title;
    description.forEach((paragraphText) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = paragraphText;
      copy.append(paragraph);
    });
    row.append(index, heading, copy);
    return row;
  }));

  const index = collection.indexOf(entry);
  const previous = collection[(index + collection.length - 1) % collection.length];
  const next = collection[(index + 1) % collection.length];
  const previousLink = detailView.querySelector('[data-detail-previous]');
  const nextLink = detailView.querySelector('[data-detail-next]');
  previousLink.querySelector('span').textContent = `Previous ${type}`;
  nextLink.querySelector('span').textContent = `Next ${type}`;
  previousLink.querySelector('strong').textContent = previous.title;
  nextLink.querySelector('strong').textContent = next.title;
  previousLink.dataset.detailTarget = previous.id;
  nextLink.dataset.detailTarget = next.id;
  setDetailVisible(true);
  detailView.querySelector('.detail-right')?.scrollTo(0, 0);
  window.scrollTo(0, 0);
  return true;
}

function openDetail(id, type, trigger = null, replace = false) {
  if (!document.body.classList.contains('detail-open')) detailReturnScrollY = window.scrollY;
  if (!renderDetail(id, type)) return;
  if (trigger) lastServiceTrigger = trigger;
  const route = `#/${type === 'project' ? 'projects' : 'services'}/${id}`;
  const state = { detailType: type, detailId: id };
  if (replace) window.history.replaceState(state, '', route);
  else window.history.pushState(state, '', route);
}

function closeDetail() {
  if (window.history.state?.detailType) {
    window.history.back();
    return;
  }
  window.history.replaceState({}, '', detailView?.dataset.detailType === 'project' ? '#featured-works' : '#services');
  document.title = 'Projectskevv - Investor Presentation';
  setDetailVisible(false);
  restoreDetailReturnPosition();
}

function detailRouteFromHash() {
  const match = window.location.hash.match(/^#\/(services|projects)\/([a-z0-9-]+)$/i);
  if (!match) return null;
  return { type: match[1].toLowerCase() === 'projects' ? 'project' : 'service', id: match[2] };
}

serviceCards.forEach((card) => {
  card.addEventListener('click', () => openDetail(card.dataset.service, 'service', card));
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openDetail(card.dataset.service, 'service', card);
  });
});

document.querySelectorAll('[data-project]:not(.archive-feature)').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('.video-audio-toggle')) return;
    openDetail(card.dataset.project, 'project', card);
  });
});

document.querySelectorAll('.uiux-project-card').forEach((card) => {
  card.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    openDetail(card.dataset.project, 'project', card);
  });
});

document.querySelector('.archive-feature-link')?.addEventListener('click', (event) => {
  event.preventDefault();
  openDetail('unreal-render', 'project', event.currentTarget);
});

document.querySelectorAll('.collection-back, .detail-brand').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    closeDetail();
  });
});

detailView?.addEventListener('click', (event) => {
  const link = event.target.closest('[data-detail-previous], [data-detail-next]');
  if (!link) return;
  event.preventDefault();
  openDetail(link.dataset.detailTarget, detailView.dataset.detailType, null, true);
});

window.addEventListener('popstate', () => {
  const route = detailRouteFromHash();
  if (route) renderDetail(route.id, route.type);
  else {
    document.title = 'Projectskevv - Investor Presentation';
    setDetailVisible(false);
    restoreDetailReturnPosition();
  }
});

const initialDetail = detailRouteFromHash();
if (initialDetail) renderDetail(initialDetail.id, initialDetail.type);

const navLinks = [...document.querySelectorAll('.nav-link')];
if (window.location.pathname.toLowerCase().endsWith('/about.html') && window.location.hash === '#contact') {
  navLinks.find((link) => link.getAttribute('href') === '#contact')?.classList.add('active');
  navLinks.find((link) => link.getAttribute('href') === '#about')?.classList.remove('active');
}

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
  });
});

document.querySelector('.contact-form')?.addEventListener('submit', async (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = form.querySelector('.form-status');
  const submitButton = form.querySelector('[type="submit"]');
  const formData = new FormData(form);
  const payload = Object.fromEntries(formData.entries());

  if (status) status.textContent = 'Sending your message…';
  if (submitButton) {
    submitButton.disabled = true;
    submitButton.textContent = 'Sending…';
  }

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    });
    const result = await response.json().catch(() => ({}));

    if (!response.ok) throw new Error(result.error || 'Your message could not be sent. Please try again.');

    form.reset();
    if (status) status.textContent = 'Thanks. Your message has been sent.';
  } catch (error) {
    if (status) status.textContent = error.message || 'Your message could not be sent. Please try again.';
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = 'Submit';
    }
  }
});

const artworkDialog = document.querySelector('.artwork-dialog');
const dialogImage = artworkDialog?.querySelector('img');
const dialogCaption = artworkDialog?.querySelector('p');

const archiveDisciplines = [
  'Botanical photography',
  'Editorial data visualization',
  'Natural history illustration',
  'High-speed product photography',
  'Scientific illustration',
  'Book and editorial illustration',
  'Historical visual research',
  'Natural history print design',
  'Scientific diagram design',
  'Organic typography',
  'Geometric illustration',
  'Illustrated cartography',
  'Botanical book illustration',
  'Color theory visualization'
];
const featuredArchiveDetails = [
  ['Real estate · Nairobi, Kenya', '3D visualization · apartment selector', 'Interactive property showcase'],
  ['Lighting · Brooklyn, New York', 'E-commerce · product catalog', 'Product lighting showcase'],
  ['AI assistant · Morphosis AI Studio', 'Research · writing · team workspace', 'Conversational project tools'],
  ['Fashion · interior lookbook', 'Two contrasting styled looks', 'Portrait video · 22 sec'],
  ['Menswear · office editorial', 'Suit and accessory details', 'Portrait video · 11 sec'],
  ['Formalwear · editorial teaser', 'Blush gown and portrait', 'Portrait video · 3 sec'],
  ['Streetwear · outdoor lookbook', 'Blue and denim styling', 'Portrait video · 15 sec'],
  ['Automotive · Foton pickup', 'Exterior and engine walkaround', 'Portrait video · 35 sec'],
  ['Beauty · skincare and makeup', 'Application details and portrait', 'Portrait video · 7 sec'],
  ['Menswear · tailored black suit', 'Exterior walk and styling', 'Portrait video · 9 sec'],
  ['Real estate · The Residences', 'Entrance, rooftop pool, and skyline', 'Landscape video · 16 sec'],
  ['Fashion · studio outerwear', 'Tailoring and textured coat', 'Portrait video · 7 sec'],
  ['Fashion · eveningwear collection', 'Ivory, pale blue, and red gowns', 'Portrait video · 7 sec'],
  ['Beauty · fine jewelry', 'Earring detail and layered necklaces', 'Portrait video · 7 sec'],
  ['Fashion · resortwear lookbook', 'Ivory outfit and accessories', 'Portrait video · 5 sec']
];

document.querySelectorAll('.archive-item').forEach((item, index) => {
  const metadata = document.createElement('small');
  metadata.className = 'archive-item-meta';

  const details = featuredArchiveDetails[index] || [
    'Projectskevv Creatives · 2026',
    archiveDisciplines[index - 5] || 'Visual direction',
    'Art direction · visual storytelling',
    '16:9 digital project'
  ];

  details.forEach((line) => {
    const row = document.createElement('span');
    row.textContent = line;
    metadata.append(row);
  });

  item.append(metadata);

  item.addEventListener('click', () => {
    if (item.dataset.project) return;
    const image = item.querySelector('img');
    if (!artworkDialog || !dialogImage || !image) return;

    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = image.alt;
    if (dialogCaption) dialogCaption.textContent = item.dataset.title || image.alt;
    artworkDialog.showModal();
  });
});

const archiveThumbnails = [...document.querySelectorAll('.archive-thumbnail')];
archiveThumbnails.forEach((video) => {
  video.muted = true;
  video.defaultMuted = true;
  video.autoplay = true;
  video.loop = true;
  video.playsInline = true;
  video.play().catch(() => {});
});

artworkDialog?.querySelector('.dialog-close')?.addEventListener('click', () => artworkDialog.close());
artworkDialog?.addEventListener('click', (event) => {
  if (event.target === artworkDialog) artworkDialog.close();
});
