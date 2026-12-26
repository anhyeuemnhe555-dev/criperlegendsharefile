const html=document.documentElement;
let saved='light';
try{if(localStorage.getItem('cl-theme')==='dark')saved='dark';}catch{}
html.setAttribute('data-theme',saved);
const themeToggle=document.getElementById('themeToggle');
if(themeToggle){
  const applyTheme=n=>{
    html.setAttribute('data-theme',n);
    try{localStorage.setItem('cl-theme',n)}catch(e){}
    themeToggle.setAttribute('aria-checked',n==='light'?'true':'false');
    themeToggle.setAttribute('title',n==='dark'?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');
    const m=document.querySelector('meta[name="theme-color"]');
    if(m)m.setAttribute('content',n==='dark'?'#0a1626':'#fcfdff');
  };
  themeToggle.setAttribute('role','switch');
  applyTheme(saved);
  themeToggle.addEventListener('click',()=>{
    const next=html.getAttribute('data-theme')==='dark'?'light':'dark';
    const calm=html.classList.contains('cl-v10')||html.classList.contains('perf-lite')||matchMedia('(prefers-reduced-motion:reduce)').matches;
    if(document.startViewTransition&&!calm)document.startViewTransition(()=>applyTheme(next));
    else applyTheme(next);
  });
}

let obs;

document.addEventListener('pointerdown',function(e){
  if(document.documentElement.classList.contains('cl-v10'))return;
  const el=e.target.closest('.dl-btn,.tool-btn,.zalo-row,.card,.social-card,.admin-row,.copy-btn');
  if(!el)return;
  const rect=el.getBoundingClientRect();
  const r=document.createElement('span');
  r.className='ripple';
  r.style.left=(e.clientX-rect.left-4)+'px';
  r.style.top=(e.clientY-rect.top-4)+'px';
  el.appendChild(r);
  setTimeout(()=>r.remove(),600);
});

function initReveal(){
  if(document.documentElement.classList.contains('cl-v10'))return;
  document.querySelectorAll('.cl-showcase-head > h2,#page-contact .sec-head,#page-zalo .sec-head,.cl-signoff > *').forEach(el=>el.classList.add('reveal','cl-text-in'));
  if('IntersectionObserver' in window){
    obs=new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){
          e.target.classList.add('visible');
          obs.unobserve(e.target);
        }
      });
    },{threshold:0.08});
    document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
  }else{
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
  }
}

function showToast(msg,type){
  const t=document.getElementById('copyToast');
  if(!t)return;
  t.textContent=msg;
  t.classList.toggle('info',type==='info');
  t.classList.add('show');
  clearTimeout(window.__tTimer);
  window.__tTimer=setTimeout(()=>{t.classList.remove('show','info');},2200);
}

function copyKey(text,btn){
  const done=()=>{
    if(btn){
      btn.classList.add('copied');
      btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6L9 17l-5-5"/></svg> Đã copy';
      setTimeout(()=>{
        btn.classList.remove('copied');
        btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy';
      },1800);
    }
    showToast('✅ Đã sao chép: '+text);
  };
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(text).then(done).catch(()=>fallbackCopy(text,done));
  else fallbackCopy(text,done);
}

function fallbackCopy(text,done){
  const ta=document.createElement('textarea');
  ta.value=text;
  ta.style.cssText='position:fixed;opacity:0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
  done();
}

const protectedPassMap={
  "reg-senter-criper": {
    "pass": "regsenterbyCRIPER",
    "file": "https://www.mediafire.com/file/7vo6fa8fijv88qq/𝐑𝐞𝐠𝐒𝐞𝐧𝐭𝐞𝐫🪽.zip/file",
    "missions": [
      {
        "name": "🎵 Làm Nhiệm Vụ TikTok",
        "desc": "Mở video TikTok và hoàn thành nhiệm vụ để nhận file",
        "url": "https://vt.tiktok.com/ZS4RLDae8/",
        "type": "like"
      }
    ]
  },
  "file-500k-9k-follow": {
    "pass": "9000flsieubaaa",
    "file": "https://www.mediafire.com/file/de9riu2veu3vi8g/500K+[9KFOLLOW]+.zip/file",
    "missions": [
      {
        "name": "🎵 Làm Nhiệm Vụ TikTok",
        "desc": "Mở video TikTok và hoàn thành nhiệm vụ để nhận file",
        "url": "https://vt.tiktok.com/ZSXw9kJWR/",
        "type": "like"
      }
    ]
  },
  "aim-goder-vip-share": {
    "pass": "aimgoderVIP",
    "file": "https://www.mediafire.com/file/go4liy2o9g3ciyx/𝙰𝚒𝚖𝙶𝚘𝚍𝚎𝚛👺.zip/file",
    "missions": [
      {
        "name": "🎵 Làm Nhiệm Vụ TikTok",
        "desc": "Mở video và hoàn thành nhiệm vụ để nhận file",
        "url": "https://vt.tiktok.com/ZSXGFkceL/",
        "type": "like"
      }
    ]
  },
  "aim-ghoster-fire-share": {
    "pass": "5KFollow",
    "file": "https://www.mediafire.com/file/cskj4r7a27msfjf/𝘼𝙞𝙢𝙂𝙝𝙤𝙨𝙩𝙚𝙧🔥.zip/file",
    "missions": [
      {
        "name": "🎵 Làm Nhiệm Vụ TikTok",
        "desc": "Mở video và hoàn thành nhiệm vụ để nhận file",
        "url": "https://vt.tiktok.com/ZSX9xvswN/",
        "type": "like"
      }
    ]
  },
  "share-8k-follower-dual-access": {
    "pass": "8kflbavailon",
    "file": "https://www.mediafire.com/file/1lfdbj9eusp561c/8K+Follower🔥.zip/file",
    "missions": [
      {
        "name": "🎵 Nhiệm Vụ TikTok",
        "desc": "Mở video và hoàn thành nhiệm vụ để nhận file",
        "url": "https://vt.tiktok.com/ZSXuRcGca/",
        "type": "like"
      }
    ]
  },
  "control-drager-apple-share": {
    "pass": "dcmtiktoksvvailon",
    "file": "https://www.mediafire.com/file/dj2cxw8olqys4wd/𝘾𝙤𝙣𝙩𝙧𝙤𝙡+𝘿𝙧𝙖𝙜𝙚𝙧🍎.zip/file",
    "missions": [
      {
        "name": "🔄 Đăng Lại Video",
        "desc": "Đăng lại video nhiệm vụ trên TikTok",
        "url": "https://vt.tiktok.com/ZSXUQdsh4/",
        "type": "share"
      },
      {
        "name": "📽️ Xem Hết Video",
        "desc": "Xem hết toàn bộ video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSXUQdsh4/",
        "type": "watch"
      },
      {
        "name": "❤️ Tim Video",
        "desc": "Bấm tim video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSXUQdsh4/",
        "type": "like"
      },
      {
        "name": "📔 Yêu Thích",
        "desc": "Thêm video vào mục yêu thích",
        "url": "https://vt.tiktok.com/ZSXUQdsh4/",
        "type": "fav"
      },
      {
        "name": "↪️ Chia Sẻ 10 Người",
        "desc": "Chia sẻ video cho đủ 10 người",
        "url": "https://vt.tiktok.com/ZSXUQdsh4/",
        "type": "share"
      }
    ]
  },
  "dau-cau-500k-double-mission": {
    "pass": "dcmtiktoklon",
    "file": "https://www.mediafire.com/file/59pf3c2z05gx75s/Dấu+Câu+500K👑.zip/file",
    "requiredRounds": 2,
    "missions": [
      {
        "name": "🔄 Đăng Lại Video",
        "desc": "Đăng lại video nhiệm vụ trên TikTok",
        "url": "https://vt.tiktok.com/ZSX2gsPcy/",
        "type": "share"
      },
      {
        "name": "📽️ Xem Hết Video",
        "desc": "Xem hết toàn bộ video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSX2gsPcy/",
        "type": "watch"
      },
      {
        "name": "❤️ Tim Video",
        "desc": "Bấm tim video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSX2gsPcy/",
        "type": "like"
      },
      {
        "name": "📔 Yêu Thích",
        "desc": "Thêm video vào mục yêu thích",
        "url": "https://vt.tiktok.com/ZSX2gsPcy/",
        "type": "fav"
      },
      {
        "name": "↪️ Chia Sẻ 10 Người",
        "desc": "Chia sẻ video cho đủ 10 người",
        "url": "https://vt.tiktok.com/ZSX2gsPcy/",
        "type": "share"
      }
    ]
  },
  "super-aim-forest-500k": {
    "pass": "billbycriperlegend500k",
    "file": "https://www.mediafire.com/file/o3j1michq1zmlsp/𝙎𝙪𝙥𝙚𝙧+𝘼𝙞𝙢+𝙁𝙤𝙧𝙚𝙨𝙩👑++.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSCvtAa1N/",
        "type": "like"
      }
    ]
  },
  "dpi-do-nhay-zalo0349164225": {
    "pass": "zalo0349164225",
    "file": "https://www.mediafire.com/file/870pkved8pmkwoi/DPI+++Độ+Nhạy.zip/file",
    "missions": [
      {
        "name": "❤️ Tim Video",
        "desc": "Bấm tim video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSCbkGPWY/",
        "type": "like"
      },
      {
        "name": "🔄 Đăng Lại Video",
        "desc": "Đăng lại video nhiệm vụ trên TikTok",
        "url": "https://vt.tiktok.com/ZSCbkGPWY/",
        "type": "share"
      },
      {
        "name": "📽️ Xem Hết Video",
        "desc": "Xem hết video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSCbkGPWY/",
        "type": "watch"
      },
      {
        "name": "📔 Yêu Thích",
        "desc": "Thêm video vào yêu thích",
        "url": "https://vt.tiktok.com/ZSCbkGPWY/",
        "type": "fav"
      },
      {
        "name": "↪️ Share 5 Người",
        "desc": "Chia sẻ video cho 5 người",
        "url": "https://vt.tiktok.com/ZSCbkGPWY/",
        "type": "share"
      }
    ]
  },
  "vanta-ios-4999999-share": {
    "pass": "file5mbyvantashare",
    "file": "https://www.mediafire.com/file/iey8h2var57h499/4.999.999💸+[+𝙑𝙖𝙣𝙩𝙖+𝙞𝙊𝙎🧃].zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSCmALfv3/",
        "type": "like"
      }
    ]
  },
  "cach-cai-va-file-ob54": {
    "pass": "filenewob54",
    "file": "https://www.mediafire.com/file/08fwv46u7e0fykl/Cách+Cài+Và+File.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSCU8QphH/",
        "type": "like"
      }
    ]
  },
  "superaimdrex-vip-new": {
    "pass": "superaimdrexvip",
    "file": "https://www.mediafire.com/file/d52r2hl2459k1p1/𝙎𝙪𝙥𝙚𝙧𝘼𝙞𝙢𝘿𝙧𝙚𝙭•fix.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSC1yxgNm/",
        "type": "like"
      }
    ]
  },
  "super-dpirock": {
    "pass": "filebavklbycriperlegend",
    "file": "https://www.mediafire.com/file/5bq48hxx74mjysx/𝙎𝙐𝙋𝙀𝙍+𝘿𝙋𝙄𝙍𝙊𝘾𝙆.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSQ7Yso6v/",
        "type": "like"
      }
    ]
  },
  "dpizger-flower-6k": {
    "pass": "6kfollower",
    "file": "https://www.mediafire.com/file/lhvzv7p44dgeva2/𝘿𝙋𝙄𝙕𝙂𝙀𝙍+💐.zip/file",
    "missions": [
      {
        "name": "🔄 Đăng Lại Video",
        "desc": "Đăng lại video nhiệm vụ trên TikTok",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "share"
      },
      {
        "name": "📽️ Xem Hết Video",
        "desc": "Xem hết video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "watch"
      },
      {
        "name": "❤️ Tim Video",
        "desc": "Bấm tim video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "like"
      },
      {
        "name": "💬 Bình Luận",
        "desc": "Bình luận vào video nhiệm vụ",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "comment"
      },
      {
        "name": "📔 Yêu Thích",
        "desc": "Thêm video vào yêu thích",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "fav"
      },
      {
        "name": "↪️ Chia Sẻ 5 Người",
        "desc": "Chia sẻ video cho 5 người",
        "url": "https://vt.tiktok.com/ZSQ4uvSLU/",
        "type": "share"
      }
    ]
  },
  "dpiscore-vip": {
    "pass": "dpicorevipvailon",
    "file": "https://www.mediafire.com/file/mfwykghldvgc2fg/𝘿𝙋𝙄𝙎𝘾𝙊𝙍𝙀.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSQ5CNUfK/",
        "type": "like"
      }
    ]
  },
  "menu-scriptable-js": {
    "pass": "00",
    "file": "https://www.mediafire.com/file/uqk0gi8j55lqpb5/MENU+SCRIPTABLE.js/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSQYvbfCA/",
        "type": "like"
      }
    ]
  },
  "dpiroget-juice": {
    "pass": "bamaylavuaaaa",
    "file": "https://www.mediafire.com/file/e7sphavrv33j5g8/𝘿𝙋𝙄𝙍𝙊𝙂𝙀𝙏🧃+.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở file và mật khẩu",
        "url": "https://vt.tiktok.com/ZSxo9Dvrx/",
        "type": "like"
      }
    ]
  },
  "dpismooth-pro-spider": {
    "pass": "dpismoothprovipppvaicalon",
    "file": "https://www.mediafire.com/file/r0oe6tpfq5vty33/𝐷𝑃𝐼𝑀𝑂𝑂𝑇𝐻+𝑃𝑅𝑂🕸️(1).zip/file",
    "missions": [
      {
        "name": "Tim Video 1",
        "desc": "Mở TikTok và tim video 1",
        "url": "https://vt.tiktok.com/ZSxbEMXEN/",
        "type": "like"
      },
      {
        "name": "Tim Video 2",
        "desc": "Mở TikTok và tim video 2",
        "url": "https://vt.tiktok.com/ZSxbEM2B5/",
        "type": "like"
      }
    ]
  },
  "dpismooth-daucau-ios-500k": {
    "pass": "daucauios500k",
    "file": "https://www.mediafire.com/file/22nrbcx7cse42p3/𝘿𝙋𝙄𝙎𝙈𝙊𝙊𝙏𝙃🎶[DẤU+CÂU+iOS].zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở mật khẩu",
        "url": "https://vt.tiktok.com/ZSxvsoWrg/",
        "type": "like"
      }
    ]
  },
  "dpismooth-lenh-ios-500k": {
    "pass": "lenhiosconfig1",
    "file": "https://www.mediafire.com/file/qylm2l6l4k57kce/𝘿𝙋𝙄𝙎𝙈𝙊𝙊𝙏𝙃🎶[LỆNH+iOS].zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở mật khẩu",
        "url": "https://vt.tiktok.com/ZSxvsoWrg/",
        "type": "like"
      }
    ]
  },
  "share-tiktok-2": {
    "pass": "dpismoothv2",
    "file": "https://www.mediafire.com/file/cm74pbwrurijphh/𝘿𝙋𝙄𝙎𝙈𝙊𝙊𝙏𝙃𝙑2🎶.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở mật khẩu",
        "url": "https://vt.tiktok.com/ZSxvsoWrg/",
        "type": "like"
      }
    ]
  },
  "dpi-smooth": {
    "pass": "criperlegendnew",
    "file": "https://www.mediafire.com/file/m120iaolqjqmy8i/%25F0%259D%2598%25BF%25F0%259D%2599%258B%25F0%259D%2599%2584%25F0%259D%25999%258E%25F0%259D%2599%2588%25F0%259D%2599%258A%25F0%259D%2599%258A%25F0%259D%25999%258F%25F0%259D%25999%2583%25F0%259F%258E%25B6.zip/file",
    "missions": [
      {
        "name": "Nhiệm Vụ TikTok",
        "desc": "Làm nhiệm vụ để mở mật khẩu",
        "url": "https://vt.tiktok.com/ZSxvsoWrg/",
        "type": "like"
      }
    ]
  }
};

