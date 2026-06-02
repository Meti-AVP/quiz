/* HCI Figures dataset — each figure has a diagram (nodes laid out in an SVG viewBox)
   and an explanation for every numbered element (revealed after answering).
   node fields: id,label,role,desc,x,y,w,h, [container],[decorative],[shape]
   Quiz nodes = nodes WITHOUT `decorative:true`, numbered in array order. */
window.FIGURES = [
  {
    id: "emotional",
    title: "Emotional Interaction",
    subtitle: "The visceral · behavioral · reflective model of emotional design",
    viewBox: "0 0 1000 540",
    headers: [],
    nodes: [
      { id:"s", label:"Sensory (Input)", role:"Input Layer",
        desc:"The human eye / sensory organ that receives stimuli from the surrounding environment.", x:130, y:270, w:180, h:74 },
      { id:"r", label:"Reflective", role:"“What does it mean to me?”",
        desc:"The highest cognitive level — conscious thought, memory, self-image and personal meaning. Builds long-term meaning, satisfaction and identity.", x:510, y:118, w:240, h:78 },
      { id:"b", label:"Behavioral", role:"“Can I use it?”",
        desc:"The middle layer about usability, control and pleasure of use. Evaluates functionality, performance and efficiency.", x:510, y:270, w:240, h:78 },
      { id:"v", label:"Visceral", role:"“Do I like it?”",
        desc:"The most primitive, automatic emotional response (gut feeling) — appearance, first impressions and survival instincts.", x:510, y:422, w:240, h:78 },
      { id:"m", label:"Motor (Output)", role:"Output Layer",
        desc:"The hand / physical action that results from the processed emotions and decisions.", x:870, y:270, w:180, h:74 }
    ],
    edges: [
      { from:"s", to:"b", kind:"flow" },
      { from:"b", to:"m", kind:"flow" },
      { from:"r", to:"b", both:true, kind:"ctrl" },
      { from:"b", to:"v", both:true, kind:"ctrl" }
    ]
  },

  {
    id: "lifecycle",
    title: "Interaction Design Lifecycle",
    subtitle: "The iterative “star” process of interaction design",
    viewBox: "0 0 1000 600",
    headers: [],
    nodes: [
      { id:"dr", label:"Discovering Requirements", role:"Starting Point", shape:"ellipse",
        desc:"Understanding user needs, goals, constraints and context through research (interviews, surveys, observation).", x:500, y:130, w:250, h:96 },
      { id:"da", label:"Designing Alternatives", role:"Creative Phase", shape:"ellipse",
        desc:"Brainstorming and creating multiple design solutions, concepts and approaches.", x:235, y:325, w:240, h:96 },
      { id:"ev", label:"Evaluating", role:"Validation Gate", shape:"ellipse",
        desc:"Testing prototypes with real users, gathering feedback, measuring usability and identifying problems.", x:770, y:325, w:210, h:96 },
      { id:"pr", label:"Prototyping", role:"Tangible Output", shape:"ellipse",
        desc:"Building low-to-high fidelity models (sketches, wireframes, clickable prototypes) to visualize ideas.", x:500, y:495, w:220, h:92 },
      { id:"fp", label:"Final Product", role:"End Goal", shape:"ellipse",
        desc:"The completed, polished system ready for deployment and real-world use — reached only after successful evaluation.", x:885, y:510, w:180, h:74 }
    ],
    edges: [
      { from:"dr", to:"da", both:true, kind:"flow" },
      { from:"da", to:"pr", both:true, kind:"flow" },
      { from:"pr", to:"ev", both:true, kind:"flow" },
      { from:"ev", to:"dr", both:true, kind:"flow" },
      { from:"ev", to:"da", kind:"ctrl" },
      { from:"ev", to:"fp", kind:"flow" }
    ]
  },

  {
    id: "io",
    title: "Human–Computer Interaction Loop",
    subtitle: "Input · processing · output between human and computer",
    viewBox: "0 0 1000 620",
    headers: [
      { text:"HUMAN", x:330, y:60 },
      { text:"COMPUTER", x:680, y:60 }
    ],
    nodes: [
      { id:"hi", label:"Input (the senses)", role:"Perception Layer",
        desc:"Human sensory organs (eyes, ears, etc.) that receive information from the computer — collects visual, auditory and tactile information.", x:330, y:160, w:220, h:82 },
      { id:"hp", label:"Human Information Processing", role:"Cognitive Core",
        desc:"The brain that interprets and understands information, then plans responses — converts raw sensory input into understanding and action plans.", x:330, y:320, w:220, h:82 },
      { id:"ho", label:"Output", role:"Action Layer",
        desc:"Human physical actions (hand movement, voice) that execute decisions through physical interaction with the computer.", x:330, y:480, w:220, h:82 },
      { id:"co", label:"Output (e.g. monitors)", role:"Presentation Layer",
        desc:"Computer display devices that present information — converts digital data into forms humans can perceive.", x:680, y:160, w:220, h:82 },
      { id:"cpu", label:"Central Processing Unit", role:"Computation Core",
        desc:"The computer's processor that executes programs and processes input into output.", x:680, y:320, w:220, h:82 },
      { id:"ci", label:"Input (e.g. keyboard, mouse)", role:"Capture Layer",
        desc:"Computer input devices that translate human interaction into machine-readable data.", x:680, y:480, w:220, h:82 }
    ],
    edges: [
      { from:"co", to:"hi", kind:"flow" },
      { from:"hi", to:"hp", kind:"flow" },
      { from:"hp", to:"ho", kind:"flow" },
      { from:"ho", to:"ci", kind:"flow" },
      { from:"ci", to:"cpu", kind:"flow" },
      { from:"cpu", to:"co", kind:"flow" }
    ]
  },

  {
    id: "memory",
    title: "A Model of the Structure of Memory",
    subtitle: "From sensory memory through attention and rehearsal to long-term memory",
    viewBox: "0 0 1140 440",
    headers: [],
    nodes: [
      { id:"sm", label:"Sensory memories", role:"Entry Gate", container:true,
        desc:"Brief, temporary storage of sensory input — the entry gate of memory.", x:180, y:215, w:240, h:210 },
      { id:"ic", label:"Iconic", role:"Visual Buffer",
        desc:"Visual sensory memory — keeps images briefly.", x:180, y:160, w:150, h:46 },
      { id:"ec", label:"Echoic", role:"Audio Buffer",
        desc:"Auditory sensory memory — keeps sounds briefly.", x:180, y:218, w:150, h:46 },
      { id:"hp", label:"Haptic", role:"Touch Buffer",
        desc:"Touch sensory memory — stores touch sensations briefly.", x:180, y:276, w:150, h:46 },
      { id:"at", label:"Attention", role:"Filter",
        desc:"Selects the important information and decides what gets processed further.", x:470, y:188, w:140, h:50 },
      { id:"st", label:"Short-term / Working Memory", role:"Active Workspace",
        desc:"Temporary active memory that supports current thinking and decisions.", x:710, y:215, w:230, h:96 },
      { id:"re", label:"Rehearsal", role:"Transfer Mechanism",
        desc:"Repeating information — the transfer mechanism that helps memorization.", x:960, y:188, w:140, h:50 },
      { id:"lt", label:"Long-term Memory", role:"Permanent Archive",
        desc:"Permanent information storage — archives knowledge and experiences.", x:1080, y:215, w:170, h:96 }
    ],
    edges: [
      { from:"sm", to:"st", kind:"flow" },
      { from:"st", to:"lt", kind:"flow" }
    ]
  },

  {
    id: "working",
    title: "A More Detailed Model of Short-Term Memory",
    subtitle: "Baddeley's working-memory components",
    viewBox: "0 0 1000 560",
    headers: [],
    nodes: [
      { id:"al", label:"Articulatory Loop", role:"Phonological Buffer",
        desc:"Verbal rehearsal system — keeps words and speech temporarily.", x:235, y:160, w:230, h:80 },
      { id:"vs", label:"Visuo-spatial Scratch-pad", role:"Visual Sketchpad",
        desc:"Visual and spatial processing system — stores images and spatial layouts.", x:765, y:160, w:250, h:80 },
      { id:"ce", label:"Central Executive", role:"The Boss",
        desc:"Control center of working memory — manages attention and coordinates the other components.", x:500, y:300, w:230, h:86 },
      { id:"ai", label:"Auditory Imaging System", role:"Sound Processor",
        desc:"Processes non-speech sounds and patterns — recognizes sounds and melodies.", x:500, y:460, w:250, h:80 }
    ],
    edges: [
      { from:"ce", to:"al", both:true, kind:"flow" },
      { from:"ce", to:"vs", both:true, kind:"flow" },
      { from:"ce", to:"ai", both:true, kind:"flow" }
    ]
  },

  {
    id: "pact",
    title: "PACT Analysis",
    subtitle: "People · Activities · Contexts · Technologies",
    viewBox: "0 0 1000 580",
    headers: [],
    nodes: [
      { id:"rq", label:"Requirements", role:"Top Output",
        desc:"Functional and non-functional system needs — defines what the system must do.", x:500, y:80, w:220, h:62 },
      { id:"ac", label:"Activities in Contexts", role:"Behavioral Layer",
        desc:"What users do and where / how they do it — understanding tasks and workflows.", x:235, y:295, w:240, h:88 },
      { id:"pe", label:"People", role:"Center of the Framework",
        desc:"The users and their needs, abilities and goals — all design focuses on the user.", x:500, y:295, w:180, h:88 },
      { id:"te", label:"Technologies", role:"Enabling Layer",
        desc:"Tools, devices and systems supporting activities — provides technical solutions.", x:765, y:295, w:210, h:88 },
      { id:"op", label:"Opportunities", role:"Innovation Output",
        desc:"New ideas and innovations discovered from analysis — identifies future improvements.", x:500, y:500, w:220, h:62 }
    ],
    edges: [
      { from:"ac", to:"te", kind:"arc-top" },
      { from:"te", to:"ac", kind:"arc-bottom" },
      { from:"pe", to:"rq", kind:"thin" },
      { from:"pe", to:"op", kind:"thin" }
    ]
  },

  {
    id: "hip",
    title: "Human Information Processing",
    subtitle: "How people detect, interpret and respond during interaction",
    viewBox: "0 0 1000 660",
    headers: [],
    nodes: [
      { id:"cloud", decorative:true, container:true, label:"", x:500, y:150, w:560, h:190 },
      { id:"mo", label:"Motivations", role:"Goal Driver",
        desc:"Internal drives and goals — determines why and what we do.", x:440, y:108, w:175, h:54 },
      { id:"af", label:"Affect", role:"Emotional Filter",
        desc:"Emotions and mood states — sets the emotional value that influences perception.", x:640, y:120, w:140, h:54 },
      { id:"aw", label:"Awareness", role:"Monitoring",
        desc:"Conscious perception of the current state — monitoring what is happening now.", x:315, y:175, w:165, h:54 },
      { id:"me", label:"Memory", role:"Knowledge Base",
        desc:"Storage and retrieval of past experience — provides context for understanding.", x:500, y:178, w:150, h:54 },
      { id:"attn", label:"Attention", role:"Resource Allocator",
        desc:"Selective focus mechanism — decides what gets processed deeply.", x:680, y:178, w:155, h:54 },
      { id:"ia", label:"Initial analyses", role:"Pre-filtering",
        desc:"Early processing of sensory data — extracts shapes and patterns quickly.", x:250, y:380, w:200, h:80 },
      { id:"ms", label:"Motor systems", role:"Movement Planner",
        desc:"Systems controlling movement — converts decisions into physical movements.", x:750, y:380, w:200, h:80 },
      { id:"ds", label:"Detection by senses", role:"Raw Capture",
        desc:"Reception of stimuli via sensory organs — the raw start of perception.", x:250, y:560, w:210, h:80 },
      { id:"ou", label:"Output (speech, actions)", role:"Execution Layer",
        desc:"Physical observable response — the actual interaction with the world.", x:750, y:560, w:230, h:80 }
    ],
    edges: [
      { from:"ds", to:"ia", kind:"flow" },
      { from:"ia", to:"cloud", kind:"flow" },
      { from:"cloud", to:"ms", kind:"flow" },
      { from:"ms", to:"ou", kind:"flow" }
    ]
  }
];
