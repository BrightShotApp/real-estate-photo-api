// src/index.ts
var providers = {
  brightshot: {
    baseUrl: "https://api.bright-shot.com/api/v1",
    mapEndpoint: (endpoint) => {
      const mapping = {
        "/enhance": "/enhance",
        "/empty_room": "/empty-room",
        "/furnish": "/stage",
        "/renovation": "/restyle",
        "/sky_blue": "/clear-sky",
        "/edit_via_prompt": "/edit",
        "/remove_object": "/inpaint",
        "/blur": "/blur",
        "/create_video": "/video"
      };
      return mapping[endpoint] || endpoint;
    },
    mapParams: (endpoint, params) => {
      const { apiKey, imageUrl, ...rest } = params;
      const mapped = {
        image_url: imageUrl,
        ...rest
      };
      if ("roomType" in rest) mapped.room_type = rest.roomType;
      if ("objectsToBlur" in rest) mapped.objects = rest.objectsToBlur.split(",").map((s) => s.trim());
      if ("maskUrl" in rest) mapped.mask_url = rest.maskUrl;
      delete mapped.roomType;
      delete mapped.objectsToBlur;
      delete mapped.maskUrl;
      return mapped;
    }
  },
  pedra: {
    baseUrl: "https://app.pedra.ai/api",
    mapEndpoint: (endpoint) => endpoint,
    mapParams: (_endpoint, params) => params
  }
};
var RealEstatePhotoAPI = class {
  constructor(apiKey, provider = "brightshot") {
    this.apiKey = apiKey;
    this.provider = provider;
    this.config = providers[provider];
  }
  async request(endpoint, params) {
    const url = this.config.baseUrl + this.config.mapEndpoint(endpoint);
    const body = this.provider === "brightshot" ? this.config.mapParams(endpoint, params) : params;
    const headers = {
      "Content-Type": "application/json"
    };
    if (this.provider === "brightshot") {
      headers["Authorization"] = `Bearer ${this.apiKey}`;
    }
    const response = await fetch(url, {
      method: "POST",
      headers,
      body: JSON.stringify(this.provider === "pedra" ? { ...body, apiKey: this.apiKey } : body)
    });
    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: "Unknown error" }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }
    return response.json();
  }
  /**
   * Enhances the quality, color, light and resolution of an image
   */
  async enhance(params) {
    return this.request("/enhance", params);
  }
  /**
   * Removes furniture and clutter from the room
   */
  async empty_room(params) {
    return this.request("/empty_room", params);
  }
  /**
   * Virtual staging - adds furniture to empty rooms
   */
  async furnish(params) {
    return this.request("/furnish", params);
  }
  /**
   * Renovates and restyles a room
   */
  async renovation(params) {
    return this.request("/renovation", params);
  }
  /**
   * Enhances the sky in exterior images, making it appear blue and vibrant
   */
  async sky_blue(params) {
    return this.request("/sky_blue", params);
  }
  /**
   * Edit image using natural language prompt
   */
  async edit_via_prompt(params) {
    return this.request("/edit_via_prompt", params);
  }
  /**
   * Removes objects from image using a mask
   */
  async remove_object(params) {
    return this.request("/remove_object", params);
  }
  /**
   * Blurs specified objects in the image for privacy
   */
  async blur(params) {
    return this.request("/blur", params);
  }
  /**
   * Creates a video from multiple images
   */
  async create_video(params) {
    return this.request("/create_video", params);
  }
};
var index_default = RealEstatePhotoAPI;
function createClient(apiKey, provider = "brightshot") {
  return new RealEstatePhotoAPI(apiKey, provider);
}
export {
  RealEstatePhotoAPI,
  createClient,
  index_default as default
};
