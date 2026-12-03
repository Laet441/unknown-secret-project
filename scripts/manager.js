const manager = {
  files: {
    path: "./files.json",
    images: {},
    audio: {
      music: {},
      sounds: {},
    },
    fonts: {},
    maps: {},
    scripts: {},
  },
  folders: {
    images: "./assets/images",
    music: "./assets/audio/music",
    sounds: "./assets/audio/sounds",
    fonts: "./assets/fonts",
    maps: "./maps",
    scripts: "./scripts",
  },

  

  async init() {
    const filesPath = this.files.path;
    const filesData = {};

    try {
      const response = await fetch(filesPath);

      if (!response.ok) throw new Error("Could not load files");
      
      const data = await response.json();
      
      if (!data || typeof data !== "object") throw new Error("Could not get data from files");

      Object.assign(filesData, data);
    }
    catch (error) {
      console.error(`Could not load files: "${error}"`);
      return;
    }

    try {
      await Promise.all([
        this.loadImages(filesData.images),
        this.loadAudio(filesData.audio.music, "music"),
        this.loadAudio(filesData.audio.sounds, "sounds"),
        this.loadFonts(filesData.fonts),
        this.loadMaps(filesData.maps),
        this.loadScripts(filesData.scripts),
      ]);
    }
    catch (error) {
      console.error(`Failed to preload files: "${error}"`);
    }
  },

  update(dt) {

  },

  draw(ctx) {

  },



  getFileUrl(category, fileName) {
    return new URL(`${this.folders[category]}/${fileName}`, window.location.href).href;
  },

  loadImages(list = []) {
    return Promise.all(
      list.map((file) => new Promise((resolve, reject) => {
        const img = new Image();
        const key = file.replace(/\.[^/.]+$/, "");

        img.onload = () => {
          this.files.images[key] = img;
          resolve(img);
        };
        img.onerror = () => reject(new Error(`Failed to load image: ${file}`));
        img.src = this.getFileUrl("images", file);
      }))
    );
  },

  loadAudio(list = [], type) {
    
  },

  loadFonts(list = []) {
    
  },

  loadMaps(list = []) {
    
  },

  loadScripts(list = []) {
    
  },
};



export default manager;