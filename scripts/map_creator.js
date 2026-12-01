const map_creator = {
  map: {
    path: "",
    data: {
      name: "",
      version: "",
      release_date: "",
      release_time: "",
      objects: [],
    },
    objectTypes: ["rectangle", "images"],
  },



  getScriptName() {return "map_creator";},



  init(mapPath) {
    if (typeof mapPath !== "string" || mapPath.trim() === "") throw new Error("Wrong map path");

    this.map.path = mapPath;

    this.createMap();
  },

  update(dt) {

  },

  draw(ctx) {
    const data = this.map.data;

    for (let i = 0; i < data.objects.length; i++) {
      const element = array[i];
      
      switch (element.type) {
        case "rectangle":
          ctx.rect(element.position.x, element.position.y, element.size.x, element.size.y);
          break;
        
        case "image":
          const image = null;
          ctx.drawImage(image, element.position.x, element.position.y);
          break;
      }
    }
  },



  async createMap() {
    const mapPath = this.map.path;

    try {
      const response = await fetch(mapPath);
      
      if (!response.ok) throw new Error(`Could not load map at path "${mapPath}"`);
      
      const data = await response.json();
      
      if (!data || typeof data !== "object") throw new Error(`Could not get data from map at path "${mapPath}". It's empty or invalid`);

      Object.assign(this.map.data, data);
    }
    catch (error) {
      console.error(`Could not create map at path "${mapPath}": "${error}"`);
      return;
    }

    const mapData = this.map.data;

    console.log(mapData);

    for (let i = 0; i < mapData.objects.length; i++) {
      const element = mapData.objects[i];

      if (!this.objectTypes.includes(element.type)) throw new Error("Unknown object type");
    }
  },
};



export default map_creator;