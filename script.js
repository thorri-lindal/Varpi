const TEMPLATE_CATALOG = [
  { id: 'commercial', label: 'Commercial', description: 'Standardized folders for client spots and approvals.' },
  { id: 'musicVideo', label: 'Music Video', description: 'Performance takes, plates, and edit-ready exports.' },
  { id: 'documentary', label: 'Documentary', description: 'Interviews, archival, transcripts, and story edits.' },
  { id: 'brandFilm', label: 'Brand Film', description: 'Long-form storytelling with multiple deliverables.' },
  { id: 'photography', label: 'Photography', description: 'Shoot days, selects, retouch, and delivery sets.' },
  { id: 'shortFilm', label: 'Short Film', description: 'Scripted narrative flow with festival deliverables.' },
  { id: 'event', label: 'Event', description: 'Live capture, highlights, and social cutdowns.' },
  { id: 'corporate', label: 'Corporate', description: 'Business videos, training content, and corporate communications.' },
  { id: 'wedding', label: 'Wedding', description: 'Ceremony coverage, reception highlights, and family moments.' },
  { id: 'animation', label: 'Animation', description: 'Character animation, motion graphics, and animated content.' },
  { id: 'podcast', label: 'Podcast', description: 'Audio recordings, episodes, and podcast production workflow.' },
  { id: 'training', label: 'Training', description: 'Educational content, tutorials, and instructional videos.' },
  { id: 'liveStream', label: 'Live Stream', description: 'Live broadcasts, recordings, and streaming workflows.' },
];

const MODULE_ORDER = ['preProduction', 'production', 'postProduction', 'distribution', 'socialMedia', 'admin', 'archive'];

const BASE_MODULES = {
  preProduction: {
    id: 'preProduction',
    label: 'Pre-Production',
    description: 'Planning, scripts, storyboards, and logistics',
    subFolders: [
      'Scripts',
      'Shot_Lists',
      'Storyboards',
      'Mood_Boards',
      'References',
      'Research',
      'Locations',
      'Location_Scouting',
      'Casting',
      'Casting_Tapes',
      'Call_Sheets',
      'Contracts',
      'Talent_Releases',
      'Location_Releases',
      'Production_Schedule',
      'Budget',
      'Logistics',
    ],
  },
  production: {
    id: 'production',
    label: 'Production',
    description: 'Raw footage, sound, and on-set assets',
    subFolders: [
      'Camera_Original',
      'Camera_Raw',
      'Camera_Masters',
      'Camera_Reports',
      'Timecode_Logs',
      'Sound_Original',
      'Sound_Masters',
      'Audio_Logs',
      'Behind_The_Scenes',
      'Stills_on_Set',
      'Dailies',
      'Dailies_Proxies',
      'Backup_Day_01',
      'Backup_Day_02',
      'Backup_Archive',
    ],
  },
  postProduction: {
    id: 'postProduction',
    label: 'Post-Production',
    description: 'Editing, color, sound design, and VFX',
    subFolders: [
      'Project_Files',
      'Sequences',
      'Proxies',
      'Edit',
      'Timeline_Versions',
      'Assets',
      'Stock_Footage',
      'Stock_Music',
      'Color_Grading',
      'Color_Projects',
      'Look_LUTs',
      'VFX_Motion_Graphics',
      'VFX_Projects',
      'Sound_Design',
      'Sound_Projects',
      'Music',
      'ADR',
      'Foley',
      'Graphics_Titles',
      'Titles_Projects',
      'Renders',
      'Renders_Internal',
      'Exports',
      'Exports_Web',
      'Exports_Broadcast',
      'Exports_Social_Media',
      'Client_Reviews',
      'Client_Review_Versions',
      'Final_Masters',
    ],
  },
  distribution: {
    id: 'distribution',
    label: 'Distribution',
    description: 'Publishing, metadata, and platform delivery',
    subFolders: ['RSS_Metadata', 'Platform_Uploads', 'Publishing_Checklists'],
  },
  admin: {
    id: 'admin',
    label: 'Admin',
    description: 'Invoices, budget, and legal documents',
    subFolders: ['Contracts', 'Invoices', 'Payments', 'Expenses', 'Budget', 'Legal', 'Insurance', 'Releases', 'NDAs'],
  },
  socialMedia: {
    id: 'socialMedia',
    label: 'Social Media',
    description: 'Assets for Instagram, TikTok, YouTube etc.',
    subFolders: [
      'Instagram',
      'Instagram_Stories',
      'Instagram_Reels',
      'TikTok',
      'YouTube',
      'YouTube_Shorts',
      'LinkedIn',
      'Facebook',
      'Twitter',
      'Assets',
    ],
  },
  archive: {
    id: 'archive',
    label: 'Archive',
    description: 'Long-term storage and project files',
    subFolders: ['Final_Project_Archive', 'Project_Backup', 'Long_Term_Storage', 'Selects', 'Outtakes', 'Archived_Assets'],
  },
};

