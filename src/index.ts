/**
 * Universal Real Estate Photo API
 * Compatible with multiple providers - just change your API key
 */

export interface EnhanceParams {
  apiKey: string;
  imageUrl: string;
}

export interface EmptyRoomParams {
  apiKey: string;
  imageUrl: string;
}

export interface FurnishParams {
  apiKey: string;
  imageUrl: string;
  roomType: string;
  style: string;
  creativity?: 'Medium' | 'High';
}

export interface RenovationParams {
  apiKey: string;
  imageUrl: string;
  roomType: string;
  style: string;
  creativity?: 'Medium' | 'High';
  furnish?: boolean;
}

export interface BlueSkyParams {
  apiKey: string;
  imageUrl: string;
}

export interface EditViaPromptParams {
  apiKey: string;
  imageUrl: string;
  prompt: string;
}

export interface RemoveObjectParams {
  apiKey: string;
  imageUrl: string;
  maskUrl: string;
}

export interface BlurParams {
  apiKey: string;
  imageUrl: string;
  objectsToBlur: string;
}

export interface VideoImage {
  imageUrl: string;
  effect?: 'zoom-in' | 'zoom-out' | 'transition';
  subtitle?: string;
  title?: string;
  watermark?: string;
  characteristics?: Array<{ label: string; value: string }>;
}

export interface CreateVideoParams {
  apiKey: string;
  images: VideoImage[];
  isVertical?: boolean;
  propertyCharacteristics?: Array<{ label: string; value: string }>;
  music?: { enabled: boolean; track?: 'calm' | 'uplifting' | 'corporate' | 'piano' };
  voice?: { enabled: boolean; audioUrl?: string };
  branding?: { watermark?: string; position?: string };
  endingTitle?: string;
  endingSubtitle?: string;
}

export interface ApiResponse {
  success: boolean;
  imageUrl?: string;
  error?: string;
}

export interface VideoResponse {
  videoId: string;
  status: string;
  videoUrl?: string;
  statusCheckUrl: string;
}

// Provider configuration
type Provider = 'brightshot' | 'pedra';

interface ProviderConfig {
  baseUrl: string;
  mapEndpoint: (endpoint: string) => string;
  mapParams: (endpoint: string, params: Record<string, unknown>) => Record<string, unknown>;
}

const providers: Record<Provider, ProviderConfig> = {
  brightshot: {
    baseUrl: 'https://api.bright-shot.com/api/v1',
    mapEndpoint: (endpoint: string) => {
      const mapping: Record<string, string> = {
        '/enhance': '/enhance',
        '/empty_room': '/empty-room',
        '/furnish': '/stage',
        '/renovation': '/restyle',
        '/sky_blue': '/clear-sky',
        '/edit_via_prompt': '/edit',
        '/remove_object': '/inpaint',
        '/blur': '/blur',
        '/create_video': '/video',
      };
      return mapping[endpoint] || endpoint;
    },
    mapParams: (endpoint: string, params: Record<string, unknown>) => {
      const { apiKey, imageUrl, ...rest } = params;
      const mapped: Record<string, unknown> = {
        image_url: imageUrl,
        ...rest,
      };

      // Map specific parameters
      if ('roomType' in rest) mapped.room_type = rest.roomType;
      if ('objectsToBlur' in rest) mapped.objects = (rest.objectsToBlur as string).split(',').map(s => s.trim());
      if ('maskUrl' in rest) mapped.mask_url = rest.maskUrl;

      delete mapped.roomType;
      delete mapped.objectsToBlur;
      delete mapped.maskUrl;

      return mapped;
    },
  },
  pedra: {
    baseUrl: 'https://app.pedra.ai/api',
    mapEndpoint: (endpoint: string) => endpoint,
    mapParams: (_endpoint: string, params: Record<string, unknown>) => params,
  },
};

export class RealEstatePhotoAPI {
  private apiKey: string;
  private provider: Provider;
  private config: ProviderConfig;

  constructor(apiKey: string, provider: Provider = 'brightshot') {
    this.apiKey = apiKey;
    this.provider = provider;
    this.config = providers[provider];
  }

  private async request<T>(endpoint: string, params: Record<string, unknown>): Promise<T> {
    const url = this.config.baseUrl + this.config.mapEndpoint(endpoint);
    const body = this.provider === 'brightshot'
      ? this.config.mapParams(endpoint, params)
      : params;

    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    if (this.provider === 'brightshot') {
      headers['Authorization'] = `Bearer ${this.apiKey}`;
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(this.provider === 'pedra' ? { ...body, apiKey: this.apiKey } : body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(error.error || `HTTP ${response.status}`);
    }

    return response.json();
  }

  /**
   * Enhances the quality, color, light and resolution of an image
   */
  async enhance(params: Omit<EnhanceParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/enhance', params);
  }

  /**
   * Removes furniture and clutter from the room
   */
  async empty_room(params: Omit<EmptyRoomParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/empty_room', params);
  }

  /**
   * Virtual staging - adds furniture to empty rooms
   */
  async furnish(params: Omit<FurnishParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/furnish', params);
  }

  /**
   * Renovates and restyles a room
   */
  async renovation(params: Omit<RenovationParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/renovation', params);
  }

  /**
   * Enhances the sky in exterior images, making it appear blue and vibrant
   */
  async sky_blue(params: Omit<BlueSkyParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/sky_blue', params);
  }

  /**
   * Edit image using natural language prompt
   */
  async edit_via_prompt(params: Omit<EditViaPromptParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/edit_via_prompt', params);
  }

  /**
   * Removes objects from image using a mask
   */
  async remove_object(params: Omit<RemoveObjectParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/remove_object', params);
  }

  /**
   * Blurs specified objects in the image for privacy
   */
  async blur(params: Omit<BlurParams, 'apiKey'>): Promise<ApiResponse> {
    return this.request('/blur', params);
  }

  /**
   * Creates a video from multiple images
   */
  async create_video(params: Omit<CreateVideoParams, 'apiKey'>): Promise<VideoResponse> {
    return this.request('/create_video', params);
  }
}

// Default export for easy migration
export default RealEstatePhotoAPI;

// Factory function matching common patterns
export function createClient(apiKey: string, provider: Provider = 'brightshot') {
  return new RealEstatePhotoAPI(apiKey, provider);
}