const PENDING_KEY='pending-protected-pass';
const unlockKey=id=>'unlocked-protected-pass-'+id;
const roundKey=id=>'mission-round-'+id;
function getMissionRound(id){return Number(sessionStorage.getItem(roundKey(id))||0);}
function setMissionRound(id,n){sessionStorage.setItem(roundKey(id),String(n));}

let missionTargetId=null;

function getMissions(id){
  const item=protectedPassMap[id]||{};
  if(item.missions&&item.missions.length)return item.missions;
  return [{name:'Nhiệm Vụ TikTok',desc:'Làm nhiệm vụ để mở file và mật khẩu',url:'https://www.tiktok.com/',type:'like'}];
}

function unlockProtectedPass(id){
  document.querySelectorAll('[data-protected-lock="'+id+'"]').forEach(el=>el.classList.add('hide'));
  document.querySelectorAll('[data-protected-pass="'+id+'"]').forEach(el=>el.classList.add('show'));
}

function readPendingMission(){
  try{return JSON.parse(sessionStorage.getItem(PENDING_KEY)||'null');}
  catch{return null;}
}

function savePendingMission(data){
  sessionStorage.setItem(PENDING_KEY,JSON.stringify(data));
}

function isUnlocked(id){
  return sessionStorage.getItem(unlockKey(id))==='1';
}

function getDoneCount(id){
  if(isUnlocked(id))return getMissions(id).length;
  const p=readPendingMission();
  if(!p||p.id!==id)return 0;
  if(p.state==='returned')return Math.min(p.step+1,getMissions(id).length);
  return Math.min(p.step,getMissions(id).length);
}

function getMissionState(id){
  if(isUnlocked(id))return 'done';
  const p=readPendingMission();
  if(p&&p.id===id&&p.state==='returned')return 'returned';
  if(p&&p.id===id&&p.state==='opened')return 'pending';
  return 'idle';
}

function taskIcon(type){
  if(type==='share')return '<svg viewBox="0 0 24 24" stroke="currentColor"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7"/><path d="M12 16V4M7 9l5-5 5 5"/></svg>';
  if(type==='watch')return '<svg viewBox="0 0 24 24" stroke="currentColor"><circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z" fill="currentColor" stroke="none"/></svg>';
  if(type==='comment')return '<svg viewBox="0 0 24 24" stroke="currentColor"><path d="M21 15a4 4 0 01-4 4H8l-5 3V7a4 4 0 014-4h10a4 4 0 014 4z"/><path d="M8 10h8M8 14h5"/></svg>';
  if(type==='fav')return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor"><path d="M12 2l3.1 6.3 7 .9-5.1 4.9 1.2 6.9L12 17.8 5.8 21 7 14.1 1.9 9.2l7-.9L12 2z"/></svg>';
  return '<svg viewBox="0 0 24 24" stroke="currentColor" fill="currentColor"><path d="M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z"/></svg>';
}

function renderMissionRows(id){
  const tbody=document.querySelector('.mission-table tbody');
  if(!tbody)return;
  const missions=getMissions(id);
  const doneCount=getDoneCount(id);
  const state=getMissionState(id);
  const p=readPendingMission();
  tbody.innerHTML=missions.map((m,i)=>{
    let cls='',status='Chờ làm';
    if(i<doneCount){cls='done';status='Đã xong';}
    else if(p&&p.id===id&&p.step===i&&p.state==='opened'){cls='pending';status='Đang làm';}
    return `<tr class="mission-row ${cls}" data-task="${m.type||'like'}">
      <td><div class="task-ico ${m.type||'like'}">${taskIcon(m.type||'like')}</div></td>
      <td><div class="task-name">${m.name}</div><div class="task-desc">${m.desc||''}</div></td>
      <td><span class="task-status">${status}</span></td>
    </tr>`;
  }).join('');
  const bar=document.getElementById('progBar');
  const text=document.getElementById('progText');
  const total=missions.length;
  if(bar)bar.style.width=(doneCount/total*100)+'%';
  if(text){
    const required=Math.max(1,Number((protectedPassMap[id]||{}).requiredRounds||1));
    const round=Math.min(getMissionRound(id)+1,required);
    text.textContent=doneCount+' / '+total+(required>1?' · Lần '+round+'/'+required:'');
  }
  const btn=document.getElementById('missionNextBtn');
  if(btn){
    if(state==='done')btn.textContent='Đã mở file / mật khẩu';
    else if(state==='returned'&&doneCount>=total)btn.textContent='Tiếp → Hiện file + mật khẩu';
    else if(state==='returned')btn.textContent='Tiếp → Mở video '+(doneCount+1);
    else if(state==='pending')btn.textContent='Đang chờ quay lại web...';
    else btn.textContent='Tiếp → Mở video 1';
  }
  const desc=document.querySelector('.mission-desc strong');
  if(desc){
    const required=Math.max(1,Number((protectedPassMap[id]||{}).requiredRounds||1));
    const round=Math.min(getMissionRound(id)+1,required);
    desc.innerHTML= total>1
      ? '⚠️ Làm lần lượt đủ '+total+' nhiệm vụ'+(required>1?' · Lần '+round+'/'+required:'')+'. Quay lại web sau mỗi bước rồi bấm Tiếp.'
      : '⚠️ Yêu cầu mở link ở Safari hoặc Google để làm xong hiện mật khẩu.';
  }
}

function openMissionSheet(id,btn){
  missionTargetId=id;
  if(btn&&btn.dataset&&btn.dataset.tiktokLink&&!protectedPassMap[id]?.missions){
    protectedPassMap[id]={pass:'',missions:[{name:'Nhiệm Vụ TikTok',desc:'Làm nhiệm vụ để mở mật khẩu',url:btn.dataset.tiktokLink,type:'like'}]};
  }
  renderMissionRows(id);
  const overlay=document.getElementById('missionOverlay');
  if(overlay){overlay.inert=false;overlay.setAttribute('aria-hidden','false');overlay.classList.add('open');}
  document.body.style.overflow='hidden';
}

function closeMissionSheet(){
  const overlay=document.getElementById('missionOverlay');
  if(overlay){overlay.classList.remove('open');overlay.inert=true;overlay.setAttribute('aria-hidden','true');}
  document.body.style.overflow='';
}

function markMissionComplete(id){
  sessionStorage.removeItem(PENDING_KEY);
  const item=protectedPassMap[id]||{};
  const required=Math.max(1,Number(item.requiredRounds||1));
  const completed=getMissionRound(id)+1;
  if(completed<required){
    setMissionRound(id,completed);
    renderMissionRows(id);
    closeMissionSheet();
    showToast('⚠️ Chưa hoàn thành nhiệm vụ. Hãy làm lại lần 2!','info');
    return;
  }
  sessionStorage.removeItem(roundKey(id));
  sessionStorage.setItem(unlockKey(id),'1');
  unlockProtectedPass(id);
  renderMissionRows(id);
  closeMissionSheet();
  showToast('✅ Đã mở file và mật khẩu!','info');
}

function markMissionLeft(){
  const pending=readPendingMission();
  if(pending&&pending.state==='opened'){
    pending.left=1;
    savePendingMission(pending);
  }
}

function checkProtectedReturn(){
  const pending=readPendingMission();
  if(pending&&pending.id&&protectedPassMap[pending.id]&&pending.state==='opened'&&pending.left===1){
    pending.state='returned';
    savePendingMission(pending);
    missionTargetId=pending.id;
    openMissionSheet(pending.id,null);
    showToast('✅ Đã quay lại web. Bấm Tiếp để làm bước kế tiếp!','info');
  }
  Object.keys(protectedPassMap).forEach(k=>{if(isUnlocked(k))unlockProtectedPass(k);});
}

function missionNext(){
  const id=missionTargetId;
  const item=protectedPassMap[id];
  if(!item)return;
  const missions=getMissions(id);
  const pending=readPendingMission();
  if(isUnlocked(id)){
    markMissionComplete(id);
    return;
  }
  if(pending&&pending.id===id&&pending.state==='returned'){
    const nextStep=pending.step+1;
    if(nextStep>=missions.length){
      markMissionComplete(id);
      return;
    }
    openMissionLink(id,nextStep);
    return;
  }
  openMissionLink(id,0);
}

function openMissionLink(id,step){
  const missions=getMissions(id);
  const task=missions[step];
  if(!task||!task.url)return;
  renderMissionRows(id);
  savePendingMission({id:id,step:step,state:'opened',left:0,openedAt:Date.now()});
  setTimeout(()=>{window.location.href=task.url;},120);
}

window.addEventListener('pagehide',markMissionLeft);
window.addEventListener('blur',markMissionLeft);
window.addEventListener('pageshow',checkProtectedReturn);
window.addEventListener('focus',checkProtectedReturn);
document.addEventListener('visibilitychange',()=>{if(document.hidden)markMissionLeft();else checkProtectedReturn();});
setTimeout(checkProtectedReturn,400);

const missionOverlay=document.getElementById('missionOverlay');
if(missionOverlay)missionOverlay.addEventListener('click',function(e){if(e.target===this)closeMissionSheet();});

const backTop=document.getElementById('backTop');
if(backTop)backTop.addEventListener('click',e=>{e.preventDefault();window.scrollTo({top:0,behavior:'smooth'});});

window.open8KChoice=function(e){
  if(e){e.preventDefault();e.stopPropagation();}
  const overlay=document.getElementById('accessChoiceOverlay');
  if(!overlay)return false;
  overlay.inert=false;overlay.classList.add('open');
  overlay.setAttribute('aria-hidden','false');
  document.body.classList.add('notice-open');
  return false;
};

window.close8KChoice=function(e){
  if(e){e.preventDefault();e.stopPropagation();}
  const overlay=document.getElementById('accessChoiceOverlay');
  if(overlay){
    overlay.classList.remove('open');overlay.inert=true;
    overlay.setAttribute('aria-hidden','true');
  }
  document.body.classList.remove('notice-open');
  return false;
};

window.choose8KTikTok=function(e){
  if(e){e.preventDefault();e.stopPropagation();}
  window.close8KChoice();
  setTimeout(function(){
    openMissionSheet('share-8k-follower-dual-access',document.getElementById('get8KPasswordBtn'));
  },160);
  return false;
};

window.choose8KZalo=function(e){
  if(e){e.preventDefault();e.stopPropagation();}
  window.close8KChoice();
  setTimeout(function(){
    openZaloGate(null,'https://zalo.me/g/mutewvweflzc24ajneph');
  },160);
  return false;
};
let pendingZaloUrl='https://zalo.me/g/mutewvweflzc24ajneph';
function openZaloGate(e,url){
  if(e)e.preventDefault();
  pendingZaloUrl=url||'https://zalo.me/g/mutewvweflzc24ajneph';
  const overlay=document.getElementById('zaloGateOverlay');
  if(overlay){overlay.inert=false;overlay.setAttribute('aria-hidden','false');overlay.classList.add('open');}
  document.body.classList.add('notice-open');
}
function closeZaloGate(){
  const overlay=document.getElementById('zaloGateOverlay');
  if(overlay){overlay.classList.remove('open');overlay.inert=true;overlay.setAttribute('aria-hidden','true');}
  document.body.classList.remove('notice-open');
}
function confirmZaloGate(){
  const url=pendingZaloUrl||'https://zalo.me/g/mutewvweflzc24ajneph';
  closeZaloGate();
  window.location.href=url;
}

document.addEventListener('DOMContentLoaded',function(){
  const button=document.getElementById('get8KPasswordBtn');
  if(button&&!button.dataset.choiceReady){
    button.dataset.choiceReady='1';
    button.addEventListener('click',window.open8KChoice);
  }
  const choiceOverlay=document.getElementById('accessChoiceOverlay');
  if(choiceOverlay&&!choiceOverlay.dataset.choiceReady){
    choiceOverlay.dataset.choiceReady='1';
    choiceOverlay.addEventListener('click',function(e){
      if(e.target===choiceOverlay)window.close8KChoice(e);
    });
  }
});

