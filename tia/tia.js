/* Tia web companion. Source artwork: owner's exact existing Work pet. */
(() => {
  "use strict";
  if(document.getElementById("cl-tia-pet")) return;
  const script=document.currentScript;
  const spriteSrc=script?new URL("./assets/tia-cursor-v2.webp",script.src).href:null;
  const init=()=>{
    if(document.getElementById("cl-tia-pet"))return;
    const el=document.createElement("button");
    el.id="cl-tia-pet";
    el.type="button";
    el.setAttribute("aria-label","Tia — chạm để bé nhảy");
    el.title="Tia";
    el.hidden=true;
    const sprite=document.createElement("span");sprite.className="cl-tia-sprite";
    sprite.setAttribute("aria-hidden","true");el.appendChild(sprite);
    const bubble=document.createElement("span");bubble.className="cl-tia-bubble";
    bubble.hidden=true;bubble.setAttribute("aria-hidden","true");el.appendChild(bubble);
    document.body.appendChild(el);
    const reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
    const state={point:null,dir:-1,jump:0,timer:0,layoutRaf:0,lookRaf:0,loaded:false,lastPos:null,registered:false};
    const controlsSelector="a[href],button,input,textarea,select,summary,[role=button],[role=link],[contenteditable=true],.cl-v10-dock,.bottom-nav,.visitor-badge,.swipe-hint,.topbar,.cl-top,#themeToggle";
    const overlaySelector="dialog[open],[aria-modal=true][aria-hidden=false],.cl-v11-intro";
    const lines={
      vi:["Tia chào anh nha! 🩵","Tia đang canh góc này nè!","Nhớ uống nước đó nha!","Chậm mà chắc, anh ơi!","Chạm Tia thử xem! ✨","Hôm nay vui nha anh!","Tia bé xíu nhưng siêu chăm!","Nghỉ mắt một chút nha!"],
      en:["Tia says hi! 🩵","Keeping watch!","Stay hydrated!","Slow and steady!","Tap Tia! ✨","Have a lovely day!","Tiny but mighty!","Rest your eyes a bit!"]
    };
    let talkTimer=0,talkEnd=0,lastLine=-1;
    function dismissTalk(){clearTimeout(talkEnd);talkEnd=0;bubble.hidden=true;}
    function scheduleTalk(delay=35000+Math.random()*30000){
      clearTimeout(talkTimer);
      if(!document.hidden)talkTimer=setTimeout(()=>{say();scheduleTalk();},delay);
    }
    function safeBubble(){
      const r=bubble.getBoundingClientRect();
      return r.left>=5&&r.right<=window.innerWidth-5&&r.top>=5&&r.bottom<=window.innerHeight-5&&!rects().some(b=>intersects(r,b,4));
    }
    function say(){
      if(el.hidden||document.hidden||blockingOverlay())return;
      const messages=lines[document.documentElement.lang==="en"?"en":"vi"];
      let i=Math.floor(Math.random()*messages.length);
      if(i===lastLine)i=(i+1)%messages.length;
      lastLine=i;bubble.textContent=messages[i];bubble.hidden=false;
      if(!safeBubble()){dismissTalk();return;}
      clearTimeout(talkEnd);talkEnd=setTimeout(dismissTalk,4500);
    }
    const max=(a,b)=>Math.max(a,b);
    const finite=(n,d=0)=>Number.isFinite(n)?n:d;
    function pose(row,col,name){
      sprite.style.backgroundPosition=(col*100/7)+"% "+(row*100/2)+"%";
      el.dataset.tiaPose=name;
    }
    function lookNeutral(){state.dir=-1;pose(2,0,"neutral");}
    function stopJump(){clearTimeout(state.timer);state.timer=0;state.jump=0;}
    function updateLook(){
      state.lookRaf=0;
      if(reduce.matches||el.hidden||!state.point||state.jump){if(reduce.matches&&!state.jump)lookNeutral();return;}
      const r=el.getBoundingClientRect(),dx=state.point.x-(r.left+r.width/2),dy=state.point.y-(r.top+r.height*.40);
      if(Math.hypot(dx,dy)<13){lookNeutral();return;}
      // The exact Work atlas defines 0° as UP and increments clockwise.
      const angle=(Math.atan2(dx,-dy)*180/Math.PI+360)%360;
      const dir=Math.round(angle/22.5)%16;
      if(state.dir===dir)return;
      state.dir=dir;pose(Math.floor(dir/8),dir%8,String(dir));
    }
    function scheduleLook(){if(!state.lookRaf)state.lookRaf=requestAnimationFrame(updateLook);}
    function move(e){
      if(el.hidden||reduce.matches||document.hidden||!(e.pointerType==="mouse"||e.pointerType==="pen"))return;
      state.point={x:e.clientX,y:e.clientY};scheduleLook();
    }
    function touch(e){
      if(el.hidden||reduce.matches||e.pointerType!=="touch"||el.contains(e.target))return;
      state.point={x:e.clientX,y:e.clientY};scheduleLook();
    }
    function neutralOnExit(){state.point=null;if(!state.jump)lookNeutral();}
    function jump(){
      if(el.hidden||reduce.matches||document.hidden)return;
      stopJump();state.jump=1;
      let f=0;
      const next=()=>{
        if(el.hidden||reduce.matches||document.hidden){stopJump();lookNeutral();return;}
        if(f>=5){stopJump();lookNeutral();scheduleLook();return;}
        pose(2,1+f,"jump-"+f);f++;state.timer=setTimeout(next,90);
      };
      next();
    }
    function visible(node){
      if(!node||!node.isConnected||node.hidden||node.getAttribute("aria-hidden")==="true")return false;
      const s=getComputedStyle(node);if(s.display==="none"||s.visibility==="hidden"||Number(s.opacity)===0)return false;
      return true;
    }
    function blockingOverlay(){
      for(const n of document.querySelectorAll(overlaySelector)){
        if(!visible(n))continue;
        const r=n.getBoundingClientRect();
        if(r.width>40&&r.height>40)return true;
      }
      return false;
    }
    function intersects(a,b,gap=5){return a.left < b.right+gap&&a.right>b.left-gap&&a.top<b.bottom+gap&&a.bottom>b.top-gap;}
    function hide(){
      el.hidden=true;dismissTalk();stopJump();state.lastPos=null;lookNeutral();
    }
    function rects(){
      const w=window.innerWidth,h=window.innerHeight;
      // Rect reads happen only during coalesced scroll/resize/layout changes,
      // never on ordinary mouse movement. Skip occluded and offscreen controls.
      const out=[];
      for(const n of document.querySelectorAll(controlsSelector)){
        if(n===el||el.contains(n)||!n.isConnected||n.hidden||n.closest("[hidden],[inert],[aria-hidden=true]"))continue;
        const r=n.getBoundingClientRect();
        if(r.width<=0||r.height<=0||r.bottom<0||r.top>h||r.right<0||r.left>w)continue;
        if(!visible(n))continue;
        out.push({left:r.left,right:r.right,top:r.top,bottom:r.bottom,node:n});
      }
      return out;
    }
    function layout(){
      state.layoutRaf=0;
      if(!state.loaded||document.hidden||blockingOverlay()||(window.visualViewport&&window.visualViewport.scale>1.1)){hide();return;}
      // Hidden buttons have no offset box; computed explicit CSS sizes remain usable.
      const s=getComputedStyle(el),w=finite(parseFloat(s.width),66),h=finite(parseFloat(s.height),71.5);
      const iw=window.innerWidth,ih=window.innerHeight;
      if(iw<272||ih<350||!w||!h){hide();return;}
      const pad=10;
      const left=max(pad,finite(parseFloat(s.getPropertyValue("--tia-safe-left")))+pad);
      const right=iw-w-max(pad,finite(parseFloat(s.getPropertyValue("--tia-safe-right")))+pad);
      const bottom=ih-h-max(pad,finite(parseFloat(s.getPropertyValue("--tia-safe-bottom")))+pad);
      const minTop=max(ih*.43,finite(parseFloat(s.getPropertyValue("--tia-safe-top")))+pad);
      const obstacles=rects();
      const valid=(x,y)=>{
        if(y<minTop||x<0||x+w>iw||y+h>ih)return false;
        const r={left:x,right:x+w,top:y,bottom:y+h};
        return !obstacles.some(b=>intersects(r,b));
      };
      // Keep the pet near the lower corners. If the centered dock takes the
      // bottom space, find its top edge and try immediately above it.
      const options=[];
      for(const x of [left,right]){
        const r={left:x,right:x+w,top:bottom,bottom:bottom+h};
        const ys=[bottom];
        for(const b of obstacles){
          if(r.left<b.right+7&&r.right>b.left-7&&b.bottom>=minTop&&b.top<ih)
            ys.push(b.top-h-8);
        }
        // Prefer the lowest valid slot; de-duplicate tiny variations.
        for(const y of [...new Set(ys.map(Math.floor))].sort((a,b)=>b-a))
          if(valid(x,y))options.push({x,y});
      }
      options.sort((a,b)=>b.y-a.y||a.x-b.x);
      // Preserve a valid current slot when content scrolls under the companion.
      const p=state.lastPos,chosen=p&&valid(p.x,p.y)&&p.x===left||p&&valid(p.x,p.y)&&p.x===right?p:options[0];
      if(!chosen){hide();return;}
      el.style.left=chosen.x+"px";el.style.top=chosen.y+"px";
      state.lastPos=chosen;el.hidden=false;
      el.classList.toggle("cl-tia-right",chosen.x>iw/2);
      if(!bubble.hidden&&!safeBubble())dismissTalk();scheduleLook();
    }
    function scheduleLayout(){if(!state.layoutRaf)state.layoutRaf=requestAnimationFrame(layout);}
    function preferences(){
      if(reduce.matches){stopJump();state.point=null;lookNeutral();el.setAttribute("aria-label","Tia — chuyển động giảm");}
      else el.setAttribute("aria-label","Tia — chạm để bé nhảy");
      scheduleLayout();
    }
    function visibility(){
      if(document.hidden){clearTimeout(talkTimer);hide();return;}scheduleLayout();scheduleTalk(12000);
    }
    el.addEventListener("click",()=>{jump();say();scheduleTalk();});
    document.addEventListener("pointermove",move,{passive:true});
    document.addEventListener("pointerdown",touch,{passive:true});
    document.documentElement.addEventListener("pointerleave",neutralOnExit,{passive:true});
    window.addEventListener("blur",neutralOnExit,{passive:true});
    window.addEventListener("scroll",scheduleLayout,{passive:true,capture:true});
    window.addEventListener("resize",scheduleLayout,{passive:true});
    window.visualViewport?.addEventListener("resize",scheduleLayout,{passive:true});
    document.addEventListener("visibilitychange",visibility);
    if(reduce.addEventListener)reduce.addEventListener("change",preferences);else reduce.addListener?.(preferences);
    const observer=new MutationObserver((records)=>{
      // Ignore our own pose and fixed positioning attributes.
      if(records.some(r=>r.target!==el&&r.target!==sprite&&r.target!==bubble))scheduleLayout();
    });
    observer.observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["hidden","inert","aria-hidden","open","class"]});
    if("ResizeObserver" in window){const ro=new ResizeObserver(scheduleLayout);for(const n of document.querySelectorAll(".cl-v10-dock,.bottom-nav,.visitor-badge,.topbar,.cl-top"))ro.observe(n);}
    // Avoid a blank interactive overlay if the asset is missing or can't decode.
    const img=new Image();img.onload=()=>{state.loaded=true;lookNeutral();preferences();scheduleTalk(10000);};
    img.onerror=()=>hide();if(spriteSrc)img.src=spriteSrc;else hide();
  };
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();
})();
