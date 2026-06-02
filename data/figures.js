/* HCI Figures dataset — recreated to match the ORIGINAL figures
   (colours, shapes, sizes, layout) so the diagram looks like the one in the exam.
   node.type: box|ellipse|bubble|textlabel|textline ; node.style: cream|gold|blue|bubble|white|plain
   Quiz nodes are fig.nodes (numbered in order). decor = non-quiz visuals (titles, cloud, arrows, icons). */
window.FIGURES = [
  /* ===== 1. Emotional Interaction ===== */
  {
    id: "emotional",
    title: "Emotional Interaction",
    subtitle: "The visceral · behavioral · reflective model of emotional design",
    viewBox: "0 0 1000 440",
    theme: { bg: "#f4f4fa" },
    decor: [
      { kind: "fatArrow", z: "back", x1: 250, y1: 90,  x2: 800, y2: 90 },
      { kind: "fatArrow", z: "back", x1: 250, y1: 210, x2: 800, y2: 210 },
      { kind: "fatArrow", z: "back", x1: 250, y1: 330, x2: 800, y2: 330 },
      { kind: "eye",  z: "front", x: 150, y: 210, s: 1.05 },
      { kind: "hand", z: "front", x: 858, y: 205, s: 1.1 },
      // control (black, down) on right side of the stack
      { kind: "smallArrow", z: "front", x1: 560, y1: 122, x2: 560, y2: 168 },
      { kind: "smallArrow", z: "front", x1: 560, y1: 242, x2: 560, y2: 288 },
      { kind: "text", z: "front", t: "Control", x: 605, y: 145, size: 11, color: "#333" },
      { kind: "text", z: "front", t: "Control", x: 605, y: 265, size: 11, color: "#333" },
      // feedback (red, up) on left side of the stack
      { kind: "smallArrow", z: "front", x1: 442, y1: 168, x2: 442, y2: 122, color: "#d8473f" },
      { kind: "smallArrow", z: "front", x1: 442, y1: 288, x2: 442, y2: 242, color: "#d8473f" }
    ],
    nodes: [
      { id: "s", type: "textlabel", style: "plain", label: "Sensory", x: 150, y: 120, w: 110, h: 34, bold: true,
        role: "Input Layer", desc: "The human eye / sensory organ that receives stimuli from the surrounding environment." },
      { id: "r", type: "box", style: "gold", label: "Reflective", x: 500, y: 90, w: 190, h: 74,
        role: "“What does it mean to me?”", desc: "The highest cognitive level — conscious thought, memory, self-image and personal meaning. Builds long-term meaning, satisfaction and identity." },
      { id: "b", type: "box", style: "gold", label: "Behavioral", x: 500, y: 210, w: 190, h: 74,
        role: "“Can I use it?”", desc: "The middle layer about usability, control and pleasure of use. Evaluates functionality, performance and efficiency." },
      { id: "v", type: "box", style: "gold", label: "Visceral", x: 500, y: 330, w: 190, h: 74,
        role: "“Do I like it?”", desc: "The most primitive, automatic emotional response (gut feeling) — appearance, first impressions and survival instincts." },
      { id: "m", type: "textlabel", style: "plain", label: "Motor", x: 858, y: 120, w: 110, h: 34, bold: true,
        role: "Output Layer", desc: "The hand / physical action that results from the processed emotions and decisions." }
    ],
    edges: []
  },

  /* ===== 2. Interaction Design Lifecycle (star) ===== */
  {
    id: "lifecycle",
    title: "Interaction Design Lifecycle",
    subtitle: "The iterative “star” process of interaction design",
    viewBox: "0 0 1000 560",
    theme: { bg: "#ffffff" },
    decor: [
      { kind: "smallArrow", z: "front", x1: 430, y1: 30, x2: 470, y2: 78 }
    ],
    nodes: [
      { id: "dr", type: "ellipse", style: "white", label: "Discovering Requirements", x: 500, y: 115, w: 230, h: 92, fs: 12.5,
        role: "Starting Point", desc: "Understanding user needs, goals, constraints and context through research (interviews, surveys, observation)." },
      { id: "da", type: "ellipse", style: "white", label: "Designing Alternatives", x: 235, y: 300, w: 230, h: 92, fs: 12.5,
        role: "Creative Phase", desc: "Brainstorming and creating multiple design solutions, concepts and approaches." },
      { id: "pr", type: "ellipse", style: "white", label: "Prototyping", x: 500, y: 470, w: 210, h: 90, fs: 13,
        role: "Tangible Output", desc: "Building low-to-high fidelity models (sketches, wireframes, clickable prototypes) to visualize ideas." },
      { id: "ev", type: "ellipse", style: "white", label: "Evaluating", x: 770, y: 300, w: 190, h: 90, fs: 13,
        role: "Validation Gate", desc: "Testing prototypes with real users, gathering feedback, measuring usability and identifying problems." },
      { id: "fp", type: "textlabel", style: "plain", label: "Final Product", x: 885, y: 500, w: 150, h: 34, bold: true,
        role: "End Goal", desc: "The completed, polished system ready for deployment and real-world use — reached only after successful evaluation." }
    ],
    edges: [
      { from: "dr", to: "da", type: "black", both: true, curve: 28 },
      { from: "da", to: "pr", type: "black", both: true, curve: 28 },
      { from: "pr", to: "ev", type: "black", both: true, curve: 28 },
      { from: "ev", to: "dr", type: "black", both: true, curve: 28 },
      { from: "ev", to: "da", type: "black" },
      { from: "ev", to: "fp", type: "black" }
    ]
  },

  /* ===== 3. Human–Computer Interaction loop ===== */
  {
    id: "io",
    title: "Human–Computer Interaction Loop",
    subtitle: "Input · processing · output between human and computer",
    viewBox: "0 0 820 600",
    theme: { bg: "#ffffff" },
    headers: [ { text: "Human", x: 250, y: 44, size: 17 }, { text: "Computer", x: 570, y: 44, size: 17 } ],
    decor: [],
    nodes: [
      { id: "hi", type: "box", style: "cream", label: "Input (the senses)", x: 250, y: 110, w: 190, h: 78, fs: 13.5,
        role: "Perception Layer", desc: "Human sensory organs (eyes, ears, etc.) that receive information from the computer — collects visual, auditory and tactile information." },
      { id: "hp", type: "box", style: "cream", label: "Human Information Processing", x: 250, y: 300, w: 190, h: 84, fs: 13,
        role: "Cognitive Core", desc: "The brain that interprets and understands information, then plans responses — converts raw sensory input into understanding and action plans." },
      { id: "ho", type: "box", style: "cream", label: "Output", x: 250, y: 490, w: 190, h: 78, fs: 14,
        role: "Action Layer", desc: "Human physical actions (hand movement, voice) that execute decisions through physical interaction with the computer." },
      { id: "co", type: "box", style: "cream", label: "Output (e.g. monitors)", x: 570, y: 110, w: 190, h: 78, fs: 13.5,
        role: "Presentation Layer", desc: "Computer display devices that present information — converts digital data into forms humans can perceive." },
      { id: "cpu", type: "box", style: "cream", label: "Central Processing Unit", x: 570, y: 300, w: 190, h: 84, fs: 13.5,
        role: "Computation Core", desc: "The computer's processor that executes programs and processes input into output." },
      { id: "ci", type: "box", style: "cream", label: "Input (e.g. keyboard, mouse)", x: 570, y: 490, w: 190, h: 78, fs: 13,
        role: "Capture Layer", desc: "Computer input devices that translate human interaction into machine-readable data." }
    ],
    edges: [
      { from: "co", to: "hi", type: "fat" },
      { from: "hi", to: "hp", type: "fat" },
      { from: "hp", to: "ho", type: "fat" },
      { from: "ho", to: "ci", type: "fat" },
      { from: "ci", to: "cpu", type: "fat" },
      { from: "cpu", to: "co", type: "fat" }
    ]
  },

  /* ===== 4. Model of the structure of memory ===== */
  {
    id: "memory",
    title: "A Model of the Structure of Memory",
    subtitle: "From sensory memory through attention and rehearsal to long-term memory",
    viewBox: "0 0 1120 420",
    theme: { bg: "#ffffff" },
    decor: [
      { kind: "title", z: "front", main: "HUMAN MEMORY", sub: "A model of the structure of memory", x: 560, y: 48, size: 30, subSize: 18, gap: 34 },
      { kind: "rrect", z: "back", x: 190, y: 270, w: 215, h: 175, rx: 16, fill: "#79c4e2", stroke: "#4ea7cd", shadow: true },
      { kind: "smallArrow", z: "back", x1: 300, y1: 270, x2: 452, y2: 270 },
      { kind: "smallArrow", z: "back", x1: 662, y1: 270, x2: 832, y2: 270 }
    ],
    nodes: [
      { id: "sm", type: "textline", style: "plain", label: "Sensory memories", x: 192, y: 212, w: 200, h: 32, bold: true, fs: 13.5,
        role: "Entry Gate", desc: "Brief, temporary storage of sensory input — the entry gate of memory." },
      { id: "ic", type: "textline", style: "plain", label: "Iconic", x: 192, y: 252, w: 150, h: 30, fs: 13,
        role: "Visual Buffer", desc: "Visual sensory memory — keeps images briefly." },
      { id: "ec", type: "textline", style: "plain", label: "Echoic", x: 192, y: 290, w: 150, h: 30, fs: 13,
        role: "Audio Buffer", desc: "Auditory sensory memory — keeps sounds briefly." },
      { id: "hp", type: "textline", style: "plain", label: "Haptic", x: 192, y: 328, w: 150, h: 30, fs: 13,
        role: "Touch Buffer", desc: "Touch sensory memory — stores touch sensations briefly." },
      { id: "at", type: "textlabel", style: "plain", label: "Attention", x: 376, y: 246, w: 110, h: 30, fs: 13,
        role: "Filter", desc: "Selects the important information and decides what gets processed further." },
      { id: "st", type: "box", style: "blue", label: "Short-term / working memory", x: 560, y: 270, w: 200, h: 120, fs: 13.5,
        role: "Active Workspace", desc: "Temporary active memory that supports current thinking and decisions." },
      { id: "re", type: "textlabel", style: "plain", label: "Rehearsal", x: 745, y: 246, w: 110, h: 30, fs: 13,
        role: "Transfer Mechanism", desc: "Repeating information — the transfer mechanism that helps memorization." },
      { id: "lt", type: "box", style: "blue", label: "Long-term memory", x: 925, y: 270, w: 190, h: 120, fs: 13.5,
        role: "Permanent Archive", desc: "Permanent information storage — archives knowledge and experiences." }
    ],
    edges: []
  },

  /* ===== 5. Detailed model of short-term memory ===== */
  {
    id: "working",
    title: "A More Detailed Model of Short-Term Memory",
    subtitle: "Baddeley's working-memory components",
    viewBox: "0 0 1000 520",
    theme: { bg: "#ffffff" },
    decor: [
      { kind: "title", z: "front", main: "HUMAN MEMORY", sub: "A more detailed model of short-term memory", x: 500, y: 44, size: 28, subSize: 17, gap: 32 }
    ],
    nodes: [
      { id: "al", type: "box", style: "blue", label: "Articulatory loop", x: 250, y: 175, w: 210, h: 78, fs: 14,
        role: "Phonological Buffer", desc: "Verbal rehearsal system — keeps words and speech temporarily." },
      { id: "vs", type: "box", style: "blue", label: "Visuo-spatial scratch-pad", x: 750, y: 175, w: 220, h: 82, fs: 13.5,
        role: "Visual Sketchpad", desc: "Visual and spatial processing system — stores images and spatial layouts." },
      { id: "ce", type: "box", style: "blue", label: "Central executive", x: 500, y: 300, w: 210, h: 80, fs: 14,
        role: "The Boss", desc: "Control center of working memory — manages attention and coordinates the other components." },
      { id: "ai", type: "box", style: "blue", label: "Auditory imaging system", x: 500, y: 440, w: 220, h: 82, fs: 13.5,
        role: "Sound Processor", desc: "Processes non-speech sounds and patterns — recognizes sounds and melodies." }
    ],
    edges: [
      { from: "ce", to: "al", type: "black", both: true },
      { from: "ce", to: "vs", type: "black", both: true },
      { from: "ce", to: "ai", type: "black", both: true }
    ]
  },

  /* ===== 6. PACT Analysis ===== */
  {
    id: "pact",
    title: "PACT Analysis",
    subtitle: "People · Activities · Contexts · Technologies",
    viewBox: "0 0 1000 560",
    theme: { bg: "#ffffff" },
    decor: [
      { kind: "title", z: "front", main: "What is a PACT Analysis?", x: 500, y: 46, size: 24, underline: 250 }
    ],
    nodes: [
      { id: "rq", type: "textlabel", style: "plain", label: "Requirements", x: 500, y: 100, w: 200, h: 34, fs: 16,
        role: "Top Output", desc: "Functional and non-functional system needs — defines what the system must do." },
      { id: "ac", type: "box", style: "cream", label: "Activities in contexts", x: 250, y: 290, w: 200, h: 84, fs: 14,
        role: "Behavioral Layer", desc: "What users do and where / how they do it — understanding tasks and workflows." },
      { id: "pe", type: "textlabel", style: "plain", label: "People", x: 500, y: 290, w: 150, h: 34, fs: 17,
        role: "Center of the Framework", desc: "The users and their needs, abilities and goals — all design focuses on the user." },
      { id: "te", type: "box", style: "cream", label: "Technologies", x: 750, y: 290, w: 200, h: 84, fs: 15,
        role: "Enabling Layer", desc: "Tools, devices and systems supporting activities — provides technical solutions." },
      { id: "op", type: "textlabel", style: "plain", label: "Opportunities", x: 500, y: 490, w: 200, h: 34, fs: 16,
        role: "Innovation Output", desc: "New ideas and innovations discovered from analysis — identifies future improvements." }
    ],
    edges: [
      { from: "ac", to: "te", type: "arcTop", bow: 95 },
      { from: "te", to: "ac", type: "arcBottom", bow: 95 }
    ]
  },

  /* ===== 7. Human Information Processing ===== */
  {
    id: "hip",
    title: "Human Information Processing",
    subtitle: "How people detect, interpret and respond during interaction",
    viewBox: "0 0 1000 560",
    theme: { bg: "#ffffff" },
    decor: [
      { kind: "cloud", z: "back", id: "cloud", x: 470, y: 130, w: 520, h: 170 }
    ],
    nodes: [
      { id: "mo", type: "bubble", style: "bubble", label: "Motivations", x: 440, y: 95, w: 165, h: 50, fs: 13,
        role: "Goal Driver", desc: "Internal drives and goals — determines why and what we do." },
      { id: "af", type: "bubble", style: "bubble", label: "Affect", x: 620, y: 108, w: 130, h: 50, fs: 13,
        role: "Emotional Filter", desc: "Emotions and mood states — sets the emotional value that influences perception." },
      { id: "aw", type: "textlabel", style: "plain", label: "Awareness", x: 320, y: 155, w: 130, h: 32, fs: 13,
        role: "Monitoring", desc: "Conscious perception of the current state — monitoring what is happening now." },
      { id: "me", type: "box", style: "cream", label: "Memory", x: 490, y: 160, w: 120, h: 46, fs: 14,
        role: "Knowledge Base", desc: "Storage and retrieval of past experience — provides context for understanding." },
      { id: "attn", type: "textlabel", style: "plain", label: "Attention", x: 655, y: 158, w: 130, h: 32, fs: 13,
        role: "Resource Allocator", desc: "Selective focus mechanism — decides what gets processed deeply." },
      { id: "ia", type: "box", style: "cream", label: "Initial analyses", x: 255, y: 350, w: 165, h: 72, fs: 13.5,
        role: "Pre-filtering", desc: "Early processing of sensory data — extracts shapes and patterns quickly." },
      { id: "ms", type: "box", style: "cream", label: "Motor systems", x: 760, y: 350, w: 165, h: 72, fs: 13.5,
        role: "Movement Planner", desc: "Systems controlling movement — converts decisions into physical movements." },
      { id: "ds", type: "box", style: "cream", label: "Detection by senses", x: 255, y: 480, w: 165, h: 78, fs: 13.5,
        role: "Raw Capture", desc: "Reception of stimuli via sensory organs — the raw start of perception." },
      { id: "ou", type: "box", style: "cream", label: "Output from speech, muscles etc.", x: 760, y: 480, w: 200, h: 78, fs: 12.5,
        role: "Execution Layer", desc: "Physical observable response — the actual interaction with the world." }
    ],
    edges: [
      { from: "ds", to: "ia", type: "fat" },
      { from: "ia", to: "cloud", type: "fat" },
      { from: "cloud", to: "ms", type: "fat" },
      { from: "ms", to: "ou", type: "fat" }
    ]
  }
];