document.addEventListener('DOMContentLoaded',()=>{
  initReveal();
  checkProtectedReturn();
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){close8KChoice();closeZaloGate();closeMissionSheet();}
});

/* ===== Recent files: show first 5 / show more ===== */
(function(){
  const btn=document.getElementById('toggleRecentFiles');
  const count=document.getElementById('recentFileCount');
  const cards=[...document.querySelectorAll('#recentFilesWrap .recent-file-card')];
  if(!btn||!cards.length)return;
  let expanded=false;
  const render=()=>{
    cards.forEach((card,i)=>card.classList.toggle('file-hidden',!expanded&&i>=5));
    btn.setAttribute('aria-expanded',expanded?'true':'false');
    btn.innerHTML=expanded?'Thu gọn <span>−</span>':'Xem thêm <span>＋</span>';
    if(count)count.textContent=expanded?`Đang hiện ${cards.length}/${cards.length} file gần nhất`:`Đang hiện ${Math.min(5,cards.length)}/${cards.length} file gần nhất`;
  };
  btn.addEventListener('click',()=>{expanded=!expanded;render();if(!expanded)document.querySelector('#page-file .sec-head')?.scrollIntoView({behavior:'smooth',block:'start'});});
  render();
})();


/* =========================================================
   Smooth reveals and pointer feedback
   ========================================================= */
(function(){
  // Stagger reveal for cards currently in view.
  const cards=[...document.querySelectorAll('.recent-file-card,.zalo-row,.admin-row,.social-card')];
  cards.forEach((el,i)=>el.style.transitionDelay=Math.min(i%6,5)*45+'ms');

  const footer=document.querySelector('.cl-signoff'), word=footer?.querySelector('strong');
  if(footer&&word&&'IntersectionObserver' in window){
    const reduced=matchMedia('(prefers-reduced-motion:reduce)');
    let visible=false;
    [...word.children].forEach((letter,i)=>letter.style.setProperty('--cl-letter-order',i));
    const sync=()=>footer.classList.toggle('is-letter-dancing',visible&&!reduced.matches&&!document.hidden);
    const watch=new IntersectionObserver(entries=>{
      for(const entry of entries)if(entry.target===word)visible=entry.isIntersecting&&entry.intersectionRatio>=.30;
      sync();
    },{threshold:[0,.30]});
    watch.observe(word);
    document.addEventListener('visibilitychange',sync);
    reduced.addEventListener?.('change',sync);
  }
  word?.addEventListener('pointerup',e=>{
    if(e.pointerType==='mouse'||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
    e.target.closest('span')?.firstElementChild.animate([{transform:'translateY(-.17em) rotate(-9deg)'},{transform:'none'}],{duration:330,easing:'ease-out'});
  });
})();

/* Upgrade the existing recent-files button with animated unhide. */
(function(){
  const btn=document.getElementById('toggleRecentFiles');
  const cards=[...document.querySelectorAll('#recentFilesWrap .recent-file-card')];
  if(!btn||cards.length<=5)return;
  btn.addEventListener('click',()=>{
    requestAnimationFrame(()=>{
      if(btn.getAttribute('aria-expanded')!=='true')return;
      cards.slice(5).forEach((card,i)=>{
        if(!card.classList.contains('file-hidden')){
          card.classList.remove('is-unhiding');
          void card.offsetWidth;
          card.style.animationDelay=(i*45)+'ms';
          card.classList.add('is-unhiding');
          setTimeout(()=>{card.classList.remove('is-unhiding');card.style.animationDelay='';},650+i*45);
        }
      });
    });
  });
})();

/* ===== Neuro Legend: manual approval dialog ===== */
(function(){
  const trigger=document.getElementById('neuro-open');
  const dialog=document.getElementById('neuro-dialog');
  const close=document.getElementById('neuro-close');
  if(!trigger||!dialog||!close)return;
  trigger.addEventListener('click',()=>{
    if(!dialog.open)dialog.showModal();
  });
  close.addEventListener('click',()=>dialog.close());
})();

/* ===== V4: thanh tiến trình cuộn + hạt sáng nổi ===== */
(function(){
  const root=document.documentElement;
  if(root.classList.contains('cl-v10'))return;
  const calm=root.classList.contains('perf-lite')||matchMedia('(prefers-reduced-motion:reduce), (max-width:700px), (pointer:coarse)').matches;
  const layer=document.querySelector('.bg-layer');
  if(calm||!layer)return;
  const box=document.createElement('div');
  box.className='fx-particles';
  box.setAttribute('aria-hidden','true');
  const n=(navigator.deviceMemory||4)>=6?16:10;
  for(let i=0;i<n;i++){
    const s=document.createElement('span');
    const sz=(2+Math.random()*3.5).toFixed(1);
    s.className='p'+(i%3);
    s.style.cssText='left:'+(Math.random()*100).toFixed(1)+'%;width:'+sz+'px;height:'+sz+'px;--dx:'+Math.round((Math.random()-.5)*90)+'px;animation-duration:'+(16+Math.random()*18).toFixed(1)+'s;animation-delay:-'+(Math.random()*30).toFixed(1)+'s';
    box.appendChild(s);
  }
  layer.appendChild(box);
})();



/* Optional synthesized cues: no audio downloads and silent until enabled. */
const clSound=(()=>{
  const button=document.querySelector(".cl-sound"), Audio=window.AudioContext||window.webkitAudioContext;
  if(!button||!Audio)return Object.assign(()=>{}, {glide:()=>{}});
  let context, output, noise, enabled=false;
  const play=(from,to,duration)=>{
    if(!enabled||context.state!=="running"||document.hidden)return;
    const now=context.currentTime, end=now+duration;
    const osc=context.createOscillator(), gain=context.createGain();
    osc.type="sine";osc.frequency.setValueAtTime(from,now);osc.frequency.exponentialRampToValueAtTime(to,end);
    gain.gain.setValueAtTime(.001,now);gain.gain.exponentialRampToValueAtTime(.12,now+.038);gain.gain.exponentialRampToValueAtTime(.001,end);
    osc.connect(gain).connect(output);osc.start(now);osc.stop(end);
  };
  // One quiet brushed-air voice follows motion and fades out; never click per card.
  let glider,quietTimer=0,lastGlide=0;
  function stopGlide(){
    clearTimeout(quietTimer);quietTimer=0;
    if(glider){glider.source.stop();glider=null;}
  }
  function slideParam(param,value,t,tau){
    param.cancelScheduledValues(t);param.setTargetAtTime(value,t,tau);
  }
  function scheduleQuiet(){
    const wait=145-(performance.now()-lastGlide);
    if(wait>0){quietTimer=setTimeout(scheduleQuiet,wait);return;}
    if(!glider){quietTimer=0;return;}
    slideParam(glider.level.gain,.00001,context.currentTime,.093);
    quietTimer=setTimeout(()=>{
      quietTimer=0;
      if(performance.now()-lastGlide>=510)stopGlide();
      else scheduleQuiet();
    },480);
  }
  play.glide=(kind,speed,pan)=>{
    if(!enabled||context?.state!=="running"||document.hidden)return;
    if(!noise){
      const size=Math.ceil(context.sampleRate*1.4);
      noise=context.createBuffer(1,size,context.sampleRate);
      const samples=noise.getChannelData(0);
      let seed=23911,low=0;
      for(let k=0;k<size;k++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        low=low*.72+(seed/2147483648-1)*.28;
        samples[k]=low;
      }
    }
    const t=context.currentTime,feedback=kind==="feedback",files=kind==="clFileShowcase";
    if(!glider){
      const source=context.createBufferSource(),high=context.createBiquadFilter();
      const tone=context.createBiquadFilter(),level=context.createGain();
      const stereo=context.createStereoPanner?.();
      source.buffer=noise;source.loop=true;
      high.type='highpass';high.frequency.value=205;high.Q.value=.48;
      tone.type='lowpass';tone.frequency.value=870;tone.Q.value=.46;
      level.gain.value=.00001;
      source.connect(high).connect(tone).connect(level);
      if(stereo)level.connect(stereo).connect(output);else level.connect(output);
      source.start(t);
      glider={source,tone,level,stereo};
    }
    const waking=performance.now()-lastGlide>135;
    lastGlide=performance.now();
    slideParam(glider.tone.frequency,(files?610:feedback?800:680)+speed*320,t,.155);
    slideParam(glider.level.gain,(files?.023:feedback?.027:.031)+speed*.023,t,.145);
    if(glider.stereo)slideParam(glider.stereo.pan,pan,t,.16);
    if(waking){clearTimeout(quietTimer);quietTimer=0;}
    if(!quietTimer)quietTimer=setTimeout(scheduleQuiet,145);
  };
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopGlide();});
  button.hidden=false;
  button.addEventListener("click",async()=>{
    enabled=!enabled;
    button.setAttribute("aria-pressed",String(enabled));
    try{
      if(!enabled){output.gain.value=0;stopGlide();return;}
      if(!context){context=new Audio();output=context.createGain();output.connect(context.destination);}
      output.gain.value=.45;
      await context.resume();
    }catch{enabled=false;button.setAttribute("aria-pressed","false");}
  });
  return play;
})();

