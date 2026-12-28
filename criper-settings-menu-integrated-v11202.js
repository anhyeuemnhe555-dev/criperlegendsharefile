/* Lucian UX/UI Prompt #408 · MIT License (c) 2026 Seokwoooo · https://lucianlabs.dev/uxui-prompt/#408 */
(() => {
  if (customElements.get('criper-settings')) return;
  const controls=()=>({theme:document.getElementById('themeToggle'),language:document.querySelector('.cl-language'),sound:document.querySelector('.cl-sound')});
  const actual=()=>({theme:document.documentElement.dataset.theme==='dark'?'dark':'light',language:document.documentElement.lang==='en'?'en':'vi',sound:controls().sound?.getAttribute('aria-pressed')==='true'});
  const icons = {
    settings:'<g transform="scale(.75)"><path d="M10.2 2h3.6l.6 2.5 1.7.9 2.5-.7 1.8 3.1-1.9 1.8v2l1.9 1.8-1.8 3.1-2.5-.7-1.7.9-.6 2.5h-3.6l-.6-2.5-1.7-.9-2.5.7-1.8-3.1 1.9-1.8v-2L3.6 8l1.8-3.1 2.5.7 1.7-.9z" transform="translate(0 1)"/><circle cx="12" cy="11.5" r="3.1" transform="translate(0 1)"/></g>',
    sun:'<circle cx="9" cy="9" r="3.5"/><path d="M9 1v2m0 12v2M1 9h2m12 0h2M3.4 3.4l1.4 1.4m8.4 8.4 1.4 1.4m-11.2 0 1.4-1.4m8.4-8.4 1.4-1.4"/>',
    moon:'<path d="M15.7 11.2A7 7 0 0 1 6.8 2.3a7 7 0 1 0 8.9 8.9Z"/>',
    globe:'<circle cx="9" cy="9" r="7"/><ellipse cx="9" cy="9" rx="3" ry="7"/><path d="M2 9h14"/>',
    speaker:'<path d="M2 7h3l4-3v10l-4-3H2zM12 6a4 4 0 0 1 0 6m2-8a7 7 0 0 1 0 10"/>',
    mute:'<path d="M2 7h3l4-3v10l-4-3H2zM12 7l4 4m0-4-4 4"/>',
    chevrons:'<path d="m6 4 4 4 4-4m-8 10 4-4 4 4"/>',
  };
  const svg = (name) => `<svg viewBox="0 0 18 18" aria-hidden="true">${icons[name]}</svg>`;
  const words={vi:{title:'Cài đặt',sub:'Cá nhân hóa trải nghiệm',theme:'Giao diện',light:'Sáng',dark:'Tối',lang:'Ngôn ngữ',language:'Tiếng Việt',sound:'Âm thanh',on:'Bật',off:'Tắt',open:'Mở menu cài đặt',close:'Đóng menu cài đặt'},en:{title:'Settings',sub:'Personalize your experience',theme:'Appearance',light:'Light',dark:'Dark',lang:'Language',language:'English',sound:'Sound',on:'On',off:'Off',open:'Open settings menu',close:'Close settings menu'}};
  const navGlyphs=['<path d="M9 2v3m0 8v3M2 9h3m8 0h3"/><circle cx="9" cy="9" r="5"/><circle cx="9" cy="9" r="1.5"/>','<path d="M3 3h12v9H9l-4 3v-3H3z"/><path d="M6 6h6M6 9h4"/>','<path d="M4 2h7l3 3v11H4zM10 2v4h4M7 10h4m-4 3h4"/>','<path d="M2.5 4h13v9H8l-4 3v-3H2.5z"/><path d="M6 9l1.3 1.3L11.2 7"/>','<circle cx="9" cy="6" r="3"/><path d="M3 16v-1c0-3.2 2.7-5 6-5s6 1.8 6 5v1"/>'];
  const navSvg=i=>'<svg viewBox="0 0 18 18" aria-hidden="true">'+navGlyphs[i]+'</svg>';
  const styles=`
  :host{display:inline-block;position:relative;vertical-align:middle;z-index:30;max-width:100%}
  .u408,.u408 *,.u408 *::before,.u408 *::after{box-sizing:border-box}
  .u408{--ux-page:#F4F2EE;--ux-surface:#fff;--ux-surface-2:#F5F3EF;--ux-surface-3:#EAE7E1;--ux-ink:#16151B;--ux-ink-2:#57535F;--ux-ink-3:#777381;--ux-line:rgba(22,21,27,.09);--ux-accent:#6A57F2;--ux-accent-soft:rgba(106,87,242,.12);--ux-mint:#119C72;--ux-shadow:rgba(40,30,80,.14);--ux-shadow-strong:rgba(40,30,80,.30);--ux-ease:cubic-bezier(.2,.8,.2,1);--ux-spring:cubic-bezier(.34,1.45,.64,1);font-family:Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif;letter-spacing:-.01em;color:var(--ux-ink);position:relative;display:block;width:46px;height:46px;-webkit-tap-highlight-color:transparent;color-scheme:light}
  .u408[data-theme=dark]{color-scheme:dark;--ux-page:#07080D;--ux-surface:#13141C;--ux-surface-2:#1A1B25;--ux-surface-3:#252632;--ux-ink:#F4F0E8;--ux-ink-2:rgba(244,240,232,.68);--ux-ink-3:rgba(244,240,232,.53);--ux-line:rgba(255,255,255,.08);--ux-accent:#B7A4FF;--ux-accent-soft:rgba(183,164,255,.15);--ux-mint:#7EE8C0;--ux-shadow:rgba(0,0,0,.45);--ux-shadow-strong:rgba(0,0,0,.72)}
  .u408 button{font:inherit;cursor:pointer;color:inherit}
  .u408 button:focus-visible{outline:2px solid var(--ux-accent);outline-offset:3px}
  .u408-av{display:grid;place-items:center;position:relative;width:46px;height:46px;padding:0;border:1px solid var(--ux-line);border-radius:50%;background:var(--ux-surface);box-shadow:0 2px 9px var(--ux-shadow);transition:box-shadow .3s,transform .45s var(--ux-spring)}
  .u408-av:hover{transform:scale(1.05)}.u408-av:active{transform:scale(.94);transition-duration:.3s,.1s}
  .u408-av[aria-expanded=true]{box-shadow:0 0 0 3px var(--ux-page),0 0 0 5px var(--ux-accent)}
  .u408-av svg{width:22px;height:22px;fill:none;stroke:var(--ux-ink);stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round;transition:transform .55s var(--ux-spring)}
  .u408.is-open .u408-av svg{transform:rotate(45deg)}
  .u408-dot{position:absolute;right:-1px;top:33px;width:11px;height:11px;border-radius:50%;background:var(--ux-mint);box-shadow:0 0 0 2.5px var(--ux-page);pointer-events:none}
  .u408-m{position:absolute;right:0;top:58px;width:278px;max-width:calc(100vw - 24px);padding:6px;border-radius:16px;background:var(--ux-surface);box-shadow:inset 0 0 0 1px var(--ux-line),0 22px 44px -18px var(--ux-shadow-strong),0 4px 12px -6px var(--ux-shadow);transform-origin:calc(100% - 23px) -35px;transform:scale(.16);opacity:0;visibility:hidden;transition:transform .28s var(--ux-ease),opacity .2s,visibility 0s .28s;pointer-events:none}
  .u408-m::before{content:'';position:absolute;right:18px;top:-5px;width:10px;height:10px;border-radius:2px;background:var(--ux-surface);box-shadow:-1px -1px 0 0 var(--ux-line);transform:rotate(45deg)}
  .u408.is-open .u408-m{transform:none;opacity:1;visibility:visible;pointer-events:auto;transition:transform .55s var(--ux-spring),opacity .15s,visibility 0s}
  .u408-m>*{position:relative;opacity:0;transform:translateY(-6px);transition:opacity .15s,transform .35s var(--ux-spring)}
  .u408.is-open .u408-m>*{opacity:1;transform:none;transition-delay:calc(70ms + var(--i)*35ms)}
  .u408-hd{display:flex;flex-direction:column;gap:4px;padding:10px 12px 12px}
  .u408-hd b{font-size:14px;font-weight:680;color:var(--ux-ink)}.u408-hd span{font-size:12px;color:var(--ux-ink-3)}
  .u408-hr{height:1px;margin:3px 6px;background:var(--ux-line)}
  .u408-it{display:flex;align-items:center;gap:10px;width:100%;min-height:44px;padding:0 10px;border:0;border-radius:10px;background:none;font-size:13.5px;font-weight:550;text-align:left;white-space:nowrap}
  .u408-it:hover,.u408-it:focus-visible{background:var(--ux-surface-2);outline:none}.u408-it:focus-visible{box-shadow:inset 0 0 0 1.5px var(--ux-accent)}
  .u408-it svg{width:18px;height:18px;flex:none;fill:none;stroke:var(--ux-ink-2);stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
  .u408-value{margin-left:auto;font-size:11px;color:var(--ux-ink-2);font-weight:500}
  .u408-switch{position:relative;width:32px;height:18px;border-radius:20px;background:var(--ux-surface-3);transition:background .22s var(--ux-ease);flex:none}
  .u408-switch::after{content:'';position:absolute;width:12px;height:12px;border-radius:50%;left:3px;top:3px;background:var(--ux-ink-3);transition:transform .35s var(--ux-spring),background .2s}
  .u408-it[aria-checked=true] .u408-switch{background:var(--ux-accent)}.u408-it[aria-checked=true] .u408-switch::after{transform:translateX(14px);background:white}
  .u408-nav-label{font-size:11px;letter-spacing:.055em;color:var(--ux-ink-3);font-weight:650;padding:8px 12px 4px}
  .u408-navs{display:grid;grid-template-columns:1fr 1fr;gap:3px;padding:3px 5px 5px}
  .u408-nav{display:flex;align-items:center;min-height:39px;padding:7px 8px;border:0;border-radius:8px;background:var(--ux-surface-2);text-decoration:none;color:var(--ux-ink);font-size:11.5px;font-weight:600;white-space:normal;text-align:left;line-height:1.15}
  .u408-nav:hover,.u408-nav:focus-visible{outline:1px solid var(--ux-accent);background:var(--ux-accent-soft)}
  .u408-m{max-height:min(78dvh,440px);overflow-y:auto;overscroll-behavior:contain}
  @media(max-width:650px){.u408,.u408-av{width:42px;height:42px}.u408-dot{top:29px}.u408-m{top:54px}}
  .u408-it .u408-lang-code{font-size:10px;font-weight:700;border:1px solid var(--ux-line);padding:3px 5px;border-radius:5px;color:var(--ux-ink-2)}
  @media(prefers-reduced-motion:reduce){.u408,.u408 *,.u408 *::before,.u408 *::after{animation-duration:.001ms!important;transition-duration:.001ms!important;transition-delay:0ms!important;scroll-behavior:auto!important}}

  /* V11.20.5 — restrained, tactile crystal glass; no droplet animation. */
  .u408{--ux-accent:#1379d4;--ux-accent-soft:#449df122;--ux-mint:#20ac93;--cl-menu-glass:#f5faffed;--cl-menu-ink:#18364f;--cl-menu-edge:#d2e8fb;--cl-menu-rim:#ffffffdb;--cl-menu-shadow:#244d733a;--cl-menu-card:#ffffff92;--cl-menu-card2:#dbeaff91;--cl-menu-sheen:#fefeffdd;user-select:none;-webkit-user-select:none;perspective:950px}
  .u408[data-theme=dark]{--ux-accent:#82bfff;--ux-accent-soft:#6fafff28;--cl-menu-glass:#101d2ceb;--cl-menu-ink:#eff8ff;--cl-menu-edge:#54739086;--cl-menu-rim:#e2f3ff4a;--cl-menu-shadow:#000a;--cl-menu-card:#2f455a85;--cl-menu-card2:#152638ab;--cl-menu-sheen:#c4e7ff26}
  .u408-av{border:1px solid var(--cl-menu-edge);background:linear-gradient(145deg,var(--cl-menu-sheen),var(--cl-menu-card2));box-shadow:inset 0 1px 1px var(--cl-menu-rim),inset 0 -3px 5px #375a7620,0 4px 12px var(--cl-menu-shadow);transform-style:preserve-3d}
  .u408-av[aria-expanded=true]{box-shadow:inset 0 1px 2px var(--cl-menu-rim),0 0 0 2px var(--ux-accent-soft),0 5px 14px var(--cl-menu-shadow)}
  .u408-m{width:318px;max-width:calc(100vw - 24px);padding:12px;border-radius:24px;color:var(--cl-menu-ink);border:1px solid var(--cl-menu-edge);background:linear-gradient(136deg,var(--cl-menu-sheen) 0%,transparent 41%),var(--cl-menu-glass);backdrop-filter:blur(24px) saturate(145%);-webkit-backdrop-filter:blur(24px) saturate(145%);box-shadow:inset 0 1.5px 1px var(--cl-menu-rim),inset 0 -5px 12px #466e9420,0 20px 55px -13px var(--cl-menu-shadow),0 4px 13px -4px var(--cl-menu-shadow);max-height:min(78dvh,580px);transform-style:preserve-3d;scrollbar-width:thin;user-select:none;-webkit-user-select:none}
  .u408-m::before{display:none}
  .u408.is-open .u408-m{transform:none;transition:transform .55s var(--ux-spring),opacity .15s,visibility 0s}
  .u408-hd{padding:7px 9px 13px;gap:4px}.u408-hd b{font-size:18px;font-weight:800;letter-spacing:-.55px;color:var(--cl-menu-ink)}.u408-hd span{font-size:11.5px;color:var(--ux-ink-2)}
  .u408-hr{margin:7px 5px;background:linear-gradient(90deg,transparent,var(--cl-menu-edge),transparent)}
  .u408-it{min-height:56px;margin:6px 0;padding:7px 9px;gap:9px;border:1px solid var(--cl-menu-edge);border-radius:17px;background:linear-gradient(150deg,var(--cl-menu-card),var(--cl-menu-card2));box-shadow:inset 0 1px 1px var(--cl-menu-rim),inset 0 -3px 6px #2e557515,0 3px 7px var(--cl-menu-shadow);transform-style:preserve-3d;transition:transform .23s var(--ux-spring),box-shadow .19s,background .19s;color:var(--cl-menu-ink);font-size:13px;font-weight:720}
  .u408-it .u408-icon{width:34px;height:34px;display:grid;place-items:center;flex:none;border-radius:12px;border:1px solid #5c9cce47;background:linear-gradient(145deg,#e1f4ff60,#6caffd30);box-shadow:inset 0 1px 1px var(--cl-menu-rim),0 2px 4px #2265a721}
  .u408-it[data-key=theme] .u408-icon{background:linear-gradient(145deg,#fff0c47c,#edc45743);border-color:#e7bf5e70}.u408-it[data-key=sound] .u408-icon{background:linear-gradient(145deg,#c5f0df65,#34a58932);border-color:#48ba9e55}
  .u408-it .u408-icon svg{stroke:var(--cl-menu-ink);width:18px;height:18px}
  .u408-it[aria-checked=true] .u408-switch{background:linear-gradient(145deg,#9bd9ff,#0c72cc);border-color:#1262b2}
  .u408-switch{height:20px;width:35px;border:1px solid var(--cl-menu-edge);background:linear-gradient(145deg,#71849c42,#456b8e2f);box-shadow:inset 0 2px 4px #18344b37}
  .u408-switch::after{width:14px;height:14px;left:2px;top:2px;background:linear-gradient(#fff,#cbdbe7);box-shadow:0 1px 3px #1234}.u408-it[aria-checked=true] .u408-switch::after{transform:translateX(15px)}
  .u408-it .u408-value{font-size:11px;color:var(--ux-ink-2);font-weight:600}.u408-lang-code{background:var(--cl-menu-sheen);border-radius:7px!important;font-size:9px!important}
  .u408-nav-label{padding:6px 5px 7px;font-size:10px;letter-spacing:.12em}
  .u408-navs{padding:0;gap:7px;grid-template-columns:1fr 1fr}
  .u408-nav{position:relative;display:flex;align-items:center;min-height:56px;gap:7px;padding:8px 9px;border:1px solid var(--cl-menu-edge);border-radius:16px;background:linear-gradient(145deg,var(--cl-menu-card),var(--cl-menu-card2));box-shadow:inset 0 1px 1px var(--cl-menu-rim),0 3px 7px var(--cl-menu-shadow);font-size:11.5px;font-weight:730;line-height:1.2;color:var(--cl-menu-ink);transform-style:preserve-3d;transition:transform .25s var(--ux-spring),box-shadow .2s,background .2s}
  .u408-nav:last-child{grid-column:1/-1;min-height:47px}.u408-nav-icon{display:grid;place-items:center;width:29px;height:29px;border-radius:10px;border:1px solid var(--cl-menu-edge);background:linear-gradient(145deg,#deefff7a,#80b4ed30);flex:none;color:var(--cl-menu-ink)}
  .u408-nav-icon svg{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}.u408-nav-arrow{margin-left:auto;opacity:.55;font-size:12px}
  .u408-nav:nth-child(2) .u408-nav-icon{background:linear-gradient(145deg,#e3dcff8a,#b59dff32)}.u408-nav:nth-child(3) .u408-nav-icon{background:linear-gradient(145deg,#cceaff99,#84b7ed35)}.u408-nav:nth-child(4) .u408-nav-icon{background:linear-gradient(145deg,#c5f5e17a,#69d3b52f)}.u408-nav:last-child .u408-nav-icon{background:linear-gradient(145deg,#ffe1b67a,#dfaa5c2f)}
  @media(hover:hover) and (pointer:fine){.u408-it:hover,.u408-nav:hover{transform:translateY(-2px) rotateX(5deg);background:linear-gradient(145deg,var(--cl-menu-sheen),var(--cl-menu-card2));box-shadow:inset 0 1px 1px var(--cl-menu-rim),0 7px 13px var(--cl-menu-shadow)}.u408-av:hover{transform:translateY(-2px) rotateX(9deg) scale(1.035)}}
  .u408-it:active,.u408-nav:active{transform:translateY(2px) scale(.975);box-shadow:inset 0 2px 6px var(--cl-menu-shadow)}
  @media(hover:hover) and (pointer:fine){.u408-it:hover,.u408-nav:hover{border-color:var(--ux-accent);box-shadow:inset 0 1px 2px var(--cl-menu-rim),0 0 18px var(--ux-accent-soft),0 7px 13px var(--cl-menu-shadow);color:var(--cl-menu-ink)}.u408-it:hover .u408-icon,.u408-nav:hover .u408-nav-icon{box-shadow:inset 0 1px 1px var(--cl-menu-rim),0 0 10px var(--ux-accent-soft)}}
  @media(max-width:650px){.u408-m{padding:10px;border-radius:20px}.u408-it{min-height:51px}.u408-nav{min-height:48px}.u408.is-open .u408-m{transform:none}}
  @media(prefers-reduced-motion:reduce){.u408.is-open .u408-m,.u408-it,.u408-nav,.u408-av{transform:none!important}}

  .u408{perspective:none}
  .u408-m{transform-style:flat;border-radius:20px;background:var(--cl-menu-glass);box-shadow:inset 0 1px 0 var(--cl-menu-rim),0 12px 30px -10px var(--cl-menu-shadow);border-color:var(--cl-menu-edge)}
  .u408-it,.u408-nav{border-radius:14px;background:linear-gradient(155deg,var(--cl-menu-card),var(--cl-menu-card2));box-shadow:inset 0 1px 0 var(--cl-menu-rim),0 1px 3px #16334715;transform-style:flat}
  .u408-it .u408-icon,.u408-nav-icon{box-shadow:inset 0 1px 0 var(--cl-menu-rim);border-radius:10px}
  .u408-it:hover,.u408-nav:hover{transform:translateY(-1px);box-shadow:inset 0 1px 0 var(--cl-menu-rim),0 0 10px var(--ux-accent-soft)}
  .u408-av{transform-style:flat}.u408-av:hover{transform:translateY(-1px) scale(1.03)}

  /* One surface, no nested cards. Native-style rows with just subtle separators. */
  .u408-m{padding:10px 12px;border-radius:20px;backdrop-filter:blur(22px) saturate(125%);-webkit-backdrop-filter:blur(22px) saturate(125%)}
  .u408-it,.u408-nav{background:transparent;border:0;border-radius:9px;box-shadow:none;min-height:43px;margin:0;padding:8px 9px;transform:none}
  .u408-it+.u408-it{border-top:1px solid var(--ux-line)}
  .u408-it .u408-icon,.u408-nav-icon,.u408-it[data-key=theme] .u408-icon,.u408-it[data-key=sound] .u408-icon,.u408-nav:nth-child(n) .u408-nav-icon{width:23px;height:23px;border:0;background:none;box-shadow:none;border-radius:0;color:var(--cl-menu-ink)}
  .u408-it .u408-icon svg,.u408-nav-icon svg{width:17px;height:17px;stroke:currentColor}
  .u408-it:hover,.u408-nav:hover,.u408-it:focus-visible,.u408-nav:focus-visible{background:var(--ux-accent-soft);box-shadow:none;transform:none;outline:none}
  .u408-it:hover .u408-icon,.u408-nav:hover .u408-nav-icon{box-shadow:none;color:var(--ux-accent)}
  .u408-it:active,.u408-nav:active{transform:scale(.98);box-shadow:none}
  .u408-navs{display:flex;flex-direction:column;gap:0;padding:0}
  .u408-nav{min-height:41px;font-size:12.5px;font-weight:600;gap:10px}
  .u408-nav:last-child{min-height:41px}
  .u408-nav+.u408-nav{border-top:1px solid var(--ux-line)}
  .u408-nav-arrow{font-size:12px;opacity:.45}
  .u408-nav-label{padding:8px 9px 5px;font-size:10px;letter-spacing:.08em}
  .u408-hd{padding:6px 9px 12px}
  `;
  const navRoutes=['#clIconShowcase','#feedback','#page-file','#page-zalo','#page-contact'];
  const navLabels={vi:['Hỗ Trợ Kéo Tâm','Feedback','File miễn phí','Box Zalo','Liên hệ Admin'],en:['Aim settings','Feedback','Free files','Zalo group','Contact admin']};
  class CriperSettings extends HTMLElement {
    constructor(){super();this.attachShadow({mode:'open'});this.settings=actual();this.outside=(e)=>{if(!e.composedPath().includes(this))this.close(false)};}
    connectedCallback(){this.shadowRoot.innerHTML=`<style>${styles}</style><div class="u408"><button class="u408-av" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="u408-menu">${svg('settings')}</button><span class="u408-dot" aria-hidden="true"></span><div class="u408-m" id="u408-menu" role="menu" aria-hidden="true" inert><div class="u408-hd" style="--i:0"><b></b><span></span></div><div class="u408-hr" style="--i:1" role="separator"></div><button class="u408-it" data-key="theme" role="menuitemcheckbox" tabindex="-1" style="--i:2"><span class="u408-icon"></span><span class="u408-label"></span><span class="u408-value"></span><span class="u408-switch" aria-hidden="true"></span></button><button class="u408-it" data-key="language" role="menuitem" tabindex="-1" style="--i:3"><span class="u408-icon"></span><span class="u408-label"></span><span class="u408-value"></span><span class="u408-lang-code" aria-hidden="true"></span></button><button class="u408-it" data-key="sound" role="menuitemcheckbox" tabindex="-1" style="--i:4"><span class="u408-icon"></span><span class="u408-label"></span><span class="u408-value"></span><span class="u408-switch" aria-hidden="true"></span></button><div class="u408-hr" style="--i:5" role="separator"></div><div class="u408-nav-label" style="--i:6"></div><div class="u408-navs" style="--i:7"><a class="u408-nav" role="menuitem" tabindex="-1" data-route="#clIconShowcase" href="#clIconShowcase"></a><a class="u408-nav" role="menuitem" tabindex="-1" data-route="#feedback" href="#feedback"></a><a class="u408-nav" role="menuitem" tabindex="-1" data-route="#page-file" href="#page-file"></a><a class="u408-nav" role="menuitem" tabindex="-1" data-route="#page-zalo" href="#page-zalo"></a><a class="u408-nav" role="menuitem" tabindex="-1" data-route="#page-contact" href="#page-contact"></a></div></div></div>`;
      this.root=this.shadowRoot.querySelector('.u408');this.av=this.shadowRoot.querySelector('.u408-av');this.menu=this.shadowRoot.querySelector('.u408-m');this.settingsItems=[...this.shadowRoot.querySelectorAll('.u408-it')];this.navs=[...this.shadowRoot.querySelectorAll('.u408-nav')];this.items=[...this.settingsItems,...this.navs];this.opened=false;
      this.av.addEventListener('click',()=>this.opened?this.close(false):this.open(0));
      this.root.addEventListener('dragstart',e=>e.preventDefault());

      this.av.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();this.open(e.key==='ArrowDown'?0:this.items.length-1)}else if(e.key==='Escape'){this.close(false)}});
      this.menu.addEventListener('keydown',e=>{const i=this.items.indexOf(this.shadowRoot.activeElement);let n;if(e.key==='ArrowDown')n=(i+1)%this.items.length;else if(e.key==='ArrowUp')n=(i-1+this.items.length)%this.items.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=this.items.length-1;else if(e.key==='Escape'){e.preventDefault();this.close(true);return}else if(e.key==='Tab'){this.close(true);return}else return;e.preventDefault();this.items[n].focus()});
      this.settingsItems.forEach(it=>it.addEventListener('click',()=>{const k=it.dataset.key;const live=controls()[k];if(live&&!live.disabled)live.click();this.sync();it.focus({preventScroll:true})}));
      this.navs.forEach((it,i)=>it.addEventListener('click',e=>{e.preventDefault();const link=document.querySelector('.cl-top-menu[data-legacy-settings-menu] a[href="'+navRoutes[i]+'"]');if(link)link.click();else location.hash=navRoutes[i];this.close(true)}));
      this.sync=()=>{this.settings=actual();this.render()};
      this.liveObserver=new MutationObserver(this.sync);this.liveObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-theme','lang']});const sound=controls().sound;if(sound)this.liveObserver.observe(sound,{attributes:true,attributeFilter:['aria-pressed']});
      document.addEventListener('pointerdown',this.outside,true);this.sync();
    }
    disconnectedCallback(){document.removeEventListener('pointerdown',this.outside,true);this.liveObserver?.disconnect()}
    open(i){this.opened=true;this.root.classList.add('is-open');this.menu.inert=false;this.menu.setAttribute('aria-hidden','false');this.av.setAttribute('aria-expanded','true');this.render();if(i!=null)this.items[i].focus({preventScroll:true})}
    close(back){if(!this.opened)return;this.opened=false;this.root.classList.remove('is-open');this.av.setAttribute('aria-expanded','false');if(back||this.menu.contains(this.shadowRoot.activeElement))this.av.focus({preventScroll:true});this.menu.inert=true;this.menu.setAttribute('aria-hidden','true');this.render()}
    render(){const s=this.settings,w=words[s.language];this.root.dataset.theme=s.theme;this.root.lang=s.language;this.av.setAttribute('aria-label',this.opened?w.close:w.open);this.menu.setAttribute('aria-label',w.title);this.shadowRoot.querySelector('.u408-hd b').textContent=w.title;this.shadowRoot.querySelector('.u408-hd span').textContent=w.sub;const data={theme:[s.theme==='dark'?'moon':'sun',w.theme,s.theme==='dark'?w.dark:w.light,s.theme==='dark'],language:['globe',w.lang,w.language,null],sound:[s.sound?'speaker':'mute',w.sound,s.sound?w.on:w.off,s.sound]};this.shadowRoot.querySelector('.u408-nav-label').textContent=s.language==='en'?'NAVIGATION':'ĐIỀU HƯỚNG';this.navs.forEach((it,i)=>{it.innerHTML='<span class="u408-nav-icon">'+navSvg(i)+'</span><span>'+navLabels[s.language][i]+'</span><span class="u408-nav-arrow" aria-hidden="true">↗</span>'});for(const it of this.settingsItems){const [icon,label,value,checked]=data[it.dataset.key];it.querySelector('.u408-icon').innerHTML=svg(icon);it.querySelector('.u408-label').textContent=label;it.querySelector('.u408-value').textContent=value;it.setAttribute('aria-label',label+': '+value);if(checked!==null)it.setAttribute('aria-checked',String(checked));else it.querySelector('.u408-lang-code').textContent=s.language.toUpperCase()}}
    publish(changed){this.dispatchEvent(new CustomEvent('criper-settings-change',{detail:{...this.settings,changed},bubbles:true,composed:true}));}
    get value(){return {...this.settings}}
  }
  customElements.define('criper-settings',CriperSettings);
})();
