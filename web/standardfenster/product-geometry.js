'use strict';

// Parametric demonstration geometry. Dimensions and visible mechanisms are
// illustrative: these are not SIMAR CAD assets or validated fabrication models.
(() => {
  const identity = p => p;
  const move = (x,y,z) => p => [p[0]+x,p[1]+y,p[2]+z];
  const hingeY = (x,z,angle) => ([px,py,pz]) => {
    const dx=px-x,dz=pz-z,c=Math.cos(angle),s=Math.sin(angle);
    return [x+dx*c+dz*s,py,z-dx*s+dz*c];
  };
  const tiltX = (y,z,angle) => ([px,py,pz]) => {
    const dy=py-y,dz=pz-z,c=Math.cos(angle),s=Math.sin(angle);
    return [px,y+dy*c-dz*s,z+dy*s+dz*c];
  };
  const clamp = value => Math.max(0,Math.min(1,value));
  const dark = [34,46,47], metal = [183,192,190], glass = [173,211,216];
  function build(model,state,colors) {
    const W=state.width/1000,H=state.height/1000;
    const t=clamp(state.progress || 0), base=colors[state.color].rgb;
    const meshes=[];
    function box(x,y,z,w,h,d,color=base,transform=identity,kind='solid') {
      if (w<=0 || h<=0 || d<=0) return;
      const points=[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]]
        .map(([a,b,c]) => transform([x+a*w/2,y+b*h/2,z+c*d/2]));
      meshes.push({points,color,kind});
    }
    function frame(x,y,z,w,h,bar,depth,color=base,transform=identity,bottom=true) {
      box(x-w/2+bar/2,y,z,bar,h,depth,color,transform);
      box(x+w/2-bar/2,y,z,bar,h,depth,color,transform);
      box(x,y+h/2-bar/2,z,w-2*bar,bar,depth,color,transform);
      if (bottom) box(x,y-h/2+bar/2,z,w-2*bar,bar,depth,color,transform);
    }
    function pane(x,y,z,w,h,transform=identity) {
      box(x,y,z,w,h,.014,glass,transform,'glass');
      // Subtle reflections travel with the actual pane, on both sides.
      for (const side of [-1,1]) {
        box(x-w*.24,y,z+side*.008,w*.038,h*.94,.001,[207,231,230],transform,'reflection');
        box(x-w*.17,y,z+side*.008,w*.012,h*.94,.001,[225,239,237],transform,'reflection');
      }
    }
    function handle(x,y,z,transform=identity,pull=false) {
      box(x,y,z,.025,.062,.019,metal,transform);
      box(x,y-(pull?0:.031),z+.025,.019,pull?.29:.11,.024,[210,217,213],transform);
      if(pull) for(const yy of [-.12,.12]) box(x,y+yy,z+.011,.018,.022,.04,metal,transform);
    }
    function hinges(x,h,z,transform=identity) {
      for(const yy of [-h*.34,h*.34]) box(x,yy,z,.021,.075,.026,metal,transform);
    }
    function sash(x,y,z,w,h,bar,transform=identity) {
      frame(x,y,z,w+.006,h+.006,.012,.047,dark,transform);
      frame(x,y,z+.008,w,h,bar,.065,base,transform);
      frame(x,y,z+.019,w-2*bar+.01,h-2*bar+.01,.01,.023,dark,transform);
      pane(x,y,z+.009,w-2*bar-.012,h-2*bar-.012,transform);
    }
    if(model.category==='windows') {
      const depth=(model.depth || 80)/1000;
      const slim=model.id==='illumia-evo', fullGlass=['klimaglass','klimatek','klimatek-alu'].includes(model.id);
      const bar=slim?.048:.063, sw=W-2*bar-.008,sh=H-2*bar-.008;
      frame(0,0,0,W,H,bar,depth);
      const side=state.opening==='left'?-1:1;
      const pivot=model.id==='schwingfenster';
      const transform=pivot ? tiltX(0,.025,t*Math.PI*.45) : state.tilt ? tiltX(-sh/2,.025,t*.18) : hingeY(side*sw/2,.025,side*t*Math.PI*.48);
      sash(0,0,.025,sw,sh,slim?.039:fullGlass?.025:.056,transform);
      if(fullGlass) {
        // Glass-faced sash: the interior front covers the broad sash profile.
        box(0,0,.069,sw-.015,sh-.015,.008,[113,151,158],transform,'glass');
        pane(0,0,.075,sw-.071,sh-.071,transform);
      }
      if(model.id==='nature') {
        // Exterior finish is a neutral example; wood veneer is shown inside.
        frame(0,0,-depth/2-.003,W,H,bar,.006,colors.white.rgb);
        frame(0,0,-.011,sw,sh,.056,.006,colors.white.rgb,transform);
      }
      if(['klimalux-alu','klimatek','klimatek-alu','ibrida'].includes(model.id)) {
        const alu=base.map(v=>Math.min(245,Math.round(v*.94+9)));
        frame(0,0,-depth/2-.006,W,H,bar,.012,alu);
        frame(0,0,-.017,sw,sh,fullGlass?.03:.05,.012,alu,transform);
      }
      if(pivot) {
        handle(0,-sh/2+.035,.083,transform);
        for(const sign of [-1,1])box(sign*(sw/2-.009),0,.035,.028,.05,.035,metal);
      } else {
        handle(-side*(sw/2-.027),0,.083,transform);
        hinges(side*(sw/2-.009),sh,.064,transform);
      }
    } else if(model.category==='sliding') {
      const triple=state.opening==='three-rails', n=triple?3:2;
      const fibralux=model.id==='fibralux', psk=model.id==='parallel-schiebe-kipp';
      const depth=fibralux?.185:triple?.205:.14,bar=fibralux?.046:.065;
      frame(0,0,-.005,W,H,bar,depth,base,identity,false);
      box(0,-H/2+.019,-.005,W,.038,depth,metal);
      for(let i=0;i<n;i++) {
        const z=(i-(n-1)/2)*.07;
        box(0,-H/2+.044,z,W-.04,.012,.013,metal);
        box(0,H/2-.037,z,W-.04,.014,.011,dark);
      }
      const inner=W-2*bar,sw=inner/n+.018,sh=H-bar-.065;
      for(let i=0;i<n;i++) {
        const x=-inner/2+inner/n*(i+.5), fixed=i===n-1;
        const z=(n-1-i)*.075-.042;
        let transform=identity;
        if(!fixed) {
          const travel=inner/n*(n-1-i);
          if(psk && state.tilt) transform=tiltX(-sh/2,z,t*.12);
          else if(psk) transform=move(travel*clamp((t-.18)/.82),0,.095*clamp(t/.18));
          else if(fibralux || model.id==='hebe-schiebe') transform=move(travel*clamp((t-.12)/.88),.012*clamp(t/.12),0);
          else transform=move(travel*t,0,0);
        }
        if(psk && fixed) {
          frame(x,.014,z,sw,sh,.045,.07,base);
          pane(x,.014,z+.007,sw-.1,sh-.1);
        } else sash(x,.014,z,sw,sh,fibralux?.042:.06,transform);
        if(!fixed) handle(x-sw/2+.025,.014,z+.061,transform,true);
      }
    } else if(model.category==='doors') {
      const depth=model.id==='tuer-futur70'?.07:.08,bar=.075;
      frame(0,0,0,W,H,bar,depth,base,identity,false);
      box(0,-H/2+.012,0,W,.024,.095,metal);
      const sw=W-2*bar-.007,sh=H-bar-.031,yy=(bar-.031)/-2;
      const side=state.opening==='left'?-1:1;
      const transform=hingeY(side*sw/2,.018,side*t*Math.PI*.49);
      frame(0,yy,.019,sw+.005,sh+.005,.011,.04,dark,transform);
      // Futur70/KlimaLux price tables use glazing. KlimaBlind includes a panel.
      if(model.id==='tuer-klimablind') {
        box(0,yy,.021,sw,sh,.067,base,transform);
        frame(0,yy,.023,sw,sh,.058,.072,base,transform);
      } else {
        frame(0,yy,.023,sw,sh,.087,.072,base,transform);
        frame(0,yy,.027,sw-.17,sh-.17,.009,.026,dark,transform);
        pane(0,yy,.026,sw-.188,sh-.188,transform);
      }
      handle(-side*(sw/2-.075),0,.074,transform,true);
      handle(-side*(sw/2-.075),0,.074,p=>transform([p[0],p[1],-p[2]]),true);
      box(-side*(sw/2-.075),-.235,.062,.023,.032,.008,metal,transform);
      hinges(side*(sw/2-.014),sh,.055,transform);
    } else if(model.category==='shutters') {
      const leaves=state.leaves || 2;
      const bar=.049,sw=(W-2*bar-(leaves===1?.008:.012))/leaves,sh=H-2*bar-.008;
      frame(0,0,-.018,W,H,bar,.058);
      const closed=['resin-shutter','scurone-klas'].includes(model.id);
      for(const side of leaves===1?[-1]:[-1,1]) {
        const x=leaves===1?0:side*(sw/2+.003),pivot=side*(W/2-bar);
        const transform=hingeY(pivot,.03,side*t*Math.PI*.87);
        frame(x,0,.035,sw,sh,.045,.046,base,transform);
        const iw=sw-.09,ih=sh-.09;
        if(closed || state.opening==='vertical') {
          const count=Math.max(3,Math.ceil(iw/.085));
          for(let j=0;j<count;j++) box(x-iw/2+iw/count*(j+.5),0,.031,iw/count-.003,ih,.027,base,transform);
        } else {
          const count=Math.max(4,Math.ceil(ih/.068)),step=ih/count;
          const angle=state.opening==='adjustable' ? (15+(state.louverAngle ?? 55)*.7)*Math.PI/180 : state.opening==='horizontal'?.1:.62;
          for(let j=0;j<count;j++) {
            const y=-ih/2+step*(j+.5),slat=tiltX(y,.035,angle);
            box(x,y,.035,iw,step*1.08,.012,base,p=>transform(slat(p)));
          }
        }
        // Horizontal reinforcement and hinges on each independently hinged leaf.
        for(const y of [-sh*.33,sh*.33]) {
          box(x,y,.066,sw*.81,.026,.012,closed?dark:base,transform);
          box(pivot,y,.026,.025,.073,.03,dark);
        }
        if(state.crossRail) box(x,0,.035,sw,.062,.049,base,transform);
        handle(leaves===1?sw/2-.027:-side*.033,-.04,.071,transform);
      }
    }
    return meshes;
  }
  window.SimarGeometry=Object.freeze({build});
})();