/* One native vertical scroll moves each scene. No wheel interception or drag. */
(() => {
  if(document.documentElement.classList.contains('cl-v10'))return;
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');

  const trackQuery='.cl-showcase-track, #clContactRail .cl-contact-strip';
  const rails=[...document.querySelectorAll(trackQuery)].map(track=>{
    const stage=track.closest('.cl-showcase,#clContactRail'),pin=stage.querySelector('.cl-scroll-pin');
    return {track,stage,pin,slides:[...track.querySelectorAll('.cl-slide,.cl-contact-portrait')],kind:stage.id,active:false,left:0,first:0,end:0};
  });
  let frame=0,layoutFrame=0,lastY=null,lastTime=0,lastScrollGesture=-Infinity;
  const railGesture=e=>{if(e.isTrusted&&!e.ctrlKey)lastScrollGesture=performance.now();};
  addEventListener('wheel',e=>{if(e.deltaY)railGesture(e);},{passive:true});
  addEventListener('touchmove',railGesture,{passive:true});
  addEventListener('keydown',e=>{if(['ArrowDown','PageDown',' '].includes(e.key)&&!e.target.closest?.('input,textarea,button,[contenteditable]'))railGesture(e);});
  const clamp=(n,lo=0,hi=1)=>Math.max(lo,Math.min(hi,n));
  const isContact=r=>r.kind==='clContactRail';
  const usesTransform=r=>r.kind!=='clFileShowcase'&&!isContact(r);
  const center=(r,left)=>left+r.width/2;
  const feedbackRail=rails.find(r=>r.kind==='feedback');
  const hero=document.querySelector('#clHome .hero');
  let heroTop=0,heroHeight=0,heroLast=-1;
  const mobile=matchMedia('(max-width:700px), (pointer:coarse)');
  const touch=matchMedia('(pointer:coarse)');
  let layoutWidth=0,layoutHeight=0,viewportResizeTimer=0;
  function viewportResize(){
    if(!touch.matches||Math.abs(innerWidth-layoutWidth)>1){requestLayout();return;}
    // Mobile Safari's toolbar changes the height during a swipe, not the rail geometry.
    clearTimeout(viewportResizeTimer);
    if(Math.abs(innerHeight-layoutHeight)>112){
      viewportResizeTimer=setTimeout(()=>{if(Math.abs(innerHeight-layoutHeight)>112)requestLayout();},240);
    }
  }
  function draw(now){
    frame=0;
    const y=Math.max(0,scrollY),dy=lastY===null?Infinity:y-lastY;
    const jump=Math.abs(dy)>175;
    const dt=Math.min(35,Math.max(4,now-lastTime||16));
    lastTime=now;lastY=y;
    let moving=false;
    if(hero&&heroHeight&&!reduced.matches){
      const steps=touch.matches?24:50;
      const progress=Math.round(clamp((y-heroTop+Math.min(heroTop,60))/heroHeight)*steps)/steps;
      if(progress!==heroLast){
        heroLast=progress;
        hero.style.setProperty('--hero-rise',(-progress*(touch.matches?11:25)).toFixed(1)+'px');
        hero.style.setProperty('--hero-fall',(progress*(touch.matches?9:19)).toFixed(1)+'px');
        hero.style.setProperty('--hero-angle',(progress*(touch.matches?3:7)).toFixed(1)+'deg');
      }
    }
    for(const r of rails){
      if(!r.active||!r.metrics?.length)continue;
      const p=clamp((y-r.start+r.top)/r.travel),target=p*r.maxLeft;
      const onscreen=y+innerHeight>=r.start&&y<=r.start+r.travel+r.pinHeight;
      if(!reduced.matches&&(r.kind==='clIconShowcase'||r.kind==='feedback'||r.kind==='clFileShowcase')){
        const files=r.kind==='clFileShowcase',dx=target-(r.audioLeft??target);
        const advanced=files?Math.abs(dx)>.35:dx>.35;
        if(onscreen&&advanced&&(files?dy!==0:dy>0)&&!jump&&now-lastScrollGesture<450){
          clSound.glide(r.kind,clamp(Math.abs(dy)/Math.max(1,dt)/2),clamp(p*2-1,-1,1)*.34);
        }
        r.audioLeft=target;
      }
      if(r===feedbackRail&&onscreen){
        if(dy&&r.auto){r.auto=false;r.rejoin=!jump;}
        if(!dy&&!touch.matches&&!reduced.matches&&!document.hidden&&!root.classList.contains('perf-lite')&&r.maxLeft>0&&root.classList.contains('cl-at-rest')&&r.stage.matches('.cl-motion-visible:not(.cl-motion-paused):not(:focus-within)')&&!r.hover){
          if(r.left<=0)r.dir=1;
          if(r.left>=r.maxLeft)r.dir=-1;
          r.left=clamp(r.left+(r.dir||1)*dt*.020,0,r.maxLeft);
          r.auto=true;r.rejoin=false;moving=true;
        }else if(!r.auto){
          r.left=r.rejoin?r.left+(target-r.left)*(1-Math.exp(-dt/88)):target;
          if(Math.abs(target-r.left)>.5)moving=true;
          else {r.rejoin=false;r.left=target;}
        }
      }else{
        r.auto=r.rejoin=false;
        const delta=target-r.left;
        r.left=(reduced.matches||touch.matches||!onscreen||jump||p===0||p===1||Math.abs(delta)<.35)?target:r.left+delta*(1-Math.exp(-dt/18));
        if(onscreen&&Math.abs(target-r.left)>.35)moving=true;
      }
      const left=touch.matches?Math.round(r.left):Math.round(r.left*4)/4;
      if(left===r.painted&&(!onscreen||r.livePaint))continue;
      r.painted=left;r.livePaint=onscreen;
      if(usesTransform(r))r.track.style.setProperty('--rail-shift',-left+'px');
      else r.track.scrollLeft=Math.round(left);
      if(!onscreen||reduced.matches)continue;
      const mid=center(r,left),all=r.metrics;
      let lo=0,hi=all.length;
      while(lo<hi){const m=(lo+hi)>>1;if(all[m].c+all[m].w/2<left-16)lo=m+1;else hi=m;}
      const feedback=r.kind==='feedback';
      let i=lo;
      for(;i<all.length&&all[i].c-all[i].w/2<left+r.width+16;i++){
        const m=all[i], slide=r.slides[i];
        if(isContact(r)){
          const tilt=Math.round(clamp((m.c-mid)/(r.width*.51),-1,1)*11)*2;
          if(m.angle!==tilt){
            m.angle=tilt;
            slide.style.setProperty('--cl-admin-yaw',tilt+'deg');
            slide.style.setProperty('--cl-admin-scale',(1-.079*(tilt/22)**2).toFixed(3));
          }
          continue;
        }
        if(feedback){
          if(i<r.first||i>=r.end)slide.classList.add('cl-idle-near');
          const edge=Math.min(m.c-m.w/2-left,left+r.width-m.c-m.w/2);
          const show=Math.round(clamp((edge+m.w*.77)/(m.w*.77))*8)/8;
          if(m.show!==show){m.show=show;slide.style.setProperty('--cl-feedback-visible',String(show));}
          const distance=clamp((m.c-mid)/(r.width*.51),-1,1);
          const tilt=Math.round(distance*11)*2;
          if(m.angle!==tilt){
            m.angle=tilt;
            slide.style.setProperty('--cl-feedback-yaw',tilt+'deg');
                        const bend=(tilt/22)**2;
            slide.style.setProperty('--cl-feedback-scale',(1-bend*.09).toFixed(3));
            slide.style.setProperty('--cl-arc-drop',(bend*(touch.matches?5:12)).toFixed(1)+'px');
          }
          continue;
        }
                const corner=r.kind==='clIconShowcase';
        const d=clamp((mid-m.c)/(corner?r.width*.53:m.w),-1,1),angle=Math.round(d*(corner?22:isContact(r)?10:12)/2)*2;
        if(m.angle===angle)continue;
        m.angle=angle;
        slide.style.setProperty(isContact(r)?'--contact-yaw':'--cl-item-tilt',angle+'deg');
                if(corner){
          const bend=(angle/22)**2;
          slide.style.setProperty('--cl-item-scale',(1-bend*.10).toFixed(3));
          slide.style.setProperty('--cl-arc-drop',(bend*(touch.matches?5:12)).toFixed(1)+'px');
        }
      }
      if(feedback){
        for(let j=r.first;j<r.end;j++){
          if(j>=lo&&j<i)continue;
          r.slides[j].classList.remove('cl-idle-near');
          r.slides[j].style.setProperty('--cl-feedback-visible','0');
          all[j].show=0;
        }
        r.first=lo;r.end=i;
      }
    }
    if(moving)schedule();
  }
  function schedule(){if(!frame&&!document.hidden&&(heroHeight||rails.some(r=>r.active)))frame=requestAnimationFrame(draw);}
  function requestLayout(){if(!layoutFrame)layoutFrame=requestAnimationFrame(layout);}
  function layout(){
    layoutFrame=0;layoutWidth=innerWidth;layoutHeight=innerHeight;
    const canPin=(!reduced.matches||mobile.matches)&&CSS.supports('position','sticky')&&CSS.supports('overflow','clip')&&CSS.supports('height','1svh');
    const on=canPin&&!mobile.matches;
    root.classList.toggle('cl-vertical-ready',on);
    for(const r of rails){
      const wasActive=r.active;
      if(r.kind==='clFileShowcase'){
        // Measure the real single-row layout, never the stacked fallback.
        r.stage.classList.toggle('cl-vertical',canPin&&!!r.pin);
        r.track.style.removeProperty('--file-card-height');
        if(canPin&&r.pin){
          r.track.style.setProperty('--file-card-height',Math.max(0,...r.slides.map(slide=>slide.offsetHeight))+'px');
          const stickyTop=parseFloat(getComputedStyle(r.pin).top)||64;
          r.active=r.pin.offsetHeight+stickyTop+12<=innerHeight&&r.track.scrollWidth>r.track.clientWidth;
          if(!r.active)r.track.style.removeProperty('--file-card-height');
        }else r.active=false;
      }else if(isContact(r)){
        // As with Feedback, use page scroll only if the pinned panel fits.
        const candidate=canPin&&!!r.pin;
        r.stage.classList.toggle('cl-vertical',candidate);
        r.active=candidate&&r.pin.offsetHeight+(parseFloat(getComputedStyle(r.pin).top)||64)+12<=innerHeight&&r.track.scrollWidth>r.track.clientWidth+1;
      }else if(mobile.matches&&(r.kind==='clIconShowcase'||r.kind==='feedback')){
        // Restore native vertical scroll progress on touch. Measure the pinned
        // layout (not its swipe fallback), but don't pin a too-tall panel.
        const candidate=canPin&&!!r.pin;
        r.stage.classList.toggle('cl-vertical',candidate);
        if(candidate){
          const top=parseFloat(getComputedStyle(r.pin).top)||64;
          r.active=r.pin.offsetHeight+top+12<=innerHeight&&r.track.scrollWidth>r.track.clientWidth+1;
        }else r.active=false;
      }else{
        r.active=on&&!!r.pin;
      }
      r.stage.classList.toggle('cl-vertical',r.active);
      if(r.active){
        r.track.removeAttribute('tabindex');
        r.maxLeft=Math.max(0,r.track.scrollWidth-r.track.clientWidth);
        r.top=parseFloat(getComputedStyle(r.pin).top)||58;
        r.travel=isContact(r)?clamp(r.maxLeft*.82,290,640):r.kind==='feedback'?clamp(r.maxLeft*.44,460,1540):r.kind==='clIconShowcase'?clamp(r.maxLeft*.68,450,1280):clamp(r.maxLeft*.42,650,2800);
        r.pinHeight=r.pin.offsetHeight;
        r.stage.style.setProperty('--cl-travel',r.travel+'px');
        r.stage.style.setProperty('--cl-pin-size',r.pinHeight+'px');
      }else if(wasActive){
        r.left=0;
        r.track.style.removeProperty('--rail-shift');
        r.track.tabIndex=0;
        if(isContact(r)){
          for(const card of r.slides){
            card.style.removeProperty('--cl-admin-yaw');
            card.style.removeProperty('--cl-admin-scale');
          }
        }
        r.stage.style.removeProperty('--cl-travel');
      }
    }
    const y=scrollY;
    if(hero&&on){heroTop=y+hero.getBoundingClientRect().top;heroHeight=hero.offsetHeight;heroLast=-1;}
    else if(hero){heroHeight=0;for(const p of ['--hero-rise','--hero-fall','--hero-angle'])hero.style.removeProperty(p);}
    for(const r of rails){
      if(!r.active)continue;
      const b=r.track.getBoundingClientRect(),base=usesTransform(r)?0:r.track.scrollLeft;
      r.start=y+r.stage.getBoundingClientRect().top;
      r.width=r.track.clientWidth;r.painted=NaN;r.audioLeft=undefined;
      r.metrics=r.slides.map(s=>{const d=s.getBoundingClientRect();return {c:d.left-b.left+base+d.width/2,w:d.width};});
    }
    lastY=null;
    schedule();
  }
  for(const r of rails){
    if(r.kind!=='clFileShowcase'&&!isContact(r))continue;
    const seek=left=>{
      const p=clamp(left/Math.max(1,r.maxLeft));
      lastY=null;
      window.scrollTo({top:r.start-r.top+p*r.travel,behavior:'instant'});
      schedule();
    };
    if(r.kind==='clFileShowcase'){
      // Very short screens can use the native horizontal fallback instead of pinning.
      let lastFileX=r.track.scrollLeft,lastFileMove=-Infinity,fileInput=-Infinity;
      function fileGesture(event){
        if(event.isTrusted&&!event.ctrlKey)fileInput=performance.now();
      }
      r.track.addEventListener('wheel',e=>{if(e.deltaX||e.shiftKey)fileGesture(e);},{passive:true});
      r.track.addEventListener('touchmove',fileGesture,{passive:true});
      r.track.addEventListener('pointerdown',fileGesture,{passive:true});
      r.track.addEventListener('scroll',()=>{
        const now=performance.now(),x=r.track.scrollLeft,dx=x-lastFileX;
        const dt=Math.max(12,now-lastFileMove);
        lastFileX=x;lastFileMove=now;
        if(r.active||reduced.matches||now-fileInput>450||Math.abs(dx)<.5)return;
        const max=r.track.scrollWidth-r.track.clientWidth;
        if(max>0)clSound.glide(r.kind,clamp(Math.abs(dx)/dt),clamp(x/max*2-1,-1,1)*.24);
      },{passive:true});
    }
    r.track.addEventListener('focusin',event=>{
      if(!r.active||!r.maxLeft||!event.target.matches(':focus-visible'))return;
      const slide=event.target.closest('.cl-slide,.cl-contact-portrait'), i=r.slides.indexOf(slide);
      if(i>=0)seek(r.metrics[i].c-r.width/2);
    });
    if(isContact(r)){
      r.track.addEventListener('keydown',event=>{
        if(!r.active||!['ArrowRight','ArrowLeft'].includes(event.key))return;
        event.preventDefault();seek(r.left+(event.key==='ArrowRight'?1:-1)*(r.metrics?.[0]?.w??r.width*.4));
      });
    }
  }
  feedbackRail?.track.addEventListener('pointerenter',e=>{feedbackRail.hover=e.pointerType==='mouse';});
  feedbackRail?.track.addEventListener('pointerleave',()=>{feedbackRail.hover=false;schedule();});
  addEventListener('cl-idle',schedule);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',viewportResize,{passive:true});
  addEventListener('pageshow',requestLayout);
  addEventListener('cl-layout',requestLayout);
  addEventListener('load',requestLayout,{once:true});
  reduced.addEventListener?.('change',requestLayout);
  mobile.addEventListener?.('change',requestLayout);
  if('ResizeObserver' in window){
    const obs=new ResizeObserver(requestLayout);
    const wrap=document.querySelector('#clHome');
    if(wrap)obs.observe(wrap);
    for(const r of rails)if(r.pin)obs.observe(r.pin);
  }
  layout();

})();


/* Accessible menu and lightweight, pausable idle previews. */
(() => {
  const menu=document.querySelector('.cl-top-menu');
  if(menu){
    menu.querySelector('nav').addEventListener('click',event=>{if(event.target.closest('a'))menu.open=false;});
    document.addEventListener('pointerdown',event=>{if(menu.open&&!menu.contains(event.target))menu.open=false;});
    document.addEventListener('keydown',event=>{if(menu.open&&event.key==='Escape'){menu.open=false;menu.querySelector('summary').focus();}});
  }
})();


/* Pause decorative motion outside the viewport, during scroll, or by request. */
(() => {
  if(document.documentElement.classList.contains('cl-v10'))return;
  const root=document.documentElement, reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const deck=document.querySelector('.cl-contact-deck'), rail=deck?.querySelector('.cl-social-portraits');
  let idleTimer=0;
  const idle=()=>{root.classList.toggle('cl-at-rest',!document.hidden&&!reduced.matches);dispatchEvent(new Event('cl-idle'));};
  const busy=()=>{root.classList.remove('cl-at-rest');clearTimeout(idleTimer);idleTimer=setTimeout(idle,430);};
  addEventListener('scroll',busy,{passive:true});
  document.addEventListener('visibilitychange',idle);
  const sections=[document.querySelector('#feedback'),deck].filter(Boolean);
  for(const section of sections){
    const feedback=section.id==='feedback';
    const button=feedback?document.querySelector('#cl-feedback-motion'):section.querySelector('.cl-motion-control');
    if(!button)continue;
    const update=()=>{button.hidden=reduced.matches;};
    reduced.addEventListener?.('change',update);
    button.addEventListener('click',()=>{
      const paused=section.classList.toggle('cl-motion-paused');
      dispatchEvent(new Event('cl-idle'));
      button.setAttribute('aria-pressed',String(paused));
      button.textContent=feedback?(root.lang==='en'?(paused?'Resume feedback motion':'Pause feedback motion'):(paused?'Bật chuyển động feedback':'Dừng chuyển động feedback')):(paused?'Bật chuyển động':'Dừng chuyển động');
    });
    update();
  }
  // The feedback section is sticky; observe its visible panel, not its full travel distance.
  if('IntersectionObserver' in window){
    const live=new IntersectionObserver(entries=>{
      for(const entry of entries)entry.target.closest('#feedback,.cl-contact-deck').classList.toggle('cl-motion-visible',entry.isIntersecting);
      dispatchEvent(new Event('cl-idle'));
    },{threshold:.08});
    sections.forEach(s=>live.observe(s.querySelector('.cl-scroll-pin')||s));
  }else sections.forEach(s=>s.classList.add('cl-motion-visible'));
  reduced.addEventListener?.('change',idle);
  idle();
  if(!rail)return;
  const surfaces=[...rail.querySelectorAll('.cl-contact-surface')];
  let pointer=null,suppressClick=false,last=rail.scrollLeft,reset=0;
  const tilt=(turn)=>surfaces.forEach(s=>s.style.setProperty('--contact-yaw',turn+'deg'));
  rail.addEventListener('scroll',()=>{
    const left=rail.scrollLeft;
    tilt(Math.max(-13,Math.min(13,(left-last)*1.6)));last=left;
    busy();clearTimeout(reset);reset=setTimeout(()=>tilt(0),150);
  },{passive:true});
  rail.addEventListener('pointerdown',e=>{
    const driven=deck.classList.contains('cl-vertical');
    if(!e.isPrimary||e.button!==0||(!driven&&(e.pointerType!=='mouse'||rail.scrollWidth<=rail.clientWidth)))return;
    pointer={id:e.pointerId,x:e.clientX,y:e.clientY,left:driven?-(parseFloat(rail.style.getPropertyValue('--rail-shift'))||0):rail.scrollLeft,drag:false,driven};
  });
  rail.addEventListener('pointermove',e=>{
    if(!pointer||pointer.id!==e.pointerId)return;
    const dx=e.clientX-pointer.x;
    if(!pointer.drag&&Math.abs(e.clientY-pointer.y)>Math.abs(dx)+5){pointer=null;return;}
    if(!pointer.drag&&Math.abs(dx)<6)return;
    if(!pointer.drag){pointer.drag=true;rail.setPointerCapture(e.pointerId);rail.classList.add('is-dragging');}
    if(pointer.driven)rail.dispatchEvent(new CustomEvent('cl-contact-seek',{detail:pointer.left-dx}));
    else rail.scrollLeft=pointer.left-dx;
  });
  const stop=e=>{
    if(!pointer||pointer.id!==e.pointerId)return;
    if(pointer.drag){suppressClick=true;setTimeout(()=>{suppressClick=false;},0);}
    pointer=null;rail.classList.remove('is-dragging');
  };
  for(const event of ['pointerup','pointercancel','lostpointercapture','pointerleave'])rail.addEventListener(event,e=>{
    if(event==='pointerleave'&&pointer?.drag)return;
    stop(e);
  });
  rail.addEventListener('click',e=>{if(suppressClick){e.preventDefault();e.stopPropagation();}},true);
  rail.addEventListener('dragstart',e=>e.preventDefault());
})();

