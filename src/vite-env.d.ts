/// <reference types="vite/client" />

declare module 'virtual:autospeedz-assets' {
  export interface AutoSpeedzAssetManifest {
    hasCustomBmwModel: boolean;
    hasEngineStartAudio: boolean;
    hasDriftAudio: boolean;
    hasRevAudio: boolean;
    hasFallbackVideo: boolean;
  }
  export const ASSET_MANIFEST: AutoSpeedzAssetManifest;
}
