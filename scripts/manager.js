const manager = {
  assets: {
    path: "../assets/assets.json",
    images: {},
    audio: {
      music: {},
      sounds: {},
    },
    fonts: {},
    scripts: {},
  },

  

  async init() {
    const assetsPath = this.assets.path;
    const assetsData = {};

    try {
      const response = await fetch(assetsPath);

      if (!response.ok) throw new Error("Could not load assets");
      
      const data = await response.json();
      
      if (!data || typeof data !== "object") throw new Error("Could not get data from assets");

      Object.assign(assetsData, data);
    }
    catch (error) {
      console.error(`Could not load assets: ${error}`);
      return;
    }
  },

  update(dt) {

  },

  draw(ctx) {

  },
};



export default manager;