/* Minimal header: tuck it away on a swipe toward the content, restore on return. */
(() => {
  const header=document.querySelector('#clTop');
  if(!header)return;
  const menu=header.querySelector('details'), root=document.documentElement;
  let anchor=scrollY, ticket=0;
  const update=()=>{
    ticket=0;
    const y=Math.max(0,scrollY), d=y-anchor;
    if(y<32||menu.open){header.classList.remove('cl-top-away');anchor=y;return;}
    // Hide after a deliberate downward scroll; reveal promptly on return.
    if(d>-7&&d<24)return;
    header.classList.toggle('cl-top-away',d>0);
    anchor=y;
  };
  if(!root.classList.contains('cl-v10'))addEventListener('scroll',()=>{if(!ticket)ticket=requestAnimationFrame(update);},{passive:true});
  addEventListener('pageshow',event=>{if(event.persisted){anchor=scrollY;header.classList.remove('cl-top-away');}});
  menu.addEventListener('toggle',()=>{if(menu.open)header.classList.remove('cl-top-away');});
  const button=header.querySelector('.cl-language');
  const pairs=[
    ['.cl-eyebrow','CriperLegend / iOS library'],
    ['.hero-sub','Config · DPI · iOS aim settings'],
    ['#cl-showcase-title','Aim settings'],
    ['#cl-file-title','Free files'],
    ['.cl-file-note','Scroll to browse 17 files.'],
    ['.cl-mobile-swipe','Swipe to see more →'],
    ['.cl-top-menu nav a[href="#clIconShowcase"]','Aim settings'],
    ['.cl-top-menu nav a[href="#page-file"]','Free files'],
    ['.cl-top-menu nav a[href="#page-zalo"]','Zalo group'],
    ['.cl-top-menu nav a[href="#page-contact"]','Contact admin'],
    ['.cl-quick-jump a[href="#page-file"]','Open library'],
    ['.cl-quick-jump a[href="#page-contact"]','Contact'],
    ['#page-zalo .sec-head','CriperLegend Zalo group'],
    ['#page-contact .sec-head','Contact admin'],
    ['#page-contact .sec-divider','Social media'],
    ['#clTikTok1 strong','TikTok Channel 1'],
    ['#clTikTok2 strong','TikTok Channel 2']
  ].map(([selector,en])=>{
    const n=document.querySelector(selector);
    return [n&&[...n.childNodes].find(c=>c.nodeType===3&&c.textContent.trim()),en];
  }).filter(([node])=>node).map(([node,en])=>({node,en,vi:node.textContent}));
  const downloadLabels=[...document.querySelectorAll('#cl-file-track :is(a,button)')].flatMap(el=>
    [...el.childNodes].filter(n=>n.nodeType===3&&/^(?:⬇️?\s*)?Tải file\s*$/i.test(n.textContent.trim()))
      .map(node=>({node,en:'Download',vi:node.textContent}))
  );
  const apply=(en)=>{
    root.lang=en?'en':'vi';
    header.querySelector(".cl-sound")?.setAttribute("aria-label",en?"Sound effects":"Âm thanh");
    (button.querySelector('.cl-language-glyph')||button).textContent=en?'VI':'EN';
    button.setAttribute('aria-label',en?'Chuyển sang Tiếng Việt':'Switch to English');
    for(const {node,en:eng,vi} of [...pairs,...downloadLabels])node.textContent=en?eng+' ':vi;
    const feedback=header.querySelector('#cl-feedback-motion');
    feedback.textContent=en?(feedback.getAttribute('aria-pressed')==='true'?'Resume feedback motion':'Pause feedback motion'):(feedback.getAttribute('aria-pressed')==='true'?'Bật chuyển động feedback':'Dừng chuyển động feedback');
    window.dispatchEvent(new Event('cl-layout'));
  };
  let en=false;
  try{en=localStorage.getItem('cl-language')==='en';}catch{}
  button.addEventListener('click',()=>{en=!en;try{localStorage.setItem('cl-language',en?'en':'vi');}catch{}apply(en);});
  apply(en);
})();

