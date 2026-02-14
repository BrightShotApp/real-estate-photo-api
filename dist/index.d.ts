/**
 * Universal Real Estate Photo API
 * Compatible with multiple providers - just change your API key
 */
interface EnhanceParams {
    apiKey: string;
    imageUrl: string;
}
interface EmptyRoomParams {
    apiKey: string;
    imageUrl: string;
}
interface FurnishParams {
    apiKey: string;
    imageUrl: string;
    roomType: string;
    style: string;
    creativity?: 'Medium' | 'High';
}
interface RenovationParams {
    apiKey: string;
    imageUrl: string;
    roomType: string;
    style: string;
    creativity?: 'Medium' | 'High';
    furnish?: boolean;
}
interface BlueSkyParams {
    apiKey: string;
    imageUrl: string;
}
interface EditViaPromptParams {
    apiKey: string;
    imageUrl: string;
    prompt: string;
}
interface RemoveObjectParams {
    apiKey: string;
    imageUrl: string;
    maskUrl: string;
}
interface BlurParams {
    apiKey: string;
    imageUrl: string;
    objectsToBlur: string;
}
interface VideoImage {
    imageUrl: string;
    effect?: 'zoom-in' | 'zoom-out' | 'transition';
    subtitle?: string;
    title?: string;
    watermark?: string;
    characteristics?: Array<{
        label: string;
        value: string;
    }>;
}
interface CreateVideoParams {
    apiKey: string;
    images: VideoImage[];
    isVertical?: boolean;
    propertyCharacteristics?: Array<{
        label: string;
        value: string;
    }>;
    music?: {
        enabled: boolean;
        track?: 'calm' | 'uplifting' | 'corporate' | 'piano';
    };
    voice?: {
        enabled: boolean;
        audioUrl?: string;
    };
    branding?: {
        watermark?: string;
        position?: string;
    };
    endingTitle?: string;
    endingSubtitle?: string;
}
interface ApiResponse {
    success: boolean;
    imageUrl?: string;
    error?: string;
}
interface VideoResponse {
    videoId: string;
    status: string;
    videoUrl?: string;
    statusCheckUrl: string;
}
type Provider = 'brightshot' | 'pedra';
declare class RealEstatePhotoAPI {
    private apiKey;
    private provider;
    private config;
    constructor(apiKey: string, provider?: Provider);
    private request;
    /**
     * Enhances the quality, color, light and resolution of an image
     */
    enhance(params: Omit<EnhanceParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Removes furniture and clutter from the room
     */
    empty_room(params: Omit<EmptyRoomParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Virtual staging - adds furniture to empty rooms
     */
    furnish(params: Omit<FurnishParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Renovates and restyles a room
     */
    renovation(params: Omit<RenovationParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Enhances the sky in exterior images, making it appear blue and vibrant
     */
    sky_blue(params: Omit<BlueSkyParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Edit image using natural language prompt
     */
    edit_via_prompt(params: Omit<EditViaPromptParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Removes objects from image using a mask
     */
    remove_object(params: Omit<RemoveObjectParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Blurs specified objects in the image for privacy
     */
    blur(params: Omit<BlurParams, 'apiKey'>): Promise<ApiResponse>;
    /**
     * Creates a video from multiple images
     */
    create_video(params: Omit<CreateVideoParams, 'apiKey'>): Promise<VideoResponse>;
}

declare function createClient(apiKey: string, provider?: Provider): RealEstatePhotoAPI;

export { type ApiResponse, type BlueSkyParams, type BlurParams, type CreateVideoParams, type EditViaPromptParams, type EmptyRoomParams, type EnhanceParams, type FurnishParams, RealEstatePhotoAPI, type RemoveObjectParams, type RenovationParams, type VideoImage, type VideoResponse, createClient, RealEstatePhotoAPI as default };