const ADVANCED_OVERRIDES = {
  commercial: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Mood_Boards', 'Locations', 'Casting', 'Call_Sheets', 'Contracts', 'Production_Schedule'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Behind_The_Scenes', 'Dailies', 'Backup_Archive'] },
    postProduction: {
      subFolders: [
        'Project_Files',
        'Edit',
        'Proxies',
        'Color_Grading',
        'VFX_Motion_Graphics',
        'Sound_Design',
        'Graphics_Titles',
        'Renders',
        'Versioning',
        'Client_Versions',
        'Exports',
        'Client_Reviews',
        'Final_Masters',
      ],
    },
    admin: { subFolders: ['Contracts', 'Invoices', 'Budget', 'Legal'] },
  },
  musicVideo: {
    preProduction: { subFolders: ['Scripts', 'Treatment', 'Storyboards', 'Mood_Boards', 'Locations', 'Casting', 'Call_Sheets', 'Music_Track'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Behind_The_Scenes', 'Dailies', 'Backup_Archive'] },
    postProduction: {
      subFolders: ['Project_Files', 'Edit', 'Performance_Cuts', 'Color_Grading', 'VFX_Motion_Graphics', 'Graphics_Titles', 'Renders', 'Versioning', 'Exports', 'Final_Masters'],
    },
    socialMedia: { subFolders: ['Instagram', 'TikTok', 'YouTube', 'YouTube_Shorts'] },
  },
  documentary: {
    preProduction: { subFolders: ['Research', 'Scripts', 'Interview_Questions', 'Locations', 'Casting', 'Call_Sheets', 'Contracts'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Behind_The_Scenes', 'Dailies', 'Backup_Archive'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Transcripts', 'Archival_Footage', 'Color_Grading', 'Sound_Design', 'Graphics_Titles', 'Renders', 'Exports', 'Final_Masters'] },
    socialMedia: { subFolders: ['Instagram', 'YouTube', 'LinkedIn'] },
  },
  brandFilm: {
    preProduction: {
      subFolders: ['Scripts', 'Treatment', 'Storyboards', 'Mood_Boards', 'Brand_Guidelines', 'Locations', 'Casting', 'Call_Sheets', 'Contracts'],
    },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Behind_The_Scenes', 'Dailies', 'Backup_Archive'] },
    postProduction: {
      subFolders: [
        'Project_Files',
        'Edit',
        'Color_Grading',
        'VFX_Motion_Graphics',
        'Sound_Design',
        'Graphics_Titles',
        'Renders',
        'Versioning',
        'Client_Versions',
        'Exports',
        'Client_Reviews',
        'Final_Masters',
      ],
    },
    admin: { subFolders: ['Contracts', 'Invoices', 'Budget'] },
  },
  photography: {
    preProduction: { subFolders: ['Mood_Boards', 'References', 'Locations', 'Call_Sheets', 'Production_Schedule'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Selects', 'Behind_The_Scenes', 'Lighting_Setups', 'Backup_Archive'] },
    postProduction: {
      subFolders: ['Selects', 'Edit', 'Color_Grading', 'Retouching', 'Exports', 'Exports_Web', 'Exports_Print', 'Client_Reviews', 'Final_Masters'],
    },
  },
  shortFilm: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Mood_Boards', 'Locations', 'Casting', 'Call_Sheets', 'Contracts', 'Festival_Strategy'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Behind_The_Scenes', 'Dailies', 'Backup_Archive'] },
    postProduction: {
      subFolders: [
        'Project_Files',
        'Edit',
        'Color_Grading',
        'VFX_Motion_Graphics',
        'Sound_Design',
        'ADR',
        'Foley',
        'Graphics_Titles',
        'Renders',
        'Exports',
        'Festival_Deliverables',
        'Final_Masters',
      ],
    },
    admin: { subFolders: ['Contracts', 'Invoices', 'Budget'] },
  },
  event: {
    preProduction: { subFolders: ['Scripts', 'Run_of_Show', 'Locations', 'Call_Sheets'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Audio', 'Stills_on_Set', 'Live_Stream_Recordings', 'Backup_Archive'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Highlights', 'Social_Cutdowns', 'Color_Grading', 'Exports', 'Final_Masters'] },
    socialMedia: { subFolders: ['Instagram', 'TikTok', 'YouTube', 'LinkedIn'] },
  },
  corporate: {
    preProduction: { subFolders: ['Scripts', 'Client_Briefs', 'Locations', 'Call_Sheets', 'Contracts'] },
    production: { subFolders: ['Camera_Original', 'Camera_Raw', 'Sound_Original', 'Backup_Archive'] },
    postProduction: {
      subFolders: ['Project_Files', 'Edit', 'Color_Grading', 'Graphics_Titles', 'Renders', 'Versioning', 'Client_Versions', 'Exports', 'Client_Reviews', 'Final_Masters'],
    },
    admin: { subFolders: ['Contracts', 'Invoices', 'Budget'] },
  },
  wedding: {
    preProduction: { subFolders: ['Timeline', 'Locations', 'Shot_List'] },
    production: { subFolders: ['Ceremony', 'Reception', 'Getting_Ready', 'Stills', 'Backup_Archive'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Highlights', 'Full_Ceremony', 'Color_Grading', 'Exports', 'Final_Masters'] },
    socialMedia: { subFolders: ['Instagram', 'TikTok', 'YouTube'] },
  },
  animation: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Character_Designs', 'Backgrounds', 'Animatics'] },
    production: { subFolders: ['Animation_Assets', 'Keyframes', 'In_Betweens', 'Backgrounds', 'Assets'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Compositing', 'Color_Grading', 'VFX', 'Sound_Design', 'Renders', 'Render_Tests', 'Exports', 'Final_Masters'] },
  },
  podcast: {
    preProduction: { subFolders: ['Show_Bible', 'Episode_Outlines', 'Guest_Research', 'Guest_Briefs', 'Sponsor_Reads', 'Scripts', 'Run_of_Show'] },
    production: { subFolders: ['Session_Recordings', 'Room_Tone', 'Pickups_ADR', 'Backup_Archive'] },
    postProduction: {
      subFolders: [
        'Project_Files',
        'Sync_And_Selects',
        'Edit',
        'Mix_Master',
        'Music_SFX',
        'Transcripts',
        'Show_Notes',
        'Cover_Art_Assets',
        'Exports',
        'Final_Masters',
      ],
    },
    distribution: { subFolders: ['RSS_Metadata', 'Platform_Uploads', 'Publishing_Checklists'] },
    socialMedia: { subFolders: ['Shorts_Reels', 'Quote_Cards', 'Thumbnails', 'Captions'] },
    admin: { subFolders: ['Contracts_Releases', 'Invoices', 'Rights_Licensing', 'Analytics'] },
    archive: { subFolders: ['Long_Term_Archive'] },
  },
  training: {
    preProduction: { subFolders: ['Scripts', 'Client_Briefs', 'Training_Outline'] },
    production: { subFolders: ['Screen_Recordings', 'Live_Action', 'Audio', 'Backup_Archive'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Graphics_Titles', 'Exports', 'Exports_Web', 'Exports_Micro_Learning', 'Final_Masters'] },
    admin: { subFolders: ['Contracts', 'Invoices', 'Budget'] },
  },
  liveStream: {
    preProduction: { subFolders: ['Scripts', 'Run_of_Show', 'Technical_Setup'] },
    production: { subFolders: ['Live_Recordings', 'Multi_Camera', 'Audio', 'Backup_Recordings'] },
    postProduction: { subFolders: ['Project_Files', 'Edit', 'Highlights', 'Color_Grading', 'Exports', 'Final_Masters'] },
    socialMedia: { subFolders: ['Instagram', 'YouTube', 'TikTok', 'Twitch'] },
  },
};

const BASIC_OVERRIDES = {
  commercial: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Locations', 'Call_Sheets'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Color_Grading', 'Exports', 'Client_Reviews', 'Final'] },
    admin: { subFolders: ['Contracts', 'Invoices'] },
  },
  musicVideo: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Locations', 'Music_Track'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Color_Grading', 'VFX', 'Exports', 'Final'] },
    socialMedia: { subFolders: ['Instagram', 'TikTok', 'YouTube'] },
  },
  documentary: {
    preProduction: { subFolders: ['Research', 'Scripts', 'Interview_Questions'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Transcripts', 'Exports', 'Final'] },
    socialMedia: { subFolders: ['YouTube', 'Instagram'] },
  },
  brandFilm: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Brand_Guidelines', 'Locations'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Color_Grading', 'VFX', 'Exports', 'Client_Reviews', 'Final'] },
    admin: { subFolders: ['Contracts', 'Invoices'] },
  },
  photography: {
    preProduction: { subFolders: ['Mood_Boards', 'Locations', 'Call_Sheets'] },
    production: { subFolders: ['Camera_Raw', 'Selects', 'Backup'] },
    postProduction: { subFolders: ['Selects', 'Edit', 'Retouching', 'Exports', 'Final'] },
  },
  shortFilm: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Locations', 'Casting'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Color_Grading', 'Sound_Design', 'Exports', 'Final'] },
    admin: { subFolders: ['Contracts', 'Invoices'] },
  },
  event: {
    preProduction: { subFolders: ['Run_of_Show', 'Locations'] },
    production: { subFolders: ['Camera_Raw', 'Audio', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Highlights', 'Exports', 'Final'] },
    socialMedia: { subFolders: ['Instagram', 'YouTube'] },
  },
  corporate: {
    preProduction: { subFolders: ['Scripts', 'Client_Briefs', 'Locations'] },
    production: { subFolders: ['Camera_Raw', 'Sound', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Graphics', 'Exports', 'Client_Reviews', 'Final'] },
    admin: { subFolders: ['Contracts', 'Invoices'] },
  },
  wedding: {
    preProduction: { subFolders: ['Timeline', 'Locations'] },
    production: { subFolders: ['Ceremony', 'Reception', 'Stills', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Highlights', 'Exports', 'Final'] },
    socialMedia: { subFolders: ['Instagram', 'YouTube'] },
  },
  animation: {
    preProduction: { subFolders: ['Scripts', 'Storyboards', 'Character_Designs'] },
    production: { subFolders: ['Assets', 'Animation', 'Backgrounds'] },
    postProduction: { subFolders: ['Edit', 'Compositing', 'Renders', 'Exports', 'Final'] },
  },
  podcast: {
    preProduction: { subFolders: ['Episode_Outlines', 'Scripts'] },
    production: { subFolders: ['Session_Recordings', 'Backup_Archive'] },
    postProduction: { subFolders: ['Edit', 'Mix_Master', 'Exports', 'Final_Masters'] },
    distribution: { subFolders: ['RSS_Metadata', 'Platform_Uploads'] },
    socialMedia: { subFolders: ['Shorts_Reels', 'Thumbnails'] },
    admin: { subFolders: ['Contracts_Releases', 'Invoices'] },
    archive: { subFolders: ['Long_Term_Archive'] },
  },
  training: {
    preProduction: { subFolders: ['Scripts', 'Training_Outline'] },
    production: { subFolders: ['Screen_Recordings', 'Audio', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Graphics', 'Exports', 'Final'] },
    admin: { subFolders: ['Contracts', 'Invoices'] },
  },
  liveStream: {
    preProduction: { subFolders: ['Run_of_Show', 'Technical_Setup'] },
    production: { subFolders: ['Recordings', 'Backup'] },
    postProduction: { subFolders: ['Edit', 'Highlights', 'Exports', 'Final'] },
    socialMedia: { subFolders: ['YouTube', 'Twitch'] },
  },
};

const SELECTED_MODULES_BY_TEMPLATE = {
  commercial: ['preProduction', 'production', 'postProduction', 'admin', 'archive'],
  brandFilm: ['preProduction', 'production', 'postProduction', 'admin', 'archive'],
  shortFilm: ['preProduction', 'production', 'postProduction', 'admin', 'archive'],
  musicVideo: ['preProduction', 'production', 'postProduction', 'socialMedia', 'archive'],
  documentary: ['preProduction', 'production', 'postProduction', 'socialMedia', 'archive'],
  photography: ['preProduction', 'production', 'postProduction', 'archive'],
  event: ['preProduction', 'production', 'postProduction', 'socialMedia'],
  wedding: ['preProduction', 'production', 'postProduction', 'socialMedia'],
  corporate: ['preProduction', 'production', 'postProduction', 'admin', 'archive'],
  training: ['preProduction', 'production', 'postProduction', 'admin', 'archive'],
  animation: ['preProduction', 'production', 'postProduction', 'archive'],
  podcast: ['preProduction', 'production', 'postProduction', 'distribution', 'socialMedia', 'admin', 'archive'],
  liveStream: ['preProduction', 'production', 'postProduction', 'socialMedia'],
};

const EXPERT_SEED_STRUCTURE = [
  {
    name: '01_Pre_Production',
    type: 'folder',
    children: [
      { name: 'Scripts', type: 'folder' },
      { name: 'Storyboards', type: 'folder' },
      { name: 'Mood_Boards', type: 'folder' },
    ],
  },
  {
    name: '02_Production',
    type: 'folder',
    children: [
      { name: 'Camera_Raw', type: 'folder' },
      { name: 'Sound', type: 'folder' },
      { name: 'Dailies', type: 'folder' },
    ],
  },
  {
    name: '03_Post',
    type: 'folder',
    children: [
      { name: 'Edit', type: 'folder' },
      { name: 'Color', type: 'folder' },
      { name: 'Exports', type: 'folder' },
    ],
  },
];

const modeGrid = document.getElementById('modeGrid');
const modeButtons = document.querySelectorAll('.mode-card');
const templateSection = document.getElementById('templateSection');
const expertSection = document.getElementById('expertSection');
const expertLoadTemplateBtn = document.getElementById('expertLoadTemplateBtn');
const expertAddRootBtn = document.getElementById('expertAddRootBtn');
const expertNumberRootBtn = document.getElementById('expertNumberRootBtn');
const expertBlockList = document.getElementById('expertBlockList');
const templateGrid = document.getElementById('templateGrid');
const previewTree = document.getElementById('previewTree');
const projectNameInput = document.getElementById('projectName');
const detailedFoldersInput = document.getElementById('detailedFolders');
const detailedToggleRow = document.getElementById('detailedToggleRow');
const downloadBtn = document.getElementById('downloadBtn');
const downloadBtnMobile = document.getElementById('downloadBtnMobile');
const savePresetBtn = document.getElementById('savePresetBtn');
const presetSelect = document.getElementById('presetSelect');
const deletePresetBtn = document.getElementById('deletePresetBtn');

const PRESET_STORAGE_KEY = 'varpi.projectStructurePresets.v1';
let expertBlockSequence = 1;

function createBlockId() {
  const id = `expert-block-${Date.now()}-${expertBlockSequence}`;
  expertBlockSequence += 1;
  return id;
}

function treeToExpertBlocks(nodes, level = 0, acc = []) {
  nodes.forEach((node) => {
    acc.push({
      id: createBlockId(),
      name: node.name,
      type: 'folder',
      level,
      numberChildren: false,
    });

    if (node.children && node.children.length > 0) {
      treeToExpertBlocks(node.children, level + 1, acc);
    }
  });

  return acc;
}

function normalizeExpertBlocks(blocks) {
  if (!Array.isArray(blocks) || blocks.length === 0) {
    return treeToExpertBlocks(EXPERT_SEED_STRUCTURE);
  }

  return blocks.map((block, index) => ({
    id: typeof block.id === 'string' && block.id.length > 0 ? block.id : createBlockId(),
    name: typeof block.name === 'string' ? block.name : `Folder_${index + 1}`,
    type: 'folder',
    level: Number.isInteger(block.level) ? Math.max(0, block.level) : 0,
    numberChildren: Boolean(block.numberChildren),
  }));
}

const state = {
  mode: 'templates',
  projectName: projectNameInput ? projectNameInput.value : 'Sample',
  detailed: detailedFoldersInput ? detailedFoldersInput.checked : true,
  selectedTemplate: 'commercial',
  currentPresetName: '',
  expertNumberRootItems: false,
  expertBlocks: treeToExpertBlocks(EXPERT_SEED_STRUCTURE),
  templateLevels: TEMPLATE_CATALOG.reduce((acc, item) => {
    acc[item.id] = 'advanced';
    return acc;
  }, {}),
};

function sanitizeProjectName(projectName) {
  const cleaned = (projectName || '')
    .replace(/[<>:"/\\|?*]/g, '_')
    .replace(/\.\./g, '')
    .trim()
    .replace(/\s+/g, '_')
    .slice(0, 100);

  return cleaned || 'Project';
}

function isValidProjectName(projectName) {
  return /^[A-Za-z0-9_-]{1,100}$/.test(projectName || '');
}

function readPresets() {
  try {
    const raw = window.localStorage.getItem(PRESET_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return {};
    return parsed;
  } catch {
    return {};
  }
}

function writePresets(presets) {
  window.localStorage.setItem(PRESET_STORAGE_KEY, JSON.stringify(presets));
}

function renderPresetOptions() {
  if (!presetSelect) return;
  const presets = readPresets();
  const names = Object.keys(presets).sort((a, b) => a.localeCompare(b));

  presetSelect.innerHTML = '';
  const placeholderOption = document.createElement('option');
  placeholderOption.value = '';
  placeholderOption.textContent = 'Load preset...';
  presetSelect.appendChild(placeholderOption);

  names.forEach((name) => {
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name;
    presetSelect.appendChild(option);
  });

  if (state.currentPresetName && presets[state.currentPresetName]) {
    presetSelect.value = state.currentPresetName;
    if (deletePresetBtn) deletePresetBtn.disabled = false;
  } else {
    presetSelect.value = '';
    state.currentPresetName = '';
    if (deletePresetBtn) deletePresetBtn.disabled = true;
  }
}

function applyPreset(preset) {
  const defaultLevels = TEMPLATE_CATALOG.reduce((acc, item) => {
    acc[item.id] = 'advanced';
    return acc;
  }, {});

  const safeMode = preset.mode === 'expert' ? 'expert' : 'templates';
  const safeTemplate = TEMPLATE_CATALOG.some((template) => template.id === preset.selectedTemplate) ? preset.selectedTemplate : 'commercial';
  const safeLevels = { ...defaultLevels };

  if (preset.templateLevels && typeof preset.templateLevels === 'object') {
    Object.entries(preset.templateLevels).forEach(([templateId, level]) => {
      if (!Object.hasOwn(safeLevels, templateId)) return;
      if (level !== 'basic' && level !== 'advanced') return;
      safeLevels[templateId] = level;
    });
  }

  state.mode = safeMode;
  state.projectName = typeof preset.projectName === 'string' ? preset.projectName : 'Sample';
  state.detailed = Boolean(preset.detailed);
  state.selectedTemplate = safeTemplate;
  state.templateLevels = safeLevels;
  state.expertNumberRootItems = Boolean(preset.expertNumberRootItems);
  state.expertBlocks = normalizeExpertBlocks(preset.expertBlocks);

  if (projectNameInput) projectNameInput.value = state.projectName;
  if (detailedFoldersInput) detailedFoldersInput.checked = state.detailed;
}

function updateProjectNameValidation() {
  if (!projectNameInput) return;
  const isValid = isValidProjectName(state.projectName);
  projectNameInput.classList.toggle('is-invalid', !isValid);
  projectNameInput.setAttribute('aria-invalid', String(!isValid));
}

function getSelectedModules(projectType, level = 'advanced') {
  if (projectType === 'podcast' && level === 'basic') {
    return ['preProduction', 'production', 'postProduction', 'socialMedia'];
  }

  return SELECTED_MODULES_BY_TEMPLATE[projectType] || SELECTED_MODULES_BY_TEMPLATE.commercial;
}

function mergeModuleConfig(projectType, moduleKey, level) {
  const base = BASE_MODULES[moduleKey];
  const overrides = level === 'basic' ? BASIC_OVERRIDES[projectType]?.[moduleKey] : ADVANCED_OVERRIDES[projectType]?.[moduleKey];

  if (!overrides) {
    return base;
  }

  return {
    ...base,
    ...overrides,
    subFolders: overrides.subFolders || base.subFolders,
  };
}

function buildTemplateStructure() {
  const projectName = sanitizeProjectName(state.projectName);
  const templateLevel = state.templateLevels[state.selectedTemplate] || 'advanced';
  const selectedModules = getSelectedModules(state.selectedTemplate, templateLevel);

  const children = [];
  let orderIndex = 1;

  MODULE_ORDER.forEach((moduleKey) => {
    if (!selectedModules.includes(moduleKey)) {
      return;
    }

    const moduleConfig = mergeModuleConfig(state.selectedTemplate, moduleKey, templateLevel);
    const folderName = `${String(orderIndex).padStart(2, '0')}_${moduleKey.replace(/([A-Z])/g, '_$1').trim()}`;
    const moduleChildren = [];

    if (state.detailed) {
      moduleConfig.subFolders.forEach((name) => {
        moduleChildren.push({ name, type: 'folder' });
      });
    }

    children.push({
      name: folderName,
      type: 'folder',
      children: moduleChildren.length > 0 ? moduleChildren : undefined,
    });

    orderIndex += 1;
  });

  return [{ name: projectName, type: 'folder', children }];
}

function stripAutoNumberPrefix(name) {
  return name.replace(/^\d{2,3}_/, '');
}

function getSubtreeEnd(blocks, startIndex) {
  if (!blocks[startIndex]) return startIndex;
  let end = startIndex;

  while (end + 1 < blocks.length && blocks[end + 1].level > blocks[startIndex].level) {
    end += 1;
  }

  return end;
}

function findPreviousSiblingStart(blocks, index) {
  if (!blocks[index]) return -1;
  const level = blocks[index].level;

  for (let i = index - 1; i >= 0; i -= 1) {
    if (blocks[i].level === level) return i;
    if (blocks[i].level < level) break;
  }

  return -1;
}

function findNextSiblingStart(blocks, index) {
  if (!blocks[index]) return -1;
  const level = blocks[index].level;
  const subtreeEnd = getSubtreeEnd(blocks, index);

  for (let i = subtreeEnd + 1; i < blocks.length; i += 1) {
    if (blocks[i].level === level) return i;
    if (blocks[i].level < level) break;
  }

  return -1;
}

function buildExpertStructure() {
  const roots = [];
  const stack = [];
  let rootCount = 0;

  state.expertBlocks.forEach((block, index) => {
    while (stack.length > 0 && stack[stack.length - 1].level >= block.level) {
      stack.pop();
    }

    const rawName = block.name.trim() || `Folder_${index + 1}`;
    let computedName = rawName;

    if (block.level === 0 && state.expertNumberRootItems) {
      rootCount += 1;
      computedName = `${String(rootCount).padStart(2, '0')}_${stripAutoNumberPrefix(rawName)}`;
    } else if (stack.length > 0) {
      const parent = stack[stack.length - 1];
      if (parent.numberChildren) {
        parent.childCount += 1;
        computedName = `${String(parent.childCount).padStart(2, '0')}_${stripAutoNumberPrefix(rawName)}`;
      }
    }

    const node = { name: computedName, type: 'folder' };

    if (stack.length === 0) {
      roots.push(node);
    } else {
      const parentNode = stack[stack.length - 1].node;
      if (!parentNode.children) parentNode.children = [];
      parentNode.children.push(node);
    }

    stack.push({
      level: block.level,
      node,
      numberChildren: Boolean(block.numberChildren),
      childCount: 0,
    });
  });

  return [
    {
      name: sanitizeProjectName(state.projectName),
      type: 'folder',
      children: roots,
    },
  ];
}

function getActiveStructure() {
  if (state.mode === 'expert') {
    return buildExpertStructure();
  }

  return buildTemplateStructure();
}

function escapeHtml(input) {
  return String(input)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function updateExpertRootToggle() {
  if (!expertNumberRootBtn) return;
  expertNumberRootBtn.classList.toggle('active', state.expertNumberRootItems);
}

function renderExpertBuilder() {
  if (!expertBlockList) return;

  if (state.mode !== 'expert') {
    expertBlockList.innerHTML = '';
    updateExpertRootToggle();
    return;
  }

  if (state.expertBlocks.length === 0) {
    expertBlockList.innerHTML = '<div class="expert-empty">No folders yet. Add one to start your structure.</div>';
    updateExpertRootToggle();
    return;
  }

  expertBlockList.innerHTML = state.expertBlocks
    .map((block, index) => {
      const margin = Math.max(0, block.level) * 1.25;
      const hue = (block.level * 46) % 360;
      return `
        <div class="expert-row" data-index="${index}" style="margin-left:${margin}rem; --indent-hue:${hue}">
          <span class="expert-row-grip" aria-hidden="true">⋮⋮</span>
          <span class="expert-row-icon" aria-hidden="true">📁</span>
          <input class="expert-row-name" type="text" data-index="${index}" value="${escapeHtml(block.name)}" />
          <div class="expert-row-controls">
            <button class="expert-row-btn ${block.numberChildren ? 'active' : ''}" type="button" data-action="toggle-number" data-index="${index}" title="Toggle child numbering">01</button>
            <button class="expert-row-btn" type="button" data-action="add-below" data-index="${index}" title="Add folder below">+</button>
            <button class="expert-row-btn" type="button" data-action="move-up" data-index="${index}" title="Move up">↑</button>
            <button class="expert-row-btn" type="button" data-action="move-down" data-index="${index}" title="Move down">↓</button>
            <button class="expert-row-btn" type="button" data-action="indent" data-index="${index}" title="Indent">⇥</button>
            <button class="expert-row-btn" type="button" data-action="outdent" data-index="${index}" title="Outdent">⇤</button>
            <button class="expert-row-btn" type="button" data-action="duplicate" data-index="${index}" title="Duplicate">⧉</button>
            <button class="expert-row-btn" type="button" data-action="delete" data-index="${index}" title="Delete">🗑</button>
          </div>
        </div>
      `;
    })
    .join('');

  updateExpertRootToggle();
}

function renderTemplateCards() {
  if (!templateGrid) return;

  templateGrid.innerHTML = TEMPLATE_CATALOG.map((template) => {
    const active = template.id === state.selectedTemplate;
    const level = state.templateLevels[template.id] || 'advanced';

    return `
      <article class="template-card ${active ? 'template-card-active' : ''}" data-template="${template.id}">
        <div class="template-card-head">
          <h3>${template.label}</h3>
          <div class="level-switch">
            <button type="button" data-level="basic" class="${level === 'basic' ? 'level-active' : ''}">Basic</button>
            <button type="button" data-level="advanced" class="${level === 'advanced' ? 'level-active' : ''}">Advanced</button>
          </div>
        </div>
        <p>${template.description}</p>
      </article>
    `;
  }).join('');
}

function createTreeNode(node) {
  const li = document.createElement('li');
  const hasChildren = node.children && node.children.length > 0;

  if (hasChildren) {
    const details = document.createElement('details');
    details.open = true;

    const summary = document.createElement('summary');
    summary.textContent = node.name;

    const ul = document.createElement('ul');
    node.children.forEach((child) => {
      ul.appendChild(createTreeNode(child));
    });

    details.append(summary, ul);
    li.appendChild(details);

    return li;
  }

  li.textContent = node.name;
  return li;
}

function renderPreview(structure) {
  if (!previewTree) return;

  previewTree.innerHTML = '';

  if (!structure.length) {
    const empty = document.createElement('p');
    empty.className = 'hint';
    empty.textContent = 'No structure available.';
    previewTree.appendChild(empty);
    return;
  }

  const rootList = document.createElement('ul');
  rootList.className = 'tree';

  structure.forEach((item) => {
    rootList.appendChild(createTreeNode(item));
  });

  previewTree.appendChild(rootList);
}

function structureToText(structure) {
  const lines = [];

  function walk(nodes, depth) {
    nodes.forEach((node) => {
      const prefix = '  '.repeat(depth);
      const suffix = node.type === 'folder' ? '/' : '';
      lines.push(`${prefix}${node.name}${suffix}`);

      if (node.children && node.children.length > 0) {
        walk(node.children, depth + 1);
      }
    });
  }

  walk(structure, 0);
  return `${lines.join('\n')}\n`;
}

function addNodeToZip(container, node) {
  if (node.type !== 'folder') {
    container.file(node.name, '');
    return;
  }

  const folder = container.folder(node.name);
  if (!folder) return;

  if (node.children && node.children.length > 0) {
    node.children.forEach((child) => {
      addNodeToZip(folder, child);
    });
  } else {
    folder.file('.keep', '');
  }
}

function downloadBlob(blob, fileName) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.URL.revokeObjectURL(url);
}

async function handleDownload() {
  const buttons = [downloadBtn, downloadBtnMobile].filter(Boolean);
  if (!buttons.length) return;

  const originalButtonText = new Map();
  buttons.forEach((button) => {
    originalButtonText.set(button, button.textContent);
    button.disabled = true;
    button.textContent = 'Generating...';
  });

  try {
    if (typeof window.JSZip === 'undefined') {
      throw new Error('JSZip is not available in this browser session.');
    }

    const structure = getActiveStructure();
    const zip = new window.JSZip();

    structure.forEach((node) => addNodeToZip(zip, node));
    zip.file('structure.txt', structureToText(structure));

    const blob = await zip.generateAsync({ type: 'blob' });
    const fileName = `${sanitizeProjectName(state.projectName)}_Structure.zip`;

    downloadBlob(blob, fileName);
  } catch (error) {
    console.error('Download error:', error);
    window.alert('Could not generate ZIP. Please try again.');
  } finally {
    buttons.forEach((button) => {
      button.disabled = false;
      button.textContent = originalButtonText.get(button);
    });
  }
}

function updateModeUI() {
  modeButtons.forEach((button) => {
    const active = button.dataset.mode === state.mode;
    button.classList.toggle('mode-card-active', active);
  });

  const templateMode = state.mode === 'templates';
  templateSection?.classList.toggle('hidden', !templateMode);
  expertSection?.classList.toggle('hidden', templateMode);
  detailedToggleRow?.classList.toggle('hidden', !templateMode);
}

function refresh() {
  updateModeUI();
  renderTemplateCards();
  renderExpertBuilder();
  renderPreview(getActiveStructure());
  updateProjectNameValidation();
}

modeGrid?.addEventListener('click', (event) => {
  const modeButton = event.target.closest('.mode-card');
  if (!modeButton) return;

  const mode = modeButton.dataset.mode;
  if (!mode || (mode !== 'templates' && mode !== 'expert')) return;

  state.mode = mode;
  refresh();
});

templateGrid?.addEventListener('click', (event) => {
  const card = event.target.closest('.template-card');
  if (!card) return;

  const templateId = card.dataset.template;
  if (!templateId) return;

  const levelButton = event.target.closest('button[data-level]');
  if (levelButton) {
    const level = levelButton.dataset.level;
    if (level === 'basic' || level === 'advanced') {
      state.templateLevels[templateId] = level;
      state.selectedTemplate = templateId;
    }
  } else {
    state.selectedTemplate = templateId;
  }

  refresh();
});

projectNameInput?.addEventListener('input', (event) => {
  state.projectName = event.target.value;
  updateProjectNameValidation();
  renderPreview(getActiveStructure());
});

detailedFoldersInput?.addEventListener('change', (event) => {
  state.detailed = event.target.checked;
  renderPreview(getActiveStructure());
});

expertLoadTemplateBtn?.addEventListener('click', () => {
  const structure = buildTemplateStructure();
  const children = structure[0]?.children || [];
  state.expertBlocks = treeToExpertBlocks(children);
  refresh();
});

expertAddRootBtn?.addEventListener('click', () => {
  state.expertBlocks = [
    ...state.expertBlocks,
    {
      id: createBlockId(),
      name: 'New_Folder',
      type: 'folder',
      level: 0,
      numberChildren: false,
    },
  ];
  refresh();
});

expertNumberRootBtn?.addEventListener('click', () => {
  state.expertNumberRootItems = !state.expertNumberRootItems;
  refresh();
});

expertBlockList?.addEventListener('input', (event) => {
  const nameInput = event.target.closest('.expert-row-name');
  if (!nameInput) return;

  const index = Number.parseInt(nameInput.dataset.index || '', 10);
  if (Number.isNaN(index) || !state.expertBlocks[index]) return;

  state.expertBlocks[index] = {
    ...state.expertBlocks[index],
    name: nameInput.value,
  };

  renderPreview(getActiveStructure());
});

expertBlockList?.addEventListener('click', (event) => {
  const actionButton = event.target.closest('[data-action]');
  if (!actionButton) return;

  const action = actionButton.dataset.action;
  const index = Number.parseInt(actionButton.dataset.index || '', 10);
  if (Number.isNaN(index) || !state.expertBlocks[index]) return;

  const blocks = [...state.expertBlocks];
  const subtreeEnd = getSubtreeEnd(blocks, index);
  const subtreeSize = subtreeEnd - index + 1;

  if (action === 'toggle-number') {
    blocks[index] = {
      ...blocks[index],
      numberChildren: !blocks[index].numberChildren,
    };
  }

  if (action === 'add-below') {
    const baseLevel = blocks[index].level;
    blocks.splice(subtreeEnd + 1, 0, {
      id: createBlockId(),
      name: 'New_Folder',
      type: 'folder',
      level: baseLevel,
      numberChildren: false,
    });
  }

  if (action === 'move-up') {
    const prevSiblingStart = findPreviousSiblingStart(blocks, index);
    if (prevSiblingStart >= 0) {
      const moving = blocks.splice(index, subtreeSize);
      blocks.splice(prevSiblingStart, 0, ...moving);
    }
  }

  if (action === 'move-down') {
    const nextSiblingStart = findNextSiblingStart(blocks, index);
    if (nextSiblingStart >= 0) {
      const nextSiblingEnd = getSubtreeEnd(blocks, nextSiblingStart);
      const moving = blocks.splice(index, subtreeSize);
      const insertIndex = nextSiblingEnd - subtreeSize + 1;
      blocks.splice(insertIndex, 0, ...moving);
    }
  }

  if (action === 'indent') {
    if (index > 0) {
      const previous = blocks[index - 1];
      const current = blocks[index];
      const targetLevel = Math.min(current.level + 1, previous.level + 1);
      const delta = targetLevel - current.level;

      if (delta > 0) {
        for (let i = index; i <= subtreeEnd; i += 1) {
          blocks[i] = { ...blocks[i], level: blocks[i].level + delta };
        }
      }
    }
  }

  if (action === 'outdent') {
    const current = blocks[index];
    if (current.level > 0) {
      for (let i = index; i <= subtreeEnd; i += 1) {
        blocks[i] = { ...blocks[i], level: Math.max(0, blocks[i].level - 1) };
      }
    }
  }

  if (action === 'duplicate') {
    const duplicate = blocks.slice(index, subtreeEnd + 1).map((block, cloneIndex) => ({
      ...block,
      id: createBlockId(),
      name: cloneIndex === 0 ? `${block.name || 'Folder'}_Copy` : block.name,
    }));
    blocks.splice(subtreeEnd + 1, 0, ...duplicate);
  }

  if (action === 'delete') {
    blocks.splice(index, subtreeSize);
  }

  state.expertBlocks = blocks;
  refresh();
});

downloadBtn?.addEventListener('click', handleDownload);
downloadBtnMobile?.addEventListener('click', handleDownload);

savePresetBtn?.addEventListener('click', () => {
  const name = window.prompt('Preset name');
  if (!name) return;

  const trimmed = name.trim();
  if (!trimmed) return;

  const presets = readPresets();
  presets[trimmed] = {
    mode: state.mode,
    projectName: state.projectName,
    detailed: state.detailed,
    selectedTemplate: state.selectedTemplate,
    templateLevels: state.templateLevels,
    expertNumberRootItems: state.expertNumberRootItems,
    expertBlocks: state.expertBlocks,
  };

  writePresets(presets);
  state.currentPresetName = trimmed;
  renderPresetOptions();
});

presetSelect?.addEventListener('change', (event) => {
  const presetName = event.target.value;
  if (!presetName) {
    state.currentPresetName = '';
    if (deletePresetBtn) deletePresetBtn.disabled = true;
    return;
  }

  const presets = readPresets();
  const preset = presets[presetName];
  if (!preset) {
    renderPresetOptions();
    return;
  }

  state.currentPresetName = presetName;
  applyPreset(preset);
  if (deletePresetBtn) deletePresetBtn.disabled = false;
  refresh();
});

deletePresetBtn?.addEventListener('click', () => {
  const presetName = presetSelect?.value;
  if (!presetName) return;

  const shouldDelete = window.confirm(`Delete preset "${presetName}"?`);
  if (!shouldDelete) return;

  const presets = readPresets();
  delete presets[presetName];
  writePresets(presets);

  state.currentPresetName = '';
  renderPresetOptions();
});

renderPresetOptions();
refresh();