// Scroll-linked assembly: the same timeline plays in either direction.
(() => {
  if(document.documentElement.classList.contains('cl-v10'))return;
  const card=document.querySelector('.cl-code-card');
  if(!card||!('IntersectionObserver' in window)||!('ResizeObserver' in window)||!CSS.supports('animation-play-state','paused'))return;
  const canvas=card.querySelector('.cl-assembly-code'),stage=card.querySelector('.cl-code-stage'),ctx=canvas?.getContext('2d');
  const support=document.querySelector('#clIconShowcase'), supportPin=support?.querySelector('.cl-scroll-pin');
  if(!ctx||!stage)return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const tall=matchMedia('(min-height:460px)');
  const compact=matchMedia('(max-width:700px), (pointer:coarse)');
  const clamp=n=>Math.max(0,Math.min(1,n));
  const soft=n=>{n=clamp(n);return n*n*(3-2*n);};
  const mix=(a,b,t)=>a+(b-a)*t;
  const code=['const archive = [];','await assets.ready();','frame.compose();','layout.snap("ready");',
    '<section class="criper">','mount(archive);','status = "READY";','render(&library);',
    'theme = "blue";','avatar.decode();','compose({ glow });','const title = "CriperLegend";',
    'import { motion }','scene.connect();','write(buffer);','</section>',
    'const orbit = 360;','pack(node);','let spark = true;','ctx.restore();','view.commit();',
    'emit("burst");','return frame;','sync(timeline);','rotate(-45);','nextFrame();'];
  let width=1,height=1,dpr=1,near=false,visible=false,raf=0,last=0,progress=null,lines=[],streaks=[],blast=null,themeIsLight;
  let quietUntil=0;
  function seed(value) {
    let n=value;
    return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296);
  }
  function setup(light) {
    themeIsLight=light;blast=null;
    const rand=seed(14037),count=compact.matches?64:98;
    const font=compact.matches?17:22,lineHeight=font+6;
    const color=i=>'hsl('+((i*137.508+208)%360).toFixed(1)+' '+(light?78:86)+'% '+(light?30:74)+'%)';
    // Rasterize each colored line once; scrolling only composites these sprites.
    lines=Array.from({length:count},(_,i)=>{
      const label=code[i%code.length],tint=color(i);
      const sprite=document.createElement('canvas'),ink=sprite.getContext('2d');
      ink.font='800 '+font+'px ui-monospace, monospace';
      const w=Math.ceil(ink.measureText(label).width)+8;
      sprite.width=Math.ceil(w*dpr);sprite.height=Math.ceil(lineHeight*dpr);
      ink.scale(dpr,dpr);ink.font='800 '+font+'px ui-monospace, monospace';
      ink.textBaseline='middle';ink.strokeStyle=light?'#ffffffb8':'#06152bb0';ink.lineWidth=2.5;
      ink.strokeText(label,4,lineHeight*.5);ink.fillStyle=tint;ink.fillText(label,4,lineHeight*.5);
      return {sprite,w,h:lineHeight,tint,angle:(i/count+rand()*.027)*Math.PI*2,
        radius:1.08+rand()*.34,curve:(rand()-.5)*3.0,start:rand()*.22,
        end:.477+rand()*.019,slant:(rand()-.5)*1.48,gain:.78+rand()*.22};
    });
    streaks=Array.from({length:compact.matches?34:55},(_,i)=>({
      angle:(i*.618+rand()*.1)*Math.PI*2,radius:1+rand()*.34,
      curve:(rand()-.5)*1.9,start:rand()*.25,end:.50+rand()*.05,
      tint:color(i+count),weight:.55+rand()*1.3,tail:.10+rand()*.10,
      drift:(rand()-.5)*.17
    }));
  }
  const flyRadius=t=>1-Math.pow(t,1.47);
  // Draw an irregular flash, then turbulent smoke and short ballistic embers.
  // All positions are functions of scroll progress, so reverse scroll retraces the blast.
  function makeBurstSprite(rand, palette, count) {
    const tile=document.createElement('canvas');tile.width=tile.height=128;
    const brush=tile.getContext('2d');
    for(let i=0;i<count;i++){
      const a=rand()*Math.PI*2, spread=i===0?0:Math.sqrt(rand())*31;
      const x=64+Math.cos(a)*spread,y=64+Math.sin(a)*spread;
      const r=i===0?38:12+rand()*17, g=brush.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,palette[i%palette.length][0]);
      g.addColorStop(.45,palette[i%palette.length][1]);g.addColorStop(1,'#0000');
      brush.fillStyle=g;brush.fillRect(x-r,y-r,r*2,r*2);
    }
    return tile;
  }
  function setupBlast(light) {
    const rand=seed(212627),mobile=compact.matches;
    const flame=[
      makeBurstSprite(rand,[['#fffdf0','#ffdc7ac2'],['#ffc050dd','#c9411745'],['#ffed81ee','#ff8d366d']],12),
      makeBurstSprite(rand,[['#fff8cf','#ffad4ba6'],['#eb742edb','#94372a42'],['#ffc36cdf','#ec582040']],11)
    ];
    const soot=light?[['#323544a7','#4c596742'],['#665752a0','#74625a30'],['#252e416f','#6c707a32']]:
      [['#383b54aa','#69718440'],['#6a5248ac','#68495530'],['#283651a9','#a49b9640']];
    const smoke=[makeBurstSprite(rand,soot,14),makeBurstSprite(rand,soot,16)];
    const lobes=Array.from({length:mobile?10:17},(_,i)=>{
      const a=(i+rand()*.8)*2.399963;
      return {x:Math.cos(a)*(.22+rand()*.75),y:Math.sin(a)*(.25+rand()*.68),
        delay:rand()*.18, size:.47+rand()*.69, spin:(rand()-.5)*1.6,
        bias:(rand()-.5)*.13, gain:.42+rand()*.43};
    });
    const debris=Array.from({length:mobile?53:82},(_,i)=>{
      // Clumps of particles share rough directions, but distances and lifetimes vary.
      const a=i%4===0?rand()*Math.PI*2:lobes[i%lobes.length].spin*1.6+i*2.399963;
      const v=.17+rand()*.78;
      return {x:Math.cos(a)*v,y:Math.sin(a)*v*(.66+rand()*.26),delay:rand()*.21,
        life:.34+rand()*.66,flicker:rand()*6.28,gain:.62+rand()*.38,
        size:.65+rand()*2.7,tail:.027+rand()*.095,kind:i%7};
    });
    return {flame,smoke,lobes,debris};
  }
  function drawBlast(p,x0,y0,scale,light) {
    const t=(p-.486)/.302;
    if(t<=0||t>=1)return;
    if(!blast)blast=setupBlast(light);
    const {flame,smoke,lobes,debris}=blast;
    const place=(tile,x,y,w,h,angle,alpha)=>{
      if(alpha<.012)return;
      ctx.globalAlpha=alpha;
      ctx.setTransform(dpr,0,0,dpr,x*dpr,y*dpr);ctx.rotate(angle);
      ctx.drawImage(tile,-w*.5,-h*.5,w,h);
    };
    const smokeEnd=1-soft((t-.51)/.49);
    for(let i=0;i<lobes.length;i++){
      const l=lobes[i],u=clamp((t-l.delay*.62)/.87);
      if(!u||u>=1)continue;
      const r=1-Math.pow(1-u,2.25),w=scale*l.size*(.16+.29*r);
      const x=x0+scale*(l.x*r*.43+l.bias*u),y=y0+scale*(l.y*r*.27-.12*u);
      place(smoke[i%2],x,y,w*1.06,w*.91,l.spin*u,soft((u-.075)/.27)*smokeEnd*l.gain*.85);
    }
    for(let i=0;i<lobes.length;i++){
      const l=lobes[i],u=(t-l.delay*.62)/.55;
      if(u<=0||u>=1)continue;
      const r=1-Math.pow(1-u,3.0),w=scale*l.size*(.10+.33*r);
      const x=x0+scale*l.x*r*.29,y=y0+scale*(l.y*r*.20-.04*u);
      place(flame[i%2],x,y,w,w*(.82+.17*(i%3)),l.spin*u,
        soft(u/.16)*(1-soft((u-.21)/.79))*l.gain*.95);
    }
    // Short, soft flash with no enclosing edge, star, orbit or full-screen whiteout.
    const flash=soft(t/.037)*(1-soft((t-.075)/.18));
    place(flame[1],x0+scale*.018,y0-scale*.013,scale*(.21+.66*t),scale*(.20+.50*t),-.27,flash*.81);
    place(flame[0],x0-scale*.016,y0+scale*.005,scale*(.19+.54*t),scale*(.15+.51*t),.19,flash);
    ctx.setTransform(dpr,0,0,dpr,0,0);
    const ink=light?['#a83916','#ba5009','#663b2c','#cf6614','#f18c17','#bd481c','#4c5262']:
      ['#ffa353','#ffe2ac','#ff7532','#fff0c5','#ffc477','#ff8b43','#a0b3c7'];
    ctx.lineCap='round';
    for(const s of debris){
      const u=(t-s.delay)/s.life;
      if(u<=0||u>=1)continue;
      const drag=z=>1-Math.pow(1-z,2.15);
      const z=Math.max(0,u-s.tail*(1-u));
      const r=drag(u),q=drag(z);
      const dx=s.x*width*.54,dy=s.y*height*.62;
      const x=x0+dx*r,y=y0+dy*r+height*.21*u*u;
      const tx=x0+dx*q,ty=y0+dy*q+height*.21*z*z;
      const fade=soft(u/.08)*Math.pow(1-u,.79)*s.gain;
      const blink=.78+.22*Math.sin(s.flicker+u*19);
      ctx.globalAlpha=fade*.89*blink;ctx.strokeStyle=ink[s.kind];
      ctx.lineWidth=s.size*(1-u*.64);
      ctx.beginPath();ctx.moveTo(tx,ty);ctx.lineTo(x,y);ctx.stroke();
      if(s.kind===2||s.kind===3){
        const k=s.size*(1-u*.62);
        ctx.globalAlpha=fade;ctx.fillStyle=ink[s.kind];
        ctx.fillRect(x-k*.5,y-k*.5,k*1.45,k);
      }
    }
  }
  function draw(p) {
    const drawing=visible&&p>.005&&p<.79;
    canvas.classList.toggle('is-drawing',drawing);
    if(!drawing)return;
    const light=document.documentElement.dataset.theme!=='dark';
    if(light!==themeIsLight||!lines.length)setup(light);
    if(!blast&&p>.09&&p<.43)blast=setupBlast(light);
    ctx.clearRect(0,0,width,height);
    const x0=width*.5,y0=height*.51;
    for(const s of streaks) {
      const t=(p-s.start)/(s.end-s.start);
      if(t<=0||t>=1)continue;
      const q=Math.max(0,t-s.tail),r=s.radius*flyRadius(t),rr=s.radius*flyRadius(q);
      const angle=s.angle+Math.sin(t*2.5)*s.curve,back=s.angle+Math.sin(q*2.5)*s.curve+s.drift;
      const x=x0+Math.cos(angle)*r*width*.63,y=y0+Math.sin(angle)*r*height*.62;
      const tx=x0+Math.cos(back)*rr*width*.63,ty=y0+Math.sin(back)*rr*height*.62;
      ctx.globalAlpha=.68*soft(t/.15)*(1-soft((t-.67)/.33));
      ctx.lineWidth=s.weight;ctx.strokeStyle=s.tint;ctx.lineCap='round';
      ctx.beginPath();ctx.moveTo(tx,ty);ctx.quadraticCurveTo((tx+x)*.5,(ty+y)*.5-4,x,y);ctx.stroke();
      ctx.globalAlpha*=1.7;ctx.fillStyle=s.tint;ctx.fillRect(x-1,y-1,2,2);
    }
    for(const line of lines) {
      const t=(p-line.start)/(line.end-line.start);
      if(t<=0||t>=1)continue;
      const angle=line.angle+Math.sin(t*2.7)*line.curve;
      const r=flyRadius(t)*line.radius;
      const x=x0+Math.cos(angle)*r*width*.67,y=y0+Math.sin(angle)*r*height*.63;
      const scale=mix(1.05,.35,Math.pow(t,3.8));
      ctx.globalAlpha=soft(t/.12)*(1-soft((t-.81)/.19))*line.gain;
      ctx.setTransform(dpr,0,0,dpr,x*dpr,y*dpr);
      ctx.rotate(line.slant*(1-t)+Math.sin(t*10+line.angle)*.14);
      ctx.drawImage(line.sprite,-line.w*scale*.5,-line.h*scale*.5,line.w*scale,line.h*scale);
    }
    ctx.setTransform(dpr,0,0,dpr,0,0);
    drawBlast(p,x0,y0,Math.min(width,height),light);
    ctx.globalAlpha=1;
  }
  function layout() {
    const box=canvas.getBoundingClientRect();
    width=Math.max(1,box.width);height=Math.max(1,box.height);
    dpr=Math.min(devicePixelRatio||1,compact.matches?1.35:1.5);
    canvas.width=Math.round(width*dpr);canvas.height=Math.round(height*dpr);
    ctx.setTransform(dpr,0,0,dpr,0,0);lines=[];
  }
  function position() {
    const rect=card.getBoundingClientRect(),stageBox=stage.getBoundingClientRect(),h=innerHeight||document.documentElement.clientHeight;
    visible=stageBox.bottom>0&&stageBox.top<h;
    if(!card.classList.contains('is-centered'))return 1;
    if(support?.classList.contains('cl-vertical')&&supportPin){
      const railTravel=parseFloat(support.style.getPropertyValue('--cl-travel'))||0;
      const railTop=parseFloat(getComputedStyle(supportPin).top)||58;
      if(support.getBoundingClientRect().top+railTravel>railTop+2)return 0;
    }
    const stickyTop=parseFloat(getComputedStyle(stage).top)||0;
    return clamp((stickyTop-rect.top)/Math.max(1,rect.height-stageBox.height));
  }
  function render(p) {
    // At each end restore normal styling or keep the start primed; the globe runs only onscreen.
    card.classList.toggle('is-scrubbing',p<1);
    card.classList.toggle('is-orbiting',p>=.985&&visible);
    if(p<1)card.style.setProperty('--cl-scene-time',(-1000*p).toFixed(2)+'ms');
    else card.style.removeProperty('--cl-scene-time');
    draw(p);
  }
  function tick(now) {
    raf=0;
    if(reduced.matches)return;
    const goal=position(),prev=progress,ms=last?Math.min(50,now-last):17;
    last=now;
    const delta=prev===null?0:goal-prev;
    // Brief catch-up makes touch scroll smooth without swallowing the burst on a quick flick.
    const step=Math.sign(delta)*Math.min(Math.abs(delta), Math.max(Math.abs(delta)*Math.min(1,ms/78),.002),ms/610);
    progress=prev===null||!visible||Math.abs(delta-step)<.002?goal:clamp(prev+step);
    if(prev!==null&&visible&&now>=quietUntil) {
      if(prev<.496&&progress>=.496){clSound(290,74,.3);clSound(680,260,.19);quietUntil=now+155;}
      else if(prev>=.496&&progress<.496){clSound(132,460,.18);quietUntil=now+155;}
      else if(prev<.11&&progress>=.11){clSound(215,520,.16);quietUntil=now+95;}
      else if(prev<.91&&progress>=.91){clSound(515,780,.17);quietUntil=now+95;}
    }
    render(progress);
    if(visible&&Math.abs(goal-progress)>.002)raf=requestAnimationFrame(tick);
    else last=0;
  }
  const schedule=()=>{if(near&&!reduced.matches&&!raf)raf=requestAnimationFrame(tick);};
  const watch=new IntersectionObserver(entries=>{
    near=entries[entries.length-1].isIntersecting;
    if(near)schedule();
    else {
      if(raf)cancelAnimationFrame(raf);
      raf=0;last=0;visible=false;progress=position();render(progress);
    }
  },{rootMargin:'225px 0px'});
  const onResize=()=>{layout();schedule();};
  function configure(){
    if(reduced.matches||!tall.matches||!CSS.supports('height','1svh')) {
      watch.disconnect();if(raf)cancelAnimationFrame(raf);
      raf=0;last=0;progress=null;near=false;
      card.classList.remove('is-centered','is-scrubbing','is-orbiting');
      card.style.removeProperty('--cl-scene-time');canvas.classList.remove('is-drawing');
      return;
    }
    card.classList.add('is-centered');
    layout();progress=position();render(progress);watch.observe(card);
  }
  new ResizeObserver(onResize).observe(stage);
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',onResize,{passive:true});
  new MutationObserver(schedule).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  reduced.addEventListener?.('change',configure);
  compact.addEventListener?.('change',onResize);
  tall.addEventListener?.('change',configure);
  configure();
})();

