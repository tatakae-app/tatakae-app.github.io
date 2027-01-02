// Installer l'app avant de créer un compte (02/01/2027). Sur iPhone, iPad et Mac (Safari), le navigateur et l'app installée
// gardent chacun leurs données : un compte créé dans le navigateur ne se retrouve pas dans l'app. Même chose dans les
// navigateurs intégrés (TikTok, Instagram…), qui ne permettent pas d'installer. On ne bloque jamais : continuer reste possible.
import { native } from './native.js';

const INAPP = /musical_ly|trill|BytedanceWebview|ultralite|TikTok|Instagram|FBAN|FBAV|FB_IAB|Snapchat|Barcelona|Pinterest\/|LinkedInApp|Twitter for|GSA\//i;
// 'app' : déjà installée ; 'none' : ce navigateur ne sait pas installer, on n'en parle pas
export function where({ ua = '', touch = 0, standalone = false } = {}) {
  if (standalone) return { kind: 'app' };
  const ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1); const android = /Android/.test(ua);
  if (INAPP.test(ua) || (android && /; wv\)/.test(ua)) || (/iPhone|iPod|iPad/.test(ua) && !/Safari\//.test(ua))) return { kind: 'inapp', ios };
  if (ios) return { kind: 'ios' };
  if (android) return { kind: 'android' };
  if (/Firefox\//.test(ua)) return { kind: 'none' };
  if (/Chrome\//.test(ua)) return { kind: 'desk' };
  const v = ua.match(/Macintosh.*Version\/(\d+).*Safari\//); return { kind: v && +v[1] >= 17 ? 'mac' : 'none' }; // « Ajouter au Dock » : Safari 17
}
export const here = () => where({ ua: navigator.userAgent, touch: navigator.maxTouchPoints, standalone: native || navigator.standalone === true || !!globalThis.matchMedia?.('(display-mode: standalone)').matches });

// Android et Chrome : le navigateur prévient quand il peut installer lui-même, parfois après l'affichage
let offer = null; let done = false; let tell = () => {};
globalThis.addEventListener?.('beforeinstallprompt', (e) => { e.preventDefault(); offer = e; tell(); });
globalThis.addEventListener?.('appinstalled', () => { offer = null; done = true; tell(); });
export const onInstall = (f) => { tell = f; };
export const canAsk = () => !!offer;
export const installed = () => done;
export async function askInstall() { const e = offer; if (!e) return; offer = null; await e.prompt(); await e.userChoice; tell(); }
