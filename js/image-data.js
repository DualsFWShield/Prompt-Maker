export const imageData = {
    styles: [
        // Photography
        "Photorealistic", "Cinematic", "Analog Photography (35mm)", "Polaroid", "Double Exposure",
        "Macro Photography", "drone Photography", "Underwater Photography", "Infrared Photography",
        "Tilt-Shift", "Long Exposure", "Portrait Photography", "Fashion Photography", "Street Photography",

        // Digital & 3D
        "Cyberpunk 2077", "Unreal Engine 5", "Octane Render", "Ray Tracing", "Blender 3D",
        "Low Poly", "Voxel Art", "Isometric 3D", "Glitch Art", "Vaporwave", "Synthwave",
        "Biopunk", "Steampunk", "Dieselpunk", "Solarpunk", "Pixel Art (8-bit)", "Pixel Art (16-bit)",

        // Painting & Traditional
        "Oil Painting", "Watercolor", "Acrylic", "Pastel", "Charcoal Sketch", "Pencil Drawing",
        "Ink Illustration", "Sumi-e (Japanese Ink)", "Ukiyo-e (Woodblock)", "Fresco", "Impressionism",
        "Surrealism", "Abstract Expressionism", "Cubism", "Pointillism", "Pop Art", "Art Nouveau",
        "Art Deco", "Baroque", "Rococo", "Gothic", "Renaissance", "Bauhaus", "Brutalism",

        // Anime & Illustration
        "Anime (Studio Ghibli)", "Anime (Makoto Shinkai)", "Anime (90s Retro)", "Manga (Black & White)",
        "Comic Book Style", "Marvel/DC Style", "Frank Miller Style", "Concept Art", "Fantasy Illustration",
        "Sci-Fi Illustration", "Children's Book Illustration", "Vector Art", "Flat Design", "Papercut Art",
        "Origami Style", "Stained Glass", "Graffiti / Street Art", "Stencil Art (Banksy style)",

        // Horror & Niche
        "Lovecraftian Horror", "Body Horror", "Dark Fantasy", "Gothic Horror", "Liminal Space",
        "Dreamcore", "Weirdcore", "Vintage Poster", "Tarot Card Style", "Blueprint/Schematic"
    ],
    artists: [
        // Classic
        "Leonardo da Vinci", "Vincent van Gogh", "Claude Monet", "Salvador Dalí", "Pablo Picasso",
        "Rembrandt", "Michelangelo", "Gustav Klimt", "Hokusai", "M.C. Escher",

        // Modern / Concept
        "Greg Rutkowski", "H.R. Giger", "Zdzisław Beksiński", "Simon Stålenhag", "Beeple",
        "Ross Tran", "Loish", "Artgerm", "Alphonse Mucha", "Norman Rockwell", "Edward Hopper",
        "Wes Anderson (Director style)", "Tim Burton (Director style)", "Hayao Miyazaki", "Syd Mead"
    ],
    lighting: [
        "Cinematic Lighting", "Natural Light", "Golden Hour", "Blue Hour", "Midday Sun",
        "Studio Lighting", "Softbox", "Rim Lighting", "Backlighting", "Volumetric Lighting (God Rays)",
        "Bioluminescence", "Neon Lights", "Cyberpunk Lighting", "Candlelight", "Firelight",
        "Moonlight", "Strobe Light", "Hard Shadows", "Soft Shadows", "Rembrandt Lighting",
        "Chiaroscuro", "Diffused Light", "Lens Flare"
    ],
    camera: [
        // Angles
        "Wide Angle", "Ultra-Wide Angle", "Telephoto", "Macro Lens", "Fish-eye Lens",
        "Drone View", "Satellite View", "Eye-Level", "Low Angle", "High Angle", "Dutch Angle",
        "Over-the-Shoulder", "First-Person View (FPV)", "Isometric View", "Knolling (Top-Down)",

        // Specs
        "f/1.8 (Bokeh)", "f/22 (Deep Focus)", "35mm Lens", "50mm Lens", "85mm Lens (Portrait)",
        "100mm Macro", "GoPro", "CCTV Footage", "VHS Tape", "Night Vision", "Thermal Vision"
    ],
    parameters: [
        { label: "Aspect Ratio", param: "--ar", options: ["16:9", "1:1", "9:16", "21:9", "4:3", "3:2", "2:3"] },
        { label: "Chaos (Variety)", param: "--c", range: [0, 100], default: 0 },
        { label: "Stylize", param: "--s", range: [0, 1000], default: 100 },
        { label: "Weird", param: "--w", range: [0, 3000], default: 0 },
        { label: "Quality", param: "--q", options: [".25", ".5", "1", "2"] },
        { label: "Version", param: "--v", options: ["6.0", "5.2", "Niji 6"] }
    ]
};