/* ShareFile 10: progressive navigation, native carousels, paged library. */
(() => {
  const root=document.documentElement, wrap=document.getElementById('clHome');
  if(!root.classList.contains('cl-v10')||!wrap)return;
  const dock=document.querySelector('.cl-v10-dock'), track=document.getElementById('cl-file-track');
  const search=document.getElementById('v10-search'), filters=[...document.querySelectorAll('.v10-filter')];
  const more=document.getElementById('v10-more'), count=document.getElementById('v10-count');
  const normalized=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/đ/g,'d');
  const cards=[...track.querySelectorAll('.cl-slide')].map(e=>{
    const title=e.querySelector('.card-title')?.textContent||'',tags=[...e.querySelectorAll('.tag')].map(t=>t.textContent).join(' ');
    return {el:e,old:e.classList.contains('cl-archive-slide'),text:normalized(title+' '+tags+' '+(e.querySelector('.card-sub')?.textContent||''))};
  });
  const group={
    all:()=>true,new:c=>!c.old,old:c=>c.old,dpi:c=>/dpi|do nhay|sensi/.test(c.text),
    config:c=>/config|cau hinh|profile/.test(c.text),
    punct:c=>/dau cau/.test(c.text),voice:c=>/khau lenh|voice/.test(c.text),access:c=>/tro nang/.test(c.text)
  };
  let filter='all',limit=12,view='';
  const matches=()=>cards.filter(c=>group[filter](c)&&c.text.includes(normalized(search.value).trim()));
  function render(){
    const found=matches(), shown=new Set(found.slice(0,limit));
    for(const c of cards)c.el.hidden=!shown.has(c);
    count.textContent=root.lang==='en'?`${Math.min(limit,found.length)} of ${found.length} files`:`${Math.min(limit,found.length)}/${found.length} tệp`;
    more.hidden=found.length<=limit;
    more.textContent=root.lang==='en'?'Show more':'Xem thêm file';
    filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));
  }
  function selectFilter(f){filter=f;limit=12;render();}
  search.addEventListener('input',()=>{limit=12;render();});
  filters.forEach(b=>b.addEventListener('click',()=>selectFilter(b.dataset.filter)));
  more.addEventListener('click',()=>{limit+=12;render();});
  const pages={
    home:[wrap.querySelector('.hero'),wrap.querySelector('.cl-quick-jump'),document.getElementById('clIconShowcase')],
    files:[document.getElementById('page-file')],
    feedback:[document.getElementById('feedback')],
    contact:[document.getElementById('page-contact'),document.getElementById('page-zalo')]
  };
  for(const [key,nodes] of Object.entries(pages))nodes.filter(Boolean).forEach(n=>n.dataset.v10Page=key);
  function route(hash){
    let id;try{id=decodeURIComponent(hash.slice(1))}catch{id=hash.slice(1)}
    const target=document.getElementById(id), page=target?.closest('[data-v10-page]')?.dataset.v10Page || ({'feedback':'feedback','page-file':'files','page-contact':'contact','page-zalo':'contact'}[id])||'home';
    const changed=view!==page,wasReady=!!view;view=page;
    for(const [key,nodes] of Object.entries(pages))nodes.filter(Boolean).forEach(n=>n.hidden=key!==view);
    root.classList.add('cl-view-ready');root.dataset.clView=page;
    // Enter only a newly selected view; no animation on initial deep link or repeated tab press.
    for(const nodes of Object.values(pages))for(const node of nodes.filter(Boolean))node.classList.remove('cl-v12-page-enter');
    if(changed&&wasReady&&!matchMedia('(prefers-reduced-motion:reduce)').matches)
      for(const node of pages[view].filter(Boolean))node.classList.add('cl-v12-page-enter');
    dock.querySelectorAll('button[data-view]').forEach(a=>{if(a.dataset.view===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    if(page==='files'){
      const entry=cards.find(c=>c.el===target||c.el.contains(target));
      if(entry&&entry.el.hidden){search.value='';filter=id==='file-cu'?'old':'all';const index=matches().indexOf(entry);limit=Math.max(12,index+1);render();}
    }
    if(changed||id==='clHome')window.scrollTo(0,0);
    if(id&&id!=='clHome'&&id!=='page-file'&&id!=='feedback'&&id!=='page-contact'&&target)requestAnimationFrame(()=>target.scrollIntoView({block:'start',behavior:'instant'}));
    document.dispatchEvent(new Event('cl-v10-route'));
  }
  document.addEventListener('animationend',event=>{if(event.animationName==='cl-v12-page-enter')event.target.classList.remove('cl-v12-page-enter')});
  window.addEventListener('hashchange',()=>route(location.hash));
  function activateDock(button){
    if(!button||!dock.contains(button)||button.disabled)return;
    const hash=button.dataset.href;
    if(!hash)return;
    clSound(390,540,.12);
    if(location.hash===hash){route(hash);window.scrollTo(0,0);}
    else location.hash=hash;
  }
  dock.addEventListener('cl-v11-dock-commit',event=>activateDock(event.detail));
  dock.addEventListener('click',event=>activateDock(event.target.closest('button[data-view]')));
  document.addEventListener('click',e=>{
    const a=e.target.closest('a[href^="#"]');if(!a)return;
    const hash=a.getAttribute('href');
    if(hash==='#file-cu'){search.value='';selectFilter('old');}
    if(location.hash===hash){e.preventDefault();route(hash);if(['#clHome','#page-file','#feedback','#page-contact'].includes(hash))window.scrollTo(0,0);}
  },true);
  const reduce=matchMedia('(prefers-reduced-motion:reduce)');
  for(const id of ['cl-showcase-track','cl-feedback-track']){
    const rail=document.getElementById(id);if(!rail)continue;
    const showcase=id==='cl-showcase-track';
    const slides=[...rail.children];if(!slides.length)continue;
    let controls=null,position=null,play=null;
    if(showcase){
      // The home showcase runs automatically. Keep a pause action in the menu.
      play=document.getElementById('cl-showcase-motion');
    }else{
      controls=document.createElement('div');
      controls.className='v10-carousel-controls';
      controls.innerHTML='<span data-position></span><div><button type="button" data-prev aria-label="Ảnh trước">‹</button><button type="button" data-play aria-pressed="false">Tạm dừng</button><button type="button" data-next aria-label="Ảnh sau">›</button></div>';
      rail.before(controls);
      position=controls.querySelector('[data-position]');
      play=controls.querySelector('[data-play]');
    }
    let visible=!('IntersectionObserver' in window),paused=false,hover=false,pointerId=null;
    let timer=0,index=0,lastInput=0,direction=1;
    const refresh=()=>{
      if(position)position.textContent=(index+1)+' / '+slides.length;
      if(!play)return;
      if(showcase){
        const en=root.lang==='en';
        play.hidden=reduce.matches;
        play.textContent=paused?(en?'Resume showcase':'Tiếp tục dải ảnh'):(en?'Pause showcase':'Tạm dừng dải ảnh');
      }else{
        const stopped=paused||reduce.matches;
        play.textContent=stopped?'Phát tự động':'Tạm dừng';
        play.setAttribute('aria-pressed',String(stopped));
      }
    };
    function current(){
      if(!rail.clientWidth)return;
      const offset=rail.scrollLeft,base=slides[0].offsetLeft;
      let i=0;for(let k=1;k<slides.length;k++)if(Math.abs(slides[k].offsetLeft-base-offset)<Math.abs(slides[i].offsetLeft-base-offset))i=k;
      index=i;refresh();
    }
    function move(delta,manual=false){
      if(!rail.clientWidth)return;
      let next=index+delta;
      const max=rail.scrollWidth-rail.clientWidth;
      if(delta>0&&rail.scrollLeft>=max-4)next=0;
      else if(delta<0&&rail.scrollLeft<=4)next=slides.length-1;
      else next=(next+slides.length)%slides.length;
      rail.scrollTo({left:slides[next].offsetLeft-slides[0].offsetLeft,behavior:reduce.matches||(!showcase&&!next&&delta>0)?'instant':'smooth'});
      index=next;refresh();
      if(manual){lastInput=Date.now();clSound(300,430,.12);}
    }
    function schedule(){
      clearTimeout(timer);
      if(!visible||!rail.clientWidth||paused||(showcase&&hover)||(!showcase&&root.dataset.clView!=='feedback')||pointerId!==null||rail.matches(':focus-within')||document.hidden||reduce.matches||root.classList.contains('cl-v11-intro-active'))return;
      timer=setTimeout(()=>{
        if(Date.now()-lastInput>=(showcase?1800:3800)&&!rail.matches(':focus-within')){
          if(showcase){
            const max=rail.scrollWidth-rail.clientWidth;
            if(max>2){
              if(rail.scrollLeft>=max-4)direction=-1;
              else if(rail.scrollLeft<=4)direction=1;
              move(direction);
            }
          }else move(1);
        }
        schedule();
      },showcase?2000:3200);
    }
    controls?.querySelector('[data-prev]').addEventListener('click',()=>{move(-1,true);schedule()});
    controls?.querySelector('[data-next]').addEventListener('click',()=>{move(1,true);schedule()});
    play?.addEventListener('click',()=>{if(reduce.matches)return;paused=!paused;refresh();schedule()});
    if(showcase)document.querySelector('.cl-language')?.addEventListener('click',()=>queueMicrotask(refresh));
    const userInput=()=>{lastInput=Date.now();schedule()};
    rail.addEventListener('pointerdown',event=>{if(event.isPrimary){pointerId=event.pointerId;userInput()}},{passive:true});
    const finishPointer=event=>{if(pointerId===event.pointerId){pointerId=null;userInput()}};
    window.addEventListener('pointerup',finishPointer,{passive:true});
    window.addEventListener('pointercancel',finishPointer,{passive:true});
    rail.addEventListener('wheel',userInput,{passive:true});
    rail.addEventListener('focusin',schedule);
    rail.addEventListener('focusout',()=>queueMicrotask(schedule));
    rail.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){hover=true;schedule()}});
    rail.addEventListener('pointerleave',()=>{hover=false;schedule()});
    let settle=0;rail.addEventListener('scroll',()=>{clearTimeout(settle);settle=setTimeout(current,130)},{passive:true});
    if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;schedule()},{threshold:.25}).observe(rail);
    document.addEventListener('visibilitychange',schedule);
    document.addEventListener('cl-v10-route',()=>{hover=false;pointerId=null;schedule()});
    document.addEventListener('cl-v11-intro-done',schedule);
    reduce.addEventListener?.('change',()=>{refresh();schedule()});
    refresh();
  }
  const langButton=document.querySelector('.cl-language');
  const updateLanguage=()=>{
    const en=root.lang==='en';dock.querySelectorAll('[data-vi]').forEach(el=>el.textContent=en?el.dataset.en:el.dataset.vi);
    search.placeholder=en?'Search files by name or category':'Tìm tên file hoặc danh mục…';
    const labels={all:['Tất cả','All'],new:['File mới','New files'],old:['File cũ','Older files'],dpi:['DPI','DPI'],config:['Cấu hình','Config'],punct:['Dấu câu','Punctuation'],voice:['Khẩu lệnh','Voice commands'],access:['Trợ năng','Accessibility']};
    filters.forEach(b=>b.textContent=labels[b.dataset.filter][en?1:0]);render();
  };
  langButton?.addEventListener('click',()=>queueMicrotask(updateLanguage));updateLanguage();
  render();route(location.hash);
})();

/* ShareFile V11: selective viewport motion and independent contact-card tilt. */
(() => {
  const root=document.documentElement;
  if(!root.classList.contains('cl-v10'))return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const word=document.querySelector('.cl-v11-word');
  if(word){
    const sync=visible=>word.classList.toggle('is-in-view',visible&&!document.hidden&&!reduced.matches);
    let inView=false;
    if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{inView=entry.isIntersecting;sync(inView)},{threshold:.35}).observe(word);
    else {inView=true;sync(inView);}
    document.addEventListener('visibilitychange',()=>sync(inView));
    reduced.addEventListener?.('change',()=>sync(inView));
  }
  for(const card of document.querySelectorAll('#clContactRail .cl-contact-portrait')){
    const art=card.querySelector('.cl-contact-surface');
    let frame=0,rect=null,x=0,y=0;
    const clear=()=>{
      if(frame)cancelAnimationFrame(frame);
      frame=0;rect=null;card.classList.remove('is-tilting');
      for(const n of ['--v11-rx','--v11-ry','--v11-x','--v11-y'])art.style.removeProperty(n);
    };
    card.addEventListener('pointerenter',event=>{
      if(!fine.matches||reduced.matches||event.pointerType!=='mouse')return;
      rect=art.getBoundingClientRect();card.classList.add('is-tilting');
    });
    card.addEventListener('pointermove',event=>{
      if(!rect||reduced.matches)return;
      x=Math.max(0,Math.min(1,(event.clientX-rect.left)/Math.max(rect.width,1)));
      y=Math.max(0,Math.min(1,(event.clientY-rect.top)/Math.max(rect.height,1)));
      if(frame)return;
      frame=requestAnimationFrame(()=>{
        frame=0;
        if(!rect)return;
        art.style.setProperty('--v11-rx',((.5-y)*14).toFixed(2)+'deg');
        art.style.setProperty('--v11-ry',((x-.5)*14).toFixed(2)+'deg');
        art.style.setProperty('--v11-x',(x*100).toFixed(1)+'%');
        art.style.setProperty('--v11-y',(y*100).toFixed(1)+'%');
      });
    },{passive:true});
    card.addEventListener('pointerleave',clear);card.addEventListener('pointercancel',clear);
    card.addEventListener('blur',clear);reduced.addEventListener?.('change',clear);
    document.addEventListener('cl-v10-route',clear);
  }
  for(const button of document.querySelectorAll('#clTop .cl-top-actions button,#clTop .cl-top-menu summary')){
    let timer=0,frame=0;
    button.addEventListener('click',()=>{
      if(reduced.matches)return;
      clearTimeout(timer);if(frame)cancelAnimationFrame(frame);
      button.classList.remove('cl-v11-clicked');
      frame=requestAnimationFrame(()=>{frame=0;button.classList.add('cl-v11-clicked');timer=setTimeout(()=>button.classList.remove('cl-v11-clicked'),490)});
    });
  }
})();

/* Preload unique local image sources in a bounded queue; report only completed requests. */
(() => {
  const root=document.documentElement,intro=document.getElementById('clV11Intro');
  if(!intro||!root.classList.contains('cl-v11-intro-active'))return;
  const status=intro.querySelector('#clV11IntroStatus'),percent=intro.querySelector('#clV11IntroPercent');
  const fill=intro.querySelector('.cl-v11-progress-fill'),bar=intro.querySelector('[role="progressbar"]');
  const scene=intro.querySelector('.cl-v11-logo-scene'),started=performance.now();
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const refs=new Set();
  function include(raw){
    if(!raw)return;
    try{
      const url=new URL(raw,location.href);
      if(url.protocol==='data:'||url.origin===location.origin)refs.add(url.href);
    }catch(e){}
  }
  for(const img of document.querySelectorAll('img[src]'))include(img.getAttribute('src'));
  const queue=[...refs],total=queue.length;
  let count=0,failed=0,next=0,stopped=false,wait=0,frame=0;
  // Keep keyboard users in the dialog until the intro closes.
  for(const el of document.body.children){
    if(el===intro||el.tagName==='SCRIPT'||el.inert)continue;
    el.inert=true;el.setAttribute('data-v11-inert','');
  }
  function progress(){
    const pc=total?Math.round(count*100/total):100;
    percent.textContent=pc+'%';bar.setAttribute('aria-valuenow',String(pc));
    fill.style.transform='scaleX('+(pc/100)+')';
    status.textContent=count+' / '+total+' hình ảnh'+(failed?' · '+failed+' lỗi':'');

  }
  function finish(immediate=false){
    if(stopped)return;stopped=true;clearTimeout(wait);
    clearTimeout(window.clV11IntroGuard);
    if(frame)cancelAnimationFrame(frame);
    try{sessionStorage.setItem('cl-v11-intro-seen','1')}catch(e){}
    root.classList.remove('cl-v11-intro-active');
    document.querySelectorAll('[data-v11-inert]').forEach(el=>{el.inert=false;el.removeAttribute('data-v11-inert')});
    setTimeout(()=>{intro.hidden=true},immediate||reduced.matches?0:440);
    document.dispatchEvent(new Event('cl-v11-intro-done'));
  }
  window.clV11SkipIntro=()=>finish(true);
  document.addEventListener('cl-v11-intro-done',()=>{stopped=true;clearTimeout(wait)},{once:true});
  function complete(){
    progress();
    if(count===total){
      status.textContent=failed?'Đã chuẩn bị trang · '+failed+' ảnh chưa tải':'Sẵn sàng';
      // Hold briefly only for the final piece movement; honor the bypass and 6.2s cap.
      wait=setTimeout(()=>finish(),reduced.matches?60:Math.max(260,2280-(performance.now()-started)));
    }
  }
  function pump(){
    if(stopped||next>=total)return;
    const img=new Image();
    const url=queue[next++];
    let done=false;
    function settled(ok){
      if(done||stopped)return;
      done=true;count++;if(!ok)failed++;complete();pump();
    }
    img.onload=()=>settled(true);
    img.onerror=()=>settled(false);
    img.src=url;
    if(img.complete)queueMicrotask(()=>settled(img.naturalWidth>0));
  }
  progress();
  if(total===0)complete();
  else for(let i=0;i<Math.min(total,4);i++)pump();
  // Pointer movement only on the little logo scene; no animation loop when idle.
  scene.addEventListener('pointermove',event=>{
    if(stopped||reduced.matches||event.pointerType!=='mouse')return;
    const rect=scene.getBoundingClientRect(),x=event.clientX-rect.left,y=event.clientY-rect.top;
    if(frame)cancelAnimationFrame(frame);
    frame=requestAnimationFrame(()=>{
      frame=0;scene.style.setProperty('--ix',((.5-y/rect.height)*16).toFixed(1)+'deg');
      scene.style.setProperty('--iy',((x/rect.width-.5)*16).toFixed(1)+'deg');
    });
  },{passive:true});
  scene.addEventListener('pointerleave',()=>{
    if(frame)cancelAnimationFrame(frame);frame=0;scene.style.removeProperty('--ix');scene.style.removeProperty('--iy');
  });
})();


