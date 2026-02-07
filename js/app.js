import { musicData, instrumentCategories } from './music-data.js';
import { codeData } from './code-data.js';
import { imageData } from './image-data.js';
import { videoData } from './video-data.js';
import { textData } from './text-data.js';

document.addEventListener('DOMContentLoaded', () => {
    // --- State ---
    const appState = {
        music: { category: '', subgenre: '', bpm: 130, autoBpm: true, instruments: new Set(), texture: 'Dark' },
        code: { role: 'Senior', level: 'Senior', stack: { lang: '', frame: '', db: '', tool: '', custom: '' }, methodology: new Set(), style: 'Concise (Code only)', personality: 'Helpful' },
        image: { style: '', artist: '', lighting: '', camera: '', ar: '16:9', quality: '1', subject: '' },
        video: { style: '', movement: '', res: '4K', fps: '24fps (Cinematic)', atm: 'Epic', scene: '' },
        text: { type: '', tone: '', framework: '', topic: '' }
    };

    console.log('Code Data Loaded:', codeData); // Debug check

    const els = {
        tabs: document.querySelectorAll('.nav-links li'),
        sections: document.querySelectorAll('.generator-section'),

        // Music
        musicCategory: document.getElementById('music-category'),
        musicSubgenre: document.getElementById('music-subgenre'),
        bpmSlider: document.getElementById('bpm-slider'),
        bpmDisplay: document.getElementById('bpm-display'),
        bpmAuto: document.getElementById('bpm-auto'),
        instrumentSearch: document.getElementById('instrument-search'),
        activeInstruments: document.getElementById('active-instruments'),
        instrumentAccordion: document.getElementById('instrument-accordion'),
        textureBtns: document.querySelectorAll('.texture-options .toggle-btn'),
        musicPromptOutput: document.getElementById('music-prompt-output'),
        musicCopyBtn: document.getElementById('music-copy-btn'),
        musicRandomBtn: document.getElementById('music-random-btn'),

        // Code
        codeRole: document.getElementById('code-role'),
        codeLevel: document.getElementById('code-level'),
        codeLang: document.getElementById('code-lang'),
        codeFramework: document.getElementById('code-framework'),
        codeDb: document.getElementById('code-db'),
        codeTool: document.getElementById('code-tool'),
        codeCustomStack: document.getElementById('code-custom-stack'),
        codeMethodology: document.getElementById('code-methodology'),
        codeOutputStyle: document.getElementById('code-output-style'),
        personaBtns: document.querySelectorAll('.persona-options .toggle-btn-code'),
        codePromptOutput: document.getElementById('code-prompt-output'),
        codeCopyBtn: document.getElementById('code-copy-btn'),
        codeRandomBtn: document.getElementById('code-random-btn'),

        // Image
        imageStyle: document.getElementById('image-style'),
        imageArtist: document.getElementById('image-artist'),
        imageLighting: document.getElementById('image-lighting'),
        imageCamera: document.getElementById('image-camera'),
        imageAr: document.getElementById('image-ar'),
        imageQuality: document.getElementById('image-quality'),
        imageSubject: document.getElementById('image-subject'),
        imagePromptOutput: document.getElementById('image-prompt-output'),
        imageCopyBtn: document.getElementById('image-copy-btn'),
        imageRandomBtn: document.getElementById('image-random-btn'),

        // Video
        videoStyle: document.getElementById('video-style'),
        videoMovement: document.getElementById('video-movement'),
        videoRes: document.getElementById('video-res'),
        videoFps: document.getElementById('video-fps'),
        videoAtm: document.getElementById('video-atm'),
        videoScene: document.getElementById('video-scene'),
        videoPromptOutput: document.getElementById('video-prompt-output'),
        videoCopyBtn: document.getElementById('video-copy-btn'),
        videoRandomBtn: document.getElementById('video-random-btn'),

        // Text
        textType: document.getElementById('text-type'),
        textTone: document.getElementById('text-tone'),
        textFramework: document.getElementById('text-framework'),
        textTopic: document.getElementById('text-topic'),
        textPromptOutput: document.getElementById('text-prompt-output'),
        textCopyBtn: document.getElementById('text-copy-btn'),
        textRandomBtn: document.getElementById('text-random-btn'),

        // Global / Extra
        chaosBtns: document.querySelectorAll('.chaos-btn'),
        historyBtn: document.getElementById('open-history-btn'),
        historyModal: document.getElementById('history-modal'),
        closeHistoryBtn: document.getElementById('close-history-btn'),
        historyList: document.getElementById('history-list'),
        clearHistoryBtn: document.getElementById('clear-history-btn')
    };

    // --- Init ---
    function init() {
        populateMusicCategories();
        renderInstrumentAccordion();

        populateCodeUI();
        populateImageUI();
        populateVideoUI();
        populateTextUI();

        setupEventListeners();

        updateMusicPrompt();
        updateCodePrompt();
        updateImagePrompt();
        updateVideoPrompt();
        updateTextPrompt();
    }

    // --- Populators ---
    function populateDropdown(el, options, placeholder) {
        el.innerHTML = `<option value="" disabled selected>${placeholder}</option>`;
        options.forEach(opt => {
            const o = document.createElement('option');
            o.value = opt;
            o.textContent = opt;
            el.appendChild(o);
        });
    }

    function populateMusicCategories() {
        populateDropdown(els.musicCategory, Object.keys(musicData), "1. Select Category");
    }

    function populateCodeUI() {
        populateDropdown(els.codeRole, codeData.roles, "Select Role");
        appState.code.role = els.codeRole.value = "Full Stack Developer"; // Default

        populateDropdown(els.codeLang, codeData.stackDetails.languages, "Language...");
        populateDropdown(els.codeFramework, codeData.stackDetails.frameworks, "Framework...");
        populateDropdown(els.codeDb, codeData.stackDetails.databases, "Database...");
        populateDropdown(els.codeTool, codeData.stackDetails.tools, "Tooling...");
        populateDropdown(els.codeOutputStyle, codeData.outputStyles, "Output Style...");

        // Methodologies
        els.codeMethodology.innerHTML = '';
        codeData.methodologies.forEach(meth => {
            const btn = document.createElement('button');
            btn.className = 'tag-btn';
            btn.textContent = meth;
            btn.onclick = () => {
                if (appState.code.methodology.has(meth)) {
                    appState.code.methodology.delete(meth);
                    btn.classList.remove('active');
                } else {
                    appState.code.methodology.add(meth);
                    btn.classList.add('active');
                }
                updateCodePrompt();
            };
            els.codeMethodology.appendChild(btn);
        });
    }

    function populateImageUI() {
        populateDropdown(els.imageStyle, imageData.styles, "Select Art Style");
        populateDropdown(els.imageArtist, imageData.artists, "Select Inspiration");
        populateDropdown(els.imageLighting, imageData.lighting, "Select Lighting");
        populateDropdown(els.imageCamera, imageData.camera, "Select Camera");

        // Custom population for objects
        const arParam = imageData.parameters.find(p => p.label === "Aspect Ratio");
        els.imageAr.innerHTML = '<option value="" disabled>Aspect Ratio...</option>';
        if (arParam && arParam.options) {
            arParam.options.forEach(opt => { const o = document.createElement('option'); o.value = opt; o.textContent = opt; els.imageAr.appendChild(o); });
        }
        els.imageAr.value = "16:9";

        const qualParam = imageData.parameters.find(p => p.label === "Quality");
        els.imageQuality.innerHTML = '<option value="" disabled>Quality...</option>';
        if (qualParam && qualParam.options) {
            qualParam.options.forEach(opt => { const o = document.createElement('option'); o.value = opt; o.textContent = opt; els.imageQuality.appendChild(o); });
        }
        els.imageQuality.value = "1";
    }

    function populateVideoUI() {
        populateDropdown(els.videoStyle, videoData.styles, "Visual Style");
        populateDropdown(els.videoMovement, videoData.movements, "Camera Movement");
        populateDropdown(els.videoAtm, videoData.atmosphere, "Select Atmosphere");
        populateDropdown(els.videoRes, videoData.resolutions, "Resolution");
        populateDropdown(els.videoFps, videoData.fps, "Frame Rate");
        els.videoRes.value = "4K";
        els.videoFps.value = "24fps (Cinematic)";
    }

    function populateTextUI() {
        populateDropdown(els.textType, textData.types, "Format Type");
        populateDropdown(els.textTone, textData.tones, "Tone of Voice");

        els.textFramework.innerHTML = '';
        textData.frameworks.forEach(fw => {
            const btn = document.createElement('button');
            btn.className = 'tag-btn';
            // Frameworks are single select for now for simplicity, or multi? Let's do Single select toggle.
            btn.textContent = fw;
            btn.onclick = () => {
                const btns = els.textFramework.querySelectorAll('.tag-btn');
                btns.forEach(b => b.classList.remove('active'));
                if (appState.text.framework === fw) {
                    appState.text.framework = ''; // Toggle off
                } else {
                    appState.text.framework = fw;
                    btn.classList.add('active');
                }
                updateTextPrompt();
            };
            els.textFramework.appendChild(btn);
        });
    }

    // 3. Chaos Mode & Randomizer
    function triggerChaos(section) {
        const randomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

        if (section === 'music') {
            // Select Category
            const cats = Object.keys(musicData);
            const cat = randomItem(cats);
            els.musicCategory.value = cat;
            handleCategoryChange(); // This repopulates subgenres

            // Select Subgenre
            if (musicData[cat] && musicData[cat].subgenres) {
                const subs = Object.keys(musicData[cat].subgenres);
                const sub = randomItem(subs);
                els.musicSubgenre.value = sub;
                handleSubgenreChange();
            }

            // Texture (Visually update buttons)
            const textures = ['Dark', 'Euphoric', 'Aggressive', 'Chill', 'Lo-fi', 'Cinematic', 'Distorted', 'Clean', 'Epic', 'Emotional'];
            const tex = randomItem(textures);
            appState.music.texture = tex;
            els.textureBtns.forEach(btn => {
                if (btn.dataset.val === tex) btn.classList.add('active');
                else btn.classList.remove('active');
            });

            // Random Instruments (Chaos!)
            appState.music.instruments.clear();
            const allInsts = Object.values(instrumentCategories).flat();
            for (let i = 0; i < 3; i++) {
                appState.music.instruments.add(randomItem(allInsts));
            }
            refreshInstrumentUI();

            // Random Theme (Magic Vars)
            appState.music.theme = "A {emotion} soundtrack for a {location} scene involving a {object}.";

            updateMusicPrompt();

        } else if (section === 'code') {
            // Role
            appState.code.role = randomItem(codeData.roles);
            els.codeRole.value = appState.code.role;

            // Personality (Visually update buttons)
            const personas = ['Helpful', 'Strict', 'Socratic', 'Pirate', 'Cyberpunk'];
            const pers = randomItem(personas);
            appState.code.personality = pers;
            els.personaBtns.forEach(btn => {
                if (btn.dataset.val === pers) btn.classList.add('active');
                else btn.classList.remove('active');
            });

            updateCodePrompt();

        } else if (section === 'image') {
            appState.image.style = randomItem(imageData.styles); els.imageStyle.value = appState.image.style;
            appState.image.artist = randomItem(imageData.artists); els.imageArtist.value = appState.image.artist;
            appState.image.lighting = randomItem(imageData.lighting); els.imageLighting.value = appState.image.lighting;
            // Fixed {active} -> {emotion}
            appState.image.subject = "A {emotion} {color} {animal} fighting a {object} in {location}";
            els.imageSubject.value = parseMagicVars(appState.image.subject); // Parse immediately for the input view
            appState.image.subject = els.imageSubject.value; // Sync state

            updateImagePrompt();

        } else if (section === 'video') {
            appState.video.style = randomItem(videoData.styles); els.videoStyle.value = appState.video.style;
            appState.video.movement = randomItem(videoData.movements); els.videoMovement.value = appState.video.movement;
            appState.video.atm = randomItem(videoData.atmosphere); els.videoAtm.value = appState.video.atm;

            let sceneTemplate = "An intense {weather} scene with a giant {animal}";
            els.videoScene.value = parseMagicVars(sceneTemplate);
            appState.video.scene = els.videoScene.value;

            updateVideoPrompt();

        } else if (section === 'text') {
            appState.text.tone = randomItem(textData.tones); els.textTone.value = appState.text.tone;

            let topicTemplate = "Why {object} is the future of {location}";
            els.textTopic.value = parseMagicVars(topicTemplate);
            appState.text.topic = els.textTopic.value;

            updateTextPrompt();
        }
    }
    // --- Music Logic (Existing Preserved) ---
    function handleCategoryChange() {
        const category = els.musicCategory.value;
        appState.music.category = category;
        els.musicSubgenre.innerHTML = '<option value="" disabled selected>2. Select Genre</option>';
        els.musicSubgenre.disabled = false;
        if (musicData[category]?.subgenres) {
            for (const sub in musicData[category].subgenres) {
                const opt = document.createElement('option'); opt.value = sub; opt.textContent = sub; els.musicSubgenre.appendChild(opt);
            }
        }
        updateMusicPrompt();
    }

    function handleSubgenreChange() {
        const sub = els.musicSubgenre.value;
        const cat = appState.music.category;
        appState.music.subgenre = sub;
        if (appState.music.autoBpm && musicData[cat]?.subgenres[sub]) {
            const targetBpm = musicData[cat].subgenres[sub].bpm;
            updateBpm(targetBpm);
        }
        updateMusicPrompt();
    }

    function updateBpm(val) {
        appState.music.bpm = val;
        els.bpmSlider.value = val;
        els.bpmDisplay.textContent = `${val} BPM`;
        updateMusicPrompt();
    }

    // --- Instrument Logic (Existing Preserved + Search) ---
    function renderInstrumentAccordion() {
        els.instrumentAccordion.innerHTML = '';
        for (const [category, instruments] of Object.entries(instrumentCategories)) {
            const group = document.createElement('div'); group.className = 'category-group';
            const header = document.createElement('div'); header.className = 'category-header';
            header.innerHTML = `<span>${category}</span> <ion-icon name="chevron-down-outline"></ion-icon>`;
            const content = document.createElement('div'); content.className = 'category-content';
            instruments.forEach(inst => content.appendChild(createInstrumentBtn(inst)));
            header.addEventListener('click', () => {
                const isOpen = content.classList.contains('open');
                if (isOpen) { content.classList.remove('open'); header.classList.remove('active'); }
                else { content.classList.add('open'); header.classList.add('active'); }
            });
            group.appendChild(header); group.appendChild(content); els.instrumentAccordion.appendChild(group);
        }
    }

    function createInstrumentBtn(inst) {
        const btn = document.createElement('button'); btn.className = 'tag-btn'; btn.textContent = inst;
        if (appState.music.instruments.has(inst)) btn.classList.add('active');
        btn.addEventListener('click', () => toggleInstrument(inst));
        return btn;
    }

    function toggleInstrument(inst) {
        if (appState.music.instruments.has(inst)) appState.music.instruments.delete(inst);
        else appState.music.instruments.add(inst);
        refreshInstrumentUI();
        updateMusicPrompt();
    }

    function refreshInstrumentUI() {
        els.activeInstruments.innerHTML = '';
        appState.music.instruments.forEach(inst => {
            const btn = document.createElement('button'); btn.className = 'tag-btn active';
            btn.innerHTML = `${inst} <ion-icon name="close-circle-outline"></ion-icon>`;
            btn.onclick = () => toggleInstrument(inst);
            els.activeInstruments.appendChild(btn);
        });
        const allBtns = els.instrumentAccordion.querySelectorAll('.tag-btn');
        allBtns.forEach(btn => {
            if (appState.music.instruments.has(btn.textContent)) btn.classList.add('active');
            else btn.classList.remove('active');
        });
    }

    function filterInstruments(query) {
        const allGroups = els.instrumentAccordion.querySelectorAll('.category-group');
        const lowerQuery = query.toLowerCase();
        allGroups.forEach(group => {
            const content = group.querySelector('.category-content');
            const btns = content.querySelectorAll('.tag-btn');
            let hasMatch = false;
            btns.forEach(btn => {
                if (btn.textContent.toLowerCase().includes(lowerQuery)) { btn.style.display = 'inline-block'; hasMatch = true; }
                else { btn.style.display = 'none'; }
            });
            if (query.length > 0) { if (hasMatch) { group.style.display = 'block'; content.classList.add('open'); } else { group.style.display = 'none'; } }
            else { group.style.display = 'block'; content.classList.remove('open'); btns.forEach(b => b.style.display = 'inline-block'); }
        });
    }

    // --- Prompt Generators ---
    function updateMusicPrompt() {
        const { category, subgenre, bpm, instruments, texture } = appState.music;
        let p = [];
        if (subgenre) p.push(`**Style:** ${subgenre} (${category})`);
        else if (category) p.push(`**Style:** ${category}`);
        p.push(`**BPM:** ${bpm}`);
        if (instruments.size > 0) p.push(`**Instruments:** ${Array.from(instruments).join(', ')}`);
        if (subgenre && musicData[category]?.subgenres[subgenre]) p.push(`**Features:** ${musicData[category].subgenres[subgenre].features.join(', ')}`);
        p.push(`**Vibe:** ${texture}`);
        if (appState.music.theme) p.push(`**Theme:** ${parseMagicVars(appState.music.theme)}`);
        els.musicPromptOutput.value = p.join('\n');
    }

    function updateCodePrompt() {
        const { role, level, stack, methodology, style, personality } = appState.code;
        const personaDesc = codeData.personalities[personality];

        let stackStr = [];
        if (stack.lang) stackStr.push(stack.lang);
        if (stack.frame) stackStr.push(stack.frame);
        if (stack.db) stackStr.push(stack.db);
        if (stack.tool) stackStr.push(stack.tool);
        if (stack.custom) stackStr.push(stack.custom);

        let methodStr = methodology.size > 0 ? Array.from(methodology).join(', ') : 'Standard Best Practices';

        const prompt = `Act as a ${level} ${role}.

**CONTEXT**
- **Expertise:** You are a world-class expert in your field.
- **Personality:** ${personality} (${personaDesc})
- **Tech Stack:** ${stackStr.join(', ') || 'Auto-detect based on request'}
- **Methodology:** ${methodStr}

**INSTRUCTIONS**
- **Output Style:** ${style || 'Concise'}
- Write clean, maintainable, and production-ready code.
- Prioritize modern syntax and performance.
- Explain complex logic step-by-step if necessary.`;

        els.codePromptOutput.value = prompt;
    }

    function updateImagePrompt() {
        const { style, artist, lighting, camera, ar, quality, subject } = appState.image;
        let parts = [];

        if (subject) parts.push(subject);
        if (style) parts.push(`${style} style`);
        if (artist) parts.push(`by ${artist}`);
        if (lighting) parts.push(lighting);
        if (camera) parts.push(camera);

        // Params at the end
        let params = [];
        if (ar) params.push(`--ar ${ar}`);
        if (quality) params.push(`--q ${quality}`);
        params.push('--v 6.0'); // Default to latest V6

        els.imagePromptOutput.value = `${parts.join(', ')} ${params.join(' ')}`;
    }

    function updateVideoPrompt() {
        const { style, movement, res, fps, atm, scene } = appState.video;
        let p = [];
        if (scene) p.push(scene);
        if (style) p.push(`Style: ${style}`);
        if (movement) p.push(`Camera: ${movement}`);
        if (atm) p.push(`Atmosphere: ${atm}`);
        p.push(`Quality: ${res}, ${fps}`);
        els.videoPromptOutput.value = p.join(', ');
    }

    function updateTextPrompt() {
        const { type, tone, framework, topic } = appState.text;
        const prompt = `Act as an expert Copywriter.

**TASK**
Write a ${type || 'text'} about: "${topic || '...'}"

**PARAMETERS**
- **Tone:** ${tone || 'Neutral'}
- **Framework:** ${framework || 'None (Free flow)'}
- **Goal:** Engaging, high-converting, and clear.

**INSTRUCTIONS**
- Use short paragraphs.
- Focus on value for the reader.
- No fluff.`;
        els.textPromptOutput.value = prompt;
    }

    // --- Listeners ---
    function setupEventListeners() {
        // Navigation
        els.tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                els.tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                const targetId = tab.dataset.tab;
                els.sections.forEach(sec => {
                    sec.style.display = sec.id === `${targetId}-section` ? 'block' : 'none';
                    if (sec.id === `${targetId}-section`) sec.classList.add('active');
                });
            });
        });

        // Music listeners
        els.musicCategory.addEventListener('change', handleCategoryChange);
        els.musicSubgenre.addEventListener('change', handleSubgenreChange);
        els.bpmSlider.addEventListener('input', (e) => { appState.music.bpm = e.target.value; els.bpmDisplay.textContent = `${e.target.value} BPM`; appState.music.autoBpm = false; els.bpmAuto.checked = false; updateMusicPrompt(); });
        els.bpmAuto.addEventListener('change', (e) => { appState.music.autoBpm = e.target.checked; if (e.target.checked && appState.music.subgenre) handleSubgenreChange(); });
        els.textureBtns.forEach(btn => btn.addEventListener('click', () => { els.textureBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active'); appState.music.texture = btn.dataset.val; updateMusicPrompt(); }));
        els.instrumentSearch.addEventListener('input', (e) => filterInstruments(e.target.value));

        // Code Listeners
        const updateCode = () => updateCodePrompt();
        els.codeRole.addEventListener('change', (e) => { appState.code.role = e.target.value; updateCode(); });
        els.codeLevel.addEventListener('change', (e) => { appState.code.level = e.target.value; updateCode(); });
        els.codeLang.addEventListener('change', (e) => { appState.code.stack.lang = e.target.value; updateCode(); });
        els.codeFramework.addEventListener('change', (e) => { appState.code.stack.frame = e.target.value; updateCode(); });
        els.codeDb.addEventListener('change', (e) => { appState.code.stack.db = e.target.value; updateCode(); });
        els.codeTool.addEventListener('change', (e) => { appState.code.stack.tool = e.target.value; updateCode(); });
        els.codeCustomStack.addEventListener('input', (e) => { appState.code.stack.custom = e.target.value; updateCode(); });
        els.codeOutputStyle.addEventListener('change', (e) => { appState.code.style = e.target.value; updateCode(); });
        els.personaBtns.forEach(btn => btn.addEventListener('click', () => { els.personaBtns.forEach(b => b.classList.remove('active')); btn.classList.add('active'); appState.code.personality = btn.dataset.val; updateCode(); }));

        // Image Listeners
        const updateImg = () => updateImagePrompt();
        els.imageStyle.addEventListener('change', (e) => { appState.image.style = e.target.value; updateImg(); });
        els.imageArtist.addEventListener('change', (e) => { appState.image.artist = e.target.value; updateImg(); });
        els.imageLighting.addEventListener('change', (e) => { appState.image.lighting = e.target.value; updateImg(); });
        els.imageCamera.addEventListener('change', (e) => { appState.image.camera = e.target.value; updateImg(); });
        els.imageAr.addEventListener('change', (e) => { appState.image.ar = e.target.value; updateImg(); });
        els.imageQuality.addEventListener('change', (e) => { appState.image.quality = e.target.value; updateImg(); });
        els.imageSubject.addEventListener('input', (e) => { appState.image.subject = e.target.value; updateImg(); });

        // Video Listeners
        const updateVid = () => updateVideoPrompt();
        els.videoStyle.addEventListener('change', (e) => { appState.video.style = e.target.value; updateVid(); });
        els.videoMovement.addEventListener('change', (e) => { appState.video.movement = e.target.value; updateVid(); });
        els.videoRes.addEventListener('change', (e) => { appState.video.res = e.target.value; updateVid(); });
        els.videoFps.addEventListener('change', (e) => { appState.video.fps = e.target.value; updateVid(); });
        els.videoAtm.addEventListener('change', (e) => { appState.video.atm = e.target.value; updateVid(); });
        els.videoScene.addEventListener('input', (e) => { appState.video.scene = e.target.value; updateVid(); });

        // Text Listeners
        const updateTxt = () => updateTextPrompt();
        els.textType.addEventListener('change', (e) => { appState.text.type = e.target.value; updateTxt(); });
        els.textTone.addEventListener('change', (e) => { appState.text.tone = e.target.value; updateTxt(); });
        els.textTopic.addEventListener('input', (e) => { appState.text.topic = e.target.value; updateTxt(); });

        // Copy / Random Buttons
        setupCommonButtons();
    }

    function setupCommonButtons() {
        const copyToClipboard = async (text, btn, type) => {
            try {
                // If text is element, get value
                const content = text.value || text;
                await navigator.clipboard.writeText(content);
                const originalHtml = btn.innerHTML;
                btn.innerHTML = 'COPIED! <ion-icon name="checkmark-outline"></ion-icon>';
                btn.style.borderColor = 'var(--primary)';
                saveToHistory(content, type); // Save to history
                setTimeout(() => { btn.innerHTML = originalHtml; btn.style.borderColor = 'var(--glass-border)'; }, 2000);
            } catch (err) { console.error('Failed to copy', err); }
        };

        els.musicCopyBtn.addEventListener('click', () => copyToClipboard(els.musicPromptOutput, els.musicCopyBtn, 'music'));
        els.codeCopyBtn.addEventListener('click', () => copyToClipboard(els.codePromptOutput, els.codeCopyBtn, 'code'));
        els.imageCopyBtn.addEventListener('click', () => copyToClipboard(els.imagePromptOutput, els.imageCopyBtn, 'image'));
        els.videoCopyBtn.addEventListener('click', () => copyToClipboard(els.videoPromptOutput, els.videoCopyBtn, 'video'));
        els.textCopyBtn.addEventListener('click', () => copyToClipboard(els.textPromptOutput, els.textCopyBtn, 'text'));

        // Randomizers (Music, Code, etc.)
        els.musicRandomBtn.addEventListener('click', () => triggerChaos('music'));
        els.codeRandomBtn.addEventListener('click', () => triggerChaos('code'));
        els.imageRandomBtn.addEventListener('click', () => triggerChaos('image'));
        els.videoRandomBtn.addEventListener('click', () => triggerChaos('video'));
        els.textRandomBtn.addEventListener('click', () => triggerChaos('text'));

        // Chaos Buttons (Fire)
        if (els.chaosBtns) {
            els.chaosBtns.forEach(btn => {
                btn.addEventListener('click', () => triggerChaos(btn.dataset.target));
            });
        }

        // History UI
        if (els.historyBtn) {
            els.historyBtn.addEventListener('click', () => { renderHistory(); els.historyModal.classList.add('visible'); });
            els.closeHistoryBtn.addEventListener('click', () => els.historyModal.classList.remove('visible'));
            els.clearHistoryBtn.addEventListener('click', () => { promptHistory = []; localStorage.removeItem('promptHistory'); renderHistory(); });
        }
    }

    init();
});
