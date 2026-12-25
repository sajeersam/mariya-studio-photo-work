const fs = require('fs');
const path = require('path');
const { app } = require('electron');

const DEFAULT_TEMPLATES = [
  {
    id: 'tpl-retouch',
    title: 'Portrait Retouching Guide',
    titleMl: 'പോർട്രെയ്റ്റ് റീടച്ചിംഗ് ഗൈഡ്',
    category: 'Retouching',
    prompt: 'Give me a step-by-step Adobe Photoshop retouching workflow (frequency separation, natural skin tone balance, eye & hair enhancement, and color grading) for this portrait photo: '
  },
  {
    id: 'tpl-album',
    title: 'Wedding Album Layout & Captions',
    titleMl: 'വെഡ്ഡിംഗ് ആൽബം ലേഔട്ടും ക്യാപ്ഷനും',
    category: 'Album Design',
    prompt: 'Create elegant wedding album sheet layout ideas and romantic English + Malayalam captions for a couple photo shoot with these details: '
  },
  {
    id: 'tpl-passport',
    title: 'Passport & Visa Photo Specs',
    titleMl: 'പാസ്‌പോർട്ട് / വിസ ഫോട്ടോ സൈസ്',
    category: 'ID & Passport',
    prompt: 'Provide the exact official photo dimensions (mm, inches, pixels at 300 DPI), background color, head size percentage, and Photoshop crop settings for: '
  },
  {
    id: 'tpl-prompt',
    title: 'AI Background & Photo Prompt',
    titleMl: 'AI ബാക്ക്ഗ്രൗണ്ട് & ഫോട്ടോ പ്രോംപ്റ്റ്',
    category: 'AI Creative',
    prompt: 'Write a detailed, photorealistic AI image generation prompt (lighting, lens, depth of field, color palette, studio backdrop) for: '
  },
  {
    id: 'tpl-photoshop',
    title: 'Photoshop Action / Script Helper',
    titleMl: 'ഫോട്ടോഷോപ്പ് ആക്ഷൻ / സ്ക്രിപ്റ്റ്',
    category: 'Photoshop',
    prompt: 'Write a clean Photoshop ExtendScript (.jsx) or step-by-step Action instructions to automate this studio photo editing task: '
  },
  {
    id: 'tpl-quote',
    title: 'Client Quote & Studio Package',
    titleMl: 'കസ്റ്റമർ കൊട്ടേഷൻ & പാക്കേജ്',
    category: 'Studio Business',
    prompt: 'Draft a polite, professional studio photography quotation message (ready to send on WhatsApp) from Mariya Studio Photo Work with clear deliverables and pricing breakdown for: '
  }
];

const DEFAULT_DATA = {
  settings: {
    language: 'en',
    theme: 'dark',
    alwaysOnTop: false,
    autoOpenDetails: true,
    sidebarOpen: true,
    detailsOpen: true,
    windowBounds: {
      width: 1400,
      height: 860
    }
  },
  history: [],
  customTemplates: []
};

class StudioStore {
  constructor() {
    this.filePath = path.join(app.getPath('userData'), 'mariya-studio-data.json');
    this.data = this._load();
  }

  _load() {
    try {
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf-8');
        const parsed = JSON.parse(raw);
        return {
          settings: { ...DEFAULT_DATA.settings, ...(parsed.settings || {}) },
          history: Array.isArray(parsed.history) ? parsed.history : [],
          customTemplates: Array.isArray(parsed.customTemplates) ? parsed.customTemplates : []
        };
      }
    } catch (err) {
      console.error('[StudioStore] Failed to load data, using defaults:', err.message);
    }
    return JSON.parse(JSON.stringify(DEFAULT_DATA));
  }

  _save() {
    try {
      const dir = path.dirname(this.filePath);
      if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
      }
      fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[StudioStore] Failed to save data:', err.message);
    }
  }

  getAll() {
    return {
      settings: this.data.settings,
      history: this.data.history,
      defaultTemplates: DEFAULT_TEMPLATES,
      customTemplates: this.data.customTemplates
    };
  }

  getSettings() {
    return this.data.settings;
  }

  updateSettings(partial) {
    this.data.settings = { ...this.data.settings, ...partial };
    this._save();
    return this.data.settings;
  }

  addHistoryEntry(entry) {
    const record = {
      id: entry.id || `entry-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      timestamp: entry.timestamp || new Date().toISOString(),
      prompt: entry.prompt || '',
      category: entry.category || 'General',
      responseText: entry.responseText || '',
      responseHtml: entry.responseHtml || '',
      chatUrl: entry.chatUrl || 'https://chatgpt.com/',
      status: entry.status || 'sending'
    };
    this.data.history.unshift(record);
    if (this.data.history.length > 200) {
      this.data.history = this.data.history.slice(0, 200);
    }
    this._save();
    return record;
  }

  updateHistoryEntry(id, updates) {
    const idx = this.data.history.findIndex((item) => item.id === id);
    if (idx === -1) return null;
    this.data.history[idx] = { ...this.data.history[idx], ...updates };
    this._save();
    return this.data.history[idx];
  }

  deleteHistoryEntry(id) {
    this.data.history = this.data.history.filter((item) => item.id !== id);
    this._save();
    return this.data.history;
  }

  clearHistory() {
    this.data.history = [];
    this._save();
    return [];
  }

  addCustomTemplate(tpl) {
    const item = {
      id: `custom-${Date.now()}`,
      title: String(tpl.title || 'Studio Prompt').trim(),
      titleMl: String(tpl.title || 'Studio Prompt').trim(),
      category: String(tpl.category || 'Custom').trim(),
      prompt: String(tpl.prompt || '').trim(),
      isCustom: true
    };
    this.data.customTemplates.unshift(item);
    this._save();
    return this.data.customTemplates;
  }

  deleteCustomTemplate(id) {
    this.data.customTemplates = this.data.customTemplates.filter((item) => item.id !== id);
    this._save();
    return this.data.customTemplates;
  }
}

module.exports = { StudioStore, DEFAULT_TEMPLATES };