/* One polished, softly deforming optical capsule; never joins distant tabs. */
function clV11LiquidDock(pill){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
 svg.setAttribute('aria-hidden','true');svg.setAttribute('focusable','false');
 const defs=document.createElementNS(ns,'defs');
 for(const [id,classes] of [['clDockGlass',['cl-liquid-top','cl-liquid-mid','cl-liquid-bottom']],['clDockRim',['cl-liquid-edge-top','cl-liquid-edge-top','cl-liquid-edge-bottom']]]){
   const grad=document.createElementNS(ns,'linearGradient');grad.id=id;grad.setAttribute('x1','0');grad.setAttribute('y1','0');grad.setAttribute('x2','0');grad.setAttribute('y2','1');
   classes.forEach((name,i)=>{const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',[0,.42,1][i]);stop.setAttribute('class',name);grad.append(stop)});defs.append(grad);
 }
 path.setAttribute('class','cl-v11-liquid-shape');svg.append(defs,path);pill.append(svg);pill.classList.add('cl-v11-liquid');
 let current=null,destination=null,raf=0;
 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),lerp=(a,b,t)=>a+(b-a)*t;
 const f=v=>Math.round(v*100)/100;
 function draw(b){
  current=b;
  const {left:L,right:R,cy:y,h,waist=0}=b,r=h/2;
  const a=L+r,z=R-r,mid=(a+z)/2,neck=r-waist,bend=Math.max(0,(z-a)*.26);
  path.setAttribute('d',[
   'M',f(a),f(y-r),
   'C',f(a+bend),f(y-r),f(mid-bend*.6),f(y-neck),f(mid),f(y-neck),
   'C',f(mid+bend*.6),f(y-neck),f(z-bend),f(y-r),f(z),f(y-r),
   'A',f(r),f(r),0,0,1,f(z),f(y+r),
   'C',f(z-bend),f(y+r),f(mid+bend*.6),f(y+neck),f(mid),f(y+neck),
   'C',f(mid-bend*.6),f(y+neck),f(a+bend),f(y+r),f(a),f(y+r),
   'A',f(r),f(r),0,0,1,f(a),f(y-r),'Z'
  ].join(' '));
 }
 function stop(){if(raf)cancelAnimationFrame(raf);raf=0;destination=null}
 function move(g,instant){
  const t={left:g.x+.9,right:g.x+g.w-.9,cy:g.y+g.h/2,h:g.h-1.8,base:g.w-1.8,waist:0};
  if(destination&&Object.keys(t).every(k=>destination[k]===t[k]))return;
  const prior=destination;stop();destination=t;
  if(instant||!current){draw(t);return}
  const from={...current},fromCenter=(from.left+from.right)/2,toCenter=(t.left+t.right)/2,dir=Math.sign(toCenter-fromCenter)||1;
  // A quick soft stretch on one adjacent move only. Far jumps glide a single capsule.
  const adjacent=Math.abs(toCenter-(prior?(prior.left+prior.right)/2:fromCenter))<=t.base*1.40;
  const amplitude=adjacent?Math.min(t.base*.20,t.h*.36,Math.abs(toCenter-fromCenter)*.18):0;
  const started=performance.now(),duration=adjacent?235:210;
  function step(now){
   const q=clamp((now-started)/duration,0,1),ease=1-Math.pow(1-q,3.15),pulse=Math.sin(Math.PI*q)*Math.max(0,1-q*.20);
   const center=lerp(fromCenter,toCenter,ease),base=lerp(from.base,t.base,ease),h=lerp(from.h,t.h,ease),cy=lerp(from.cy,t.cy,ease);
   const stretched=clamp((from.right-from.left-from.base)*Math.pow(1-q,4)+amplitude*pulse,0,base*.24);
   // Rear has a little more volume than the leading cap, like a soft droplet.
   const L=center-base/2-stretched*(dir>0?.68:.32),R=center+base/2+stretched*(dir>0?.32:.68);
   const waist=adjacent?Math.min(h*.045,Math.max(0,(from.waist||0)*Math.pow(1-q,3)+amplitude*pulse*.115)):0;
   draw({left:L,right:Math.max(L+h,R),cy,h,base,waist});
   if(q<1)raf=requestAnimationFrame(step);else{raf=0;draw(t)}
  }
  raf=requestAnimationFrame(step);
 }
 return {move,stop};
}
/* V11.1: persistent group hover and release-to-select dock drag. */
(() => {
 const root=document.documentElement;
 if(!root.classList.contains('cl-v10'))return;
 const motion=matchMedia('(prefers-reduced-motion:no-preference)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const eligible=el=>!el.matches(':disabled,[aria-disabled="true"]')&&!el.hidden;
 for(const [selector,items,drag] of [['.cl-v10-dock','button[data-view]',true],['.v10-filters','button',false]]){
  const rail=document.querySelector(selector);if(!rail)continue;
  const pill=document.createElement('span');
  pill.className='cl-v11-hover-pill';pill.setAttribute('aria-hidden','true');
  rail.prepend(pill);rail.classList.add('cl-v11-float-ready');
  const fluid=drag?clV11LiquidDock(pill):null;
  const targets=[...rail.querySelectorAll(items)];
  let point=null,geometry=[],frame=0,revealFrame=0,present=false,last=null,dirty=true,gesture=null,suppressClickUntil=0;
  function measure(){
   dirty=false;
   geometry=targets.filter(eligible).map(el=>({el,x:el.offsetLeft,y:el.offsetTop,w:el.offsetWidth,h:el.offsetHeight})).filter(g=>g.w>1&&g.h>1);
  }
  function nearest(x,y){
   let best=null,bestRow=Infinity,bestGap=Infinity,bestMid=Infinity;
   for(const g of geometry){
    const row=Math.max(g.y-y,0,y-(g.y+g.h)),gap=Math.max(g.x-x,0,x-(g.x+g.w)),mid=Math.abs(x-(g.x+g.w/2));
    if(row===0&&gap===0)return g;
    if(row<bestRow||(row===bestRow&&(gap<bestGap||(gap===bestGap&&(mid<bestMid||(mid===bestMid&&g.el===last?.el)))))){
      best=g;bestRow=row;bestGap=gap;bestMid=mid;
    }
   }return best;
  }
  function within(rect,p){return p.x>=rect.left&&p.x<=rect.right&&p.y>=rect.top&&p.y<=rect.bottom}
  function conceal(){
   if(frame)cancelAnimationFrame(frame);if(revealFrame)cancelAnimationFrame(revealFrame);
   frame=revealFrame=0;point=null;present=false;fluid?.stop();
   rail.classList.remove('is-hovering');pill.classList.remove('is-positioning');
  }
  function flush(){
   frame=0;
   if(!point||!motion.matches||(!fine.matches&&!gesture)||!rail.getClientRects().length){conceal();return}
   if(dirty)measure();if(!geometry.length){conceal();return}
   const rect=rail.getBoundingClientRect();
   if(!within(rect,point)){conceal();return}
   const g=nearest(point.x-rect.left-rail.clientLeft,point.y-rect.top-rail.clientTop);
   if(!g)return;
   const fresh=!present;
   if(fresh){pill.classList.add('is-positioning');present=true}
   if(fluid)fluid.move(g,fresh);
   else{
    if(!last||g.x!==last.x||g.y!==last.y)pill.style.transform='translate3d('+g.x+'px,'+g.y+'px,0)';
    if(!last||g.w!==last.w)pill.style.width=g.w+'px';
    if(!last||g.h!==last.h)pill.style.height=g.h+'px';
   }
   last=g;
   if(pill.classList.contains('is-positioning')&&!revealFrame){
    revealFrame=requestAnimationFrame(()=>{revealFrame=0;if(!present)return;pill.classList.remove('is-positioning');rail.classList.add('is-hovering')});
   }
  }
  const schedule=()=>{if(point&&!frame)frame=requestAnimationFrame(flush)};
  const update=event=>{
   if(!motion.matches||(!gesture&&(event.pointerType!=='mouse'||!fine.matches)))return;
   point={x:event.clientX,y:event.clientY};schedule();
  };
  rail.addEventListener('pointerenter',event=>{dirty=true;update(event)},{passive:true});
  rail.addEventListener('pointermove',event=>{if(!gesture||event.pointerId===gesture.id)update(event)},{passive:true});
  rail.addEventListener('pointerleave',conceal,{passive:true});
  const geometryChanged=()=>{dirty=true;schedule()};
  if('ResizeObserver' in window){
    const resize=new ResizeObserver(geometryChanged);resize.observe(rail);targets.forEach(el=>resize.observe(el));
  }else window.addEventListener('resize',geometryChanged,{passive:true});
  fine.addEventListener?.('change',()=>{if(!fine.matches&&!gesture)conceal();else geometryChanged()});
  motion.addEventListener?.('change',()=>{if(!motion.matches)conceal();else geometryChanged()});
  document.addEventListener('cl-v10-route',geometryChanged);
  window.addEventListener('scroll',schedule,{passive:true});
  if(!drag){rail.addEventListener('pointercancel',conceal,{passive:true});continue}
  rail.addEventListener('pointerdown',event=>{
   if(!event.isPrimary||event.button!==0||gesture)return;
   gesture={id:event.pointerId};dirty=true;suppressClickUntil=Infinity;
   rail.classList.add('is-dragging');
   try{rail.setPointerCapture(event.pointerId)}catch(e){}
   update(event);
  },{passive:true});
  function endGesture(event,commit){
   if(!gesture||event.pointerId!==gesture.id)return;
   gesture=null;rail.classList.remove('is-dragging');suppressClickUntil=Date.now()+750;
   if(rail.hasPointerCapture(event.pointerId))try{rail.releasePointerCapture(event.pointerId)}catch(e){}
   if(commit){
    measure();
    const rect=rail.getBoundingClientRect(),p={x:event.clientX,y:event.clientY};
    if(within(rect,p)){
     const g=nearest(p.x-rect.left-rail.clientLeft,p.y-rect.top-rail.clientTop);
     if(g)rail.dispatchEvent(new CustomEvent('cl-v11-dock-commit',{detail:g.el}));
    }
   }
   if(commit&&event.pointerType==='mouse'&&fine.matches)update(event);else conceal();
  }
  rail.addEventListener('pointerup',event=>endGesture(event,true));
  rail.addEventListener('pointercancel',event=>endGesture(event,false));
  rail.addEventListener('lostpointercapture',event=>{if(gesture)endGesture(event,false)});
  rail.addEventListener('click',event=>{
   // Pointer activation is handled only by release. Keep keyboard/assistive click as native fallback.
   if(event.detail!==0&&Date.now()<suppressClickUntil){event.preventDefault();event.stopImmediatePropagation()}
  },true);
 }
})();

/* Layered winter depth: decorative-only, scoped to visible dark contact page. */
(() => {
 const root=document.documentElement,page=document.getElementById('page-contact'),strip=page?.querySelector('.cl-contact-strip');
 if(!page||!strip)return;
 const motion=matchMedia('(prefers-reduced-motion:no-preference)'),small=matchMedia('(max-width:520px)');
 let visible=false,ready=false,lastSmall=null;
 const layers=['back','front'].map(depth=>{const el=document.createElement('div');el.className='cl-v12-snow cl-v12-snow-'+depth;el.setAttribute('aria-hidden','true');strip.append(el);return el});
 function populate(){
  lastSmall=small.matches;ready=true;
  for(let depth=0;depth<2;depth++){
   const layer=layers[depth],count=small.matches?(depth?10:20):(depth?15:29);
   layer.replaceChildren();
   for(let i=0;i<count;i++){
    const n=document.createElement('i'),seed=(i*47+depth*31+17)%101/101;
    n.style.setProperty('--x',((i*29+depth*47+8)%97)+'%');
    n.style.setProperty('--size',(depth?5+seed*7:1.5+seed*2.6).toFixed(1)+'px');
    n.style.setProperty('--alpha',(depth?.32+seed*.34:.32+seed*.46).toFixed(2));
    const duration=depth?7+seed*4:12+seed*7;
    n.style.setProperty('--duration',duration.toFixed(2)+'s');
    n.style.setProperty('--delay',(-duration*((i*17+depth*11)%100)/100).toFixed(2)+'s');
    n.style.setProperty('--drift',((i%2?1:-1)*(8+seed*(depth?28:12))).toFixed(0)+'px');layer.append(n);
   }
  }
 }
 function sync(){
  const active=visible&&!document.hidden&&!page.hidden&&root.dataset.theme==='dark'&&root.dataset.clView==='contact'&&motion.matches;
  if(active){
    if(!ready||lastSmall!==small.matches)populate();
    strip.style.setProperty('--fall',Math.ceil(strip.clientHeight+12)+'px');
  }
  page.classList.toggle('cl-v12-winter-live',active);
 }
 if('IntersectionObserver'in window)new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()},{threshold:0.01}).observe(strip);
 else visible=true;
 if('ResizeObserver'in window)new ResizeObserver(sync).observe(strip);
 new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme','data-cl-view']});
 document.addEventListener('cl-v10-route',sync);document.addEventListener('visibilitychange',sync);
 motion.addEventListener?.('change',sync);small.addEventListener?.('change',sync);sync();
})();

/* One-shot header arrival after opening screen, and translated tooltips. */
(() => {
 const header=document.getElementById('clTop'),root=document.documentElement;
 if(!header)return;
 const reduce=matchMedia('(prefers-reduced-motion:reduce)');
 let arrived=false;
 function arrive(){
  if(arrived)return;arrived=true;
  if(reduce.matches)return;
  header.classList.add('cl-v13-header-enter');
  setTimeout(()=>header.classList.remove('cl-v13-header-enter'),550);
 }
 if(root.classList.contains('cl-v11-intro-active'))document.addEventListener('cl-v11-intro-done',arrive,{once:true});else requestAnimationFrame(arrive);
 const theme=header.querySelector('#themeToggle'),language=header.querySelector('.cl-language'),sound=header.querySelector('.cl-sound'),menu=header.querySelector('.cl-top-menu summary');
 function titles(){
  const en=root.lang==='en';
  if(theme)theme.title=en?(root.dataset.theme==='dark'?'Switch to light mode':'Switch to dark mode'):(root.dataset.theme==='dark'?'Chuyển sang giao diện sáng':'Chuyển sang giao diện tối');
  if(language)language.title=en?'Chuyển sang Tiếng Việt':'Switch to English';
  if(sound){sound.setAttribute('aria-label',en?'Sound effects':'Hiệu ứng âm thanh');sound.title=en?(sound.getAttribute('aria-pressed')==='true'?'Mute sound effects':'Enable sound effects'):(sound.getAttribute('aria-pressed')==='true'?'Tắt hiệu ứng âm thanh':'Bật hiệu ứng âm thanh');}
  if(menu)menu.title=en?'Menu':'Danh mục';
 }
 new MutationObserver(titles).observe(root,{attributes:true,attributeFilter:['lang','data-theme']});
 if(sound)new MutationObserver(titles).observe(sound,{attributes:true,attributeFilter:['aria-pressed']});
 titles();
})();
