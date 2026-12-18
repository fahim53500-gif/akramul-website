export type PictureMode = 'hd-clear' | 'cinema' | 'vivid' | 'sports';

export interface CountryInfo {
  code: string;
  name: string;
  nativeName: string;
  region: string;
  flag: string;
}

export interface Channel {
  id: string;
  number: string;
  name: string;
  countryCode: string;
  countryName: string;
  category: string;
  streamUrl: string;
  quality: 'HD+ CLEAR' | '4K UHD+';
  description: string;
  isTributeChannel?: boolean;
  logo?: string;
}

export type RemoteAction =
  | 'POWER'
  | 'MUTE'
  | 'UP'
  | 'DOWN'
  | 'LEFT'
  | 'RIGHT'
  | 'OK'
  | 'CH_UP'
  | 'CH_DOWN'
  | 'VOL_UP'
  | 'VOL_DOWN'
  | 'GUIDE'
  | 'COUNTRY'
  | 'HOME'
  | 'FAV'
  | 'PICTURE'
  | 'FULLSCREEN'
  | 'DOWNLOAD';
