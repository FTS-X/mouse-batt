"use strict";
(self.webpackChunk_eweadn_qiankun_main_app=self.webpackChunk_eweadn_qiankun_main_app||[]).push([[8886,9828,9421,994,2313,741,3143,9167,2514,5170,4218,6665,1407,3776,9115,5969,7607,5993],{
  23817:(e,t,n)=>{
    n.d(t,{
      _2:()=>f,b8:()=>c,kZ:()=>u,lc:()=>a,n2:()=>l,uR:()=>d,vz:()=>r
    });
    const a=13058,r=5046,i=[0,6,12,18,24,30],o=[{
      family:"cb",model:"HG50",productName:"MACHENIKE HX50",brand:"THUNDEROBOT",manufacturer:"青岛雷神科技股份有限公司",vid:a,pid:r,deviceId:"thunderobot-hg50",eqBandCount:8,canReadEqBands:!0,micGainMode:"continuous",micGainMin:-15,micGainMax:15,supportsEnc:!0,firmwareKey:"thunderobot-hg50"
    },{
      family:"kt",model:"VX07",productName:"EWEADN-VX07",brand:"EWEADN",manufacturer:"EWEADN",vid:13058,pid:8998,deviceId:"eweadn-vx07",eqBandCount:6,canReadEqBands:!1,micGainMode:"discrete",micGainMin:0,micGainMax:30,micGainSteps:i,supportsEnc:!1,firmwareKey:"eweadn-vx07"
    }],s=o[0];
    function c(e,t){
      return o.some(n=>n.vid===e&&n.pid===t)
    }function u(e,t){
      return null==e||null==t?s:o.find(n=>n.vid===e&&n.pid===t)??s
    }function l(e){
      return e?u(e.vendorId,e.productId):s
    }function d(){
      try{
        const e=localStorage.getItem("equipmentData");
        if(!e)return s;
        const t=JSON.parse(e),n=Number(t.vendorId),a=Number(t.productId);
        if(Number.isFinite(n)&&Number.isFinite(a))return u(n,a)
      }catch{

      }return s
    }function f(e){
      let t=i[0],n=Math.abs(e-t);
      for(const a of i){
        const r=Math.abs(e-a);
        r<n&&(t=a,n=r)
      }return t
    }
  },82496:(e,t,n)=>{
    n.d(t,{
      xA:()=>y,YP:()=>m,A3:()=>v,uR:()=>b.uR,ll:()=>U,Tk:()=>$,zq:()=>J,WO:()=>Q,_2:()=>b._2
    });
    var a=n(57584);
    const r=[50,125,250,500,1e3,2e3,4e3,1e4],i=[50,200,500,1e3,2500,5e3,1e4,15e3],o=[200,500,1e3,2500,5e3,1e4],s=[125,250,500,1e3,2e3,4e3],c=0,u=8;
    function l(e,t,n,r){
      const i=r.length;
      return{
        id:e,nameCn:t,nameEn:n,freqs:[...r],qs:Array(i).fill(.75),gains:Array(i).fill(0),filterTypes:Array(i).fill(a.Cu.Peak),offset:0
      }
    }const d=l(0,"出厂","FACTORY",i),f={
      ...l(0,"出厂","FACTORY",o),qs:Array(6).fill(.7),filterTypes:Array(6).fill(a.Cu.Peak)
    };
    function m(e){
      return"kt"===e?f:d
    }const g=[{
      id:0,nameCn:"纯净",nameEn:"PURE",freqs:[...i],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[0,0,0,0,0,0,0,0],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:156245,nameCn:"流行",nameEn:"POP",freqs:[50,125,250,500,1e3,2e3,4e3,1e4],qs:[.65,.75,.75,.75,.75,.75,.75,.6],gains:[6,-3,-2,5,4,-4,-3,8],filterTypes:Array(8).fill(a.Cu.Peak),offset:-1
    },{
      id:1,nameCn:"摇滚",nameEn:"ROCK",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[4,2,0,-1,2,4,5,4],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:2,nameCn:"人声",nameEn:"VOCAL",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[-2,-1,0,2,4,3,1,-2],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:3,nameCn:"重低音",nameEn:"BASS",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[8,6,4,2,0,-1,-2,-2],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:4,nameCn:"柔和",nameEn:"SOFT",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[-1,0,1,2,1,0,-1,-2],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:5,nameCn:"影院",nameEn:"CINEMA",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[5,3,1,0,1,2,3,4],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    },{
      id:6,nameCn:"游戏",nameEn:"GAME",freqs:[...r],qs:[.75,.75,.75,.75,.75,.75,.75,.75],gains:[3,1,0,1,3,4,5,4],filterTypes:Array(8).fill(a.Cu.Peak),offset:0
    }];
    function h(e,t,n,r,i=0,s=o){
      return{
        id:e,nameCn:t,nameEn:n,freqs:s.slice(0,6),qs:Array(6).fill(.7),gains:r.slice(0,6),filterTypes:Array(6).fill(a.Cu.Peak),offset:i
      }
    }const p=[h(0,"纯净","PURE",[0,0,0,0,0,0],0,o),{
      ...h(156245,"流行","POP",[6,-3,-2,5,4,-4],0,s),qs:[.6,.7,.7,.7,.7,.7]
    },{
      ...h(1,"摇滚","ROCK",[6,2,1,-3,-4,2],0,s),qs:[.6,.7,.7,.7,.7,.7]
    },{
      ...h(2,"人声","VOCAL",[-6,4,-3,3,4,5],1,s),qs:[.6,.7,.7,.7,.7,.7]
    },h(3,"重低音","BASS",[3,3,5,3,0,-1],0,s),h(4,"柔和","SOFT",[-5,-5,-4,-4,3,2],0,s),{
      ...h(5,"影院","CINEMA",[3,4,5,2,0,4],0,[250,500,1e3,4e3,6e3,8e3]),qs:[.6,.7,.6,.7,.7,.7]
    },{
      ...h(6,"游戏","GAME",[-7,5,4,3,4,4],0,[250,500,1e3,4e3,6e3,1e4]),qs:[.6,.7,.7,.7,.7,.7]
    }];
    function y(e){
      return"kt"!==e?g:p
    }function v(e){
      if(null==e||!Number.isFinite(e))return c;
      const t=p.findIndex(t=>t.id===e);
      return t>=0?Math.min(t,u-1):c
    }var b=n(23817),w=n(49614),S=n(8928);
    function _(e,t){
      return`ttgk-eq-active:${e}:${t}`
    }function D(e,t,n){
      return`ttgk-eq-slot:${e}:${t}:${n}`
    }function I(e){
      try{
        const t=JSON.stringify(e);
        localStorage.setItem(_(e.vid,e.pid),t),localStorage.setItem(D(e.vid,e.pid,e.eqIndex),t)
      }catch(e){
        console.warn("[ttgk] save EQ cache failed:",e)
      }
    }function M(e,t,n){
      try{
        const a=null!=n?localStorage.getItem(D(e,t,n))??localStorage.getItem(_(e,t)):localStorage.getItem(_(e,t));
        if(!a)return null;
        const r=JSON.parse(a);
        return r?.bands?.length?r.vid!==e||r.pid!==t?null:r:null
      }catch{
        return null
      }
    }function C(e,t){
      try{
        const n=M(e,t);
        localStorage.removeItem(_(e,t)),n&&localStorage.removeItem(D(e,t,n.eqIndex));
        for(let n=0;
        n<8;
        n++)localStorage.removeItem(D(e,t,n))
      }catch{

      }
    }const x=e=>new Promise(t=>setTimeout(t,e));
    function k(e){
      return e.map(e=>(255&e).toString(16).padStart(2,"0")).join(" ")
    }function N(e,t,n,a=0,r=0,i=0){
      return[75,255&e,0,0,0,255&t,0,255&n,255&a,255&r,255&i]
    }async function K(e,t,n=30){
      if(!e.opened)return{
        success:!1,error:"HID 未打开"
      };
      if(11!==t.length||75!==t[0])return{
        success:!1,error:"KT 包必须为 11 字节且以 0x4B 开头"
      };
      const r=new Uint8Array(t.slice(1)),i=new Uint8Array(t),o=[];
      try{
        return await e.sendReport(a.cX,r),n>0&&await x(n),{
          success:!0
        }
      }catch(e){
        o.push(`rid4B-exact: ${e instanceof Error?e.message:String(e)}`)
      }try{
        return await e.sendReport(0,i),n>0&&await x(n),{
          success:!0
        }
      }catch(e){
        o.push(`rid0-11: ${e instanceof Error?e.message:String(e)}`)
      }try{
        const t=new Uint8Array(63);
        return t.set(r),await e.sendReport(a.cX,t),n>0&&await x(n),console.warn("[ttgk][KT0231] 使用 pad63 兜底发包（非首选）"),{
          success:!0
        }
      }catch(e){
        o.push(`rid4B-pad63: ${e instanceof Error?e.message:String(e)}`)
      }return{
        success:!1,error:o.join(" | ")
      }
    }function E(e){
      return 8
    }async function F(e,t){
      if(t.length<6)return{
        success:!1,error:`KT0231 需要 6 段 EQ，当前 ${t.length}`
      };
      for(let n=0;
      n<6;
      n++){
        const a=t[n],r=Math.max(20,Math.min(2e4,Math.round(a.freq))),i=Math.round(10*a.gain),o=Math.round(1e3*a.q),s=E(a.filterType),c=53+2*n,u=N(c,87,255&i,i>>8&255,255&r,r>>8&255);
        let l=await K(e,u,40);
        if(!l.success)return{
          success:!1,error:`KT EQ band${n} freq/gain 失败: ${l.error??""}`,wroteBands:n
        };
        const d=N(c+1,87,255&o,o>>8&255,255&s,0);
        if(l=await K(e,d,40),!l.success)return{
          success:!1,error:`KT EQ band${n} q/type 失败: ${l.error??""}`,wroteBands:n
        };
        console.info(`[ttgk][KT0231] band${n} addr=0x${c.toString(16)} f=${r} g=${a.gain}(${i}) q=${a.q}(${o}) ft=${a.filterType}->0x${s.toString(16)} pkt1=[${k(u)}] pkt2=[${k(d)}]`)
      }const n=N(52,87,1),a=await K(e,n,50);
      return a.success?(console.info(`[ttgk][KT0231] enable 0x34 pkt=[${k(n)}]`),{
        success:!0,wroteBands:6
      }):{
        success:!1,error:`KT EQ enable(0x34) 失败: ${a.error??""}`
      }
    }async function A(e,t){
      const n=N(22,87,255&t),a=await K(e,n,80);
      return console.info(`[ttgk][KT0231] set index=${t} 0x16 pkt=[${k(n)}] HID=${a.success?"ok":"fail"}`),a
    }async function T(e){
      const t=N(0,83,0),n=await K(e,t,120);
      return console.info(`[ttgk][KT0231] saveToFlash(0x53/'S') pkt=[${k(t)}] HID=${n.success?"ok":"fail"}`),n
    }async function R(e){
      const t=N(0,67,0),n=await K(e,t,200);
      return console.info(`[ttgk][KT0231] eraseFlash(0x43/'C') pkt=[${k(t)}] HID=${n.success?"ok":"fail"}`),n
    }async function P(e,t,n=1e4){
      console.info("[ttgk][KT0231] 等待设备自然重枚举（公版：滴一声后断开再连）…");
      const a=await function(e,t,n){
        return"hid"in navigator?new Promise(a=>{
          let r=!1,i=!1;
          const o=e=>{
            r||(r=!0,clearTimeout(u),navigator.hid.removeEventListener("connect",c),navigator.hid.removeEventListener("disconnect",s),a(e))
          },s=n=>{
            n.device.vendorId===e&&n.device.productId===t&&(i=!0,console.info("[ttgk][KT0231] HID disconnect"))
          },c=n=>{
            n.device.vendorId===e&&n.device.productId===t&&(console.info(`[ttgk][KT0231] HID connect (afterDisconnect=${i})`),x(500).then(()=>o(n.device)))
          };
          navigator.hid.addEventListener("disconnect",s),navigator.hid.addEventListener("connect",c);
          const u=setTimeout(()=>{
            (async()=>{
              const n=await navigator.hid.getDevices(),a=(0,S.Uq)(n.filter(n=>n.vendorId===e&&n.productId===t));
              console.info(`[ttgk][KT0231] 等待超时 sawDisconnect=${i} match=${!!a}`),o(a)
            })()
          },n)
        }):Promise.resolve(null)
      }(e,t,n),r=(0,w.su)();
      try{
        r?.opened&&await r.close()
      }catch{

      }if((0,w.L3)(),!a){
        if(!("hid"in navigator))return{
          reconnected:!1,device:null
        };
        const n=await navigator.hid.getDevices(),a=(0,S.Uq)(n.filter(n=>n.vendorId===e&&n.productId===t));
        if(!a)return{
          reconnected:!1,device:null
        };
        const r=await(0,w.a3)(a);
        return{
          reconnected:r,device:r?a:null
        }
      }await x(300);
      const i=await(0,w.a3)(a);
      return console.info(`[ttgk][KT0231] 重连${i?"成功":"失败"} "${a.productName}"`),{
        reconnected:i,device:i?a:null
      }
    }let L=null;
    function B(){
      const e=(0,w.su)();
      return e?(0,b.n2)(e):(0,b.uR)()
    }async function O(e,t){
      return new Promise(n=>{
        let r=!1;
        const i=()=>{
          r||(r=!0,clearTimeout(o),e.removeEventListener("inputreport",s))
        },o=setTimeout(()=>{
          i(),n(null)
        },1200),s=e=>{
          const t=(0,S.su)(e);
          t.length<34||t[1]!==a.Jn||(i(),n(t))
        };
        e.addEventListener("inputreport",s),(0,S.qx)(e,(0,S.fq)(t)).catch(()=>{
          i(),n(null)
        })
      })
    }function V(e){
      return e.freqs.map((t,n)=>({
        freq:t,q:e.qs[n]??.75,gain:e.gains[n]??0,filterType:e.filterTypes[n]??a.Cu.Peak
      }))
    }function H(e){
      return e.map(e=>e.toString(16).padStart(2,"0")).join(" ")
    }const q={
      getPresets:()=>y(B().family),getBandCount:()=>B().eqBandCount,getFactoryPreset:()=>m(B().family),async applyBands(e,t){
        const n=performance.now();
        let r=(0,w.su)();
        if(!r?.opened)return console.warn("[ttgk] applyBands 中止：HID 未连接/未打开"),{
          success:!1,error:"设备未连接，请返回首页重新连接"
        };
        const i=(0,b.n2)(r),o=t?.offset??0,s=!0===t?.commitSlot,u=!0===t?.slotSwitchOnly,l=t?.eqNumber??("kt"===i.family?s?v(t?.presetId):c:23),d=Math.min(e.length,i.eqBandCount),f=255&new Int8Array([Math.round(o)])[0],m=e.slice(0,d),g="kt"===i.family?50:25;
        if(console.info(`[ttgk] ▶ EQ 下发开始 family=${i.family} model=${i.model} vid=0x${i.vid.toString(16)} pid=0x${i.pid.toString(16)} bands=${d} offset=${o} eqSlot=0x${l.toString(16)} commitSlot=${s} slotSwitchOnly=${u} save=${t?.save??!0} presetId=${t?.presetId??"-"} hid="${r.productName}"`),console.info(`[ttgk] EQ gains=[${m.map(e=>e.gain).join(",")}] freqs=[${m.map(e=>e.freq).join(",")}]`),"kt"===i.family){
          if(s&&u){
            const e=await A(r,l);
            if(!e.success)return{
              success:!1,error:e.error??"KT0231 写 EQ index 失败"
            };
            if((t?.save??1)&&(0,w.su)()?.opened){
              I({
                vid:i.vid,pid:i.pid,eqIndex:l,bands:m,offset:o,presetId:t?.presetId,updatedAt:Date.now()
              });
              const e=await T((0,w.su)());
              e.success||console.warn("[ttgk][KT0231] saveToFlash(0x53) 失败:",e.error)
            }const a=await P(i.vid,i.pid,8e3);
            console.info(`[ttgk][KT0231] 槽位切换重连 reconnected=${a.reconnected}`);
            const s=Math.round(performance.now()-n);
            return console.info(`[ttgk] ✔ KT0231 仅切槽位 index=${l} ${s}ms（未写自造频段）`),{
              success:!0
            }
          }let e=await F(r,m);
          if(!e.success){
            console.warn(`[ttgk][KT0231] 首轮失败，尝试换 HID 接口: ${e.error??""}`);
            const t=await(0,w.cI)(),n=(0,w.su)();
            t&&n?.opened&&(r=n,e=await F(r,m))
          }if(!e.success)return console.error("[ttgk][KT0231] ✖ EQ 寄存器下发失败:",e.error),{
            success:!1,error:e.error??"KT0231 EQ 下发失败"
          };
          const a=await async function(e,t){
            const n=Math.round(10*-t),a=N(87,87,255&n,n>>8&255,n>>16&255,n>>24&255),r=await K(e,a,40);
            return console.info(`[ttgk][KT0231] writeDacGain uiDb=${t} raw=${n} pkt=[${k(a)}] HID=${r.success?"ok":"fail"}`),r
          }(r,o);
          if(!a.success&&0!==o)return{
            success:!1,error:a.error??"KT0231 DAC 增益写入失败"
          };
          if(!s){
            I({
              vid:i.vid,pid:i.pid,eqIndex:l,bands:m,offset:o,presetId:t?.presetId,updatedAt:Date.now()
            });
            const e=Math.round(performance.now()-n);
            return console.info(`[ttgk] ✔ KT0231 手动 EQ 已写入（不断连） ${e}ms`),{
              success:!0
            }
          }const c=await A(r,l);
          if(c.success||console.warn("[ttgk][KT0231] 写 EQ index 失败:",c.error),I({
            vid:i.vid,pid:i.pid,eqIndex:l,bands:m,offset:o,presetId:t?.presetId,updatedAt:Date.now()
          }),(t?.save??1)&&(0,w.su)()?.opened){
            const e=await T((0,w.su)());
            e.success||console.warn("[ttgk][KT0231] saveToFlash(0x53) 失败:",e.error)
          }const d=await P(i.vid,i.pid,8e3);
          console.info(`[ttgk][KT0231] 重连结果 reconnected=${d.reconnected}`);
          const f=Math.round(performance.now()-n);
          return console.info(`[ttgk] ✔ KT0231 自定义槽位${l} 下发结束 ${f}ms`),{
            success:!0
          }
        }for(let e=0;
        e<d;
        e++){
          const t=m[e],n=(0,S.Z5)(e,t,0,f,l);
          let a=await(0,S.u3)(r,n,g);
          if(!a.success&&0===e){
            console.warn(`[ttgk] EQ band0 写失败，尝试换 HID 接口: ${a.error??""}`);
            const e=await(0,w.cI)(),t=(0,w.su)();
            e&&t?.opened&&(r=t,console.info(`[ttgk] 已换绑 HID "${r.productName}"，重试 band0`),a=await(0,S.u3)(r,n,g))
          }if(!a.success)return console.error(`[ttgk] ✖ EQ 第 ${e+1}/${d} 段 HID 写失败:`,a.error,"body=",H(n)),{
            success:!1,error:`写入 EQ 第 ${e+1} 段失败${a.error?`：${
              a.error
            }`:""}`
          };
          console.info(`[ttgk] ✓ EQ band${e} HID ok f=${t.freq} g=${t.gain} q=${t.q} ft=${t.filterType}`+(0===e?` body=[${H(n)}]`:""))
        }await new Promise(e=>setTimeout(e,100));
        {
          const e=await(0,S.rm)(r,a.cW,[0,f],50,2);
          if(console.info(`[ttgk] 0x03 globalGain offset=${o} HID=${e.success?"ok":"fail"}${e.error?` err=${
            e.error
          }`:""}`),!e.success&&0!==o)return{
            success:!1,error:e.error??"写入 EQ 总增益失败"
          }
        }const h=await async function(e,t,n){
          if("cb"===n){
            const n=await(0,S.rm)(e,a.Rr,[0,0,255,255],80,4);
            if(!n.success)return{
              success:!1,error:n.error??"EQ 生效 (0x0A) 失败"
            };
            if(t){
              const t=await(0,S.rm)(e,a.cN,[],50,0);
              if(!t.success)return{
                success:!1,error:t.error??"保存 EQ 到 Flash 失败"
              }
            }return{
              success:!0
            }
          }const r=await(0,S.rm)(e,a.Rr,[0,0,255,255],80,4);
          console.info(`[ttgk][KT] 0x0A apply HID=${r.success?"ok":"fail"}${r.error?` err=${
            r.error
          }`:""}`);
          let i,o=!t;
          if(t){
            const t=[{
              code:a.uu,payload:[],len:0
            },{
              code:a.cN,payload:[],len:0
            },{
              code:a.WG,payload:[],len:0
            }];
            let n;
            for(const a of t){
              const t=await(0,S.rm)(e,a.code,a.payload,80,a.len);
              if(console.info(`[ttgk][KT] saveToFlash try 0x${a.code.toString(16)} HID=${t.success?"ok":"fail"}${t.error?` err=${
                t.error
              }`:""}`),t.success){
                o=!0,i=`0x${a.code.toString(16)}`;
                break
              }n=t.error
            }o?console.info(`[ttgk][KT] saveToFlash 成功 cmd=${i}`):console.warn("[ttgk][KT] saveToFlash 全部失败（寄存器可能已写，掉电不一定保持）:",n)
          }return{
            success:!0
          }
        }(r,t?.save??!0,i.family);
        if(!h.success)return console.error("[ttgk] ✖ EQ commit 失败:",h.error),h;
        const p=Math.round(performance.now()-n);
        return console.info(`[ttgk] ✔ EQ 下发结束（仅表示 HID sendReport 未抛错，非设备 ACK） family=${i.family} ${p}ms`),{
          success:!0
        }
      },async eraseEqFlash(){
        const e=(0,w.su)();
        if(!e?.opened)return{
          success:!1,error:"设备未连接"
        };
        const t=(0,b.n2)(e);
        if("kt"===t.family){
          const n=await R(e);
          return n.success?(C(t.vid,t.pid),await P(t.vid,t.pid,8e3),{
            success:!0
          }):{
            success:!1,error:n.error??"KT0231 擦除 Flash 失败"
          }
        }const n=await(0,S.rm)(e,a.ju,[3],50,1);
        return n.success?{
          success:!0
        }:{
          success:!1,error:n.error??"擦除 EQ 失败"
        }
      },restoreFlat:async()=>q.applyFactoryDefault(),async applyFactoryDefault(){
        const e=B(),t=m(e.family),n=await q.applyBands(V(t),{
          offset:t.offset,eqNumber:"kt"===e.family?c:23,save:!0,presetId:t.id,commitSlot:"kt"===e.family,slotSwitchOnly:!1
        });
        return n.success&&"kt"===e.family&&(C(e.vid,e.pid),I({
          vid:e.vid,pid:e.pid,eqIndex:c,bands:V(t),offset:t.offset,presetId:t.id,updatedAt:Date.now()
        })),n
      },async applyPreset(e,t=!0){
        const n=B(),a="kt"===n.family?v(e.id):23;
        return q.applyBands(V(e),{
          offset:e.offset,eqNumber:a,save:t,presetId:e.id,commitSlot:"kt"===n.family,slotSwitchOnly:!1
        })
      },async applyPresetById(e,t=!0){
        const n=y(B().family).find(t=>t.id===e);
        return n?q.applyPreset(n,t):{
          success:!1,error:`未找到预设 id=${e}`
        }
      },readFromDevice:async()=>L||(L=(async()=>{
        const e=(0,w.su)();
        if(!e?.opened)return{
          success:!1,error:"设备未连接，请返回首页重新连接"
        };
        const t=(0,b.n2)(e);
        if(!t.canReadEqBands){
          const e=M(t.vid,t.pid);
          if(e?.bands?.length)return{
            success:!0,data:{
              bands:e.bands,offset:e.offset,fromCache:!0,presetId:e.presetId
            }
          };
          const n=m(t.family);
          return{
            success:!0,data:{
              bands:V(n),offset:n.offset,fromCache:!0,presetId:n.id
            }
          }
        }const n=await async function(e,t){
          const n=[];
          for(let a=0;
          a<t;
          a++){
            const t=await O(e,a);
            if(!t)return{
              success:!1,error:`读取 EQ 第 ${a+1} 段超时或无响应`
            };
            const r=(0,S.MO)(t);
            if(!r)return{
              success:!1,error:`解析 EQ 第 ${a+1} 段失败`
            };
            n.push({
              freq:r.freq,q:r.q,gain:r.gain,filterType:r.filterType
            }),await new Promise(e=>setTimeout(e,50))
          }return{
            success:!0,data:n
          }
        }(e,t.eqBandCount);
        if(!n.success||!n.data)return{
          success:!1,error:n.error??"读取 EQ 失败"
        };
        const r=await(0,S.eL)(e,a.cW,800,[]),i=r?(0,S.S9)(r):0;
        return{
          success:!0,data:{
            bands:n.data,offset:i
          }
        }
      })().finally(()=>{
        L=null
      }),L)
    },$=q,G={
      async init(e){
        if(e)return await(0,w.a3)(e)?{
          success:!0
        }:{
          success:!1,error:"HID 设备打开失败"
        };
        const t=(0,b.uR)();
        return await(0,w.ac)(t.vid,t.pid)?{
          success:!0
        }:{
          success:!1,error:"未找到 TTGK 耳机设备"
        }
      },deinit:async()=>((0,w.L3)(),{
        success:!0
      }),isConnected:()=>(0,w.TE)(),getHidDevice:()=>(0,w.su)(),getDeviceProfile(){
        const e=(0,w.su)();
        return e?(0,b.n2)(e):(0,b.uR)()
      },async getFirmwareVersion(){
        const e=(0,w.su)();
        if(!e)return{
          success:!1,error:"设备未连接"
        };
        const t=await(0,S.eL)(e,a.u4,500);
        return t?{
          success:!0,data:(0,S.l0)(t)
        }:{
          success:!1,error:"读取固件版本超时"
        }
      },async getChipId(){
        const e=(0,w.su)();
        if(!e)return{
          success:!1,error:"设备未连接"
        };
        const t=await(0,S.eL)(e,a.nV,500);
        if(!t||t.length<4)return{
          success:!1,error:"读取 CHIP ID 失败"
        };
        const n=75===t[0]?4:0;
        return{
          success:!0,data:(t[n]|t[n+1]<<8|t[n+2]<<16|t[n+3]<<24)>>>0
        }
      },async factoryReset(){
        const e=(0,w.su)();
        if(!e)return{
          success:!1,error:"设备未连接"
        };
        const t=(0,b.n2)(e);
        if("kt"===t.family){
          const n=await R(e);
          return n.success?(C(t.vid,t.pid),await P(t.vid,t.pid,8e3),$.applyFactoryDefault()):{
            success:!1,error:n.error??"KT0231 擦除 Flash 失败"
          }
        }const n=await(0,S.rm)(e,a.WY,[0],300,1);
        return n.success?(await new Promise(e=>setTimeout(e,500)),await(0,S.rm)(e,a.ju,[4],200,1),await new Promise(e=>setTimeout(e,300)),$.applyFactoryDefault()):{
          success:!1,error:n.error??"恢复出厂命令失败"
        }
      },async getDeviceInfo(e,t,n,a){
        if(!(0,w.TE)()){
          const e=await G.init();
          if(!e.success)return{
            success:!1,error:e.error
          }
        }const r=(0,w.su)(),i=(0,b.kZ)(n??r?.vendorId,a??r?.productId),o=await G.getFirmwareVersion();
        return{
          success:!0,data:{
            model:e??i.model,productName:t??i.productName,brand:i.brand,manufacturer:i.manufacturer,firmwareVersion:o.data??"—",usbVendorId:n??i.vid,usbProductId:a??i.pid,protocol:"cb-hid",chipFamily:i.family,connected:!0
          }
        }
      }
    },U=G,W=e=>new Promise(t=>setTimeout(t,e));
    let z=null;
    const Z=[a.$w,a.RJ];
    function X(e){
      return[[a.RV,e,0],(0,S.RL)(e,[]),(0,S.$S)(e)]
    }const j={
      async setEncEnabled(e){
        const t=(0,w.su)();
        if(!t?.opened)return{
          success:!1,error:"设备未连接"
        };
        if(!(0,b.n2)(t).supportsEnc)return{
          success:!1,error:"当前设备不支持 ENC"
        };
        const n=await(0,S.rm)(t,a.mH,[e?1:0],20);
        return n.success?{
          success:!0
        }:{
          success:!1,error:n.error??"ENC 设置失败"
        }
      },async getEncEnabled(){
        const e=(0,w.su)();
        if(!e?.opened)return{
          success:!1,error:"设备未连接"
        };
        if(!(0,b.n2)(e).supportsEnc)return{
          success:!0,data:!1
        };
        const t=await(0,S.eL)(e,a.mH,500,[]);
        return t?{
          success:!0,data:(0,S.RB)(t)
        }:{
          success:!1,error:"读取 ENC 状态失败"
        }
      },async getMicGain(){
        const e=(0,w.su)();
        if(!e?.opened)return{
          success:!1,error:"设备未连接"
        };
        const t=(0,b.n2)(e),n=await async function(e){
          for(const t of Z)for(const n of X(t)){
            const a=await(0,S.$_)(e,n,t,1500);
            if(a)return console.debug(`[ttgk] mic gain read cmd=0x${t.toString(16)} body=[${n.map(e=>e.toString(16)).join(" ")}] resp=${(0,S.Vz)(a)}`),a
          }return null
        }(e);
        if(!n)return{
          success:!1,error:"读取 MIC 增益超时（0x06 / 0x02 均无响应）"
        };
        const a=(0,S.VV)(n,t.micGainMin,t.micGainMax);
        return null==a?{
          success:!1,error:`解析 MIC 增益失败，原始回包：${(0,S.Vz)(n)}`
        }:{
          success:!0,data:"discrete"===t.micGainMode?(0,b._2)(a):a
        }
      },async setMicGain(e){
        const t=(0,w.su)();
        return t?.opened?"kt"===(0,b.n2)(t).family?async function(e,t){
          const n=(0,b._2)(t),[r,i]=(0,S.S4)(n,0,30),o=[r,i],s=await(0,S.rm)(e,a.$w,o,50,2);
          return s.success?(await(0,S.rm)(e,a.WG,[],50,0),console.info(`[ttgk] KT ADC gain wrote dB=${n}`),await W(80),{
            success:!0
          }):{
            success:!1,error:s.error??"KT ADC 增益写入失败"
          }
        }(t,e):async function(e,t){
          const n=(0,b.n2)(e),r=Math.max(n.micGainMin,Math.min(n.micGainMax,Math.round(t))),[i,o]=(0,S.S4)(r,n.micGainMin,n.micGainMax),s=[i,o],c=await(0,S.rm)(e,a.$w,s,50,2);
          if(!c.success)return{
            success:!1,error:c.error??"MIC 增益 0x06 写入失败"
          };
          const u=await(0,S.rm)(e,a.RJ,s,50,2);
          if(!u.success)return{
            success:!1,error:u.error??"MIC 增益 0x02 写入失败"
          };
          const l=await(0,S.rm)(e,a.WG,[],50,0);
          return l.success||console.warn("[ttgk] mic gain flash save (0x04) failed:",l.error),console.info(`[ttgk] CB mic gain wrote dB=${r} excel=[${i.toString(16).padStart(2,"0")} ${o.toString(16).padStart(2,"0")}]`),await W(80),{
            success:!0
          }
        }(t,e):{
          success:!1,error:"设备未连接"
        }
      },getMicGainRange(){
        const e=(0,b.n2)((0,w.su)());
        return{
          min:e.micGainMin,max:e.micGainMax,mode:e.micGainMode,steps:e.micGainSteps
        }
      },readFromDevice:async()=>z||(z=(async()=>{
        const e=await j.getMicGain(),t=await j.getEncEnabled();
        return t.success||e.success?(e.success||console.warn("[ttgk] readMicGain:",e.error),{
          success:e.success||t.success,data:{
            micGain:e.success?e.data??0:void 0,encEnabled:t.success?t.data??!1:void 0
          },error:e.success?void 0:e.error
        }):{
          success:!1,error:e.error??t.error??"读取麦克风参数失败"
        }
      })().finally(()=>{
        z=null
      }),z)
    },J=j,Y={
      async enterOtaMode(){
        const e=(0,w.su)();
        if(!e)return{
          success:!1,error:"设备未连接"
        };
        const t=await(0,S.rm)(e,a.AT,[0],800,1);
        return t.success?(await new Promise(e=>setTimeout(e,300)),{
          success:!0
        }):{
          success:!1,error:t.error??"进入固件升级模式失败"
        }
      },async writeFlashChunk(e,t){
        const n=(0,w.su)();
        if(!n)return{
          success:!1,error:"设备未连接"
        };
        if(0===t.length)return{
          success:!0
        };
        const r=[1,255&e,e>>8&255,e>>16&255,e>>24&255,...Array.from(t)],i=(0,S.TK)(a.uu,r,r.length);
        try{
          return await(0,S.qx)(n,i),{
            success:!0
          }
        }catch(e){
          return{
            success:!1,error:e instanceof Error?e.message:"Flash 写入失败"
          }
        }
      },async upgradeFirmware(e){
        const t=(0,w.su)();
        if(!t)return{
          success:!1,error:"设备未连接"
        };
        const n=e.buffer instanceof ArrayBuffer?new Uint8Array(e.buffer):e.buffer instanceof Uint8Array?e.buffer:new Uint8Array(e.buffer);
        if(0===n.byteLength)return{
          success:!1,error:"固件文件为空"
        };
        e.onProgress?.({
          percentage:0,status:"preparing"
        });
        const a=await Y.enterOtaMode();
        if(!a.success)return a;
        const r=(0,S.Hh)(t),i=Math.max(16,r-3-5-1),o=e.startAddress??0;
        let s=0;
        for(e.onProgress?.({
          percentage:1,status:"writing"
        });
        s<n.byteLength;
        ){
          const t=Math.min(s+i,n.byteLength),a=n.subarray(s,t),r=await Y.writeFlashChunk(o+s,a);
          if(!r.success)return r;
          s=t;
          const c=Math.min(99,Math.round(s/n.byteLength*100));
          e.onProgress?.({
            percentage:c,status:"writing"
          }),await new Promise(e=>setTimeout(e,8))
        }return e.onProgress?.({
          percentage:100,status:"rebooting"
        }),{
          success:!0
        }
      }
    },Q=Y
  },8928:(e,t,n)=>{
    n.d(t,{
      Z5:()=>w,RL:()=>y,fq:()=>v,$S:()=>M,TK:()=>b,J4:()=>V,S4:()=>x,Vz:()=>N,Hh:()=>K,QA:()=>q,su:()=>T,RB:()=>I,MO:()=>_,l0:()=>S,S9:()=>D,VV:()=>k,Uq:()=>H,$_:()=>B,kI:()=>F,u3:()=>P,eL:()=>L,qx:()=>E,rm:()=>R
    });
    var a=n(57584),r=n(23817);
    const i=96e3,o=1073741824;
    const s=e=>new Promise(t=>setTimeout(t,e)),c=24;
    let u=null,l=null;
    function d(e){
      const t=(e.items??[]).reduce((e,t)=>e+(t.reportSize??0)*(t.reportCount??1),0);
      return t>0?Math.ceil(t/8):0
    }function f(e){
      const t=[],n=new Set,r=e=>{
        const a=`${e.mode}:${e.reportId}:${e.size}`;
        n.has(a)||e.size<=0||(n.add(a),t.push(e))
      };
      for(const t of e.collections??[]){
        for(const e of t.outputReports??[]){
          const t=d(e);
          t&&(r({
            mode:"output",reportId:e.reportId??0,size:t
          }),0===(e.reportId??0)&&t>=64&&r({
            mode:"output-prefixed",reportId:0,size:t
          }))
        }for(const e of t.featureReports??[]){
          const t=d(e);
          t&&r({
            mode:"feature",reportId:e.reportId??0,size:t
          })
        }
      }return r({
        mode:"output",reportId:a.cX,size:63
      }),r({
        mode:"feature",reportId:a.cX,size:63
      }),r({
        mode:"output-prefixed",reportId:0,size:64
      }),t.sort((e,t)=>{
        const n=e=>{
          let t=0;
          return e.reportId===a.cX&&(t+=100),"output"===e.mode&&(t+=30),"feature"===e.mode&&(t+=10),e.size>=60&&(t+=20),e.size>=27&&(t+=5),t
        };
        return n(t)-n(e)
      })
    }function m(e,t){
      const n=new Uint8Array(t),a=Math.min(e.length,t);
      for(let t=0;
      t<a;
      t++)n[t]=255&e[t];
      return n
    }async function g(e,t,n){
      if("output-prefixed"===t.mode){
        const r=[a.cX,...n];
        return void await e.sendReport(0,m(r,t.size))
      }const r=m(n,t.size);
      "feature"!==t.mode?await e.sendReport(t.reportId,r):await e.sendFeatureReport(t.reportId,r)
    }async function h(e,t){
      const n=u?[u,...f(e)]:f(e),r=new Set;
      let i;
      for(const a of n){
        const n=`${a.mode}:${a.reportId}:${a.size}`;
        if(!r.has(n)){
          r.add(n);
          try{
            return await g(e,a,t),void(u&&u.mode===a.mode&&u.reportId===a.reportId&&u.size===a.size||(u=a,l=a.size,console.info(`[ttgk] HID write channel locked mode=${a.mode} reportId=0x${a.reportId.toString(16)} size=${a.size}`)))
          }catch(e){
            i=e
          }
        }
      }try{
        return await e.sendReport(a.cX,new Uint8Array(t)),void(u={
          mode:"output",reportId:a.cX,size:t.length
        })
      }catch(e){
        i=e
      }throw i instanceof Error?i:new Error(String(i??"Failed to write the report."))
    }function p(e,t,n=[],a){
      return[e,t,a??n.length,...n]
    }function y(e,t=[]){
      return p(a.RV,e,t)
    }function v(e){
      return[a.RV,a.Jn,0,0,255&e,0]
    }function b(e,t=[],n){
      return p(a.f3,e,t,n)
    }function w(e,t,n=0,r=0,s=0){
      const u=function(e,t,n,r){
        if(r===a.Cu.Disable)return new Array(20).fill(0);
        const s=Math.sqrt(Math.pow(10,t/20)),c=2*Math.max(1,e)*Math.PI/i,u=Math.sin(c)/(2*Math.max(.1,n)),l=u*s,d=u/s,f=d+1,m=function(e,t){
          const n=e.map(e=>Math.round(e*o)),a=t.map(e=>Math.round(e*o));
          return[a[0],a[1],a[2],-n[1],-n[2]]
        }([1,-2*Math.cos(c)/f,(1-d)/f],[(l+1)/f,-2*Math.cos(c)/f,(1-l)/f]),g=[];
        for(const e of m)g.push(255&e,e>>8&255,e>>16&255,e>>24&255);
        return g
      }(t.freq,t.gain,t.q,t.filterType),[l,d]=function(e){
        const t=Math.max(20,Math.min(2e4,Math.round(e)));
        return[255&t,t>>8&255]
      }(t.freq),[f,m]=function(e){
        const t=Math.round(256*e);
        return[255&t,t>>8&255]
      }(t.q),[g,h]=function(e){
        const t=Math.round(256*e);
        return[255&t,t>>8&255]
      }(t.gain);
      return b(a.Jn,[n,e,0,0,...u,l,d,f,m,g,h,255&t.filterType,255&r,255&s],c)
    }function S(e){
      const t=e[0]===a.cX?4:0,n=e[0]===a.RV?3:t,r=e.slice(n,n+8);
      let i="";
      for(let e=0;
      e<r.length;
      e++){
        const t=r[e];
        if(0===t)break;
        t>=32&&t<=126&&(i+=String.fromCharCode(t))
      }return i.trim()||"—"
    }function _(e){
      if(e.length<34)return null;
      const t=e[27]|e[28]<<8,n=e[29]|e[30]<<8,a=Math.round(n/256*100)/100;
      let r=e[31]|e[32]<<8;
      return r>32767&&(r-=65536),{
        freq:t,q:a,gain:Math.round(r/256*100)/100,filterType:e[33]??2,gainOffset:new Int8Array([e[34]??0])[0]
      }
    }function D(e){
      return e.length<5?0:new Int8Array([e[4]])[0]
    }function I(e){
      return!(e.length<4)&&1===(e[3]??0)
    }function M(e){
      return[a.RV,e,0,0]
    }function C(e){
      return e.length>=3&&e[0]===a.cX&&e[1]===a.RV?2:(e.length>=2&&(e[0],a.RV),1)
    }function x(e,t=-15,n=15){
      const a=256*Math.max(t,Math.min(n,Math.round(e))),r=a<0?a+65536:a;
      return[255&r,r>>8&255]
    }function k(e,t=-15,n=15){
      const a=C(e),r=e[a];
      if(2!==r&&6!==r)return null;
      const i=function(e,t){
        const n=t+1,a=e[n]??0;
        return 2===a?n+1:0===a?n+2:n+1
      }(e,a),o=function(e,t){
        return e.length<=t+1?null:e[t]|e[t+1]<<8
      }(e,i);
      return null==o?null:Math.max(t,Math.min(n,function(e){
        return new Int8Array([(e>32767?e-65536:e)>>8&255])[0]
      }(o)))
    }function N(e){
      return[...e].map(e=>e.toString(16).padStart(2,"0")).join(" ")
    }function K(e){
      return function(e){
        if(null!=l)return l;
        const t=f(e).find(e=>"output"===e.mode&&e.reportId===a.cX)??f(e)[0];
        return l=t?.size??63,l
      }(e)
    }async function E(e,t){
      if(!e.opened)throw new Error("HID 未打开");
      await h(e,t)
    }function F(){
      l=null,u=null
    }function A(e){
      const t=new Uint8Array(e.data.buffer);
      return e.reportId===a.cX||0===e.reportId&&(t[0],a.cX),t
    }function T(e){
      return A(e)
    }async function R(e,t,n=[],a=15,r){
      if(!e.opened)return{
        success:!1,error:"HID 未打开"
      };
      try{
        return await h(e,b(t,n,r)),a>0&&await s(a),{
          success:!0
        }
      }catch(e){
        const t=e instanceof Error?e.message:String(e);
        return console.warn("[ttgk] sendTtgkWrite failed:",e),{
          success:!1,error:t
        }
      }
    }async function P(e,t,n=15){
      if(!e.opened)return{
        success:!1,error:"HID 未打开"
      };
      try{
        return await h(e,t),n>0&&await s(n),{
          success:!0
        }
      }catch(e){
        const t=e instanceof Error?e.message:String(e);
        return console.warn("[ttgk] sendTtgkRawBody failed:",t),{
          success:!1,error:t
        }
      }
    }async function L(e,t,n=800,a=[],r){
      if(!e.opened)return null;
      const i=function(e,t,n,a){
        return new Promise(r=>{
          let i=!1;
          const o=setTimeout(()=>{
            i||(i=!0,e.removeEventListener("inputreport",s),r(null))
          },n),s=n=>{
            const c=A(n);
            c.length<2||c[1]===t&&(a&&!a(c)||i||(i=!0,clearTimeout(o),e.removeEventListener("inputreport",s),r(c)))
          };
          e.addEventListener("inputreport",s)
        })
      }(e,t,n,r);
      try{
        await h(e,y(t,a))
      }catch(e){
        return console.warn("[ttgk] sendTtgkRead send failed:",e),null
      }return i
    }async function B(e,t,n,a=1500){
      return e.opened?new Promise(r=>{
        let i=!1;
        const o=()=>{
          i||(i=!0,clearTimeout(s),e.removeEventListener("inputreport",c))
        },s=setTimeout(()=>{
          o(),r(null)
        },a),c=e=>{
          const t=A(e),a=C(t);
          t.length<=a||t[a]!==n||(o(),r(t))
        };
        e.addEventListener("inputreport",c),h(e,t).catch(()=>{
          o(),r(null)
        })
      }):null
    }function O(e){
      let t=0;
      const n=f(e).filter(t=>{
        for(const n of e.collections??[])if([...n.outputReports??[],...n.featureReports??[]].some(e=>(e.reportId??0)===t.reportId&&d(e)===t.size))return!0;
        return!1
      });
      for(const e of n)e.reportId===a.cX&&"output"===e.mode?t+=200:e.reportId===a.cX&&"feature"===e.mode?t+=120:"output"===e.mode&&e.size>=60?t+=80:"output"===e.mode&&e.size>=27?t+=40:"feature"===e.mode&&e.size>=27&&(t+=20);
      for(const n of e.collections??[]){
        (n.inputReports??[]).some(e=>e.reportId===a.cX)&&(t+=50);
        const e=n.usagePage??0;
        65280!==e&&65281!==e||(t+=30),12===e&&(t-=10),1===e&&(t-=20)
      }return t
    }function V(e){
      const t=[];
      for(const n of e.collections??[]){
        const e=(n.outputReports??[]).map(e=>`out:0x${(e.reportId??0).toString(16)}/${d(e)}B`).join(","),a=(n.featureReports??[]).map(e=>`feat:0x${(e.reportId??0).toString(16)}/${d(e)}B`).join(","),r=(n.inputReports??[]).map(e=>`in:0x${(e.reportId??0).toString(16)}/${d(e)}B`).join(",");
        t.push(`{page=0x${(n.usagePage??0).toString(16)} usage=0x${(n.usage??0).toString(16)} ${[e,a,r].filter(Boolean).join(" ")}}`)
      }return t.join(" ")||"(no collections)"
    }function H(e){
      const t=e.filter(e=>(0,r.b8)(e.vendorId,e.productId)),n=t.length?t:e;
      return n.length?1===n.length?n[0]:[...n].sort((e,t)=>O(t)-O(e))[0]:null
    }function q(e){
      const t=e.filter(e=>(0,r.b8)(e.vendorId,e.productId));
      return[...t.length?t:e].sort((e,t)=>O(t)-O(e))
    }
  },49614:(e,t,n)=>{
    n.d(t,{
      L3:()=>h,TE:()=>d,a3:()=>f,ac:()=>g,cI:()=>m,su:()=>l
    });
    var a=n(57584),r=n(23817),i=n(8928),o=n(19264);
    let s=null,c="";
    function u(e){
      return`${e.vendorId}-${e.productId}-${String(e.serialNumber??"").trim()}`
    }function l(){
      return s
    }function d(){
      return!!s?.opened
    }async function f(e){
      if(!e)return s=null,c="",(0,i.kI)(),!1;
      let t=e,n=[e];
      return(0,r.b8)(e.vendorId,e.productId)&&"hid"in navigator?(n=(await navigator.hid.getDevices()).filter(t=>t.vendorId===e.vendorId&&t.productId===e.productId),t=(0,i.Uq)(n)??e):t=(0,i.Uq)([e])??e,!!await(0,o.ah)(t)&&((0,i.kI)(),s=t,c=u(t),console.info(`[ttgk] bound HID "${t.productName}" vid=0x${t.vendorId.toString(16)} pid=0x${t.productId.toString(16)} collections=${t.collections?.length??0} scorePeers=${n.length}`),console.info(`[ttgk] HID collections: ${(0,i.J4)(t)}`),!0)
    }async function m(){
      const e=s;
      if(!e||!("hid"in navigator))return!1;
      const t=(await navigator.hid.getDevices()).filter(t=>t.vendorId===e.vendorId&&t.productId===e.productId),n=(0,i.QA)(t).filter(t=>t!==e);
      for(const e of n)try{
        if((0,i.kI)(),!await(0,o.ah)(e))continue;
        return s=e,c=u(e),console.info(`[ttgk] rebound alternate HID "${e.productName}" collections=${(0,i.J4)(e)}`),!0
      }catch(e){
        console.warn("[ttgk] rebind alternate failed:",e)
      }return!1
    }async function g(e,t){
      if(!("hid"in navigator))return null;
      const n=(0,r.uR)(),o=e??n.vid??a.lc,s=t??n.pid??a.vz,c=(await navigator.hid.getDevices()).filter(e=>e.vendorId===o&&e.productId===s),u=(0,i.Uq)(c);
      return u&&await f(u)?u:null
    }function h(){
      s=null,c="",(0,i.kI)()
    }
  },57584:(e,t,n)=>{
    n.d(t,{
      $w:()=>d,AT:()=>w,Cu:()=>S,Jn:()=>m,RJ:()=>c,RV:()=>o,Rr:()=>g,WG:()=>u,WY:()=>v,cN:()=>s,cW:()=>f,cX:()=>r,f3:()=>i,ju:()=>l,lc:()=>a.lc,mH:()=>b,nV:()=>y,u4:()=>h,uu:()=>p,vz:()=>a.vz
    });
    var a=n(23817);
    const r=75,i=1,o=128,s=1,c=2,u=4,l=5,d=6,f=3,m=9,g=10,h=12,p=13,y=14,v=23,b=27,w=255;
    var S;
    !function(e){
      e[e.Disable=0]="Disable",e[e.LowShelf=1]="LowShelf",e[e.Peak=2]="Peak",e[e.HighShelf=3]="HighShelf",e[e.LowPass=4]="LowPass",e[e.HighPass=5]="HighPass"
    }(S||(S={

    }))
  },71359:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>At
    });
    var a=n(90006),r=n(90014),i=n(464),o=n(10741);
    async function s(e,t){
      if(!(0,a.yR)())return{
        ...(0,a.bK)(t),data:null
      };
      try{
        const t=(0,a.a5)(),n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
        return await e(n)
      }catch(e){
        return{
          ...(0,a.bK)(e?.message||t),data:null
        }
      }
    }const c={
      serviceKeyboardv1:a.nJ,serviceKeyboard:a.vU,hfdServiceKeyboard:a.hq,beiyingKeyboard:a.Sp,beiyingKeyboardX98_1K_8815:a.Ik,beiyingMachineKeyboard:a.pm,getCurrentEquipmentData:a.vw,getDevices:async()=>s(e=>e.getDevices(),"请先选择设备"),init:async e=>s(t=>t.init(e),"初始化失败"),getDevicesInfo:async()=>s(e=>e.getDevicesInfo(),"获取设备信息失败"),getProtocolVersion:async()=>s(async e=>"function"!=typeof e.getProtocolVersion?{
        ...(0,a.bK)("当前方案不支持获取协议版本"),data:null
      }:e.getProtocolVersion(),"获取协议版本失败"),getConfigList:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return await n.getConfigList()
        }return{
          ...(0,a.bK)("获取配置列表失败"),data:null
        }
      },getConfig:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return await n.getConfig()
        }return{
          ...(0,a.bK)("获取当前配置失败"),data:null
        }
      },setConfig:async(e,t=!1)=>{
        const n=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||n){
          const r=(0,a.vw)()?.solutionRovider||n,i=await(0,o.getKeyboardSdk)(r,(0,a.vw)()?.sdkType);
          return await i.setConfig(e,t)
        }return{
          ...(0,a.bK)("获取当前配置失败"),data:null
        }
      },getConfigName:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getConfigName(e)
        }return{
          ...(0,a.bK)("获取配置名称失败"),data:null
        }
      },setConfigName:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return r?.setConfigName?await r.setConfigName(e):{
            ...(0,a.mI)("当前方案不支持设置配置名称"),data:null
          }
        }return{
          ...(0,a.bK)("设置配置名称失败"),data:null
        }
      },getRateOfReturnList:async()=>{
        const e=await a.vU.getRateOfReturnList();
        return e?{
          ...(0,a.mI)("获取回报率列表成功"),data:e
        }:{
          ...(0,a.bK)("获取回报率列表失败"),data:null
        }
      },getRateOfReturn:async()=>{
        const e=await a.vU.getRateOfReturn();
        return e?{
          ...(0,a.mI)("获取当前回报率成功"),data:e
        }:{
          ...(0,a.bK)("获取当前回报率失败"),data:null
        }
      },setRateOfReturn:async e=>{
        const t=await a.vU.setRateOfReturn(e.value);
        return t?{
          ...(0,a.mI)("设置当前回报率成功"),data:t
        }:{
          ...(0,a.bK)("设置当前回报率失败"),data:null
        }
      },getRtPrecision:async()=>{
        const e=await a.vU.getRtPrecision();
        return e?{
          ...(0,a.mI)("获取 RT 精度成功"),data:e
        }:{
          ...(0,a.bK)("获取 RT 精度失败"),data:null
        }
      },getLightingSleepTime:async()=>{
        const e=await a.vU.getLightingSleepTime();
        return"number"==typeof e?{
          ...(0,a.mI)("获取系统睡眠时间成功"),data:e
        }:{
          ...(0,a.bK)("获取系统睡眠时间失败"),data:null
        }
      },setLightingSleepTime:async e=>{
        const t=await a.vU.setLightingSleepTime(Number(e.time)/60);
        return t?{
          ...(0,a.mI)("设置系统睡眠时间成功"),data:t
        }:{
          ...(0,a.bK)("设置系统睡眠时间失败")
        }
      },closeDevice:async()=>{
        const e=await a.vU.closeDevice();
        try{
          return await a.vU.closeDevice(),{
            ...(0,a.mI)("当前设备已关闭"),data:e
          }
        }catch(e){
          return console.log(e),{
            ...(0,a.bK)("关闭设备失败"),data:null
          }
        }
      },reconnection:async e=>(console.log(e),new Promise((e,t)=>{
        a.vU.on("usbChange",async n=>{
          const{
            type:a,device:r
          }=n;
          (async(n,a)=>{
            if("disconnect"===a&&n?.collections?.length)try{
              const t=n.collections.find(e=>1===e.usage&&65456===e.usagePage);
              t&&e({
                type:a,targetCollection:t
              })
            }catch(e){
              console.error("设备断开连接处理失败:",e),t(e)
            }if("connect"===a&&n?.collections?.length)try{
              const t=n.collections.find(e=>1===e.usage&&65456===e.usagePage);
              t&&e({
                type:a,targetCollection:t
              })
            }catch(e){
              console.error("设备连接处理失败:",e),t(e)
            }
          })(r,a)
        }),a.vU.off("usbChange")
      })),usbChange:async()=>new Promise((e,t)=>{
        a.vU.on("usbChange",n=>{
          console.log("USB设备变化:",n);
          const{
            device:a,type:r,reconnect:i
          }=n;
          if(n.updateFail&&t({
            data:n
          }),("disconnect"===r||"isUpgrading_disconnect"===r)&&a?.collections?.length)try{
            const t=a.collections.find(e=>1===e.usage&&65456===e.usagePage);
            t&&e({
              type:r,targetCollection:t,data:n
            })
          }catch(e){
            console.error("设备断开连接处理失败:",e),t(e)
          }if(("connect"===r||"isUpgrading_connect"===r&&i)&&a?.collections?.length)try{
            const t=a.collections.find(e=>1===e.usage&&65456===e.usagePage);
            t&&e({
              type:r,targetCollection:t,data:n
            })
          }catch(e){
            console.error("设备连接处理失败:",e),t(e)
          }
        })
      }),switchConfig:async()=>new Promise((e,t)=>{
        a.vU.on("switchConfig",async n=>{
          console.log("键盘配置切换:",n);
          try{
            e({
              type:"switchConfig",targetConfig:n,data:n
            })
          }catch(e){
            console.error("配置切换处理失败:",e),t(e)
          }
        })
      }),customCommand:async()=>new Promise((e,t)=>{
        a.vU.on("customCommand",async n=>{
          console.log("自定义按键配置:",n);
          try{
            e({
              type:"customCommand",data:n
            })
          }catch(e){
            console.error("自定义按键配置处理失败:",e),t(e)
          }
        })
      }),getSystemType:async()=>{
        if((0,a.vw)()){
          const e=(0,a.vw)()?.solutionRovider,t=await(0,o.getKeyboardSdk)(e,(0,a.vw)()?.sdkType);
          return await t.getSystemType()
        }return{
          ...(0,a.bK)("获取系统类型失败"),data:null
        }
      },getPerformanceSettings:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return"function"!=typeof n.getPerformanceSettings?{
            ...(0,a.bK)("当前设备不支持性能配置"),data:null
          }:await n.getPerformanceSettings()
        }return{
          ...(0,a.bK)("获取性能配置失败"),data:null
        }
      },setPerformanceSettings:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r.setPerformanceSettings?{
            ...(0,a.bK)("当前设备不支持性能配置"),data:null
          }:await r.setPerformanceSettings(e)
        }return{
          ...(0,a.bK)("设置性能配置失败"),data:null
        }
      },getPerformanceConfig:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return"function"!=typeof n.getPerformanceConfig?{
            ...(0,a.bK)("当前设备不支持性能配置"),data:null
          }:await n.getPerformanceConfig()
        }return{
          ...(0,a.bK)("获取性能配置失败"),data:null
        }
      },setPerformanceConfig:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r.setPerformanceConfig?{
            ...(0,a.bK)("当前设备不支持性能配置"),data:null
          }:await r.setPerformanceConfig(e)
        }return{
          ...(0,a.bK)("设置性能配置失败"),data:null
        }
      },getKeyboardKeys:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r.getKeyboardKeys?{
            ...(0,a.bK)("当前设备不支持获取键位"),data:null
          }:await r.getKeyboardKeys(e)
        }return{
          ...(0,a.bK)("请先选择设备"),data:null
        }
      },appToBoot:async()=>{
        const e=a.vU.appToBoot();
        return e?{
          ...(0,a.mI)("进入Bootloader模式成功"),data:e
        }:{
          ...(0,a.bK)("进入Bootloader模式失败"),data:null
        }
      },bootToApp:async()=>{
        const e=a.vU.bootToApp();
        return e?{
          ...(0,a.mI)("从Bootloader模式返回应用模式成功"),data:e
        }:{
          ...(0,a.bK)("从Bootloader模式返回应用模式失败"),data:null
        }
      },GFSRestore:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.GFSRestore(e.key)
        }return{
          ...(0,a.bK)("获取快捷指令空间信息失败"),data:null
        }
      },getDeviceFeature:async()=>{
        const e=await a.vU.getDeviceFeature();
        return e?{
          ...(0,a.mI)("获取设备功能规格成功"),data:e
        }:{
          ...(0,a.bK)("获取设备功能规格失败"),data:null
        }
      },getUSBModeStatus:async()=>{
        const e=await a.vU.getUSBModeStatus();
        return e?{
          ...(0,a.mI)("获取USB模式状态成功"),data:e
        }:{
          ...(0,a.bK)("获取USB模式状态失败"),data:null
        }
      },getUSBModeStored:async()=>{
        const e=await a.vU.getUSBModeStored();
        return e?{
          ...(0,a.mI)("获取USB模式存储值成功"),data:e
        }:{
          ...(0,a.bK)("获取USB模式存储值失败"),data:null
        }
      },setUSBMode:async(e,t)=>{
        const n=await a.vU.setUSBMode(e,t);
        return n?{
          ...(0,a.mI)("设置USB模式成功"),data:n
        }:{
          ...(0,a.bK)("设置USB模式失败"),data:null
        }
      }
    };
    var u=n(12394),l=n(32827),d=n(72606),f=n(40548);
    const m={
      getKeyLayout:async(e,t)=>{
        const n=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||n){
          const r=(0,a.vw)()?.solutionRovider||n,i=await(0,o.getKeyboardSdk)(r,(0,a.vw)()?.sdkType);
          return await i.getKeyLayout(e,t)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },getKeyCode:async(e,t)=>{
        const n=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||n){
          const r=(0,a.vw)()?.solutionRovider||n,i=await(0,o.getKeyboardSdk)(r,(0,a.vw)()?.sdkType);
          return await i.getKeyCode(e,t)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },getHfdDefaultKeyCode:async()=>{
        const e=await a.hq.instance.getKeyData();
        return e?{
          ...(0,a.mI)("获取默认按键编码成功"),data:e
        }:{
          ...(0,a.bK)("获取默认按键编码失败"),data:null
        }
      },setHfdDefaultKeyCode:async e=>{
        const t=String((0,a.vw)()?.keyboardType??"").trim();
        if((0,f.qMH)((0,a.vw)())||"huafenda68"===t||"tank68he"===t)return(0,l.iq)(t||void 0);
        if(!a.hq.instance.isConnected()){
          try{
            await(0,u.default)()
          }catch{

          }const e=Date.now()+1e4;
          for(;
          !a.hq.instance.isConnected()&&Date.now()<e;
          )await new Promise(e=>setTimeout(e,300))
        }if(!a.hq.instance.isConnected())return{
          ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
        };
        const n=await a.hq.instance.setKeyData(e);
        if(n){
          (0,l.iv)();
          try{
            localStorage.removeItem("HFD_SHADOW_BUFFER_READY_KEY");
            const e=String((0,a.vw)()?.keyboardType??"");
            e&&((0,d.clearHfdTrustedLayoutRows)(e,0),(0,d.clearHfdTrustedLayoutRows)(e,1))
          }catch{

          }return{
            ...(0,a.mI)("恢复默认按键编码成功"),data:n
          }
        }return{
          ...(0,a.bK)("恢复默认按键编码失败"),data:null
        }
      },setHfdDefaultFnKeyCode:async()=>(0,l.XZ)(),setKeyCode:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setKeyCode(e)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },setHfdDk108KnobKeyCode:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r?.setHfdDk108KnobKeyCode?{
            ...(0,a.bK)("当前设备不支持旋钮改键"),data:null
          }:await r.setHfdDk108KnobKeyCode(e)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },setKeyCodeBatch:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r?.setKeyCodeBatch?{
            ...(0,a.bK)("当前设备不支持批量改键"),data:null
          }:await r.setKeyCodeBatch(e)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },getDefaultKeyLayout:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getDefaultKeyLayout(e)
        }return{
          ...(0,a.bK)("获取默认按键布局失败"),data:null
        }
      },resetToDefaultKeyMatrix:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r?.resetToDefaultKeyMatrix?{
            ...(0,a.bK)("当前设备不支持整表恢复默认改键"),data:null
          }:await r.resetToDefaultKeyMatrix(e)
        }return{
          ...(0,a.bK)("恢复默认改键失败"),data:null
        }
      },resetToDefault:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"==typeof r.resetToDefault?await r.resetToDefault(e):{
            ...(0,a.bK)("当前设备不支持恢复默认布局"),data:null
          }
        }return{
          ...(0,a.bK)("恢复默认布局失败"),data:null
        }
      },getKeyStatus:async e=>{
        const t=await a.vU.getKeyStatus(e);
        return t?{
          ...(0,a.mI)("获取按键状态成功"),data:t
        }:{
          ...(0,a.bK)("获取按键状态失败"),data:null
        }
      },getSystemType:async()=>{
        const e=(0,a.vw)(),t=localStorage.getItem("solutionRoviderName"),n=e?.solutionRovider||t;
        if(!n)return{
          ...(0,a.bK)("获取键盘类型失败"),data:null
        };
        const r=await(0,o.getKeyboardSdk)(n,e?.sdkType);
        if(r?.getSystemType)try{
          return await r.getSystemType()
        }catch(e){
          return console.error("[layoutKeyRemapping] getSystemType 失败:",e),{
            ...(0,a.mI)("获取系统类型成功"),data:{
              key:"WIN",value:0
            }
          }
        }if("xingshan"===n)try{
          const e=await a.vU.getSystemType();
          if(e)return{
            ...(0,a.mI)("获取键盘类型成功"),data:e
          }
        }catch(e){
          console.error("[layoutKeyRemapping] 星闪 getSystemType 失败:",e)
        }return{
          ...(0,a.bK)("获取键盘类型失败"),data:null
        }
      },setSystemType:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setSystemType(e)
        }return{
          ...(0,a.bK)("设置键盘类型失败"),data:null
        }
      },sendCustomProtocol:async e=>{
        const t=await a.vU.sendCustomProtocol(e.data);
        return t?{
          ...(0,a.mI)("获取键盘类型成功"),data:t
        }:{
          ...(0,a.bK)("获取键盘类型失败"),data:null
        }
      }
    };
    function g(e){
      const t=new Map;
      for(const n of e)t.set(n.ledId,n);
      const n=[];
      for(let e=0;
      e<128;
      e++)n.push(t.get(e)??{
        ledId:e,red:0,green:0,blue:0
      });
      return n
    }async function h(){
      const e=a.hq.instance,t=(0,a.vw)();
      if(!(0,f.J$Z)(t)){
        const t=await e.getCustomLEDData();
        return Array.isArray(t)?t:[]
      }const n=function(e){
        const t=d.KEYCODE_MAP_HFD_LAYOUT[e];
        if(!t?.length)return[];
        const n=[],a=new Set;
        for(const e of t)for(const t of e){
          if(!t||t<=0)continue;
          const e=d.KEYCODE_MAP_HFD.find(e=>e.keycode===t||e.xsKeycode===t),r=e?.keyIndex;
          "number"!=typeof r||r<0||a.has(r)||(a.add(r),n.push(r))
        }return n
      }((0,f.n2l)(t)),r=(0,f.ffh)(t);
      if(function(){
        const e=a.hq.instance?.getDevice?.(),t=e?.collections?.[0]?.outputReports?.[0]?.items?.[0]?.reportCount;
        return"number"==typeof t&&t>0?t:32
      }()>=64&&1===r&&"function"==typeof e.getAllLightsRGB24G64Byte&&n.length>0){
        const t=await e.getAllLightsRGB24G64Byte(n);
        return g((Array.isArray(t?.allLightsRgb)?t.allLightsRgb:[]).map((e,t)=>({
          ledId:e.ledId??n[t]??t,red:e.red??0,green:e.green??0,blue:e.blue??0
        })))
      }if("function"==typeof e.getAllLightsRGB24G&&n.length>0){
        const t=await e.getAllLightsRGB24G(n.length);
        return g((Array.isArray(t?.allLightsRgb)?t.allLightsRgb:[]).map((e,t)=>({
          ledId:n[t]??t,red:e.red??0,green:e.green??0,blue:e.blue??0
        })))
      }const i=await e.getCustomLEDData();
      return Array.isArray(i)?i:[]
    }let p,y="",v=null;
    const b=(0,f.An6)(async e=>{
      p=await(0,r.Lp)(()=>(0,r.mz)(()=>{
        const t=a.hq.instance?.setMusicData;
        if("function"!=typeof t)throw new Error("当前华奋达 SDK 不支持音乐律动（setMusicData）");
        return t.call(a.hq.instance,e.musicData,e.amplitude,e.isUSBDevice,e.lightingVersion)
      }))
    });
    async function w(e){
      if(!await(0,a.Kq)())return{
        notReady:!0
      };
      const t=(0,a.vw)(),n=(0,f.BKS)(t),r=!!t&&(0,f.wIS)(t);
      let i,o=!1;
      if(n)if(r)o=!0;
      else{
        const{
          musicMain:e
        }=await async function(){
          const e=function(){
            const e=(0,a.vw)();
            return e?.solutionRovider?`${e.vendorId}:${e.productId}:${e.solutionRovider}`:""
          }();
          if(e&&e===y&&v)return v;
          const t=await a.Sp.instance.lighting.checkLightingSupported();
          return e&&(y=e,v=t),t
        }();
        o=e
      }if(o){
        const n=a.Sp.instance.lighting;
        i=t&&(0,f.nAv)(t)?await n.updateRGB(e):await n.updateRGBByWireless(e)
      }else i=await a.Sp.instance.lighting.updateRGB(e);
      return{
        notReady:!1,data:i,success:!1!==i
      }
    }let S=null,_="";
    function D(e){
      return(0,f.pkn)(e??void 0)?(0,f.UzM)():"x75v2"===String(e?.keyboardType??"").trim().toLowerCase()?(0,f.WOv)():[]
    }function I(e){
      return!(!e||"function"!=typeof e.getKeyboardPower||"function"!=typeof e.getKeyboardKeys||"function"!=typeof e.setKeyboardKeys||"function"!=typeof e.setGifLight)
    }async function M(e){
      const t=e??(0,a.vw)();
      if(!t||!(0,f.oOj)(t))return null;
      if((0,f.pkn)(t)){
        const e=a.Ik.instance;
        return I(e)?e:await(0,a.rS)()?a.Ik.instance:null
      }if((0,f.hJ4)(t)){
        const e=a.pm.instance;
        return function(e){
          return!(!e||"function"!=typeof e.getDeviceBasicAttributes||"function"!=typeof e.getKeyboardKeys||"function"!=typeof e.setGifLight)
        }(e)?e:await(0,a.hx)()?a.pm.instance:null
      }return null
    }function C(e){
      return String(e.identifier??e.uuid??e.deviceId??"").trim()||`${e.vendorId??""}:${e.productId??""}:${e.keyboardType??""}`
    }let x=null;
    const k={
      getLightingBase:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getLightingBase(e)
        }return{
          ...(0,a.bK)("获取灯光基础配置失败"),data:null
        }
      },setLightingBase:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setLightingBase(e)
        }return{
          ...(0,a.bK)("设置灯光基础配置失败"),data:null
        }
      },getLightingPalette:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getLightingPalette(e)
        }return{
          ...(0,a.bK)("获取灯光调色板配置失败"),data:null
        }
      },setLightingPalette:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setLightingPalette(e)
        }return{
          ...(0,a.bK)("设置灯光调色板配置失败"),data:null
        }
      },getLightingCustom:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getLightingCustom(e)
        }return{
          ...(0,a.bK)("获取自定义灯光配置失败"),data:null
        }
      },setLightingCustom:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setLightingCustom(e)
        }return{
          ...(0,a.bK)("获取自定义灯光配置失败"),data:null
        }
      },getDecorate1Custom:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getDecorate1Custom(e)
        }return{
          ...(0,a.bK)("请获取指定层的按键布局"),data:null
        }
      },setDecorate1Custom:async e=>{
        const t=await a.vU.setDecorate1Custom(e);
        return t?{
          ...(0,a.mI)("设置装饰灯1自定义灯光配置成功"),data:t
        }:{
          ...(0,a.bK)("设置装饰灯1自定义灯光配置失败"),data:null
        }
      },getLightingArea:async()=>{
        const e=await a.vU.getLightingArea();
        return e?{
          ...(0,a.mI)("获取灯光区域信息成功"),data:e
        }:{
          ...(0,a.bK)("获取灯光区域信息失败"),data:null
        }
      },getDoubleLighting:async()=>{
        const e=await a.vU.getDoubleLighting();
        return e?{
          ...(0,a.mI)("获取双灯效状态成功"),data:e
        }:{
          ...(0,a.bK)("获取双灯效状态失败"),data:null
        }
      },getSpecialLighting:async()=>{
        const e=await a.vU.getSpecialLighting();
        return e?{
          ...(0,a.mI)("获取特殊灯位（空格灯）成功"),data:e
        }:{
          ...(0,a.bK)("获取特殊灯位（空格灯）失败"),data:null
        }
      },getLEDEffect:async()=>{
        const e=(0,a.vw)(),t=(0,f.J$Z)(e),n=t?6:2;
        let i=null;
        for(let e=0;
        e<n;
        e++)if(e>0&&t&&(await(0,r.iE)(),await new Promise(t=>setTimeout(t,120*e))),i=await(0,r.Ij)(()=>a.hq.instance.getLEDEffect()),i)return{
          ...(0,a.mI)("获取华奋达灯光数据成功"),data:i
        };
        return{
          ...(0,a.bK)("获取华奋达灯光数据失败"),data:null
        }
      },setLEDEffect:async e=>{
        let t=e;
        const n=(0,a.vw)();
        e&&"object"==typeof e&&(0,f.C9f)(n)&&Number(e.mode)===f.ONy&&(t={
          ...e,mode:(0,f.t1z)(Number(e.mode))
        });
        const i=await(0,r.Lp)(()=>a.hq.instance.setLEDEffect(t));
        return i?{
          ...(0,a.mI)("设置华奋达灯光数据成功"),data:i
        }:{
          ...(0,a.bK)("设置华奋达灯光数据失败"),data:null
        }
      },getHuafendaDeviceInfo:async()=>{
        const e=a.hq.instance,t=e?.getDeviceInfo;
        if("function"!=typeof t)return{
          ...(0,a.bK)("当前华奋达 SDK 不支持 getDeviceInfo"),data:null
        };
        const n=await t.call(e);
        if(n){
          const e=(0,a.vw)();
          if(e)try{
            const t=(0,f.WHo)((0,f.M52)(e,n));
            localStorage.setItem("equipmentData",JSON.stringify(t))
          }catch{

          }return{
            ...(0,a.mI)("获取华奋达设备信息成功"),data:n
          }
        }return{
          ...(0,a.bK)("获取华奋达设备信息失败"),data:null
        }
      },setGifLighting:async(e,t,n,r)=>{
        const i=a.hq.instance,o=i?.setGifLighting;
        if("function"!=typeof o)return{
          ...(0,a.bK)("当前华奋达 SDK 不支持 setGifLighting"),data:null
        };
        const s=await o.call(i,e,t,n,r);
        return!1!==s?{
          ...(0,a.mI)("设置 GIF 灯效成功"),data:s
        }:{
          ...(0,a.bK)("设置 GIF 灯效失败"),data:null
        }
      },setMusicData:async(e,t=0,n)=>{
        const r=a.hq.instance?.setMusicData;
        if("function"!=typeof r)return{
          ...(0,a.bK)("当前华奋达 SDK 不支持音乐律动（setMusicData）"),data:null
        };
        const i=(0,f.pKm)((0,a.vw)()),o=n?.isUSBDevice??i.isUSBDevice,s=n?.lightingVersion??i.lightingVersion;
        let c;
        try{
          (0,f.Oc7)()&&await(0,f.L89)(),await b({
            musicData:e,amplitude:t,isUSBDevice:o,lightingVersion:s
          }),c=p
        }catch(e){
          const t=e instanceof Error?e.message:String(e);
          return console.warn("[HFD setMusicData]",t),{
            ...(0,a.bK)(t||"设置华奋达音乐律动失败"),data:null
          }
        }return!1!==c?{
          ...(0,a.mI)("设置华奋达音乐律动成功"),data:c
        }:{
          ...(0,a.bK)("设置华奋达音乐律动失败"),data:null
        }
      },setMusicDataV1:async e=>{
        const t=a.hq.instance?.setMusicDataV1;
        if("function"!=typeof t)return{
          ...(0,a.bK)("当前华奋达 SDK 不支持旧版无线音乐律动（setMusicDataV1）"),data:null
        };
        const n=Math.trunc(Number(e?.foregroundMode)),r=Math.trunc(Number(e?.backgroundMode)),i=Math.trunc(Number(e?.backgroundBrightness)),o=Array.isArray(e?.musicData)?e.musicData:[],s=await t.call(a.hq.instance,Number.isFinite(n)?n:0,Number.isFinite(r)?r:0,Number.isFinite(i)?i:0,o);
        return!1!==s?{
          ...(0,a.mI)("设置华奋达旧版无线音乐律动成功"),data:s
        }:{
          ...(0,a.bK)("设置华奋达旧版无线音乐律动失败"),data:null
        }
      },setBeiyingMusicData:async e=>{
        const t=[];
        for(let n=0;
        n<e.length;
        n+=4){
          const a=e[n],r=e[n+1],i=e[n+2],o=e[n+3];
          t.push({
            id:a,color:{
              r,g:i,b:o
            }
          })
        }const n=await w(t);
        return n.notReady?(0,a.v$)():n.success?{
          ...(0,a.mI)("设置贝盈音乐律动成功"),data:n.data
        }:{
          ...(0,a.bK)("设置贝盈音乐律动失败"),data:null
        }
      },getBeiying9168815KeyboardKeysForRhythm:async()=>{
        const e=(0,a.vw)();
        if(!e||!(0,f.oOj)(e))return{
          ...(0,a.bK)("当前设备不支持贝盈 916/8815 有线音乐律动"),data:null
        };
        const t=function(e){
          return e?[e.vendorId,e.productId,e.keyboardType,e.machineBoard,e.identifier??e.uuid??e.deviceId].join("|"):""
        }(e);
        if(S&&_===t)return{
          ...(0,a.mI)("获取贝盈 916/8815 键位表成功"),data:S
        };
        const n=await M();
        if(!n)return(0,f.pkn)(e)?(0,a.v$)():(0,a.Kp)();
        try{
          if("function"!=typeof n.getKeyboardKeys){
            const n=D(e);
            return S=n,_=t,{
              ...(0,a.mI)("获取贝盈 916/8815 键位表成功"),data:n
            }
          }const r=function(e){
            if(Array.isArray(e))return e;
            if(e&&"object"==typeof e){
              const t=e.data;
              if(Array.isArray(t))return t
            }return[]
          }(await n.getKeyboardKeys({
            layer:0
          })),i=r.length>0?r:D(e);
          return S=i,_=t,{
            ...(0,a.mI)("获取贝盈 916/8815 键位表成功"),data:i
          }
        }catch(t){
          console.warn("[beiying9168815] getKeyboardKeys 失败:",t);
          const n=D(e);
          return{
            ...(0,a.mI)("获取贝盈 916/8815 键位表成功"),data:n
          }
        }
      },setBeiying9168815GifLight:async e=>{
        if(!Array.isArray(e)||0===e.length)return{
          ...(0,a.bK)("律动 RGB 数据为空"),data:null
        };
        const t=(0,a.vw)();
        if(!t||!(0,f.oOj)(t))return{
          ...(0,a.bK)("当前设备不支持贝盈 916/8815 有线音乐律动"),data:null
        };
        if((0,f.pkn)(t)){
          let n=function(e){
            const t=a.Ik.instance;
            if(!I(t))return null;
            const n=C(e);
            if(x?.targetKey===n&&x.send)return x.send;
            const r=t.setGifLight.bind(t);
            return x={
              targetKey:n,send:r
            },r
          }(t);
          if(!n){
            const e=await M(t);
            if(!e||"function"!=typeof e.setGifLight)return(0,a.v$)();
            n=e.setGifLight.bind(e),x={
              targetKey:C(t),send:n
            }
          }return(0,f.MsF)(async e=>{
            await n(e)
          },e),{
            ...(0,a.mI)("设置贝盈 916/8815 实时灯效成功"),data:!0
          }
        }const n=await M(t);
        if(!n)return(0,a.Kp)();
        const r=n.setGifLight;
        return"function"!=typeof r?{
          ...(0,a.bK)("当前贝盈 SDK 不支持 setGifLight"),data:null
        }:((0,f.MsF)(async e=>{
          await r.call(n,e)
        },e),{
          ...(0,a.mI)("设置贝盈 916/8815 实时灯效成功"),data:!0
        })
      },abortBeiying9168815GifLightSend:async()=>((0,f.UGG)(),x=null,await(0,f.Hjk)(),{
        ...(0,a.mI)("已中止贝盈 916/8815 实时灯效下发"),data:!0
      }),setXingshanMusicData:async e=>{
        const{
          runSerializedXingshanSdkOp:t
        }=await Promise.resolve().then(n.bind(n,40548));
        try{
          const r=await t(async()=>{
            const t=(0,a.vw)();
            if("xingshan"===t?.solutionRovider){
              const{
                ensureXingshanMusicRhythmMode:e
              }=await n.e(8609).then(n.bind(n,28609));
              await e({
                id:C(t),label:"",equipmentData:t
              })
            }const{
              sendXingshanRhythmCustomData:r
            }=await n.e(1412).then(n.bind(n,41412));
            return r(e)
          });
          return r?{
            ...(0,a.mI)("设置星闪音乐律动成功"),data:!0
          }:{
            ...(0,a.bK)("设置星闪音乐律动失败"),data:null
          }
        }catch(e){
          return console.warn("[xingshan lighting] setXingshanMusicData 失败:",e),{
            ...(0,a.bK)("设置星闪音乐律动失败"),data:null
          }
        }
      },getCustomLEDData:async()=>{
        const e=(0,a.vw)(),t=(0,f.J$Z)(e),n=t?4:1;
        for(let e=0;
        e<n;
        e++){
          e>0&&t&&await new Promise(t=>setTimeout(t,120*e));
          const n=await(0,r.Ij)(()=>h());
          if(n)return{
            ...(0,a.mI)("获取华奋达自定义 LED 数据成功"),data:n
          }
        }return{
          ...(0,a.bK)("获取华奋达自定义 LED 数据失败"),data:null
        }
      },setCustomLEDData:async e=>{
        const t=await(0,r.Lp)(()=>(0,r.mz)(()=>a.hq.instance.setCustomLEDData(e)));
        return t?{
          ...(0,a.mI)("设置华奋达自定义 LED 数据成功"),data:t
        }:{
          ...(0,a.bK)("设置华奋达自定义 LED 数据失败")
        }
      },setLEDEffect1:async e=>{
        const t=await(0,r.Lp)(()=>(0,r.mz)(()=>a.hq.instance.setLEDEffect(e)));
        return t?{
          ...(0,a.mI)("设置华奋达灯光数据成功"),data:t
        }:{
          ...(0,a.bK)("设置华奋达灯光数据失败"),data:null
        }
      },getLedBeads:async e=>{
        if(!await(0,a.Kq)())return(0,a.v$)();
        const t=await a.Sp.instance.lighting.getLedBeads(e);
        return t?{
          ...(0,a.mI)("获取按键id与灯珠的对应关系成功"),data:t
        }:{
          ...(0,a.bK)("获取按键id与灯珠的对应关系失败"),data:null
        }
      },updateRGB:async e=>{
        const t=await w(e);
        return t.notReady?(0,a.v$)():t.success?{
          ...(0,a.mI)("更新RGB成功"),data:t.data
        }:{
          ...(0,a.bK)("更新RGB失败"),data:null
        }
      },getLightBox:async()=>{
        const e=await(0,r.Ij)(()=>a.hq.instance.getLightBox());
        return e?{
          ...(0,a.mI)("获取灯箱区域数据成功"),data:e
        }:{
          ...(0,a.bK)("获取灯箱区域数据失败"),data:null
        }
      },setLightBox:async e=>{
        const t=await(0,r.Lp)(()=>a.hq.instance.setLightBox(e));
        return t?{
          ...(0,a.mI)("设置灯箱区域数据成功"),data:t
        }:{
          ...(0,a.bK)("设置灯箱区域数据失败"),data:null
        }
      }
    };
    var N=n(81976),K=n(11922);
    function E(){
      let e=(0,a.vw)();
      if(!e&&"undefined"!=typeof localStorage)try{
        const t=localStorage.getItem("equipmentData");
        t&&(e=JSON.parse(t))
      }catch{
        e=null
      }return e
    }function F(){
      const e=E(),t="undefined"!=typeof localStorage?localStorage.getItem("solutionRoviderName"):null;
      return"huafenda"!==String(e?.solutionRovider??t??"")?null:N.Z
    }function A(){
      const e=E(),t="undefined"!=typeof localStorage?localStorage.getItem("solutionRoviderName"):null;
      return"rongyuan"!==String(e?.solutionRovider??t??"")?null:K.Z
    }const T={
      getAxisVersion:async()=>{
        const e=F();
        if(e)return e.getAxisVersion();
        const t=await a.vU.getAxisList(),{
          list:n
        }=t,r=0===n.length?"v2":"v1",i="v1"===r?n:[];
        return t?{
          ...(0,a.mI)("轴体版本识别（无限轴体）成功"),data:{
            data:t,version:r,list:i
          }
        }:{
          ...(0,a.bK)("轴体版本识别（无限轴体）失败"),data:{
            data:t,version:r,list:i
          }
        }
      },getPerformance:async e=>{
        const t=F();
        if(t)return t.getPerformance(e);
        const n=await a.vU.getPerformance(e);
        return n?{
          ...(0,a.mI)("键盘性能获取成功"),data:n
        }:{
          ...(0,a.bK)("键盘性能获取失败"),data:null
        }
      },setPerformance:async e=>{
        const t=F();
        if(t)return t.setPerformance(e);
        const n=await a.vU.setPerformance(e);
        return n?{
          ...(0,a.mI)("设置按键性能配置成功"),data:n
        }:{
          ...(0,a.bK)("设置按键性能配置失败"),data:null
        }
      },getADCSample:async e=>{
        const t=F();
        if(t)return t.getADCSample(e);
        const n=await a.vU.getADCSample(e);
        return n?{
          ...(0,a.mI)("获取ADC采样数据成功"),data:n
        }:{
          ...(0,a.bK)("获取ADC采样数据失败"),data:null
        }
      },getRoute:async e=>{
        const t=F();
        if(t)return t.getRoute(e);
        const n=await a.vU.getRoute(e);
        return n?{
          ...(0,a.mI)("获取路由数据成功"),data:n
        }:{
          ...(0,a.bK)("获取路由数据失败"),data:null
        }
      },calibrationStart:async()=>{
        const e=F();
        if(e)return e.calibrationStart();
        const t=await a.vU.calibrationStart();
        return t?{
          ...(0,a.mI)("开始校准成功"),data:t
        }:{
          ...(0,a.bK)("开始校准失败"),data:null
        }
      },calibrationEnd:async()=>{
        const e=F();
        if(e)return e.calibrationEnd();
        const t=await a.vU.calibrationEnd();
        return t?{
          ...(0,a.mI)("结束校准成功"),data:t
        }:{
          ...(0,a.bK)("结束校准失败"),data:null
        }
      },clearCalibration:async()=>{
        const e=F();
        return e?e.clearCalibration():{
          ...(0,a.bK)("当前设备不支持清除校准"),data:null
        }
      },getCalibrationStatus:async e=>{
        const t=F();
        if(t)return t.getCalibrationStatus(e);
        const n=await a.vU.getCalibrationStatus(e);
        return n?{
          ...(0,a.mI)("获取校准状态成功"),data:n
        }:{
          ...(0,a.bK)("获取校准状态失败"),data:null
        }
      },getAxisList:async()=>{
        const e=F();
        if(e)return e.getAxisList();
        const t=await a.vU.getAxisList();
        return t?{
          ...(0,a.mI)("获取轴体列表成功"),data:t
        }:{
          ...(0,a.bK)("获取轴体列表失败"),data:null
        }
      },getRm6X21Calibration:async()=>{
        const e=F();
        if(e)return e.getRm6X21Calibration();
        const t=await a.nJ.getRm6X21Calibration();
        return t?{
          ...(0,a.mI)("获取Rm6X21校准成功"),data:t
        }:{
          ...(0,a.bK)("获取Rm6X21校准失败"),data:null
        }
      },getPerformanceSettings:async()=>{
        const e=A();
        return e?e.getPerformanceSettings():{
          ...(0,a.bK)("当前设备不支持性能设置"),data:null
        }
      },setPerformanceSettings:async e=>{
        const t=A();
        return t?t.setPerformanceSettings(e):{
          ...(0,a.bK)("当前设备不支持性能设置"),data:null
        }
      }
    },R={
      getHigherKey:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getHigherKey(e)
        }return{
          ...(0,a.bK)("获取高级键类型失败"),data:null
        }
      },setHigherKeyNONE:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyNONE(e)
        }return{
          ...(0,a.bK)("删除高级键失败"),data:null
        }
      },setHigherKeyDKS:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyDKS(e)
        }return{
          ...(0,a.bK)("设置DKS高级键失败"),data:null
        }
      },setHigherKeyMPT:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyMPT(e)
        }return{
          ...(0,a.bK)("设置MPT高级键失败"),data:null
        }
      },setHigherKeyMT:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyMT(e)
        }return{
          ...(0,a.bK)("设置MT高级键失败"),data:null
        }
      },setHigherKeyTGL:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyTGL(e)
        }return{
          ...(0,a.bK)("设置TGL高级键失败"),data:null
        }
      },setHigherKeyEND:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyEND(e)
        }return{
          ...(0,a.bK)("设置END高级键失败"),data:null
        }
      },setHigherKeySOCD:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeySOCD(e)
        }return{
          ...(0,a.bK)("设置SOCD高级键失败"),data:null
        }
      },setHigherKeyRS:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setHigherKeyRS(e)
        }return{
          ...(0,a.bK)("设置RS高级键失败"),data:null
        }
      },setHigherKeyCB:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return r?.setHigherKeyCB?await r.setHigherKeyCB(e):{
            ...(0,a.bK)("设置CB组合键失败"),data:null
          }
        }return{
          ...(0,a.bK)("设置CB组合键失败"),data:null
        }
      },setHigherKeySnapKey:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return r?.setHigherKeySnapKey?await r.setHigherKeySnapKey(e):{
            ...(0,a.bK)("设置 SnapKey 高级键失败"),data:null
          }
        }return{
          ...(0,a.bK)("设置 SnapKey 高级键失败"),data:null
        }
      },setHigherKeyMDS:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return r?.setHigherKeyMDS?await r.setHigherKeyMDS(e):{
            ...(0,a.bK)("设置 MDS 高级键失败"),data:null
          }
        }return{
          ...(0,a.bK)("设置 MDS 高级键失败"),data:null
        }
      },loadHigherKeysFromLayout:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return n?.loadHigherKeysFromLayout?await n.loadHigherKeysFromLayout():{
            ...(0,a.mI)("加载高级键列表成功"),data:[]
          }
        }return{
          ...(0,a.bK)("加载高级键列表失败"),data:[]
        }
      }
    };
    var P=n(68572);
    function L(){
      const e=[a.Ik.instance,a.Sp.instance];
      for(const t of e)if(t?.macro&&"function"==typeof t.macro.encodeMacroKeycode)return t;
      return null
    }async function B(){
      const e=Date.now()+6e4;
      for(;
      Date.now()<e;
      ){
        const e=L();
        if(e?.macro&&"function"==typeof e.macro.encodeMacroKeycode)return!0;
        await new Promise(e=>setTimeout(e,200))
      }return!1
    }const O={
      getMacroNameList:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return"function"==typeof n?.getMacroNameList?await n.getMacroNameList():{
            ...(0,a.bK)("获取快捷指令名称列表失败"),data:[]
          }
        }return{
          ...(0,a.bK)("获取快捷指令名称列表失败"),data:[]
        }
      },getMacroSummaryById:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"==typeof r?.getMacroSummaryById?await r.getMacroSummaryById(e):{
            ...(0,a.bK)("获取快捷指令摘要失败"),data:null
          }
        }return{
          ...(0,a.bK)("获取快捷指令摘要失败"),data:null
        }
      },getAllMacroModes:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return"function"==typeof n?.getAllMacroModes?await n.getAllMacroModes():[]
        }return[]
      },getMacroSpaceInfo:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e,n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return await n.getMacroSpaceInfo()
        }return{
          ...(0,a.bK)("获取快捷指令空间信息失败"),data:null
        }
      },getMacroMode:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getMacroMode(e)
        }return{
          ...(0,a.bK)("获取快捷指令模式失败"),data:null
        }
      },setMacroMode:async(e,t)=>{
        const n=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||n){
          const r=(0,a.vw)()?.solutionRovider||n,i=await(0,o.getKeyboardSdk)(r,(0,a.vw)()?.sdkType);
          return await i.setMacroMode(e,t)
        }return{
          ...(0,a.bK)("设置快捷指令模式失败"),data:null
        }
      },getMacroData:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.getMacroData(e)
        }return{
          ...(0,a.bK)("获取快捷指令数据失败"),data:null
        }
      },setMacroData:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return await r.setMacroData(e)
        }return{
          ...(0,a.bK)("设置快捷指令数据失败"),data:null
        }
      },deleteMacro:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"==typeof r?.deleteMacro?await r.deleteMacro(e):{
            ...(0,a.bK)("删除快捷指令失败"),data:null
          }
        }return{
          ...(0,a.bK)("删除快捷指令失败"),data:null
        }
      },setEncodeMacroKeycode:async e=>{
        if(!await B())return(0,a.v$)();
        const t=L();
        if(!t?.macro)return{
          ...(0,a.bK)("生成快捷指令 keycode 失败：设备未就绪"),data:null
        };
        const n=1===e.mode?P.Iy.UntilKeyDown:2===e.mode?P.Iy.UntilKeyUp:P.Iy.Count,r=e.macroId,i=e.repNum;
        let o=null;
        return o=1!==n?t.macro.encodeMacroKeycode(r,n):t.macro.encodeMacroKeycode(r,n,i),o?{
          ...(0,a.mI)("生成快捷指令 keycode 成功"),data:o
        }:{
          ...(0,a.bK)("生成快捷指令 keycode 失败"),data:null
        }
      },getDecodeMacroKeycode:async e=>{
        if(!await B())return(0,a.v$)();
        const t=L();
        if(!t?.macro||"function"!=typeof t.macro.decodeMacroKeycode)return{
          ...(0,a.bK)("获取快捷指令 keycode 失败：设备未就绪"),data:null
        };
        const n=t.macro.decodeMacroKeycode(e);
        return n?{
          ...(0,a.mI)("获取快捷指令 keycode 成功"),data:n
        }:{
          ...(0,a.bK)("获取快捷指令 keycode 失败"),data:null
        }
      },syncZhwxMacroMatrixBinding:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t,r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          if("function"==typeof r?.syncZhwxMacroMatrixBinding)return await r.syncZhwxMacroMatrixBinding(e)
        }return{
          ...(0,a.bK)("同步宏按键绑定失败"),data:null
        }
      }
    },V={
      setTFTAnimation:async e=>{
        const t=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||t){
          const n=(0,a.vw)()?.solutionRovider||t||"",r=await(0,o.getKeyboardSdk)(n,(0,a.vw)()?.sdkType);
          return"function"!=typeof r?.setTFTAnimation?{
            ...(0,a.bK)("当前设备不支持 TFT 动画设置"),data:null
          }:r.setTFTAnimation(e)
        }return{
          ...(0,a.bK)("请先选择设备"),data:null
        }
      },setTFTDateTime:async()=>{
        const e=localStorage.getItem("solutionRoviderName");
        if((0,a.vw)()||e){
          const t=(0,a.vw)()?.solutionRovider||e||"",n=await(0,o.getKeyboardSdk)(t,(0,a.vw)()?.sdkType);
          return"function"!=typeof n?.setTFTDateTime?{
            ...(0,a.bK)("当前设备不支持 TFT 屏幕时间设置"),data:null
          }:n.setTFTDateTime()
        }return{
          ...(0,a.bK)("请先选择设备"),data:null
        }
      }
    };
    var H=n(46133),q=n(10994),$=n(22313),G=(n(6403),n(91950),n(51901),n(22802),n(96665),n(59167),n(94777),n(42514),n(21546),n(61073),n(5912),n(71447),n(1810),n(89161),n(68174),n(14826),n(53317),n(25802),n(83143)),U=n(87448);
    const W={
      getDevices:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?.getDevices?await e.getDevices():{
          ...(0,H.bK)("请先选择设备"),data:null
        }
      },init:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        return t?await t.init(e):{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },getDevicesInfo:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.getDevicesInfo():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },getState:async()=>{
        const e=U.m3,t=Date.now(),a=(0,U.iY)();
        if(e.lastOk&&e.lastOkKey===a&&t-e.lastOkAt<e.okTtlMs)return e.lastOk;
        if(e.inFlight&&e.inFlightKey===a)return e.inFlight;
        const r=e.writeRev,i=++e.inFlightGen;
        e.inFlightKey=a,e.inFlight=(async()=>{
          try{
            const t=await(async()=>{
              const e=await(0,G.getMouseSolutionSdk)();
              if(!e)return{
                ...(0,H.bK)("请先选择鼠标方案"),data:null
              };
              const t=await e.getDevicesInfo();
              if(!t||200!==t.code||!t.data)return t??{
                code:500,message:"获取设备信息失败",data:null
              };
              let a=Array.isArray(t.data?.mouseCfg?.keys)?t.data.mouseCfg.keys:[];
              const r="undefined"!=typeof localStorage?localStorage.getItem("solutionRoviderName"):null;
              if(!(r&&U.cd.has(r)&&a.length>0))try{
                const e=await Promise.resolve().then(n.bind(n,83011)),t=await e.sdkMouseKeyRemapApi.getKeyConfig();
                200===t?.code&&Array.isArray(t.data)&&(a=t.data)
              }catch{
                a=[]
              }if("function"==typeof e.getState){
                const n=await e.getState(a,t.data);
                if(n)return n
              }return{
                ...(0,H.bK)("当前方案未实现或未完成 getState"),data:null
              }
            })();
            if(r!==e.writeRev)return{
              code:409,message:"stale getState after write",data:null
            };
            if(e.inFlightGen===i&&200===t?.code&&t?.data){
              const n={
                ...t,data:(0,H.wA)(t.data)
              };
              return e.lastOk=n,e.lastOkAt=Date.now(),e.lastOkKey=a,(0,H.Hm)(n.data),n
            }return t
          }catch(e){
            return{
              code:500,message:e?.message||"getState 异常",data:null
            }
          }finally{
            e.inFlightGen===i&&(e.inFlight=null,e.inFlightKey="")
          }
        })();
        try{
          return await e.inFlight
        }catch(e){
          return{
            code:500,message:e?.message||"getState 异常",data:null
          }
        }
      },clearStateCache:U.clearStateCache,getReportRate:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.getReportRate():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },setReportRate:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setReportRate(e);
        return(0,U.Fx)(n)
      },closeDevice:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.closeDevice():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      }
    };
    var z=n(65969),Z=n(57607);
    function X(e){
      const t=(0,H.tV)();
      if(!t)return;
      const n=t.mouseCfg||{

      },a=n.dpiEffect||{

      };
      (0,H.syncMouseDeviceInfoToSubApp)({
        ...t,mouseCfg:{
          ...n,dpiEffect:{
            ...a,...e
          }
        }
      })
    }function j(e){
      const t=(0,H.tV)();
      if(!t)return;
      const n=t.mouseCfg||{

      },a=n.dongleRGBBar||{

      };
      (0,H.syncMouseDeviceInfoToSubApp)({
        ...t,mouseCfg:{
          ...n,dongleRGBBar:{
            ...a,...e
          }
        }
      })
    }const J={
      dispatchSyncEvent:!1
    },Y={
      getMouseLight:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.getMouseLight():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },setMouseLightMode:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseLightMode(e);
        return(0,U.Fx)(n)
      },setMouseLightColor:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseLightColor(e);
        return(0,U.Fx)(n)
      },setMouseLightBrightness:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseLightBrightness(e);
        return(0,U.Fx)(n)
      },setMouseLightSpeed:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseLightSpeed(e);
        return(0,U.Fx)(n)
      },setMouseLightOffTime:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseLightOffTime(e);
        return(0,U.Fx)(n,void 0,J)
      },setMouseMovingOffState:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMouseMovingOffState(e);
        return(0,U.Fx)(n)
      },getDPILight:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        return t?await t.getDPILight(e):{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },commitDPILightStore:e=>e&&"object"==typeof e?(X(e),{
        ...(0,H.mI)("ok"),data:e
      }):{
        ...(0,H.bK)("invalid"),data:null
      },setDPILightMode:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDPILightMode(e);
        return(0,U.Fx)(n,()=>X({
          mode:Number(e.value)
        }),J)
      },setDPILightBrightness:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDPILightBrightness(e);
        return(0,U.Fx)(n,()=>X({
          brightness:Number(e.value)
        }),J)
      },setDPILightSpeed:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDPILightSpeed(e);
        return(0,U.Fx)(n,()=>X({
          speed:Number(e.value)
        }),J)
      },setDPILightState:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDPILightState(e),a=function(e){
          const t="object"==typeof e&&e?e.state??e.enabled??e.value:e;
          return"boolean"==typeof t?t:0===t||1===t?1===Number(t):void 0
        }(e);
        return(0,U.Fx)(n,()=>{
          void 0!==a&&X({
            state:a
          })
        },J)
      },setDPILightEffect:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t?.setDPILightEffect)return{
          ...(0,H.bK)("当前方案不支持 setDPILightEffect"),data:null
        };
        const n=await t.setDPILightEffect(e),a={

        };
        return void 0!==e.state&&(a.state=e.state),void 0!==e.mode&&(a.mode=Number(e.mode)),(0,U.Fx)(n,()=>X(a),J)
      },getDongleLight:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        return t?await t.getDongleLight(e):{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },forceReapplyDongleLight:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?"function"!=typeof e.forceReapplyDongleLight?{
          ...(0,H.mI)("skip"),data:!1
        }:await e.forceReapplyDongleLight():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },commitDongleLightStore:e=>e&&"object"==typeof e?(j(e),{
        ...(0,H.mI)("ok"),data:e
      }):{
        ...(0,H.bK)("invalid"),data:null
      },setDongleLightMode:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDongleLightMode(e);
        return(0,U.Fx)(n,()=>j({
          mode:Number(e.value)
        }),J)
      },setDongleLightColor:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDongleLightColor(e),a="string"==typeof e?.value?e.value:void 0;
        return(0,U.Fx)(n,()=>{
          a&&j({
            color:a
          })
        },J)
      },setDongleLightBrightness:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDongleLightBrightness(e);
        return(0,U.Fx)(n,()=>j({
          brightness:Number(e.value)
        }),J)
      },setDongleLightSpeed:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setDongleLightSpeed(e);
        return(0,U.Fx)(n,()=>j({
          speed:Number(e.value)
        }),J)
      },resetDongleLight:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        if("function"!=typeof e.resetDongleLight)return{
          ...(0,H.bK)("当前方案不支持恢复接收器灯效默认"),data:null
        };
        const t=await e.resetDongleLight();
        return(0,U.Fx)(t,()=>{
          const e=t?.data;
          e&&"object"==typeof e&&j(e)
        },J)
      }
    };
    var Q=n(83011);
    function ee(){
      return{
        ...(0,H.bK)("请先选择鼠标方案"),data:null
      }
    }const te={
      getMacroList:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.getMacroList():ee()
      },setMacro:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return ee();
        const a=await t.setMacro(e),{
          getMouseSolutionName:r
        }=await Promise.resolve().then(n.bind(n,83143));
        return(0,U.Fx)(a,void 0,"zhanli"===r()?{
          dispatchSyncEvent:!1
        }:void 0)
      },deleteMacro:async e=>{
        const t=await(0,G.getMouseSolutionSdk)();
        if(!t)return ee();
        const n=await t.deleteMacro(e);
        return(0,U.Fx)(n)
      },startRecordMacro:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.startRecordMacro():ee()
      },stopRecordMacro:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        return e?await e.stopRecordMacro():ee()
      }
    },ne=()=>({
      ...(0,H.bK)("请先选择鼠标方案"),data:null
    });
    async function ae(e,t=!1){
      const n=await async function(){
        return await(0,G.getMouseSolutionSdk)()
      }();
      if(!n)return ne();
      const a=e(n);
      if(void 0===a)return ne();
      const r=await a;
      return r?t?(0,U.Fx)(r):r:ne()
    }const re={
      getTriggerSettings:()=>ae(e=>e.getTriggerSettings?.()),setButtonTrigger:e=>ae(t=>t.setButtonTrigger?.(e),!0),setButtonFastTrigger:e=>ae(t=>t.setButtonFastTrigger?.(e),!0),setButtonTactileFeedback:e=>ae(t=>t.setButtonTactileFeedback?.(e),!0),setMagneticMicroswitchCal:e=>ae(t=>t.setMagneticMicroswitchCal?.(e),!0),ensureLiveTriggerRouteSession:()=>ae(e=>e.ensureLiveTriggerRouteSession?.()),endLiveTriggerRouteSession:()=>ae(e=>e.endLiveTriggerRouteSession?.())
    };
    var ie=n(93656);
    const oe={
      "s9pro:wired":"S9PRO","s9max:wired":"S9MAX","s9ultra:wired":"S9Ultra","s9ultra+:wired":"S9Ultra+","s9pro:wireless1k":"beiyingmouse1k","s9max:wireless1k":"beiyingmouse1k","s9ultra:wireless1k":"beiyingmouse1k","s9ultra+:wireless1k":"beiyingmouse1k","s9pro:wireless8k":"beiyingmouse8k","s9max:wireless8k":"beiyingmouse8k","s9ultra:wireless8k":"beiyingmouse8k","s9ultra+:wireless8k":"beiyingmouse8k","s7pro:wired":"S7PRO","s7max:wired":"S7MAX","s7ultra:wired":"S7Ultra","s7pro:wireless1k":"beiyingmouse1k","s7max:wireless1k":"beiyingmouse1k","s7ultra:wireless1k":"beiyingmouse1k"
    },se={
      "z7:wired":"z7","z7:wireless8k":"z7","s9ultimate:wired":"S9Ultimate","s9ultimate:wireless1k":"S9Ultimate","s9ultimate:wireless8k":"S9Ultimate","x23zhuoyue:wired":"x23","x23zhuoyue:wireless8k":"x23","alpha6:wired":"alpha6","alpha6:wireless8k":"alpha6"
    },ce={
      a6pro:"a6pro",a6max:"a6max"
    },ue=e=>{
      if(!e)return[];
      const t=e.uuid;
      return null==t?[]:Array.isArray(t)?t.map(e=>String(e)):[String(t)]
    },le=e=>!0!==e.is4G?"wired":4157===e.productId?"wireless1k":4134===e.productId?"wireless8k":null,de={
      enterPairMode:async()=>{
        const e=(0,G.getMouseSolutionName)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const t=await(0,G.getMouseProviderSdk)(e);
        if("jiangmeng"===e)try{
          const e=(await Promise.resolve().then(n.bind(n,66221))).default;
          return await e.Set_Device_EnterPairMode()?{
            ...(0,H.mI)("进入配对模式成功"),data:!0
          }:{
            ...(0,H.bK)("进入配对模式失败"),data:!1
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"进入配对模式异常"),data:null
          }
        }if("zhanli"===e){
          const e=await(0,G.getMouseSolutionSdk)();
          if(e?.enterPairMode)return await e.enterPairMode()
        }return t?.Set_Device_EnterPairMode?await t.Set_Device_EnterPairMode()?{
          ...(0,H.mI)("进入配对模式成功"),data:!0
        }:{
          ...(0,H.bK)("进入配对模式失败"),data:!1
        }:{
          code:204,message:"当前方案不支持 enterPairMode",data:null
        }
      },getPairResult:async()=>{
        const e=(0,G.getMouseSolutionName)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const t=await(0,G.getMouseProviderSdk)(e);
        if("jiangmeng"===e)try{
          const e=(await Promise.resolve().then(n.bind(n,66221))).default,t=await e.Get_Device_PairResult();
          return{
            ...(0,H.mI)("获取配对结果成功"),data:t
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"获取配对结果异常"),data:null
          }
        }if("zhanli"===e){
          const e=await(0,G.getMouseSolutionSdk)();
          if(e?.getPairResult)return await e.getPairResult()
        }if(t?.Get_Device_PairResult){
          const e=await t.Get_Device_PairResult();
          return{
            ...(0,H.mI)("获取配对结果成功"),data:e
          }
        }return{
          code:204,message:"当前方案不支持 getPairResult",data:null
        }
      },fetchVersions:async()=>{
        const e=(0,G.getMouseSolutionName)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const t=await(0,G.getMouseProviderSdk)(e);
        if("beiying"===e)try{
          const e=await Promise.all([n.e(2542),n.e(1274)]).then(n.bind(n,51274)),t=await e.getBeiyingFirmwareVersions();
          return{
            ...(0,H.mI)("获取版本成功"),data:{
              device:t?.device??"",dongle:t?.dongle??""
            }
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"获取版本异常"),data:null
          }
        }if("jiangmeng"===e)try{
          const e=(await Promise.resolve().then(n.bind(n,66221))).default,t=await e.Get_Device_Version(),a=await e.Get_Dongle_Version();
          return{
            ...(0,H.mI)("获取版本成功"),data:{
              device:t,dongle:a
            }
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"获取版本异常"),data:null
          }
        }if("zhanli"===e){
          const e=await(0,G.getMouseSolutionSdk)();
          if(e?.fetchVersions)return await e.fetchVersions()
        }if(t?.Get_Device_Version||t?.Get_Dongle_Version){
          const e=t?.Get_Device_Version?await t.Get_Device_Version():"",n=t?.Get_Dongle_Version?await t.Get_Dongle_Version():"";
          return{
            ...(0,H.mI)("获取版本成功"),data:{
              device:e,dongle:n
            }
          }
        }return{
          code:204,message:"当前方案不支持 fetchVersions",data:null
        }
      },resolveFirmwareDirectory:async e=>{
        const t=(()=>{
          try{
            const e=localStorage.getItem("equipmentData");
            return e?JSON.parse(e):null
          }catch{
            return null
          }
        })(),n=(e=>{
          const t=String(e?.solutionRovider??"").trim();
          return"beiying"===t||"jiangmeng"===t||"freq"===t||"zhanli"===t?t:null
        })(t);
        if("beiying"!==n&&"jiangmeng"!==n&&"freq"!==n&&"zhanli"!==n)return{
          ...(0,H.bK)("当前方案不支持固件目录解析"),data:null
        };
        const a=(0,f.NzF)().mouse||[],r=Number(t?.vendorId),i=Number(t?.productId);
        if(!Number.isFinite(r)||!Number.isFinite(i))return{
          ...(0,H.bK)("设备信息不完整"),data:null
        };
        if("beiying"===n){
          const o=a.filter(e=>"beiying"===e.solutionRovider&&e.vendorId===r&&e.productId===i),s=o.length<=1?o[0]:o.find(n=>{
            const a=null!=e?.deviceInfo?.uuid?String(e.deviceInfo.uuid):null,r=[...a?[a]:[],...ue(t)];
            if(!Array.isArray(n.uuid)||0===r.length)return!1;
            const i=new Set(n.uuid.map(e=>String(e)));
            return r.some(e=>i.has(e))
          }),c=s?.deviceId?.trim(),u=s?le(s):null,l=c&&u?oe[`${c}:${u}`]??null:null;
          return l?{
            ...(0,H.mI)("解析固件目录成功"),data:{
              provider:n,dir:l,link:u
            }
          }:{
            ...(0,H.bK)("未匹配到贝盈固件目录"),data:null
          }
        }if("jiangmeng"===n){
          const s=Number(t?.customerId??e?.deviceInfo?.info?.cid),c=Number(t?.moudleId??e?.deviceInfo?.info?.mid),u=a.filter(e=>"jiangmeng"===e.solutionRovider&&e.vendorId===r&&e.productId===i),l=u.length<=1?u[0]:u.find(e=>e.customerId===s&&e.moudleId===c),d=l?.deviceId?.trim(),f=l?0===(o=l).type?"wireless1k":5===o.type?"wireless8k":3===o.type?"wired":null:null,m=d&&f?se[`${d}:${f}`]??null:null;
          return m?{
            ...(0,H.mI)("解析固件目录成功"),data:{
              provider:n,dir:m,link:f
            }
          }:{
            ...(0,H.bK)("未匹配到匠盟固件目录"),data:null
          }
        }var o;
        if("zhanli"===n){
          const o=await(0,G.getMouseSolutionSdk)(),s=(0,ie.H3)(e?.deviceInfo?.deviceId??("string"==typeof t?.deviceId?t.deviceId:void 0)),c={
            ...e,deviceInfo:{
              ...e?.deviceInfo,deviceId:s
            }
          };
          if(o?.resolveFirmwareDirectory)return await o.resolveFirmwareDirectory(c);
          const u=String(t?.productName||"").trim(),l=a.filter(e=>"zhanli"===e.solutionRovider&&e.vendorId===r&&e.productId===i),d=l.length<=1?l[0]:l.find(e=>String(e.productName||"")===u),f=(0,ie.Nf)(d?.deviceId??s);
          if(!f)return{
            ...(0,H.bK)("未匹配到展立固件目录"),data:null
          };
          const m=!0===d?.is4G?"wireless1k":"wired";
          return{
            ...(0,H.mI)("解析固件目录成功"),data:{
              provider:n,dir:f,link:m
            }
          }
        }const s=String(t?.productName||"").trim(),c=a.filter(e=>"freq"===e.solutionRovider&&e.vendorId===r&&e.productId===i),u=c.length<=1?c[0]:c.find(e=>String(e.productName||"")===s),l=u?.deviceId?.trim(),d=u?le(u):null,m=l?ce[l]??null:null;
        return m?{
          ...(0,H.mI)("解析固件目录成功"),data:{
            provider:n,dir:m,link:d
          }
        }:{
          ...(0,H.bK)("未匹配到富芮坤固件目录"),data:null
        }
      },setProfile:async e=>{
        const t=(0,G.getMouseSolutionName)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const a=Number("object"==typeof e&&e&&"value"in e?e.value:e);
        if(!Number.isFinite(a))return{
          ...(0,H.bK)("参数错误"),data:null
        };
        if("jiangmeng"===t)try{
          const e=(await Promise.resolve().then(n.bind(n,66221))).default,t=await e.Set_Device_Profile(a)?{
            ...(0,H.mI)("切换 profile 成功"),data:!0
          }:{
            ...(0,H.bK)("切换 profile 失败"),data:!1
          };
          return(0,U.Fx)(t)
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"切换 profile 异常"),data:null
          }
        }if("freq"===t)return 0!==a?{
          ...(0,H.bK)("富芮坤仅支持一套板载（profile 0）"),data:null
        }:{
          ...(0,H.mI)("当前为唯一板载配置"),data:!0
        };
        if("zhanli"===t){
          const e=await(0,G.getMouseSolutionSdk)();
          return e?.setProfile?(0,U.Fx)(await e.setProfile({
            value:a
          }),void 0,{
            dispatchSyncEvent:!1
          }):0!==a?{
            ...(0,H.bK)("展立仅支持一套板载（profile 0）"),data:null
          }:{
            ...(0,H.mI)("当前为唯一板载配置"),data:!0
          }
        }return{
          code:204,message:"当前方案不支持 setProfile",data:null
        }
      },reset:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        if(e?.reset){
          const t=await e.reset();
          return(0,U.Fx)(t)
        }return{
          code:204,message:"当前方案不支持 reset()",data:null
        }
      },resetMouseKey:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        if(e?.resetMouseKey){
          const t=await e.resetMouseKey();
          return(0,U.Fx)(t,void 0,(0,U.dG)())
        }return{
          code:204,message:"当前方案不支持 resetMouseKey()",data:null
        }
      },resetDpi:async()=>{
        const e=await(0,G.getMouseSolutionSdk)();
        if(!e)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        if(e?.resetDpi){
          const t=await e.resetDpi();
          return(0,U.Fx)(t,void 0,(0,U.dG)())
        }return{
          code:204,message:"当前方案不支持 resetDpi()",data:null
        }
      },getFlashData:async e=>{
        const t=(0,G.getMouseSolutionName)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const a=await(0,G.getMouseProviderSdk)(t);
        if("jiangmeng"===t)try{
          const e=await Promise.resolve().then(n.bind(n,66221)),t=await Promise.resolve().then(n.bind(n,85689)),a=e.default;
          await a.Read_Mouse_Flash();
          const r=a.flashData,i=t.extractBoardBlob(r||new Uint8Array(0)),o=t.createJiangmengBoardSnapshot(i);
          return{
            ...(0,H.mI)("读取板载配置成功"),data:o
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"读取 flash 异常"),data:null
          }
        }if("beiying"===t)try{
          const e=await Promise.all([n.e(2542),n.e(2773)]).then(n.bind(n,92773)),t=await e.readFullBoardSnapshot();
          return{
            ...(0,H.mI)("读取板载配置成功"),data:t
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"读取板载配置异常"),data:null
          }
        }if("freq"===t)try{
          const e=await Promise.resolve().then(n.bind(n,61793)),t=await e.readFullBoardSnapshot();
          return{
            ...(0,H.mI)("读取板载配置成功"),data:t
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"读取板载配置失败"),data:null
          }
        }if("zhanli"===t)try{
          const t=await(0,G.getMouseSolutionSdk)();
          if(t?.getFlashData)return await t.getFlashData(e);
          const a=await Promise.resolve().then(n.bind(n,95993)),{
            getZhanliDeviceComm:r
          }=await Promise.resolve().then(n.bind(n,22313));
          let i=void 0!==e?.profile?Number(e.profile):NaN;
          if(!Number.isFinite(i)){
            const e=r();
            i=e?await e.getSceneIndex():0
          }const o=await a.readSceneBoardBinSnapshot(i);
          return{
            ...(0,H.mI)("读取板载配置成功"),data:o
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"读取板载配置失败"),data:null
          }
        }if(a?.flashData){
          const e=a.flashData,t=Array.from(e);
          return{
            ...(0,H.mI)("读取 flash 成功"),data:t
          }
        }return{
          code:204,message:"当前方案不支持 getFlashData",data:null
        }
      },writeFlash:async e=>{
        const t=(0,G.getMouseSolutionName)();
        if(!t)return{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        };
        const a=await(0,G.getMouseProviderSdk)(t);
        if("jiangmeng"===t)try{
          const t=await Promise.resolve().then(n.bind(n,66221)),a=await Promise.resolve().then(n.bind(n,85689)),r=t.default,i=a.resolveJiangmengBoardBlobFromPayload(e.buffer instanceof Uint8Array?Array.from(e.buffer):e.buffer);
          if(!i)return{
            ...(0,H.bK)("板载数据无效"),data:null
          };
          const o=new Uint8Array(a.JIANGMENG_BOARD_BLOB_SIZE);
          if(o.set(i),void 0!==e.profile){
            const t=Math.max(0,Math.min(3,Number(e.profile)));
            if(!Number.isFinite(t))return{
              ...(0,H.bK)("板载槽位无效"),data:null
            };
            if(!await r.Set_Device_Profile(t))return{
              ...(0,H.bK)("切换板载槽位失败"),data:null
            };
            await new Promise(e=>setTimeout(e,400))
          }const s=await r.Write_Mouse_Flash(o)?{
            ...(0,H.mI)("写入 flash 成功"),data:!0
          }:{
            ...(0,H.bK)("写入 flash 失败"),data:!1
          };
          return(0,U.Fx)(s)
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"写入 flash 异常"),data:null
          }
        }if("beiying"===t)try{
          const t=await Promise.all([n.e(2542),n.e(2773)]).then(n.bind(n,92773)),a=e.buffer&&"object"==typeof e.buffer&&!Array.isArray(e.buffer)?e.buffer:null,r=t.resolveBeiyingBoardConfigFromPayload(a);
          return r?(await t.writeFullBoardConfig(r),(0,U.Fx)({
            ...(0,H.mI)("写入板载配置成功"),data:!0
          })):{
            ...(0,H.bK)("板载数据无效"),data:null
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"写入板载配置异常"),data:null
          }
        }if("freq"===t)try{
          const t=await Promise.resolve().then(n.bind(n,61793)),{
            getFreqDeviceComm:a
          }=await Promise.resolve().then(n.bind(n,10994)),r=a(),i=r?.freqLinkScheme??"a",o=e.buffer&&"object"==typeof e.buffer?e.buffer:null,s=(Array.isArray(o),t.resolveFreqBoardPayload(o,i));
          return s?(await t.writeFullBoardSnapshot(s),(0,U.Fx)({
            ...(0,H.mI)("写入板载配置成功"),data:!0
          })):{
            ...(0,H.bK)("板载数据无效"),data:null
          }
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"写入板载配置失败"),data:null
          }
        }if("zhanli"===t)try{
          const t=await(0,G.getMouseSolutionSdk)();
          if(t?.writeFlash)return(0,U.Fx)(await t.writeFlash(e));
          const a=await Promise.resolve().then(n.bind(n,95993));
          if(!a.isZhanliBoardBinSnapshot(e.buffer))return{
            ...(0,H.bK)("展立板载仅支持 zhanli-board-bin-v1（请重新复制板载到自定义）"),data:null
          };
          const r=void 0!==e.profile?Number(e.profile):0;
          return await a.writeSceneBoardBinSnapshot(r,e.buffer),(0,U.Fx)({
            ...(0,H.mI)("写入板载配置成功"),data:!0
          })
        }catch(e){
          return{
            ...(0,H.bK)(e?.message||"写入板载配置失败"),data:null
          }
        }if(a?.Write_Mouse_Flash){
          const t=e.buffer instanceof Uint8Array?e.buffer:new Uint8Array(e.buffer),n=await a.Write_Mouse_Flash(t)?{
            ...(0,H.mI)("写入 flash 成功"),data:!0
          }:{
            ...(0,H.bK)("写入 flash 失败"),data:!1
          };
          return(0,U.Fx)(n)
        }return{
          code:204,message:"当前方案不支持 writeFlash",data:null
        }
      },syncConfigNames:async()=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return{
          code:204,message:"当前方案不支持 syncConfigNames",data:null
        };
        const e=await(0,G.getMouseSolutionSdk)();
        return e?.syncConfigNames?await e.syncConfigNames():{
          ...(0,H.bK)("syncConfigNames 不可用"),data:null
        }
      },getConfigName:async e=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return{
          code:204,message:"当前方案不支持 getConfigName",data:null
        };
        const t=await(0,G.getMouseSolutionSdk)();
        return t?.getConfigName?await t.getConfigName(e):{
          ...(0,H.bK)("getConfigName 不可用"),data:null
        }
      },setConfigName:async e=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return{
          code:204,message:"当前方案不支持 setConfigName",data:null
        };
        const t=await(0,G.getMouseSolutionSdk)();
        return t?.setConfigName?await t.setConfigName(e):{
          ...(0,H.bK)("setConfigName 不可用"),data:null
        }
      },upgradeFirmware:async e=>{
        const t=(0,G.getMouseSolutionName)();
        if("zhanli"===t){
          const t=await(0,G.getMouseSolutionSdk)();
          return t?.upgradeFirmware?await t.upgradeFirmware(e):{
            ...(0,H.bK)("展立 OTA 暂未实现"),data:null
          }
        }if("freq"!==t)return{
          ...(0,H.bK)("当前方案不支持固件 OTA"),data:null
        };
        try{
          const{
            getFreqDeviceComm:t
          }=await Promise.resolve().then(n.bind(n,10994)),a=t();
          if(!a)return{
            ...(0,H.bK)("设备未连接"),data:null
          };
          if("a"!==a.freqLinkScheme)return{
            ...(0,H.bK)("仅富芮坤 A 方案支持驱动内 OTA"),data:null
          };
          if("wired"!==await a.getConnectMode())return{
            ...(0,H.bK)("固件需在有线模式下升级，请使用 USB 连接后重新授权进入重试"),data:null
          };
          const{
            startFreqAOtaUpgrade:r
          }=await n.e(5266).then(n.bind(n,25266)),i=e.buffer instanceof Uint8Array?e.buffer:new Uint8Array(e.buffer);
          return await r({
            buffer:i,vendorId:a.vendorId,productId:a.productId,productName:a.productName,onProgress:t=>{
              e.onProgress?.({
                percentage:t.percentage,status:t.status
              })
            }
          }),{
            ...(0,H.mI)("固件升级成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"固件升级失败";
          return{
            ...(0,H.bK)(t),data:null
          }
        }
      }
    },fe={
      getDynamicSensitivity:async()=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return{
          code:204,message:"当前方案不支持动态灵敏度",data:null
        };
        const e=await(0,G.getMouseSolutionSdk)();
        return e?.getDynamicSensitivity?e.getDynamicSensitivity():{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },setDynamicSensitivity:async e=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return{
          code:204,message:"当前方案不支持动态灵敏度",data:null
        };
        const t=await(0,G.getMouseSolutionSdk)();
        return t?.setDynamicSensitivity?t.setDynamicSensitivity(e):{
          ...(0,H.bK)("请先选择鼠标方案"),data:null
        }
      },subscribeDynamicNotify:e=>{
        if("zhanli"!==(0,G.getMouseSolutionName)())return()=>{

        };
        let t=null,n=!1;
        return(0,G.getMouseSolutionSdk)().then(a=>{
          !n&&a?.subscribeDynamicNotify&&(t=a.subscribeDynamicNotify(e))
        }),()=>{
          n=!0,t?.()
        }
      }
    };
    var me,ge,he,pe;
    n(86879),n(85689),n(69639),n(22559),function(e){
      e[e.CE_OK=0]="CE_OK",e[e.CE_UnknownError=1]="CE_UnknownError",e[e.CE_LicenseError=2]="CE_LicenseError",e[e.CE_UnsupportedError=3]="CE_UnsupportedError",e[e.CE_DeviceError=4]="CE_DeviceError",e[e.CE_ParameterError=5]="CE_ParameterError",e[e.CE_PropertyError=6]="CE_PropertyError",e[e.CE_EventError=7]="CE_EventError"
    }(me||(me={

    })),function(e){
      e[e.Unknown=0]="Unknown",e[e.Render=1]="Render",e[e.Capture=2]="Capture"
    }(ge||(ge={

    })),function(e){
      e[e.Unknown=0]="Unknown",e[e.Active=1]="Active",e[e.Disabled=2]="Disabled",e[e.NotPresent=3]="NotPresent",e[e.Unplugged=4]="Unplugged"
    }(he||(he={

    })),function(e){
      e[e.Public=0]="Public",e[e.NoiseReduction=1]="NoiseReduction",e[e.HDNoiseReduction=2]="HDNoiseReduction",e[e.AINoiseReduction=3]="AINoiseReduction",e[e.EnvironmentEffects=4]="EnvironmentEffects",e[e.Equalizer10Bands=5]="Equalizer10Bands",e[e.SpeakerShifter=6]="SpeakerShifter",e[e.SurroundMax=7]="SurroundMax",e[e.Compressor=8]="Compressor",e[e.NoiseGate=9]="NoiseGate",e[e.LDR=10]="LDR",e[e.XearAudioBrilliant=11]="XearAudioBrilliant",e[e.XearDynamicBass=12]="XearDynamicBass",e[e.XearSingFX_Echo=13]="XearSingFX_Echo",e[e.XearSingFX_MagicVoice=14]="XearSingFX_MagicVoice",e[e.XearSingFX_KeyShifting=15]="XearSingFX_KeyShifting",e[e.XearSingFX_VocalFading=16]="XearSingFX_VocalFading",e[e.XearSmartVolume=17]="XearSmartVolume",e[e.XearSurroundHeadphone=18]="XearSurroundHeadphone",e[e.XearVoiceClarity=19]="XearVoiceClarity",e[e.HeadTracking=20]="HeadTracking",e[e.AIMagicVoice=21]="AIMagicVoice",e[e.MCJT=22]="MCJT",e[e.HardwareEQ=23]="HardwareEQ",e[e.VoiceCommand=24]="VoiceCommand",e[e.HyperHear=25]="HyperHear"
    }(pe||(pe={

    }));
    const ye=3468,ve=10,be=[{
      family:"cmedia-xear",model:"VX01",productName:"EWEADN-VX01 Dongle",brand:"EWEADN",manufacturer:"EWEADN",vid:ye,pid:897,deviceId:"vx01",matchByProductName:!0,endpointNameHints:["vx01","eweadn-vx01"],eqBandCount:ve,supportsEffectsPage:!0,firmwareKey:"eweadn-vx01"
    },{
      family:"cmedia-xear",model:"VX01S",productName:"EWEADN-VX01S Dongle",brand:"EWEADN",manufacturer:"EWEADN",vid:ye,pid:898,deviceId:"vx01s",matchByProductName:!0,endpointNameHints:["vx01s","eweadn-vx01s"],eqBandCount:ve,supportsEffectsPage:!0,firmwareKey:"eweadn-vx01s"
    },{
      family:"cmedia-xear",model:"VX02",productName:"EWEADN-VX02",brand:"EWEADN",manufacturer:"EWEADN",vid:ye,pid:896,deviceId:"vx02",matchByProductName:!1,endpointNameHints:["vx02","eweadn-vx02","gaming headset"],eqBandCount:ve,supportsEffectsPage:!0,firmwareKey:"eweadn-vx02"
    }],we=be[0],Se=e=>"string"==typeof e?e.trim().toLowerCase():"";
    const _e={
      value:!1
    },De={
      enabled:0,bands:Array.from({
        length:10
      },()=>0)
    };
    function Ie(){
      _e.value||"undefined"==typeof window||(_e.value=!0,console.warn("[xearBridge] window.xearApi 未注入，使用 Mock（仅 UI 开发）。请在 Electron preload 接入 CmXearSDK.dll。"))
    }const Me={
      init:async()=>(Ie(),{
        err:me.CE_OK
      }),deinit:async()=>({
        err:me.CE_OK
      }),async getEndpoints(){
        Ie();
        const e=[{
          uid:"00000000-0000-0000-0000-000000000001",displayName:"EWEADN-VX01 (Mock Render)",controllerDisplayName:"C-Media USB Audio",dataFlow:ge.Render,usbVendorId:3468,usbProductId:897
        },{
          uid:"00000000-0000-0000-0000-000000000002",displayName:"EWEADN-VX01 (Mock Capture)",controllerDisplayName:"C-Media USB Audio",dataFlow:ge.Capture,usbVendorId:3468,usbProductId:897
        }];
        return{
          err:me.CE_OK,endpoints:e
        }
      },async getProperty(e,t,n){
        if(Ie(),"DataFlow"===t)return{
          err:me.CE_OK,value:n??ge.Render
        };
        if("Enable_EQ_GFX"===t)return{
          err:me.CE_OK,value:De.enabled
        };
        const a=/^EQ_Slider(\d+)$/.exec(t);
        if(a){
          const e=Number(a[1])-1;
          return{
            err:me.CE_OK,value:De.bands[e]??0
          }
        }return t.endsWith("_Enable")||t.startsWith("Enable_")?{
          err:me.CE_OK,value:0
        }:"NR_Level"===t?{
          err:me.CE_OK,value:20
        }:"VolumeLevel"===t?{
          err:me.CE_OK,value:-10
        }:"MutingState"===t?{
          err:me.CE_OK,value:0
        }:"SupportedLicenseCategory"===t?{
          err:me.CE_OK,value:[0,1,5,12,17,18,19]
        }:"USBVendorID"===t?{
          err:me.CE_OK,value:3468
        }:"USBProductID"===t?{
          err:me.CE_OK,value:897
        }:"DisplayName"===t?{
          err:me.CE_OK,value:"EWEADN-VX01 (Mock)"
        }:{
          err:me.CE_OK,value:0
        }
      },async setProperty(e,t,n){
        if(Ie(),"Enable_EQ_GFX"===t)return De.enabled=Number(n)?1:0,{
          err:me.CE_OK
        };
        const a=/^EQ_Slider(\d+)$/.exec(t);
        if(a){
          const e=Number(a[1])-1;
          if(e>=0&&e<De.bands.length){
            const t=Number(n);
            De.bands[e]=Number.isFinite(t)?t:0
          }return{
            err:me.CE_OK
          }
        }return{
          err:me.CE_OK
        }
      }
    };
    function Ce(){
      return"undefined"!=typeof window&&window.xearApi?window.xearApi:Me
    }function xe(e,t){
      if(t)return t;
      switch(e){
        case me.CE_OK:return"OK";
        case me.CE_LicenseError:return"功能未授权（License）：请安装该机型的 Cmedia 驱动/APO，或使用官方 License GUID 激活";
        case me.CE_DeviceError:return"设备未找到或已断开";
        case me.CE_PropertyError:return"属性读写失败（可能超出设备允许范围）";
        case me.CE_UnsupportedError:return"当前环境不支持该功能";
        case me.CE_ParameterError:return"参数错误";
        case me.CE_EventError:return"事件模块错误";
        default:return`未知错误 (${e})`
      }
    }let ke=!1,Ne=[];
    async function Ke(e,t){
      const n=await Ce().getProperty(e,t);
      return n.err!==me.CE_OK?0:Number(n.value??0)
    }async function Ee(e,t){
      const n=await Ce().getProperty(e,t);
      return n.err!==me.CE_OK?"":String(n.value??"")
    }function Fe(e){
      return`${e.displayName} ${e.controllerDisplayName??""}`.toLowerCase()
    }function Ae(e,t){
      const n=e.toLowerCase(),a=t.toLowerCase();
      return!(!n||!a)&&("vx01"===a||"eweadn-vx01"===a?!/vx01s/.test(n)&&(/(?:^|[^a-z0-9])vx01(?:[^a-z0-9]|$)/.test(n)||/eweadn-vx01(?:[^a-z0-9s]|$)/.test(n)):"vx01s"===a||"eweadn-vx01s"===a?/vx01s/.test(n):"vx02"===a||"eweadn-vx02"===a?/vx02/.test(n)||/gaming headset/.test(n):n.includes(a))
    }function Te(e){
      const t=Fe(e);
      return/speaker|playback|render|耳机|播放|output|扬声器/.test(t)
    }function Re(e){
      const t=Fe(e);
      return/mic|microphone|capture|record|麦克|录音|input/.test(t)
    }function Pe(e){
      const t=String(e||"").match(/\(([^)]+)\)/);
      return t?.[1]?.trim()||String(e||"").trim()
    }function Le(e){
      return Pe(e).trim().toLowerCase().replace(/^\d+\s*-\s*/,"")
    }function Be(e){
      const t=Pe(e).trim().match(/^(\d+)\s*-/);
      return t?t[1]:null
    }function Oe(e,t){
      const n=(e.displayName||"").toLowerCase(),a=Fe(e),r=Le(e.displayName||""),i=Be(e.displayName||""),o=t?Be(t):null;
      let s=0;
      if(e.dataFlow===ge.Render?s+=50:Te(e)?s+=20:s-=80,t){
        const e=t.toLowerCase(),i=Le(t);
        n===e&&(s+=200),(e.includes(n)||n.includes(e)||a.includes(e))&&(s+=120),i&&(r===i||n.includes(i))&&(s+=80),i&&a.includes(i)&&(s+=40)
      }return null!=o?i===o?s+=100:s-=null!=i?60:30:null!=i&&(s-=45),s
    }function Ve(e){
      let t=0;
      var n;
      return e.dataFlow===ge.Capture?t+=50:Re(e)?t+=20:t-=80,n=e.displayName||"",/^\d+\s*-/.test(Pe(n).trim())&&(t-=20),t
    }async function He(e){
      const t=e.displayName?e.displayName:await Ee(e.uid,"DisplayName"),n=e.controllerDisplayName?e.controllerDisplayName:await Ee(e.uid,"ControllerDisplayName"),a=e.dataFlow&&e.dataFlow!==ge.Unknown?e.dataFlow:await Ke(e.uid,"DataFlow"),r=e.usbVendorId>0?e.usbVendorId:await Ke(e.uid,"USBVendorID"),i=e.usbProductId>0?e.usbProductId:await Ke(e.uid,"USBProductID");
      return{
        ...e,displayName:t,controllerDisplayName:n,dataFlow:a,usbVendorId:r,usbProductId:i
      }
    }const qe={
      async init(){
        const e=await Ce().init();
        return e.err!==me.CE_OK?{
          success:!1,error:xe(e.err,e.message),cmErr:e.err
        }:(ke=!0,{
          success:!0
        })
      },async deinit(){
        const{
          err:e
        }=await Ce().deinit();
        return ke=!1,Ne=[],e!==me.CE_OK?{
          success:!1,error:xe(e),cmErr:e
        }:{
          success:!0
        }
      },isInitialized:()=>ke,async getEndpoints(){
        const e=await Ce().getEndpoints();
        if(e.err!==me.CE_OK)return{
          success:!1,error:xe(e.err,e.message),cmErr:e.err
        };
        const t=[];
        for(const n of e.endpoints)t.push(await He(n));
        return Ne=t,{
          success:!0,data:t
        }
      },getCachedEndpoints:()=>Ne,async getDeviceInfo(e=3468,t=897,n="VX01",a,r){
        const i=function(e){
          if(!e)return we;
          const t=Se(e.productName),n=Se(e.deviceId),a=Se(e.model);
          if(t){
            const e=be.find(e=>Se(e.productName)===t);
            if(e)return e
          }if(n){
            const e=be.find(e=>Se(e.deviceId)===n);
            if(e)return e
          }if(a){
            const e=be.find(e=>Se(e.model)===a);
            if(e)return e
          }const r=e.vid,i=e.pid;
          if(null!=r&&null!=i&&Number.isFinite(r)&&Number.isFinite(i)){
            const e=be.filter(e=>e.vid===r&&e.pid===i);
            if(1===e.length)return e[0];
            if(e.length>1)return we;
            const t=be.find(e=>e.vid===r&&e.pid===i);
            if(t)return t
          }return we
        }({
          vid:e,pid:t,productName:a,deviceId:r,model:n
        }),o=await qe.getEndpoints();
        if(!o.success||!o.data?.length)return{
          success:!1,error:o.error??"未找到音频端点"
        };
        const s=o.data,c=await async function(e){
          const t=Ce(),n=[...e.endpointNameHints??[],e.productName].filter(Boolean),a=t=>{
            const a=t.toLowerCase();
            return"VX01S"===e.model||898===e.pid?/vx01s/.test(a):"VX01"===e.model||897===e.pid?/vx01/.test(a)&&!/vx01s/.test(a):"VX02"===e.model||896===e.pid?/vx02/.test(a)||/eweadn-vx02/.test(a):n.some(e=>Ae(a,String(e)))
          };
          try{
            if("function"==typeof t.getDefaultRenderDevice){
              const n=await t.getDefaultRenderDevice();
              if(n?.err===me.CE_OK&&n.deviceName){
                if(a(n.deviceName))return n.deviceName;
                console.warn("[xear] Windows 默认播放不是当前型号:",n.deviceName,"当前=",e.model,e.productName,"→ 请将系统默认播放切到该耳机后再测 EQ")
              }
            }
          }catch(e){
            console.warn("[xear] getDefaultRenderDevice failed:",e)
          }try{
            if("function"==typeof t.getSystemVolume){
              const r=await t.getSystemVolume({
                deviceName:e.productName,hints:n
              });
              if(r?.err===me.CE_OK&&r.deviceName&&a(r.deviceName))return r.deviceName
            }
          }catch(e){
            console.warn("[xear] getSystemVolume for preferred render failed:",e)
          }
        }(i),{
          render:u,capture:l
        }=function(e,t,n){
          const{
            vid:a,pid:r
          }=t,i=e.filter(e=>e.usbVendorId===a&&e.usbProductId===r);
          let o=i.length>0?i:e.filter(e=>function(e,t,n){
            const a=e.usbVendorId,r=e.usbProductId;
            return a>0&&r>0?a===t&&r===n:a>0?a===t:!(r>0)||r===n
          }(e,a,r));
          o.length||(o=e.filter(e=>function(e){
            const t=Fe(e);
            return/vx01s|vx01|vx02|eweadn|c-media|cm\d/.test(t)
          }(e)||e.usbVendorId===a||(e.controllerDisplayName??"").toLowerCase().includes("c-media")));
          const s=o.filter(e=>function(e,t){
            if(!t.endpointNameHints.length)return!1;
            const n=Fe(e);
            return t.endpointNameHints.some(e=>Ae(n,e))
          }(e,t));
          return s.length>0&&(o=s),function(e,t){
            const n=e.filter(e=>e.dataFlow===ge.Render||Te(e)).sort((e,n)=>Oe(n,t)-Oe(e,t)),a=e.filter(e=>e.dataFlow===ge.Capture||Re(e)).sort((e,t)=>Ve(t)-Ve(e));
            let r=n[0],i=a.find(e=>e.uid!==r?.uid)??a[0];
            if(!r&&!i&&e.length>=2){
              const t=[...e].sort((e,t)=>e.uid.localeCompare(t.uid));
              r=t[0],i=t[1]
            }else!r&&i&&(r=e.find(e=>e.uid!==i.uid)),!i&&r&&(i=e.find(e=>e.uid!==r.uid));
            return r&&console.log("[xear] pickRender:",r.displayName,"uid=",r.uid,"score=",Oe(r,t),"preferred=",t||"(none)","candidates=",n.map(e=>({
              name:e.displayName,score:Oe(e,t)
            }))),{
              render:r,capture:i
            }
          }(o,n)
        }(s,i,c);
        if(!u&&!l)return{
          success:!1,error:`未找到匹配的 ${i.model} 音频端点（共 ${s.length} 个端点）`
        };
        const d=u?.uid??l.uid,f=await async function(e){
          const t=await Ce().getProperty(e,"SupportedLicenseCategory");
          return t.err!==me.CE_OK?[]:Array.isArray(t.value)?t.value:"number"==typeof t.value?[t.value]:[]
        }(d);
        return{
          success:!0,data:{
            model:i.model,deviceId:i.deviceId,productName:i.productName,renderUid:u?.uid??"",captureUid:l?.uid??"",renderName:u?.displayName??"",captureName:l?.displayName??"",usbVendorId:u?.usbVendorId??l?.usbVendorId??i.vid,usbProductId:u?.usbProductId??l?.usbProductId??i.pid,supportedLicenses:f,connected:Boolean(u||l)
          }
        }
      },onDeviceEvent:e=>function(e){
        const t=Ce();
        return t.onEvent?t.onEvent(e):()=>{

        }
      }(e)
    },$e=qe,Ge={
      min:0,max:100,step:1
    },Ue={
      min:-25,max:-1,step:1
    };
    function We(e){
      return Math.round(Math.min(100,Math.max(0,Number(e)||0)))
    }function ze(e,t){
      return Math.min(t.max,Math.max(t.min,e))
    }function Ze(e,t){
      const n=t.max-t.min;
      if(!(n>0))return 0;
      const a=(ze(e,t)-t.min)/n*100;
      return Math.round(Math.min(100,Math.max(0,a)))
    }function Xe(e,t){
      return{
        deviceName:e||void 0,hints:t?.filter(Boolean)??[]
      }
    }async function je(e){
      const t=await Ce().getProperty(e,"VolumeRange");
      if(t.err!==me.CE_OK)return Ue;
      const n=t.value;
      return n&&Number.isFinite(n.min)&&Number.isFinite(n.max)&&n.max>n.min?{
        min:n.min,max:n.max,step:Number.isFinite(n.step)?n.step:1
      }:Ue
    }const Je={
      getVolumeRange:async e=>({
        success:!0,data:Ge
      }),async getVolume(e,t){
        const n=Ce();
        if("function"==typeof n.getSystemVolume)try{
          const e=await n.getSystemVolume(Xe(t?.deviceName,t?.hints));
          if(e?.err===me.CE_OK&&null!=e.volume)return{
            success:!0,data:We(e.volume)
          }
        }catch(e){
          console.warn("[volume] getSystemVolume failed, fallback Xear:",e)
        }const a=await je(e),r=await n.getProperty(e,"VolumeLevel",-1);
        return r.err!==me.CE_OK?{
          success:!1,error:xe(r.err,r.message),cmErr:r.err
        }:{
          success:!0,data:Ze(Number(r.value??0),a)
        }
      },async setVolume(e,t,n){
        const a=We(t),r=Ce(),i=Xe(n?.deviceName,n?.hints),o="function"==typeof r.setSystemVolume&&"function"==typeof r.getSystemVolume;
        if(!String(e||"").trim()&&o)try{
          const e=await r.setSystemVolume({
            ...i,volume:a
          });
          if(e?.err===me.CE_OK)return{
            success:!0,data:We(e.volume??a)
          }
        }catch(e){
          console.warn("[volume] setSystemVolume (no uid) failed:",e)
        }const s=await async function(e,t){
          const n=We(t),a=function(e,t){
            const n=t.max-t.min,a=Math.min(100,Math.max(0,e));
            return n>0?function(e,t){
              const{
                min:n,step:a
              }=t;
              return!Number.isFinite(a)||a<=0?ze(e,t):ze(n+Math.round((e-n)/a)*a,t)
            }(t.min+a/100*n,t):t.min
          }(n,await je(e)),r=await Ce().setProperty(e,"VolumeLevel",{
            channel:-1,volume:a
          });
          return r.err!==me.CE_OK?{
            success:!1,error:xe(r.err,r.message),cmErr:r.err
          }:{
            success:!0,data:n
          }
        }(e,a);
        if(o)try{
          const e=await r.setSystemVolume({
            ...i,volume:a
          });
          if(e?.err===me.CE_OK){
            let t=We(e.volume??a);
            try{
              const e=await r.getSystemVolume(i);
              e?.err===me.CE_OK&&null!=e.volume&&(t=We(e.volume))
            }catch{

            }if(t!==a){
              const e=await r.setSystemVolume({
                ...i,volume:a
              });
              if(e?.err===me.CE_OK){
                t=We(e.volume??a);
                try{
                  const e=await r.getSystemVolume(i);
                  e?.err===me.CE_OK&&null!=e.volume&&(t=We(e.volume))
                }catch{

                }
              }
            }return{
              success:!0,data:t
            }
          }console.warn("[volume] setSystemVolume not applied:",e?.message||e?.err)
        }catch(e){
          console.warn("[volume] setSystemVolume failed, fallback to Xear result:",e)
        }return s.success?{
          success:!0,data:a
        }:s
      },async getMuted(e,t){
        const n=Ce();
        if("function"==typeof n.getSystemVolume)try{
          const e=await n.getSystemVolume(Xe(t?.deviceName,t?.hints));
          if(e?.err===me.CE_OK&&"boolean"==typeof e.muted)return{
            success:!0,data:e.muted
          }
        }catch(e){
          console.warn("[volume] getSystemVolume(mute) failed:",e)
        }const a=await n.getProperty(e,"MutingState");
        return a.err!==me.CE_OK?{
          success:!1,error:xe(a.err,a.message),cmErr:a.err
        }:{
          success:!0,data:Boolean(Number(a.value))
        }
      },async setMuted(e,t,n){
        const a=Ce(),r=Xe(n?.deviceName,n?.hints),i=await async function(e,t){
          const n=await Ce().setProperty(e,"MutingState",t?1:0);
          return n.err!==me.CE_OK?{
            success:!1,error:xe(n.err,n.message),cmErr:n.err
          }:{
            success:!0
          }
        }(e,t);
        let o=!1;
        if("function"==typeof a.setSystemMuted)try{
          const e=await a.setSystemMuted({
            ...r,muted:t
          });
          e?.err===me.CE_OK&&(o=!0)
        }catch(e){
          console.warn("[volume] setSystemMuted failed, will still set Xear:",e)
        }return i.success||o?{
          success:!0
        }:i
      },async getChannelBalance(e){
        const t=Ce();
        if("function"!=typeof t.getSystemChannelBalance)return{
          success:!1,error:"当前环境不支持系统声道平衡"
        };
        try{
          const n=await t.getSystemChannelBalance(Xe(e?.deviceName,e?.hints));
          return n?.err===me.CE_OK&&null!=n.left&&null!=n.right?{
            success:!0,data:{
              left:We(n.left),right:We(n.right)
            }
          }:{
            success:!1,error:n?.message||"读取声道平衡失败"
          }
        }catch(e){
          return{
            success:!1,error:e instanceof Error?e.message:String(e)
          }
        }
      },async setChannelBalance(e,t,n){
        const a=Ce();
        if("function"!=typeof a.setSystemChannelBalance)return{
          success:!1,error:"当前环境不支持系统声道平衡"
        };
        try{
          const r=await a.setSystemChannelBalance({
            ...Xe(n?.deviceName,n?.hints),left:We(e),right:We(t)
          });
          return r?.err===me.CE_OK?{
            success:!0,data:{
              left:We(r.left??e),right:We(r.right??t)
            }
          }:{
            success:!1,error:r?.message||"设置声道平衡失败"
          }
        }catch(e){
          return{
            success:!1,error:e instanceof Error?e.message:String(e)
          }
        }
      }
    },Ye=Je,Qe={
      async getEnabled(e){
        const t=await Ce().getProperty(e,"Enable_EQ_GFX");
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0,data:Boolean(Number(t.value))
        }
      },async setEnabled(e,t){
        const n=await Ce().setProperty(e,"Enable_EQ_GFX",t?1:0);
        return n.err!==me.CE_OK?{
          success:!1,error:xe(n.err),cmErr:n.err
        }:{
          success:!0
        }
      },async getBands(e){
        const t=[];
        for(let n=1;
        n<=ve;
        n++){
          const a=await Ce().getProperty(e,`EQ_Slider${n}`);
          if(a.err!==me.CE_OK)return{
            success:!1,error:xe(a.err),cmErr:a.err
          };
          t.push(Number(a.value??0))
        }return{
          success:!0,data:t
        }
      },async setBand(e,t,n){
        if(t<0||t>=ve)return{
          success:!1,error:"EQ 频段索引无效"
        };
        const a=Math.round((r=n,Math.min(20,Math.max(-20,r))));
        var r;
        const i=await Ce().setProperty(e,`EQ_Slider${t+1}`,a);
        return i.err!==me.CE_OK?{
          success:!1,error:xe(i.err),cmErr:i.err
        }:{
          success:!0
        }
      },async setBands(e,t){
        for(let n=0;
        n<ve;
        n++){
          const a=await Qe.setBand(e,n,t[n]??0);
          if(!a.success)return a
        }return{
          success:!0
        }
      }
    },et=Qe,tt={
      async getEnabled(e){
        const t=await Ce().getProperty(e,"NR_Enable");
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0,data:Boolean(Number(t.value))
        }
      },async setEnabled(e,t){
        const n=await Ce().setProperty(e,"NR_Enable",t?1:0);
        return n.err!==me.CE_OK?{
          success:!1,error:xe(n.err),cmErr:n.err
        }:{
          success:!0
        }
      },async getLevel(e){
        const t=await Ce().getProperty(e,"NR_Level");
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0,data:Number(t.value??6)
        }
      },async setLevel(e,t){
        const n=await Ce().setProperty(e,"NR_Level",(a=t,Math.min(40,Math.max(6,a))));
        var a;
        return n.err!==me.CE_OK?{
          success:!1,error:xe(n.err),cmErr:n.err
        }:{
          success:!0
        }
      }
    };
    function nt(e){
      const t=[{
        label:"怪兽",value:0
      },{
        label:"卡通",value:1
      }];
      return t[n=e,Math.max(0,Math.min(1,Math.round(n)))]??t[0];
      var n
    }async function at(e){
      const t=Ce();
      await t.setProperty(e,"AI_MagicVoice_Enable",0)
    }async function rt(e,t,n){
      const a=Ce();
      if(!n){
        await at(e);
        const t=await a.setProperty(e,"Enable_MAGICVOICE",0);
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0
        }
      }await at(e);
      const r=await a.setProperty(e,"MagicVoice_Selection",t.value);
      if(r.err!==me.CE_OK)return{
        success:!1,error:xe(r.err),cmErr:r.err
      };
      const i=await a.setProperty(e,"Enable_MAGICVOICE",1);
      return i.err!==me.CE_OK?{
        success:!1,error:xe(i.err),cmErr:i.err
      }:{
        success:!0
      }
    }const it={
      async getEnabled(e){
        const t=await Ce().getProperty(e,"Enable_MAGICVOICE");
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0,data:Boolean(Number(t.value))
        }
      },setEnabled:async(e,t,n,a=0)=>rt(e,nt(a),t),async getSelection(e){
        const t=await Ce().getProperty(e,"MagicVoice_Selection");
        return t.err!==me.CE_OK?{
          success:!1,error:xe(t.err),cmErr:t.err
        }:{
          success:!0,data:(n=Number(t.value),1===Math.round(n??0)?1:0)
        };
        var n
      },async setSelection(e,t,n,a=!0){
        const r=nt(t);
        if(!a)return rt(e,r,!1);
        const i=await it.getEnabled(e);
        return rt(e,r,!i.success||Boolean(i.data))
      }
    },ot=it;
    var st,ct,ut;
    function lt(e,t,n){
      return Math.min(n,Math.max(t,e))
    }async function dt(e,t){
      const n=await Ce().getProperty(e,t);
      return n.err!==me.CE_OK?{
        success:!1,error:xe(n.err),cmErr:n.err
      }:{
        success:!0,data:Boolean(Number(n.value))
      }
    }async function ft(e,t,n){
      const a=await Ce().setProperty(e,t,n?1:0);
      return a.err!==me.CE_OK?{
        success:!1,error:xe(a.err),cmErr:a.err
      }:{
        success:!0
      }
    }async function mt(e,t){
      const n=await Ce().getProperty(e,t);
      return n.err!==me.CE_OK?{
        success:!1,error:xe(n.err),cmErr:n.err
      }:{
        success:!0,data:Number(n.value??0)
      }
    }async function gt(e,t,n){
      const a=await Ce().setProperty(e,t,n);
      return a.err!==me.CE_OK?{
        success:!1,error:xe(a.err),cmErr:a.err
      }:{
        success:!0
      }
    }!function(e){
      e[e.Music=0]="Music",e[e.Movie=1]="Movie"
    }(st||(st={

    })),function(e){
      e[e.Music=0]="Music",e[e.Speech=1]="Speech"
    }(ct||(ct={

    })),function(e){
      e[e.Small=0]="Small",e[e.Medium=1]="Medium",e[e.Large=2]="Large"
    }(ut||(ut={

    }));
    const ht={
      getEnabled:e=>dt(e,"Enable_CONLAB_HPSPK_LFX"),setEnabled:(e,t)=>ft(e,"Enable_CONLAB_HPSPK_LFX",t),async getMode(e){
        const t=await mt(e,"CONLAB_HPSPK_MODE");
        return t.success?{
          success:!0,data:Number(t.data)
        }:t
      },setMode:(e,t)=>gt(e,"CONLAB_HPSPK_MODE",t),getRoomSize:async e=>mt(e,"CONLAB_HPSPK_ROOMSIZE"),setRoomSize:(e,t)=>gt(e,"CONLAB_HPSPK_ROOMSIZE",lt(Math.round(t),0,3)),getDynamicBassEnabled:e=>dt(e,"Enable_VIRTUALBASS_LFX"),setDynamicBassEnabled:(e,t)=>ft(e,"Enable_VIRTUALBASS_LFX",t),getDynamicBassLevel:e=>mt(e,"VIRTUALBASS_Level"),setDynamicBassLevel:(e,t)=>gt(e,"VIRTUALBASS_Level",lt(Math.round(t),0,10)),getDynamicBassCutoff:e=>mt(e,"VIRTUALBASS_CutOffFrequency"),setDynamicBassCutoff:(e,t)=>gt(e,"VIRTUALBASS_CutOffFrequency",lt(Math.round(t),100,400)),getSmartVolumeEnabled:e=>dt(e,"Enable_ADAPTIVEVOLUME_GFX"),setSmartVolumeEnabled:(e,t)=>ft(e,"Enable_ADAPTIVEVOLUME_GFX",t),getSmartVolumeLevel:e=>mt(e,"ADAPTIVEVOLUME_LEVEL"),setSmartVolumeLevel:(e,t)=>gt(e,"ADAPTIVEVOLUME_LEVEL",lt(Math.round(t),0,100)),async getSmartVolumeMode(e){
        const t=await mt(e,"ADAPTIVEVOLUME_MODE");
        return t.success?{
          success:!0,data:Number(t.data)
        }:t
      },setSmartVolumeMode:(e,t)=>gt(e,"ADAPTIVEVOLUME_MODE",t),getVoiceClarityEnabled:e=>dt(e,"Enable_VOICECLARITY_LFX"),setVoiceClarityEnabled:(e,t)=>ft(e,"Enable_VOICECLARITY_LFX",t),getVoiceClarityLevel:e=>mt(e,"VOICECLARITY_LEVEL"),setVoiceClarityLevel:(e,t)=>gt(e,"VOICECLARITY_LEVEL",lt(Math.round(t),0,10)),getVoiceClarityNoiseSupp:e=>mt(e,"VOICECLARITY_NOISESUPP_LEVEL"),setVoiceClarityNoiseSupp:(e,t)=>gt(e,"VOICECLARITY_NOISESUPP_LEVEL",lt(Math.round(t),0,20)),getAudioBrilliantEnabled:e=>dt(e,"Enable_AUDIOBRILLIANT_LFX"),setAudioBrilliantEnabled:(e,t)=>ft(e,"Enable_AUDIOBRILLIANT_LFX",t),getAudioBrilliantLevel:e=>mt(e,"AUDIOBRILLIANT_LEVEL"),setAudioBrilliantLevel:(e,t)=>gt(e,"AUDIOBRILLIANT_LEVEL",lt(Math.round(t),0,10)),getSurroundMaxEnabled:e=>dt(e,"Enable_Channel_COPY_LFX"),setSurroundMaxEnabled:(e,t)=>ft(e,"Enable_Channel_COPY_LFX",t)
    };
    var pt=n(82496);
    const yt={
      value:!1
    },vt={
      connect:async()=>(yt.value||"undefined"==typeof window||(yt.value=!0,console.warn("[vx20Bridge] window.vx20Api 未注入，VX20 控音不可用（请使用桌面 Hub）")),{
        err:1,message:"Mock：非桌面环境"
      }),disconnect:async()=>({
        err:0
      }),isConnected:async()=>({
        err:0,connected:!1
      }),getBattery:async()=>({
        err:0,percent:0,charging:!1
      }),getSpeaker:async()=>({
        err:0,data:{
          mute:!1,main:50,left:50,right:50
        }
      }),setSpeaker:async()=>({
        err:1
      }),getMicrophone:async()=>({
        err:0,data:{
          mute:!1,micVol:50,monitorEnable:!1,monitorVol:100
        }
      }),setMicrophone:async()=>({
        err:1
      }),getEq:async()=>({
        err:0,data:{
          enabled:!1,presetId:0,bands:[]
        }
      }),setEqPreset:async()=>({
        err:1
      }),setEqBands:async()=>({
        err:1
      }),getEffect:async()=>({
        err:0,data:{
          enabled:!1,presetId:0
        }
      }),setEffect:async()=>({
        err:1
      }),getSurround:async()=>({
        err:0,data:{
          enabled:!1,surroundOn:!1
        }
      }),setSurround:async()=>({
        err:1
      })
    };
    function bt(){
      return"undefined"!=typeof window&&window.vx20Api?window.vx20Api:vt
    }const wt=2177,St="EWEADN-VX20 Headset",_t="vx20";
    function Dt(e){
      const t=Number(e?.vid)||12806,n=Number(e?.pid)||2145,a=String(e?.productName??"").trim();
      return n===wt||a===St?{
        model:"VX20",deviceId:_t,productName:St,vid:t,pid:wt,endpointNameHints:["vx20","eweadn-vx20","headset"]
      }:{
        model:"VX20",deviceId:_t,productName:"EWEADN-VX20 Dongle",vid:t,pid:n===wt?2145:n,endpointNameHints:["vx20","eweadn-vx20","dongle"]
      }
    }const It={
      async connect(e,t){
        const n=bt(),a=await n.connect({
          vid:e,pid:t
        });
        return 0!==a.err?{
          success:!1,error:a.message||`connect err ${a.err}`
        }:{
          success:!0,data:{
            path:a.path
          }
        }
      },disconnect:async()=>(await bt().disconnect(),{
        success:!0
      }),async isConnected(){
        const e=await bt().isConnected();
        return Boolean(e.connected)
      },async getDeviceInfo(e,t,n,a,r){
        const i=Dt({
          vid:n,pid:a,productName:t,deviceId:r
        });
        if(!(await bt().isConnected()).connected){
          const e=await this.connect(n,a);
          if(!e.success)return{
            success:!1,error:e.error
          }
        }const o=await bt().isConnected();
        return{
          success:!0,data:{
            model:e||i.model,deviceId:r||i.deviceId,productName:t||i.productName,connected:!0,usbVendorId:n,usbProductId:a,protocol:"bbh-cdc",firmwareMagic:o.firmwareMagic
          }
        }
      },getEndpointHints:(e,t)=>Dt({
        productName:e,pid:t
      }).endpointNameHints,getAudioDeviceName:e=>e
    },Mt=[[0,0,0,0,0,0,-6,-6,-6,-8],[0,0,1,4,4,4,0,1,3,3],[7,4,-4,7,-2,1,5,7,9,9],[5,6,2,-5,1,1,-5,3,8,5],[4,2,0,-3,-6,-6,-3,0,1,3]];
    function Ct(e,t){
      return e>=0&&e<=4?(Mt[e]??Mt[0]).slice():10===t?.length?t.slice():Mt[0].slice()
    }const xt={
      freqs:[32,64,125,250,500,1e3,2e3,4e3,8e3,16e3],async readFromDevice(){
        const e=await bt().getEq();
        if(0!==e.err||!e.data)return{
          success:!1,error:"读取 EQ 失败"
        };
        const t=e.data.presetId??0;
        return{
          success:!0,data:{
            ...e.data,bands:Ct(t,e.data.bands)
          }
        }
      },setPreset:async e=>0!==(await bt().setEqPreset({
        presetId:e
      })).err?{
        success:!1,error:"设置 EQ 预设失败"
      }:{
        success:!0
      },setBands:async e=>0!==(await bt().setEqBands({
        bands:e
      })).err?{
        success:!1,error:"写入 EQ 曲线失败"
      }:{
        success:!0
      }
    },kt={
      async readFromDevice(){
        const e=await bt().getMicrophone();
        return 0===e.err&&e.data?{
          success:!0,data:e.data
        }:{
          success:!1,error:"读取麦克风失败"
        }
      },writeToDevice:async e=>0!==(await bt().setMicrophone(e)).err?{
        success:!1,error:"写入麦克风失败"
      }:{
        success:!0
      }
    },Nt={
      async readFromDevice(){
        const e=await bt().getSpeaker();
        return 0===e.err&&e.data?{
          success:!0,data:e.data
        }:{
          success:!1,error:"读取扬声器失败"
        }
      },writeToDevice:async e=>0!==(await bt().setSpeaker(e)).err?{
        success:!1,error:"写入扬声器失败"
      }:{
        success:!0
      }
    },Kt={
      async readFromDevice(){
        const e=await bt().getEffect();
        return 0===e.err&&e.data?{
          success:!0,data:e.data
        }:{
          success:!1,error:"读取游戏音效失败"
        }
      },setPreset:async e=>0!==(await bt().setEffect({
        presetId:e
      })).err?{
        success:!1,error:"设置游戏音效失败"
      }:{
        success:!0
      }
    },Et={
      async readFromDevice(){
        const e=await bt().getSurround();
        return 0===e.err&&e.data?{
          success:!0,data:e.data
        }:{
          success:!1,error:"读取环绕声失败"
        }
      },setEnabled:async e=>0!==(await bt().setSurround({
        enabled:e
      })).err?{
        success:!1,error:"设置环绕声失败"
      }:{
        success:!0
      }
    },Ft={
      async getBattery(){
        const e=await bt().getBattery();
        return 0!==e.err?{
          success:!1,error:"读取电量失败"
        }:{
          success:!0,data:{
            percent:e.percent??0,charging:Boolean(e.charging)
          }
        }
      }
    },At={
      keyboard:{
        serviceKeyboard:a.vU,hfdServiceKeyboard:a.hq,beiyingKeyboard:a.Sp,beiyingMachineKeyboard:a.pm,beiyingKeyboardX98_1K_8815:a.Ik,sdkKeyboardBasicApi:c,sdkKeyboardLayoutKeyRemappingApi:m,sdkKeyboardLightingApi:k,sdkKeyboardPerformanceApi:T,sdkKeyboardAdvancedKeyApi:R,sdkKeyboardMacroApi:O,sdkKeyboardScreenApi:V,waitForBeiyingHidKeyboardReady:a.Kq,waitForBeiying8815KeyboardReady:a.rS,waitForBeiyingMachineSDKReady:a.hx,connectDeviceLocked:r.NC,getDeviceInfoLocked:r.A0,syncBeiying8815SdkKeyLibrary:i.K1
      },mouse:{
        mouseService:H.HW,clearFreqDeviceComm:q.Ir,clearZhanliDeviceComm:$.IV,sdkMouseBasicApi:W,sdkMouseDpiApi:z.sdkMouseDpiApi,sdkMousePerformanceApi:Z.sdkMousePerformanceApi,sdkMouseLightingApi:Y,sdkMouseKeyRemapApi:Q.sdkMouseKeyRemapApi,sdkMouseMacroApi:te,sdkMouseTriggerApi:re,sdkMouseOtherApi:de,sdkMouseDynamicSensitivityApi:fe
      },earphone:{
        sdkEarphoneBasicApi:$e,sdkEarphoneVolumeApi:Ye,sdkEarphoneEqApi:et,sdkEarphoneNoiseReductionApi:tt,sdkEarphoneMagicVoiceApi:ot,sdkEarphoneSurroundApi:ht,sdkEarphoneTtgkBasicApi:pt.ll,sdkEarphoneTtgkEqApi:pt.Tk,sdkEarphoneTtgkMicApi:pt.zq,sdkEarphoneTtgkOtaApi:pt.WO,sdkEarphoneVx20BasicApi:It,sdkEarphoneVx20EqApi:xt,sdkEarphoneVx20MicApi:kt,sdkEarphoneVx20SpeakerApi:Nt,sdkEarphoneVx20EffectApi:Kt,sdkEarphoneVx20SurroundApi:Et,sdkEarphoneVx20SystemApi:Ft
      }
    }
  },10741:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>d,ensureCurrentKeyboardProviderLoaded:()=>u,ensureKeyboardProviderLoaded:()=>c,getKeyboardSdk:()=>l,resolveKeyboardProviderKey:()=>s
    });
    var a=n(40548),r=n(90006);
    const i={
      huafenda:()=>n.e(5639).then(n.bind(n,43093)),xingshan:()=>n.e(3648).then(n.bind(n,70498)),beiying:()=>n.e(5437).then(n.bind(n,76178)),beiying8815:()=>n.e(2417).then(n.bind(n,26322)),beiyingMachine:()=>n.e(4782).then(n.bind(n,72953)),ZHWX:()=>n.e(640).then(n.bind(n,24510)),SDCX:()=>n.e(6475).then(n.bind(n,76880)),rongyuan:()=>n.e(5895).then(n.bind(n,21816)),dakai:()=>n.e(482).then(n.bind(n,63456))
    },o={

    };
    function s(e,t){
      return"beiying"===(e||"")&&function(){
        const e=(0,r.vw)();
        if(e&&(0,a.pkn)(e))return!0;
        if("undefined"==typeof localStorage)return!1;
        try{
          const e=localStorage.getItem("equipmentData");
          if(!e)return!1;
          const t=JSON.parse(e);
          return"beiying"===String(t?.solutionRovider??"")&&(0,a.pkn)(t)
        }catch{
          return!1
        }
      }()?"beiying8815":(t??function(){
        const e=(0,r.vw)();
        if(null!=e?.sdkType)return e.sdkType;
        if("undefined"!=typeof localStorage)try{
          const e=localStorage.getItem("equipmentData");
          if(!e)return;
          const t=JSON.parse(e);
          if(null!=t?.sdkType)return t.sdkType;
          if("m80"===t?.keyboardType||"m71"===t?.keyboardType||"t87"===t?.keyboardType||"x75v2"===t?.keyboardType||"m75"===t?.keyboardType||"916"===t?.machineBoard)return a.$$N.keyboard.beiyingMachine
        }catch{
          return
        }
      }())===a.$$N.keyboard.beiyingMachine?"beiyingMachine":e||""
    }async function c(e,t){
      const n=s(e,t);
      if(!n||o[n])return;
      const a=i[n];
      if(!a)return;
      const r=await a();
      o[n]=r.default??r
    }async function u(){
      const e=(0,r.vw)();
      if(e?.solutionRovider)await c(e.solutionRovider,e.sdkType);
      else if("undefined"!=typeof localStorage)try{
        const e=localStorage.getItem("equipmentData");
        if(!e)return;
        const t=JSON.parse(e);
        t?.solutionRovider&&await c(t.solutionRovider,t.sdkType)
      }catch{

      }
    }async function l(e,t){
      await c(e,t);
      const n=s(e,t),a=o[n];
      if(!a)throw new Error(`[sdkApi] 未知或未加载的键盘方案: ${n||"(empty)"}`);
      return a
    }const d=o
  },90014:(e,t,n)=>{
    n.d(t,{
      A0:()=>f,I8:()=>l,Ij:()=>y,Lp:()=>p,NC:()=>d,iE:()=>g,mz:()=>h
    });
    var a=n(90006),r=n(40548);
    let i=Promise.resolve(),o="",s=0;
    const c=()=>a.hq.instance,u=e=>`${e?.vendorId??""}:${e?.productId??""}:${e?.serialNumber??""}:${Array.isArray(e?.collections)?e.collections.map(e=>e?.usagePage).filter(e=>"number"==typeof e).join(","):""}`,l=async e=>{
      const t=i.then(()=>e(),()=>e());
      return i=t.then(()=>{

      },()=>{

      }),t
    };
    (0,r.J5u)(l);
    const d=async e=>{
      await l(async()=>{
        if(!e)return;
        const t=c(),n=u(e);
        if(!(e?.serialNumber&&e.opened&&n&&n===o))try{
          await t.connectDevice(e),n&&(o=n),s=0
        }catch(e){
          if("InvalidStateError"!==e?.name)throw e;
          n&&(o=n),s=0
        }
      })
    },f=async e=>l(async()=>{
      try{
        const t=c(),n=async()=>await(t.getDeviceInfo?.())||null;
        if(!e)return null;
        const a=u(e);
        if(o&&a&&a===o){
          try{
            const e=await n();
            if(e)return s=0,e
          }catch(e){

          }if(s+=1,s<3)return null;
          s=0,o=""
        }try{
          await t.connectDevice(e),a&&(o=a),s=0
        }catch(e){
          if("InvalidStateError"!==e?.name)throw e;
          a&&(o=a),s=0
        }return await n()||null
      }catch{
        return null
      }
    }),m=/未连接|connect\(\)|requestDevice|connectDevice/i;
    async function g(){
      let e=null;
      try{
        const t=localStorage.getItem("equipmentData");
        e=t?JSON.parse(t):null
      }catch{
        return!1
      }if(!e?.vendorId||null==e.productId)return!1;
      const t=String(localStorage.getItem("currentKeyboardIdentifier")??e.identifier??"").trim(),n=c();
      let a=[];
      try{
        a=await n.getAuthorizedDevices()
      }catch{
        "undefined"!=typeof navigator&&"hid"in navigator&&(a=await navigator.hid.getDevices())
      }const i=(0,r.uDe)(e,a);
      if(!i.length)return!1;
      let o=i[0];
      if(t&&i.length>1)for(const e of i)try{
        await d(e);
        const a=await(n.getDeviceInfo?.()),r=void 0!==a?.identifier?String(a.identifier).trim():"";
        if(r&&r===t){
          o=e;
          break
        }
      }catch{
        continue
      }try{
        return await d(o),await n.connect(),!0
      }catch(e){
        return console.warn("[HFD] reconnectHfdSdkFromCurrentEquipment 失败:",e),!1
      }
    }async function h(e){
      try{
        return await e()
      }catch(t){
        const n=t instanceof Error?t.message:String(t);
        if(!m.test(n))throw t;
        if(!await g())throw t;
        return await e()
      }
    }async function p(e){
      return l(e)
    }async function y(e){
      return l(()=>h(e))
    }
  },80559:(e,t,n)=>{
    n.d(t,{
      AV:()=>g,XZ:()=>f,ei:()=>r.HFD_KEYDATA_UNTRUSTED_MSG,q2:()=>m,uh:()=>r.HFD_KEYDATA_INCOMPLETE_MSG
    });
    var a=n(40548),r=n(72606),i=n(90006),o=n(90014);
    async function s(){
      try{
        const e=(0,i.vw)();
        if("huafenda"!==String(e?.solutionRovider??""))return;
        await(0,a.RwO)(),await(0,a.J_V)()
      }catch{

      }
    }let c=Promise.resolve(),u=0;
    const l=e=>function(){
      const e=(0,i.vw)();
      return(0,a.J$Z)(e)||(0,a.N7w)(e)
    }()?e:{
      maxAttempts:1,retryDelayMs:0,...e
    };
    function d(e,t){
      return(0,r.readHfdKeyDataReady)(()=>i.hq.instance.getKeyData(),e,l(t))
    }async function f(e,t){
      const n=(0,i.vw)(),o=(0,a.J$Z)(n),s=(0,a.qMH)(n)||(0,a.QHW)(n),c=o||s,u=String(e||""),l=(0,a.ECf)(n,u),f=Math.max(1,t?.maxAttempts??(s?4:c?5:1)),m=t?.retryDelayMs??(s?200:c?150:0);
      if(("huafenda98"===u||s)&&o){
        for(let t=0;
        t<f;
        t++){
          const n=await d(e,{
            maxAttempts:3,retryDelayMs:m
          });
          if(!n.incomplete&&!n.usedShadow&&!n.wasAllZero)try{
            const e=await(0,r.buildHfdSdkRowsFromKeyData)(u,n.keyData);
            if(!(0,r.isHfdDecodedLayoutUntrusted)(e,u))return{
              ok:!0,normalized:n
            }
          }catch{

          }t<f-1&&m>0&&await new Promise(e=>setTimeout(e,m))
        }return{
          ok:!0,normalized:(0,r.ensureHfdKeyDataReady)(new Uint8Array(r.HFD_KEYDATA_BYTE_LENGTH),u)
        }
      }let g="HFD键位数据不可信，请稍后重试",h=null;
      for(let t=0;
      t<f;
      t++){
        const n=await d(e,{
          maxAttempts:c?s?1:3:1,retryDelayMs:m
        });
        h=n;
        const a=await(0,r.evaluateHfdKeyDataForFirmwareWrite)(e,n);
        if(a.ok)return{
          ok:!0,normalized:n
        };
        if(g=a.message,s&&t>=1&&(n.usedShadow||n.wasAllZero||n.incomplete))return{
          ok:!0,normalized:(0,r.ensureHfdKeyDataReady)(new Uint8Array(r.HFD_KEYDATA_BYTE_LENGTH),l)
        };
        t<f-1&&m>0&&await new Promise(e=>setTimeout(e,m))
      }return s&&h&&(h.usedShadow||h.wasAllZero||h.incomplete)?{
        ok:!0,normalized:(0,r.ensureHfdKeyDataReady)(new Uint8Array(r.HFD_KEYDATA_BYTE_LENGTH),l)
      }:"huafenda68"===u||"tank68he"===u?{
        ok:!0,normalized:(0,r.ensureHfdKeyDataReady)(new Uint8Array(r.HFD_KEYDATA_BYTE_LENGTH),u)
      }:{
        ok:!1,message:g
      }
    }function m(e){
      const t=(0,i.vw)();
      if("huafenda"!==String(t?.solutionRovider??""))return e();
      if((0,a.qMH)(t)||(0,a.QHW)(t))return(async()=>(await s(),(0,o.I8)(e)))();
      const n=(0,a.J$Z)(t),r=async()=>{
        if(await s(),!n||u>0)return e();
        u+=1;
        try{
          return await e()
        }finally{
          u-=1
        }
      },l=c.then(r,r);
      return c=l.then(()=>{

      },()=>{

      }),l
    }function g(e,t){
      return m(()=>d(e,t))
    }
  },32827:(e,t,n)=>{
    n.d(t,{
      XZ:()=>S,ZP:()=>I,iq:()=>_,iv:()=>y
    });
    var a=n(90006),r=n(72606),i=n(40548),o=n(80559),s=n(12394);
    const c=e=>e in r.KEYCODE_MAP_HFD_LAYOUT;
    function u(){
      const e=(0,a.vw)();
      if("huafenda"!==String(e?.solutionRovider??""))return;
      const t=String(e?.keyboardType??"").trim();
      if(t&&c(t))return t;
      if(e){
        const t=(0,i.ozj)(e);
        if(c(t))return t
      }try{
        const e=localStorage.getItem("equipmentData");
        if(e){
          const t=JSON.parse(e),n=(0,i.ozj)(t);
          if(c(n))return n
        }
      }catch{

      }
    }let l=null,d=0,f=null,m=0,g=null,h=0;
    const p=3e3;
    function y(){
      l=null,d=0,f=null,m=0,g=null,h=0
    }async function v(){
      const e=Date.now();
      if(f?.length&&e-m<p)return f;
      try{
        const t=await a.hq.instance.getFnKeyData(),n=(0,r.normalizeHfdFlatKeyData)(Array.isArray(t)?t:[]);
        return f=n,m=e,n
      }catch(e){
        return console.warn("[huafenda] loadHfdFnKeyData 失败:",e),null
      }
    }async function b(){
      const e=Date.now();
      if(g?.length&&e-h<p)return g;
      try{
        const t=await a.hq.instance.getDefaultFnKeyMatrix(),n=(0,r.normalizeHfdFlatKeyData)(Array.isArray(t?.keys)?t.keys:[]);
        return g=n,h=e,n
      }catch{
        return[]
      }
    }function w(e){
      return 1===Number(e)&&(0,i.Uj4)((0,a.vw)())
    }async function S(){
      if(!w(1))return{
        ...(0,a.bK)("当前设备不支持 Fn 层"),data:null
      };
      if(!a.hq.instance.isConnected()){
        try{
          await(0,s.default)()
        }catch{

        }const e=Date.now()+1e4;
        for(;
        !a.hq.instance.isConnected()&&Date.now()<e;
        )await new Promise(e=>setTimeout(e,300))
      }if(!a.hq.instance.isConnected())return{
        ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
      };
      try{
        const e=await a.hq.instance.getDefaultFnKeyMatrix(),t=(0,r.normalizeHfdFlatKeyData)(Array.isArray(e?.keys)?e.keys:[]),n=await(0,r.hfdFlatKeyDataToSetKeyDataRows)(t),i=await a.hq.instance.setFnKeyData(n);
        if(i){
          y();
          try{
            const e=String((0,a.vw)()?.keyboardType??"");
            e&&(0,r.clearHfdTrustedLayoutRows)(e,1)
          }catch{

          }return{
            ...(0,a.mI)("恢复默认 Fn 层按键成功"),data:i
          }
        }return{
          ...(0,a.bK)("恢复默认 Fn 层按键失败"),data:null
        }
      }catch(e){
        return console.error("[huafenda] setHfdDefaultFnKeyCode 失败:",e),{
          ...(0,a.bK)("恢复默认 Fn 层按键失败"),data:null
        }
      }
    }async function _(e){
      const t=String(e||u()||"").trim()||"huafenda87";
      if(!c(t))return{
        ...(0,a.bK)("无效的键盘类型"),data:null
      };
      if(!a.hq.instance.isConnected()){
        try{
          await(0,s.default)()
        }catch{

        }const e=Date.now()+1e4;
        for(;
        !a.hq.instance.isConnected()&&Date.now()<e;
        )await new Promise(e=>setTimeout(e,300))
      }if(!a.hq.instance.isConnected())return{
        ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
      };
      try{
        return await(0,o.q2)(async()=>{
          const e=(0,r.ensureHfdKeyDataReady)(new Uint8Array(r.HFD_KEYDATA_BYTE_LENGTH),t),n=(0,r.normalizeHfdFlatKeyData)(e.keyData);
          let o,s;
          if("DK108"===t&&(0,i.Ufv)(n),"DK108"===t){
            const e=(0,r.buildHfdSetKeyDataPayloadWithWheelKeys)(n,new Map,i.IpB);
            o=e.rows,s=e.wheelKeys
          }else o=await(0,r.hfdFlatKeyDataToSetKeyDataRows)(n);
          const c=await a.hq.instance.setKeyData(o,s);
          if(c){
            y();
            try{
              localStorage.removeItem("HFD_SHADOW_BUFFER_READY_KEY");
              const e=(0,r.buildHfdStaticLayoutRows)(t,0);
              (0,r.setHfdTrustedLayoutRows)(t,0,e)
            }catch{

            }return{
              ...(0,a.mI)("恢复默认按键编码成功"),data:c
            }
          }return{
            ...(0,a.bK)("恢复默认按键编码失败"),data:null
          }
        })
      }catch(e){
        return console.error("[huafenda] setHfdDefaultKeyCodeFromFactory 失败:",e),{
          ...(0,a.bK)("恢复默认按键编码失败"),data:null
        }
      }
    }const D={
      getKeyLayout:async(e,t)=>{
        const n=u();
        if(e&&void 0!==e.layer&&void 0!==e.row){
          if(!n||!c(n))return{
            ...(0,a.bK)("无效的键盘类型"),data:null
          };
          const i=r.KEYCODE_MAP_HFD_LAYOUT[n][e?.row];
          if(!Array.isArray(i))return{
            ...(0,a.bK)("无效的行索引"),data:null
          };
          const s=w(e?.layer);
          if(s&&"huafenda87"===n){
            const t=(0,r.getHuafendaX87V2FnLayerRow)(e.row);
            if(t)return{
              ...(0,a.mI)("获取指定层的按键布局成功"),data:{
                keyboardLayout:t,keyboardData:[],layer:e?.layer,row:e?.row
              }
            }
          }if(s&&"M98TFT"===n){
            const t=(0,r.getHuafendaM98ScreenFnLayerRow)(e.row);
            if(t)return{
              ...(0,a.mI)("获取指定层的按键布局成功"),data:{
                keyboardLayout:t,keyboardData:[],layer:e?.layer,row:e?.row
              }
            }
          }if(s&&"84"===n){
            const t=(0,r.getHuafendaSmart875FnLayerRow)(e.row);
            if(t)return{
              ...(0,a.mI)("获取指定层的按键布局成功"),data:{
                keyboardLayout:t,keyboardData:[],layer:e?.layer,row:e?.row
              }
            }
          }if(s&&"huafenda98"===n){
            const t=(0,r.getHuafendaX98_1KFnLayerRow)(e.row);
            if(t)return{
              ...(0,a.mI)("获取指定层的按键布局成功"),data:{
                keyboardLayout:t,keyboardData:[],layer:e?.layer,row:e?.row
              }
            }
          }let u,f,m=t;
          s?m=void 0:Array.isArray(m)&&0!==m.length||(m=await async function(e){
            const t=Date.now();
            if(l?.length&&t-d<p)return l;
            try{
              const n=await(0,o.AV)(String(e||""),{
                maxAttempts:8,retryDelayMs:150
              });
              return n.incomplete?(console.warn("[huafenda] loadHfdResultKeyData keyData 不完整"),null):(n.usedShadow&&localStorage.setItem("HFD_SHADOW_BUFFER_READY_KEY","1"),l=n.keyData,d=t,l)
            }catch(e){
              return console.error("[huafenda] loadHfdResultKeyData 失败:",e),null
            }
          }(String(n||""))),s&&(u=await v()??void 0,f=await b());
          const g={
            keyboardLayout:(await D.getKeyCode(i,m,s?1:0,u,f)).data,keyboardData:[],layer:e?.layer,row:e?.row
          };
          return g?{
            ...(0,a.mI)("获取指定层的按键布局成功"),data:g
          }:{
            ...(0,a.bK)("获取指定层的按键布局失败"),data:null
          }
        }return{
          ...(0,a.bK)("未传入参数layout和row"),data:null
        }
      },getKeyCode:async(e,t,n=0,i,o)=>{
        const s=[];
        if(!Array.isArray(e)||0===e.length)return{
          ...(0,a.bK)("未传入有效的按键行数据"),data:[]
        };
        if(1===Number(n)){
          const t=i??await v()??[],n=o??await b(),s=await(0,r.resolveHfdRowFnKeyCodes)(e,t,n);
          return{
            ...(0,a.mI)("获取按键编码成功"),data:s
          }
        }if(!t||!Array.isArray(t)||0===t.length)return{
          ...(0,a.bK)("HFD键位数据未就绪"),data:[]
        };
        for(let n=0;
        n<e.length;
        n++){
          const a=e[n];
          if(0!==a){
            const e=await(0,r.getHfdKeyInfoByKeyCode)(t,a);
            e?s.push(e.xsKeycode||e.value16||""):s.push(0)
          }else s.push(0)
        }return s?{
          ...(0,a.mI)("获取按键编码成功"),data:s
        }:{
          ...(0,a.bK)("获取按键编码失败"),data:null
        }
      },setKeyCode:async e=>{
        const t=u();
        if(!t||!c(t))return{
          ...(0,a.bK)("无效的键盘类型"),data:null
        };
        if(!a.hq.instance.isConnected()){
          try{
            await(0,s.default)()
          }catch{

          }const e=Date.now()+1e4;
          for(;
          !a.hq.instance.isConnected()&&Date.now()<e;
          )await new Promise(e=>setTimeout(e,300))
        }if(!a.hq.instance.isConnected())return{
          ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
        };
        const n=r.KEYCODE_MAP_HFD_LAYOUT[t];
        return w(e.layer)?(0,o.q2)(async()=>{
          const t=await v()??(0,r.normalizeHfdFlatKeyData)([]),i=await(0,r.getKeyMapHfd)(e,n,t);
          if(!i)return{
            ...(0,a.bK)("改键槽位解析失败，请确认布局矩阵"),data:null
          };
          const o=await a.hq.instance.setFnKeyData(i);
          return o?(y(),{
            ...(0,a.mI)("设置按键编码成功"),data:o
          }):{
            ...(0,a.bK)("设置按键编码失败"),data:null
          }
        }):(0,o.q2)(async()=>{
          const s=await(0,o.XZ)(String(t||""));
          if(!s.ok)return{
            ...(0,a.bK)(s.message),data:null
          };
          const c=s.normalized.keyData,u=await(0,r.getKeyMapHfd)(e,n,c);
          if(!u)return{
            ...(0,a.bK)("改键槽位解析失败，请确认布局矩阵"),data:null
          };
          const l=(0,i.qMH)((0,a.vw)());
          let d=await a.hq.instance.setKeyData(u);
          return!d&&l&&(await new Promise(e=>setTimeout(e,250)),d=await a.hq.instance.setKeyData(u)),d?(y(),{
            ...(0,a.mI)("设置按键编码成功"),data:d
          }):{
            ...(0,a.bK)("设置按键编码失败"),data:null
          }
        })
      },setHfdDk108KnobKeyCode:async e=>{
        const t=u();
        if("DK108"!==t)return{
          ...(0,a.bK)("当前设备不是 DK108"),data:null
        };
        if(!(0,i.JZh)((0,a.vw)()))return{
          ...(0,a.bK)("当前设备不是 DK108"),data:null
        };
        const n=(0,i.ejW)(Number(e?.keyIndex));
        if(!n)return{
          ...(0,a.bK)("无效的旋钮槽位"),data:null
        };
        const c=Number(e?.keycode);
        if(!Number.isFinite(c)||c<=0)return{
          ...(0,a.bK)("无效的按键编码"),data:null
        };
        if(!a.hq.instance.isConnected()){
          try{
            await(0,s.default)()
          }catch{

          }const e=Date.now()+1e4;
          for(;
          !a.hq.instance.isConnected()&&Date.now()<e;
          )await new Promise(e=>setTimeout(e,300))
        }return a.hq.instance.isConnected()?(0,o.q2)(async()=>{
          const e=await(0,o.XZ)(String(t||""));
          if(!e.ok)return{
            ...(0,a.bK)(e.message),data:null
          };
          const s=new Map;
          s.set(n.keyIndex,c);
          const{
            rows:u,wheelKeys:l
          }=(0,r.buildHfdSetKeyDataPayloadWithWheelKeys)(e.normalized.keyData,s,i.IpB),d=l.find(e=>e.value===n.keyIndex);
          if(!d?.userKey)return{
            ...(0,a.bK)("旋钮改键编码失败，请换一个目标键重试"),data:null
          };
          let f=await a.hq.instance.setKeyData(u,l);
          return f||(await new Promise(e=>setTimeout(e,250)),f=await a.hq.instance.setKeyData(u,l)),f?(y(),{
            ...(0,a.mI)("设置旋钮按键成功"),data:f
          }):{
            ...(0,a.bK)("设置旋钮按键失败"),data:null
          }
        }):{
          ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
        }
      },setKeyCodeBatch:async e=>{
        const t=u();
        if(!c(String(t||"")))return{
          ...(0,a.bK)("无效的键盘类型"),data:null
        };
        const n=e?.changes;
        if(!Array.isArray(n)||0===n.length)return{
          ...(0,a.bK)("未传入有效的批量改键列表"),data:null
        };
        if(!a.hq.instance.isConnected()){
          try{
            await(0,s.default)()
          }catch{

          }const e=Date.now()+1e4;
          for(;
          !a.hq.instance.isConnected()&&Date.now()<e;
          )await new Promise(e=>setTimeout(e,300))
        }if(!a.hq.instance.isConnected())return{
          ...(0,a.bK)("设备未连接，请先连接设备后再试"),data:null
        };
        const i=r.KEYCODE_MAP_HFD_LAYOUT[t];
        return(0,o.q2)(async()=>{
          const e=await(0,o.XZ)(String(t||""));
          if(!e.ok)return{
            ...(0,a.bK)(e.message),data:null
          };
          const s=e.normalized.keyData,c=await(0,r.getKeyMapHfdBatch)(n,i,s);
          if(!c)return{
            ...(0,a.bK)("批量改键槽位解析失败，请确认布局矩阵"),data:null
          };
          const u=await a.hq.instance.setKeyData(c);
          return u?(y(),{
            ...(0,a.mI)("设置按键编码成功"),data:u
          }):{
            ...(0,a.bK)("设置按键编码失败"),data:null
          }
        })
      },getDefaultKeyLayout:async e=>{
        const t={
          ...e,layer:0
        },n=u();
        let r;
        try{
          const e=await(0,o.AV)(String(n||""));
          e.incomplete?console.warn("[huafenda] getDefaultKeyLayout keyData 读取不完整"):e.usedShadow&&localStorage.setItem("HFD_SHADOW_BUFFER_READY_KEY","1"),r=e.keyData
        }catch(e){
          console.error("[huafenda] getDefaultKeyLayout 获取 keyData 失败:",e)
        }const i=await D.getKeyLayout(t,r);
        return i&&[200,0].includes(i.code)&&i.data?{
          ...(0,a.mI)("获取默认按键布局成功"),data:i.data
        }:{
          ...(0,a.bK)("获取默认按键布局失败"),data:null
        }
      }
    },I=D
  },81976:(e,t,n)=>{
    n.d(t,{
      Z:()=>U
    });
    var a=n(36700),r=n(90006),i=n(90014),o=n(12394),s=n(40548),c=n(72606);
    const u={
      axisType:0,isWholeFast:!1,isRampageMode:!1,triggerKeyStroke:1.5,pressRT:.3,releaseRT:.3
    };
    let l=null,d=null,f=null,m=0,g=null,h=null,p=null,y=null;
    const v=new Map;
    let b=!1,w=null,S=0;
    const _=(Array.isArray(a.$i)?a.$i:[]).map(e=>Number(e?.value)).filter(e=>Number.isFinite(e)),D=(e,t)=>{
      const n=Number(e);
      return!Number.isFinite(n)||n<0?t:n
    },I=()=>{
      const e=(()=>{
        const e=(0,r.vw)();
        let t=String(e?.keyboardType??"").trim();
        if(!t&&"undefined"!=typeof localStorage)try{
          const e=localStorage.getItem("equipmentData");
          e&&(t=String(JSON.parse(e)?.keyboardType??"").trim())
        }catch{

        }return t||"huafenda68"
      })(),t=c.KEYCODE_MAP_HFD_LAYOUT[e];
      if(Array.isArray(t))return t;
      const n=c.KEYCODE_MAP_HFD_LAYOUT.huafenda68;
      return Array.isArray(n)?n:null
    },M=(e,t,n)=>{
      const a=(()=>{
        if(l)return l;
        const e=Array.isArray(c.KEYCODE_MAP_HFD)?c.KEYCODE_MAP_HFD:[];
        return l=new Map(e.filter(e=>"number"==typeof e?.keycode&&"number"==typeof e?.keyIndex).map(e=>[Number(e.keycode),Number(e.keyIndex)])),l
      })();
      if(null!=n&&0!==Number(n)){
        const e=a.get(Number(n));
        if("number"==typeof e)return e
      }const r=I(),i=e=>{
        if(!r?.[e])return null;
        const n=Number(r[e][t]??0);
        if(!Number.isFinite(n)||0===n)return null;
        const i=a.get(n);
        return"number"==typeof i?i:null
      };
      return i(e)??i(e+1)??(e>0?i(e-1):null)
    },C=async()=>{
      const e=r.hq.instance;
      if("function"==typeof e?.isConnected&&e.isConnected())return!0;
      try{
        await(0,o.default)()
      }catch{
        try{
          await(0,i.iE)()
        }catch{

        }
      }const t=Date.now()+8e3;
      for(;
      "function"==typeof e?.isConnected&&!e.isConnected()&&Date.now()<t;
      )await new Promise(e=>setTimeout(e,200));
      return"function"!=typeof e?.isConnected||!!e.isConnected()
    },x=e=>{
      const t=Number(e.keyValue);
      if(!Number.isFinite(t))return;
      const n=Number(e.calibrationStatus??0);
      v.set(t,{
        keyValue:t,calibrationStatus:1===n?2:n,adcValue:Number(e.currentValue??0),currentStroke:Number(e.keyStroke??0)
      }),S=Date.now()
    },k=async()=>null!=g?g:h||(h=(async()=>{
      try{
        const e=await(0,i.Ij)(async()=>{
          const e=r.hq.instance?.getDeviceInfo;
          return"function"!=typeof e?null:e.call(r.hq.instance)
        }),t=Number(e?.rtPrecision??0);
        g=Number.isFinite(t)?t:0
      }catch{
        g=0
      }finally{
        h=null
      }return g??0
    })(),h),N=async e=>{
      const t=r.hq.instance?.getMagneticAxisRT;
      if("function"!=typeof t)throw new Error("当前华奋达 SDK 不支持 getMagneticAxisRT");
      return await t.call(r.hq.instance,e)
    },K=e=>{
      const t=Array.isArray(e)?e:[];
      return Array.from({
        length:128
      },(e,n)=>{
        const a=t[n];
        return a&&"object"==typeof a?{
          axisType:Number(a.axisType??0),triggerMethod:a.triggerMethod,isWholeFast:Boolean(a.isWholeFast),isRampageMode:Boolean(a.isRampageMode),triggerKeyStroke:D(a.triggerKeyStroke,u.triggerKeyStroke),pressRT:D(a.pressRT,u.pressRT),releaseRT:D(a.releaseRT,u.releaseRT)
        }:{
          ...u
        }
      })
    },E=()=>{
      m+=1,d=null,p=null,y=null
    },F=e=>{
      const t=String((0,r.vw)?.()?.keyboardType??"").trim(),{
        max:n
      }=(0,s.KCC)(t),a=e.isWholeFast||e.isRampageMode?1:0,i=D(e.triggerKeyStroke>0?e.triggerKeyStroke:void 0,u.triggerKeyStroke),o=D(e.pressRT>0?e.pressRT:void 0,u.pressRT),c=D(e.releaseRT>0?e.releaseRT:void 0,u.releaseRT),l=p??{
        press:0,release:0
      };
      return{
        mode:a,normalPress:i,normalRelease:i,rtFirstTouch:i,rtPress:o,rtRelease:c,pressDeadStroke:l.press,releaseDeadStroke:l.release,calibrate:0,axis:Number(e.axisType??0),axisV2Id:Number(e.axisType??0),axisRangeMax:n
      }
    },A=(e,t)=>{
      const n=Number(e.mode??0),a=1===n,r=1===n&&Boolean(t.isRampageMode),i=Number(1===n?e.rtFirstTouch??e.normalPress??t.triggerKeyStroke??u.triggerKeyStroke:e.normalPress??t.triggerKeyStroke??u.triggerKeyStroke);
      return{
        axisType:Number(e.axisV2Id??e.axis??t.axisType??0),triggerMethod:t.triggerMethod,isWholeFast:a,isRampageMode:r,triggerKeyStroke:i,pressRT:Number(e.rtPress??t.pressRT??u.pressRT),releaseRT:Number(e.rtRelease??t.releaseRT??u.releaseRT)
      }
    };
    let T;
    const R=new Map;
    let P=null;
    const L=async()=>2===await k()?1e3:100,B=async(e,t)=>{
      if(!e.length)return[];
      const n=r.hq.instance?.getMagneticAxisStatus;
      if("function"!=typeof n)throw new Error("当前华奋达 SDK 不支持 getMagneticAxisStatus");
      const a=t?.batchOffset??0,i=t?.totalKeys??e.length,o=[];
      for(let t=0;
      t<e.length;
      t+=7){
        const s=e.slice(t,t+7),c=Math.floor((a+t)/7),u=a+t+s.length>=i,l=await n.call(r.hq.instance,s,c,u);
        Array.isArray(l)&&o.push(...l)
      }return o
    },O=async()=>{
      if("v1"===w)return;
      const e=_.length?_:(()=>{
        const e=I(),t=new Set,n=[];
        return e?.forEach((e,a)=>{
          e.forEach((e,r)=>{
            const i=M(a,r);
            null==i||t.has(i)||(t.add(i),n.push(i))
          })
        }),n
      })();
      if(!e.length)return;
      const t=await(0,i.Ij)(()=>B(e,{
        batchOffset:0,totalKeys:e.length
      }));
      t.length&&((e=>{
        e.forEach(e=>{
          const t=Number(e.keyValue);
          Number.isFinite(t)&&v.set(t,e)
        })
      })(t),S=Date.now())
    },V=async e=>{
      if(!b&&T&&T.row===e&&Date.now()-T.ts<80)return T;
      if(b&&!(Date.now()-S>80)&&T?.row===e)return T;
      let t=R.get(e);
      return t||(t=(async e=>{
        if(b)return!(Date.now()-S>80)&&S||(P||(P=O().finally(()=>{
          P=null
        })),await P),(async e=>{
          const t=I(),n=(t?.[e]??[]).length,a=await L(),r=Array.from({
            length:n
          },()=>0),i=Array.from({
            length:n
          },()=>0),o=Array.from({
            length:n
          },()=>0);
          for(let t=0;
          t<n;
          t++){
            const n=M(e,t);
            if(null==n)continue;
            const s=v.get(n);
            if(!s)continue;
            r[t]=Number(s.adcValue??0);
            const c=Number(s.currentStroke??0);
            i[t]=Math.round(c/a*1e3),o[t]=Number(s.calibrationStatus??0)
          }const s={
            row:e,adc:r,route:i,status:o,ts:Date.now()
          };
          return T=s,s
        })(e);
        const t=I(),n=(t?.[e]??[]).length,a=[],r=[];
        for(let t=0;
        t<n;
        t++){
          const n=M(e,t);
          null!=n&&(a.push(n),r.push(t))
        }const o=await L(),s=Array.from({
          length:n
        },()=>0),c=Array.from({
          length:n
        },()=>0),u=Array.from({
          length:n
        },()=>0);
        if(a.length)try{
          (await(0,i.Ij)(()=>B(a,{
            batchOffset:0,totalKeys:a.length
          }))).forEach(e=>{
            const t=Number(e.keyValue),n=a.indexOf(t);
            if(n<0)return;
            const i=r[n];
            if(null==i)return;
            v.set(a[n],e),s[i]=Number(e.adcValue??0);
            const l=Number(e.currentStroke??0);
            c[i]=Math.round(l/o*1e3),u[i]=Number(e.calibrationStatus??0)
          })
        }catch{

        }const l={
          row:e,adc:s,route:c,status:u,ts:Date.now()
        };
        return T=l,l
      })(e).finally(()=>{
        R.delete(e)
      }),R.set(e,t)),t
    };
    let H=[],q=!1,$=Promise.resolve();
    const G=(e,t)=>new Promise(n=>{
      H.push({
        idx:e,params:t,resolve:n
      }),q||(q=!0,queueMicrotask(()=>{
        q=!1,$=$.then(()=>(async()=>{
          const e=H;
          if(H=[],!e.length)return;
          const t=e=>({
            ...(0,r.mI)("设置按键性能配置成功"),data:e
          }),n=e=>({
            ...(0,r.bK)(e),data:null
          });
          try{
            if(!await C()){
              const t=n("设备未连接");
              for(const n of e)n.resolve(t);
              return
            }const a=await k();
            if(!await(0,i.Lp)(async()=>{
              if(!d){
                const e=await N(a);
                d=K(e)
              }for(const t of e)d[t.idx]=A(t.params,d[t.idx]??u);
              const t=r.hq.instance?.setMagneticAxisRT;
              if("function"!=typeof t)throw new Error("当前华奋达 SDK 不支持 setMagneticAxisRT");
              return t.call(r.hq.instance,d,a)
            })){
              E();
              const t=n("设置按键性能配置失败");
              for(const n of e)n.resolve(t);
              return
            }let o=null;
            for(const t of e)null==t.params.pressDeadStroke&&null==t.params.releaseDeadStroke||(o=t.params);
            o&&await(async e=>{
              if(null!=e.pressDeadStroke||null!=e.releaseDeadStroke)try{
                await(0,i.Lp)(async()=>{
                  const t=r.hq.instance?.getGameMode,n=r.hq.instance?.setGameMode;
                  if("function"!=typeof t||"function"!=typeof n)return!1;
                  const a={
                    ...await t.call(r.hq.instance)||{

                    },topDeadZone:Math.round(100*Number(e.pressDeadStroke??p?.press??0)),bottomDeadZone:Math.round(100*Number(e.releaseDeadStroke??p?.release??0))
                  };
                  return p={
                    press:Number(e.pressDeadStroke??p?.press??0),release:Number(e.releaseDeadStroke??p?.release??0)
                  },n.call(r.hq.instance,a)
                })
              }catch{

              }
            })(o);
            for(const n of e)n.resolve(t(n.params))
          }catch(t){
            E();
            const a=n(t?.message||"设置按键性能配置失败");
            for(const t of e)t.resolve(a)
          }
        })()).catch(()=>{

        })
      }))
    }),U={
      getAxisVersion:async()=>({
        ...(0,r.mI)("轴体版本识别成功"),data:{
          data:{
            total:0,list:[]
          },version:"v2",list:[]
        }
      }),getPerformance:async e=>{
        try{
          const t=await(async(e=!1)=>{
            if(d&&!e)return d;
            if(f){
              try{
                await f
              }catch{

              }if(d&&!e)return d
            }if(e&&(m+=1,d=null),d&&!e)return d;
            if(f)return f;
            const t=(async()=>{
              const e=m;
              if(!await C())throw new Error("设备未连接，请先连接华奋达键盘");
              if(d)return d;
              const t=await k();
              if(p||await(async()=>{
                if(!p)return y||(y=(async()=>{
                  try{
                    const e=await(0,i.Ij)(async()=>{
                      const e=r.hq.instance?.getGameMode;
                      return"function"!=typeof e?null:e.call(r.hq.instance)
                    });
                    if(!e||"object"!=typeof e)return void(p={
                      press:0,release:0
                    });
                    const t=D(Number(e.topDeadZone)/100,0),n=D(Number(e.bottomDeadZone)/100,0);
                    p={
                      press:t,release:n
                    }
                  }catch{
                    p={
                      press:0,release:0
                    }
                  }finally{
                    y=null
                  }
                })(),y)
              })(),d)return d;
              const n=await(0,i.Ij)(()=>N(t)),a=K(n);
              return e===m&&(d=a),a
            })();
            return f=t,t.finally(()=>{
              f===t&&(f=null)
            }),t
          })(!1),n=M(e.row,e.col,e.keyCode);
          return null==n?{
            ...(0,r.mI)("使用默认触发行程"),data:F(u)
          }:{
            ...(0,r.mI)("键盘性能获取成功"),data:F(t[n]??u)
          }
        }catch(e){
          return E(),{
            ...(0,r.mI)("键盘性能获取降级默认值"),data:F(u),_hfdError:e?.message
          }
        }
      },setPerformance:async e=>{
        const t=M(e.row,e.col,e.keyCode);
        return null==t?{
          ...(0,r.bK)("无效键位"),data:null
        }:G(t,e)
      },getADCSample:async e=>{
        try{
          const t=I(),n=t?.[e.row]?.length??0;
          if(!b){
            const t=Array.from({
              length:n
            },()=>0);
            return{
              ...(0,r.mI)("获取ADC采样数据成功"),data:{
                row:e.row,adc:0,data:t
              }
            }
          }const a=await V(e.row);
          return{
            ...(0,r.mI)("获取ADC采样数据成功"),data:{
              row:e.row,adc:a.adc[0]??0,data:a.adc
            }
          }
        }catch(e){
          return{
            ...(0,r.bK)(e?.message||"获取ADC采样数据失败"),data:null
          }
        }
      },getRoute:async e=>{
        try{
          const t=I(),n=t?.[e.row]?.length??0;
          if(!b){
            const t=Array.from({
              length:n
            },()=>0);
            return{
              ...(0,r.mI)("获取路由数据成功"),data:{
                row:e.row,route:0,data:t
              }
            }
          }const a=await V(e.row);
          return{
            ...(0,r.mI)("获取路由数据成功"),data:{
              row:e.row,route:a.route[0]??0,data:a.route
            }
          }
        }catch(e){
          return{
            ...(0,r.bK)(e?.message||"获取路由数据失败"),data:null
          }
        }
      },getCalibrationStatus:async e=>{
        try{
          const t=I(),n=t?.[e.row]?.length??0;
          if(!b){
            const t=Array.from({
              length:n
            },()=>0);
            return{
              ...(0,r.mI)("获取校准状态成功"),data:{
                row:e.row,calibrate:0,data:t
              }
            }
          }const a=await V(e.row);
          return{
            ...(0,r.mI)("获取校准状态成功"),data:{
              row:e.row,calibrate:a.status[0]??0,data:a.status
            }
          }
        }catch(e){
          return{
            ...(0,r.bK)(e?.message||"获取校准状态失败"),data:null
          }
        }
      },calibrationStart:async()=>{
        try{
          if(!await C())return{
            ...(0,r.bK)("设备未连接"),data:null
          };
          const e=1===await(async()=>{
            try{
              const e=await(0,i.Ij)(async()=>{
                const e=r.hq.instance?.getDeviceInfo;
                return"function"!=typeof e?null:e.call(r.hq.instance)
              }),t=Number(e?.frameVersion??0);
              return Number.isFinite(t)?t:0
            }catch{
              return 0
            }
          })();
          if(!await(0,i.Lp)(async()=>{
            const t=r.hq.instance;
            if(e){
              const e=t?.startCalibrationV2;
              if("function"!=typeof e)throw new Error("当前华奋达 SDK 不支持 startCalibrationV2");
              return e.call(t)
            }const n=t?.startCalibration;
            if("function"!=typeof n)throw new Error("当前华奋达 SDK 不支持校准");
            return n.call(t,x)
          }))return b=!1,w=null,{
            ...(0,r.bK)("开始校准失败"),data:null
          };
          if(w=e?"v2":"v1",b=!0,v.clear(),T=void 0,R.clear(),P=null,S=0,e)try{
            await O()
          }catch{

          }return{
            ...(0,r.mI)("开始校准成功"),data:!0
          }
        }catch(e){
          return b=!1,w=null,{
            ...(0,r.bK)(e?.message||"开始校准失败"),data:null
          }
        }
      },calibrationEnd:async()=>{
        try{
          const e=w,t=await(0,i.Lp)(async()=>{
            const t=r.hq.instance;
            if("v2"===e){
              const e=t?.stopCalibrationV2;
              if("function"==typeof e)return e.call(t)
            }const n=t?.stopCalibration;
            return"function"!=typeof n||n.call(t)
          });
          return b=!1,w=null,v.clear(),T=void 0,R.clear(),P=null,S=0,t?{
            ...(0,r.mI)("结束校准成功"),data:!0
          }:{
            ...(0,r.bK)("结束校准失败"),data:null
          }
        }catch(e){
          return b=!1,w=null,P=null,S=0,{
            ...(0,r.bK)(e?.message||"结束校准失败"),data:null
          }
        }
      },clearCalibration:async()=>{
        try{
          if(!await C())return{
            ...(0,r.bK)("设备未连接"),data:null
          };
          const e=w;
          b&&(await(0,i.Lp)(async()=>{
            const t=r.hq.instance;
            if("v2"===e){
              const e=t?.stopCalibrationV2;
              "function"==typeof e&&await e.call(t)
            }else{
              const e=t?.stopCalibration;
              "function"==typeof e&&await e.call(t)
            }
          }),b=!1,w=null);
          const t=await(0,i.Lp)(async()=>{
            const e=r.hq.instance,t=e?.clearCalibration;
            if("function"==typeof t)return t.call(e);
            const n=e?.factoryReset;
            if("function"==typeof n)return n.call(e,5);
            throw new Error("当前华奋达 SDK 不支持清除校准")
          });
          return v.clear(),T=void 0,R.clear(),P=null,S=0,t?{
            ...(0,r.mI)("清除校准成功"),data:!0
          }:{
            ...(0,r.bK)("清除校准失败"),data:null
          }
        }catch(e){
          return b=!1,w=null,P=null,S=0,{
            ...(0,r.bK)(e?.message||"清除校准失败"),data:null
          }
        }
      },getAxisList:async()=>({
        ...(0,r.mI)("获取轴体列表成功"),data:{
          total:0,list:[]
        }
      }),getRm6X21Calibration:async()=>({
        ...(0,r.bK)("华奋达磁轴不支持 Rm6X21 校准"),data:null
      }),invalidateMagneticAxisRtCache:E
    }
  },11922:(e,t,n)=>{
    n.d(t,{
      Z:()=>i
    });
    var a=n(90006);
    function r(){
      const e=(0,a.Ub)();
      if(!e?.performance)throw new Error("适配器未初始化");
      return e.performance
    }const i={
      getPerformanceSettings:async()=>{
        try{
          const e=await r().getPerformanceConfig();
          return{
            ...(0,a.mI)("获取性能设置成功"),data:e
          }
        }catch(e){
          return console.error("[rongyuan/performance] getPerformanceSettings 失败:",e),{
            ...(0,a.bK)(e.message||"获取性能设置失败"),data:null
          }
        }
      },setPerformanceSettings:async e=>{
        try{
          await r().setPerformanceConfig(e);
          const t=await r().getPerformanceConfig();
          return{
            ...(0,a.mI)("设置性能配置成功"),data:t
          }
        }catch(e){
          return console.error("[rongyuan/performance] setPerformanceSettings 失败:",e),{
            ...(0,a.bK)(e.message||"设置性能配置失败"),data:null
          }
        }
      }
    }
  },91950:(e,t,n)=>{
    n.d(t,{
      y:()=>a,wD:()=>i,We:()=>r,DP:()=>m,T:()=>p,ns:()=>h
    });
    const a=JSON.parse('{"mouse":[{"type":"mouse","name":"left_button","desc":"left_button","data":"0x01010100"},{"type":"mouse","name":"right_button","desc":"right_button","data":"0x01020100"},{"type":"mouse","name":"mid_button","desc":"mid_button","data":"0x01030100"},{"type":"mouse","name":"forward","desc":"forward","data":"0x01040100"},{"type":"mouse","name":"back","desc":"back","data":"0x01050100"},{"type":"mouse","name":"dpi_plus","desc":"dpi_plus","data":"0x05010000"},{"type":"mouse","name":"dpi_sub","desc":"dpi_sub","data":"0x05020000"},{"type":"mouse","name":"dpi_switch","desc":"dpi_switch","data":"0x05040000"},{"type":"mouse","name":"shoot_button","desc":"shoot_button","data":"0x050a0064"},{"type":"mouse","name":"empty_button","desc":"empty_button","data":"0x00000000"}],"edit":[{"type":"edit","name":"Ctrl + .","desc":"ctrl + .","data":"0x00013700"},{"type":"edit","name":"Ctrl + ;","desc":"ctrl + ;","data":"0x00013300"},{"type":"edit","name":"Ctrl + 0","desc":"reset","data":"0x00012700"},{"type":"edit","name":"Ctrl + O","desc":"open","data":"0x00011200"},{"type":"edit","name":"Ctrl + A","desc":"all","data":"0x00010400"},{"type":"edit","name":"Ctrl + C","desc":"copy","data":"0x00010600"},{"type":"edit","name":"Ctrl + F","desc":"search","data":"0x00010900"},{"type":"edit","name":"Ctrl + N","desc":"new","data":"0x00011100"},{"type":"edit","name":"Ctrl + S","desc":"save","data":"0x00011600"},{"type":"edit","name":"Ctrl + T","desc":"new_item","data":"0x00011700"},{"type":"edit","name":"Ctrl + V","desc":"paste","data":"0x00011900"},{"type":"edit","name":"Ctrl + W","desc":"close_item","data":"0x00011a00"},{"type":"edit","name":"Ctrl + X","desc":"cut","data":"0x00011b00"},{"type":"edit","name":"Ctrl + Y","desc":"restore","data":"0x00011c00"},{"type":"edit","name":"Ctrl + Z","desc":"revoke","data":"0x00011d00"}],"multimedia":[{"type":"multimedia","name":"play_pause","desc":"play_pause","data":"0x020000cd"},{"type":"multimedia","name":"mute","desc":"mute","data":"0x020000e2"},{"type":"multimedia","name":"pause","desc":"pause","data":"0x020000b7"},{"type":"multimedia","name":"previous_song","desc":"previous_song","data":"0x020000b6"},{"type":"multimedia","name":"next_song","desc":"next_song","data":"0x020000b5"},{"type":"multimedia","name":"volume_up","desc":"volume_up","data":"0x020000e9"},{"type":"multimedia","name":"volume_down","desc":"volume_down","data":"0x020000ea"}],"system":[{"type":"system","name":"close_windows","desc":"close_windows","data":"0x00043d00"},{"type":"system","name":"lock_computer","desc":"lock_computer","data":"0x00080f00"},{"type":"system","name":"zoom_in","desc":"zoom_in","data":"0x00012e00"},{"type":"system","name":"zoom_out","desc":"zoom_out","data":"0x00012d00"},{"type":"system","name":"show_desktop","desc":"show_desktop","data":"0x00080700"},{"type":"system","name":"screen_bright_up","desc":"screen_bright_up","data":"0x0200006f"},{"type":"system","name":"screen_bright_down","desc":"screen_bright_down","data":"0x02000070"}],"keyboard":[{"type":"keyboard","name":"-_","desc":"-_","data":"0x0000002d"},{"type":"keyboard","name":",<","desc":",<","data":"0x00000036"},{"type":"keyboard","name":";:","desc":";:","data":"0x00000033"},{"type":"keyboard","name":".>","desc":".?","data":"0x00000037"},{"type":"keyboard","name":"\' \\"","desc":"\' \\"","data":"0x00000034"},{"type":"keyboard","name":"[{","desc":"[{","data":"0x0000002f"},{"type":"keyboard","name":"]}","desc":"]}","data":"0x00000030"},{"type":"keyboard","name":"/?","desc":"/?","data":"0x00000038"},{"type":"keyboard","name":"\\\\ |","desc":"\\\\ |","data":"0x00000031"},{"type":"keyboard","name":"`~","desc":"`~","data":"0x00000035"},{"type":"keyboard","name":"=+","desc":"=+","data":"0x0000002e"},{"type":"keyboard","name":"0","desc":"0","data":"0x00000027"},{"type":"keyboard","name":"1","desc":"1","data":"0x0000001e"},{"type":"keyboard","name":"2","desc":"2","data":"0x0000001f"},{"type":"keyboard","name":"3","desc":"3","data":"0x00000020"},{"type":"keyboard","name":"4","desc":"4","data":"0x00000021"},{"type":"keyboard","name":"5","desc":"5","data":"0x00000022"},{"type":"keyboard","name":"6","desc":"6","data":"0x00000023"},{"type":"keyboard","name":"7","desc":"7","data":"0x00000024"},{"type":"keyboard","name":"8","desc":"8","data":"0x00000025"},{"type":"keyboard","name":"9","desc":"9","data":"0x00000026"},{"type":"keyboard","name":"A","desc":"A","data":"0x00000004"},{"type":"keyboard","name":"B","desc":"B","data":"0x00000005"},{"type":"keyboard","name":"C","desc":"C","data":"0x00000006"},{"type":"keyboard","name":"D","desc":"D","data":"0x00000007"},{"type":"keyboard","name":"E","desc":"E","data":"0x00000008"},{"type":"keyboard","name":"F","desc":"F","data":"0x00000009"},{"type":"keyboard","name":"G","desc":"G","data":"0x0000000a"},{"type":"keyboard","name":"H","desc":"H","data":"0x0000000b"},{"type":"keyboard","name":"I","desc":"I","data":"0x0000000c"},{"type":"keyboard","name":"J","desc":"J","data":"0x0000000d"},{"type":"keyboard","name":"K","desc":"K","data":"0x0000000e"},{"type":"keyboard","name":"L","desc":"L","data":"0x0000000f"},{"type":"keyboard","name":"M","desc":"M","data":"0x00000010"},{"type":"keyboard","name":"N","desc":"N","data":"0x00000011"},{"type":"keyboard","name":"O","desc":"O","data":"0x00000012"},{"type":"keyboard","name":"P","desc":"P","data":"0x00000013"},{"type":"keyboard","name":"Q","desc":"Q","data":"0x00000014"},{"type":"keyboard","name":"R","desc":"R","data":"0x00000015"},{"type":"keyboard","name":"S","desc":"S","data":"0x00000016"},{"type":"keyboard","name":"T","desc":"T","data":"0x00000017"},{"type":"keyboard","name":"U","desc":"U","data":"0x00000018"},{"type":"keyboard","name":"V","desc":"V","data":"0x00000019"},{"type":"keyboard","name":"W","desc":"W","data":"0x0000001a"},{"type":"keyboard","name":"X","desc":"X","data":"0x0000001b"},{"type":"keyboard","name":"Y","desc":"Y","data":"0x0000001c"},{"type":"keyboard","name":"Z","desc":"Z","data":"0x0000001d"},{"type":"keyboard","name":"L_Alt","desc":"L_Alt","data":"0x00040000"},{"type":"keyboard","name":"Backspace","desc":"Backspace","data":"0x0000002a"},{"type":"keyboard","name":"Caps","desc":"Caps","data":"0x00000039"},{"type":"keyboard","name":"L_Ctrl","desc":"L_Ctrl","data":"0x00010000"},{"type":"keyboard","name":"Delete","desc":"Delete","data":"0x0000004c"},{"type":"keyboard","name":"Down","desc":"↓","data":"0x00000051"},{"type":"keyboard","name":"End","desc":"End","data":"0x0000004d"},{"type":"keyboard","name":"Enter","desc":"Enter","data":"0x00000028"},{"type":"keyboard","name":"Esc","desc":"Esc","data":"0x00000029"},{"type":"keyboard","name":"F1","desc":"F1","data":"0x0000003a"},{"type":"keyboard","name":"F2","desc":"F2","data":"0x0000003b"},{"type":"keyboard","name":"F3","desc":"F3","data":"0x0000003c"},{"type":"keyboard","name":"F4","desc":"F4","data":"0x0000003d"},{"type":"keyboard","name":"F5","desc":"F5","data":"0x0000003e"},{"type":"keyboard","name":"F6","desc":"F6","data":"0x0000003f"},{"type":"keyboard","name":"F7","desc":"F7","data":"0x00000040"},{"type":"keyboard","name":"F8","desc":"F8","data":"0x00000041"},{"type":"keyboard","name":"F9","desc":"F9","data":"0x00000042"},{"type":"keyboard","name":"F10","desc":"F10","data":"0x00000043"},{"type":"keyboard","name":"F11","desc":"F11","data":"0x00000044"},{"type":"keyboard","name":"F12","desc":"F12","data":"0x00000045"},{"type":"keyboard","name":"PrtSc","desc":"PrtSc","data":"0x00000046"},{"type":"keyboard","name":"Home","desc":"Home","data":"0x0000004a"},{"type":"keyboard","name":"Insert","desc":"Insert","data":"0x00000049"},{"type":"keyboard","name":"Left","desc":"←","data":"0x00000050"},{"type":"keyboard","name":"L_WIN","desc":"L_WIN","data":"0x00080000"},{"type":"keyboard","name":"Num -","desc":"Num -","data":"0x00000056"},{"type":"keyboard","name":"Num *","desc":"Num *","data":"0x00000055"},{"type":"keyboard","name":"Num /","desc":"Num /","data":"0x00000054"},{"type":"keyboard","name":"Num +","desc":"Num +","data":"0x00000057"},{"type":"keyboard","name":"Num 0","desc":"Num 0","data":"0x00000062"},{"type":"keyboard","name":"Num 1","desc":"Num 1","data":"0x00000059"},{"type":"keyboard","name":"Num 2","desc":"Num 2","data":"0x0000005a"},{"type":"keyboard","name":"Num 3","desc":"Num 3","data":"0x0000005b"},{"type":"keyboard","name":"Num 4","desc":"Num 4","data":"0x0000005c"},{"type":"keyboard","name":"Num 5","desc":"Num 5","data":"0x0000005d"},{"type":"keyboard","name":"Num 6","desc":"Num 6","data":"0x0000005e"},{"type":"keyboard","name":"Num 7","desc":"Num 7","data":"0x0000005f"},{"type":"keyboard","name":"Num 8","desc":"Num 8","data":"0x00000060"},{"type":"keyboard","name":"Num 9","desc":"Num 9","data":"0x00000061"},{"type":"keyboard","name":"Num Del","desc":"Num Del","data":"0x00000063"},{"type":"keyboard","name":"Num Enter","desc":"Num Enter","data":"0x00000058"},{"type":"keyboard","name":"Num Lock","desc":"Num Lock","data":"0x00000053"},{"type":"keyboard","name":"PgDn","desc":"PgDn","data":"0x0000004e"},{"type":"keyboard","name":"PgUp","desc":"PgUp","data":"0x0000004b"},{"type":"keyboard","name":"Pause","desc":"Pause","data":"0x00000048"},{"type":"keyboard","name":"Right","desc":"→","data":"0x0000004f"},{"type":"keyboard","name":"R_Alt","desc":"R_Alt","data":"0x00400000"},{"type":"keyboard","name":"R_Ctrl","desc":"R_Ctrl","data":"0x00100000"},{"type":"keyboard","name":"R_Shift","desc":"R_Shift","data":"0x00200000"},{"type":"keyboard","name":"R_WIN","desc":"R_WIN","data":"0x00800000"},{"type":"keyboard","name":"Scroll Lock","desc":"Scroll Lock","data":"0x00000047"},{"type":"keyboard","name":"L_Shift","desc":"L_Shift","data":"0x00020000"},{"type":"keyboard","name":"Space","desc":"Space","data":"0x0000002c"},{"type":"keyboard","name":"Tab","desc":"Tab","data":"0x0000002b"},{"type":"keyboard","name":"App","desc":"App","data":"0x00000065"},{"type":"keyboard","name":"Up","desc":"↑","data":"0x00000052"}],"windows":[{"type":"combination","name":"LWin + tab","desc":"task_bar","data":"0x00082b00"},{"type":"combination","name":"LWin + Ctrl + Enter","desc":"open_description","data":"0x00095800"},{"type":"combination","name":"LWin + T","desc":"loop_task_app","data":"0x00081700"},{"type":"combination","name":"LWin + A","desc":"action_center","data":"0x00080400"},{"type":"combination","name":"LWin + E","desc":"file_resource_manager","data":"0x00080800"},{"type":"combination","name":"LWin + I","desc":"windows_setting_center","data":"0x00080c00"},{"type":"combination","name":"LWin + K","desc":"screen_projection_other","data":"0x00080e00"},{"type":"combination","name":"LWin + B","desc":"jump_","data":"0x00080500"},{"type":"combination","name":"LWin + G","desc":"start_xbox_bar","data":"0x00080a00"},{"type":"combination","name":"LWin + R","desc":"run","data":"0x00081500"},{"type":"combination","name":"LWin + S","desc":"search","data":"0x00081600"},{"type":"combination","name":"LWin + U","desc":"show_setting","data":"0x00081800"},{"type":"combination","name":"LWin + X","desc":"basic_menu","data":"0x00081b00"},{"type":"combination","name":"LWin + .","desc":"emoji_box","data":"0x00083700"},{"type":"combination","name":"LWin + =","desc":"magnifying_glass","data":"0x00082e00"}],"efficiency":[{"type":"combination","name":"Ctrl + Shift + Esc","desc":"task_manager","data":"0x00032900"},{"type":"combination","name":"Ctrl + ESC","desc":"start_menu","data":"0x00010029"},{"type":"combination","name":"Alt + Tab","desc":"app_switch","data":"0x00042b00"},{"type":"combination","name":"Alt + ESC","desc":"switch_next_app","data":"0x00042900"}]}');
    function r(){
      return[...a.mouse,...a.edit,...a.multimedia,...a.system,...a.keyboard,...a.windows,...a.efficiency]
    }function i(e){
      const t=function(e){
        const t=e.replace(/^0x/i,"");
        return 8!==t.length?null:{
          type:parseInt(t.slice(0,2),16),b1:parseInt(t.slice(2,4),16),b2:parseInt(t.slice(4,6),16),b3:parseInt(t.slice(6,8),16)
        }
      }(e);
      if(!t)return null;
      const{
        type:n,b1:a,b2:r,b3:i
      }=t,o=`0x${n.toString(16).padStart(2,"0")}`;
      if(0===n&&0===a&&0===r&&0===i)return"0x00,0x0000";
      switch(n){
        case 1:return function(e,t){
          return`${e},0x${({1:256,2:512,3:1024,4:4096,5:2048}[t]??t<<8).toString(16).padStart(4,"0")}`
        }(o,a);
        case 2:return function(e,t,n,a){
          let r=a;
          return 0===r&&0!==t&&0===n&&(r=t),null==r?null:`1005,0x${r.toString(16).padStart(4,"0")}`
        }(0,a,r,i);
        case 5:return function(e,t){
          const n={
            1:512,2:768,4:256
          }[t];
          return null==n?null:`0x02,0x${n.toString(16).padStart(4,"0")}`
        }(0,a);
        case 0:return function(e,t,n,a){
          const r=function(e){
            const t=[];
            return 1&e&&t.push("LCtrl"),2&e&&t.push("LShift"),4&e&&t.push("LAlt"),8&e&&t.push("LWin"),16&e&&t.push("RCtrl"),32&e&&t.push("RShift"),64&e&&t.push("RAlt"),128&e&&t.push("RWin"),t
          }(t),i=0!==a?a:n;
          if(0===i)return 0===r.length?null:`5,${r.join(",")}`;
          const o=function(e){
            const t=255&e;
            if(t>=4&&t<=29)return String.fromCharCode("A".charCodeAt(0)+(t-4));
            if(t>=30&&t<=38)return String(t-29);
            if(39===t)return"0";
            if(t>=58&&t<=69)return"F"+(t-57);
            switch(t){
              case 40:return"Enter";
              case 41:return"Esc";
              case 42:return"Backspace";
              case 43:return"Tab";
              case 44:return"Space";
              case 74:return"Home";
              case 75:return"PgUp";
              case 76:return"Delete";
              case 77:return"End";
              case 78:return"PgDn";
              case 73:return"Insert";
              case 82:return"↑";
              case 81:return"↓";
              case 80:return"←";
              case 79:return"→";
              default:return null
            }
          }(i);
          return o?`5,${[...r,o].join(",")}`:null
        }(0,a,r,i);
        default:return null
      }
    }const o={
      system:[{
        group:"mouse",sourceGroup:"mouse",titleKey:"mouse.changeKey.mouseButtons",fallbackTitle:"鼠标按键"
      },{
        group:"edit",sourceGroup:"edit",titleKey:"mouse.changeKey.editShortcuts",fallbackTitle:"编辑快捷键",showNativeTitle:!0
      },{
        group:"multimedia",sourceGroup:"multimedia",titleKey:"mouse.changeKey.multimediaTab",fallbackTitle:"多媒体",showNativeTitle:!0
      },{
        group:"system",sourceGroup:"system",titleKey:"mouse.changeKey.systemTab",fallbackTitle:"系统",showNativeTitle:!0
      },{
        group:"windows",sourceGroup:"windows",titleKey:"mouse.changeKey.windowsTab",fallbackTitle:"Windows",showNativeTitle:!0
      },{
        group:"efficiency",sourceGroup:"efficiency",titleKey:"mouse.changeKey.efficiencyTab",fallbackTitle:"效率",showNativeTitle:!0
      }],keyboard:[{
        group:"letter",sourceGroup:"keyboard",titleKey:"mouse.changeKey.letterKeys",fallbackTitle:"字母按键"
      },{
        group:"number",sourceGroup:"keyboard",titleKey:"mouse.changeKey.numberKeys",fallbackTitle:"数字按键"
      },{
        group:"function",sourceGroup:"keyboard",titleKey:"mouse.changeKey.functionKeys",fallbackTitle:"F区功能按键"
      },{
        group:"modifier",sourceGroup:"keyboard",titleKey:"mouse.changeKey.modifierKeys",fallbackTitle:"修饰键"
      },{
        group:"control",sourceGroup:"keyboard",titleKey:"mouse.changeKey.controlKeys",fallbackTitle:"控制键"
      },{
        group:"arrow",sourceGroup:"keyboard",titleKey:"mouse.changeKey.arrowKeys",fallbackTitle:"方向键"
      }]
    },s=e=>/^[A-Z]$/.test(e),c=e=>/^[0-9]$/.test(e),u=e=>/^F([1-9]|1[0-2])$/.test(e),l=e=>"Up"===e||"Down"===e||"Left"===e||"Right"===e||"↑"===e||"↓"===e||"←"===e||"→"===e,d=new Set(["L_Alt","L_Ctrl","L_WIN","L_Shift","R_Alt","R_Ctrl","R_Shift","R_WIN"]);
    function f(e){
      return d.has(e)
    }function m(){
      const e=[],t=t=>{
        for(const n of a[t]){
          const a=i(n.data);
          if(null!=a){
            const r="keyboard"===t?n.data.toLowerCase():n.desc||n.name;
            e.push({
              value:a,labelKey:r,fallbackLabel:n.desc||n.name,nativeName:n.name,group:t
            })
          }
        }
      };
      return t("mouse"),t("edit"),t("multimedia"),t("system"),t("keyboard"),t("windows"),t("efficiency"),e
    }let g=null;
    function h(e){
      if(e)return g||(g=function(){
        const e=new Map;
        for(const t of m())e.has(t.value)||e.set(t.value,t);
        return e
      }()),g.get(e)
    }function p(e){
      const t=m();
      return(o[e]||[]).map(n=>({
        tab:e,group:n.group,titleKey:n.titleKey,fallbackTitle:n.fallbackTitle,showNativeTitle:n.showNativeTitle,items:t.filter(t=>t.group===n.sourceGroup&&("keyboard"!==e||function(e,t){
          const n=t.fallbackLabel;
          return"letter"===e?s(n):"number"===e?c(n):"function"===e?u(n):"modifier"===e?f(n):"arrow"===e?l(n):"control"===e&&!f(n)&&!(s(n)||c(n)||u(n)||l(n))
        }(n.group,t)))
      })).filter(e=>e.items.length>0)
    }
  },83143:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>f,ensureCurrentMouseProviderLoaded:()=>u,ensureMouseProviderLoaded:()=>c,getMouseProviderSdk:()=>l,getMouseSolutionName:()=>s,getMouseSolutionSdk:()=>d
    });
    var a=n(46133);
    const r={
      jiangmeng:()=>n.e(1407).then(n.bind(n,63548)).then(e=>e.sdkApi),beiying:()=>Promise.all([n.e(2542),n.e(8056)]).then(n.bind(n,4694)).then(e=>e.default),freq:()=>n.e(9603).then(n.bind(n,45179)).then(e=>e.default),zhanli:()=>n.e(8825).then(n.bind(n,57816)).then(e=>e.default??e.sdkApi)
    },i={

    };
    function o(e){
      if(null==e)return null;
      const t=String(e).trim();
      if(!t)return null;
      const n=t.toLowerCase();
      return"jiangmeng"===n||"beiying"===n||"freq"===n||"zhanli"===n?n:t
    }function s(){
      if("undefined"==typeof window)return null;
      const e=o(function(){
        if("undefined"==typeof window)return null;
        try{
          const e=window.sessionStorage.getItem("eweadn:session:solutionRoviderName");
          if(e?.trim())return e.trim();
          const t=window.localStorage.getItem("solutionRoviderName");
          if(t?.trim())return t.trim()
        }catch{

        }return null
      }());
      if(e)return e;
      const t=function(){
        if("undefined"==typeof window)return null;
        try{
          const e=window.sessionStorage.getItem("eweadn:session:equipmentData")??window.localStorage.getItem("equipmentData");
          if(!e)return null;
          const t=JSON.parse(e),n=t?.solutionRovider;
          return"string"==typeof n&&n.trim()?t:null
        }catch{
          return null
        }
      }(),n=o(t?.solutionRovider);
      if(n)return n;
      const i=o(a.HW.getProvider());
      return i&&"jiangmeng"!==i&&r[i]?i:null
    }async function c(e){
      const t=o(e);
      if(!t)return;
      if(i[t])return;
      const n=r[t];
      if(n)try{
        const e=await n();
        e&&(i[t]=e)
      }catch(e){
        console.warn("[mouse] ensureMouseProviderLoaded failed",t,e)
      }
    }async function u(){
      await c(s())
    }async function l(e){
      const t=o(e);
      if(t)return await c(t),i[t]
    }async function d(){
      const e=s();
      if(!e)return;
      await c(e);
      const t=i[e];
      if(t)return t;
      const n=r[e];
      if(n)try{
        const t=await n();
        if(t)return i[e]=t,t
      }catch(t){
        console.warn("[mouse] getMouseSolutionSdk reload failed",e,t)
      }
    }const f=i
  },65969:(e,t,n)=>{
    n.d(t,{
      sdkMouseDpiApi:()=>c
    });
    var a=n(46133),r=n(83143),i=n(87448),o=n(14826);
    function s(e,t){
      const n=(0,a.tV)();
      if(!n)return;
      const r=n.mouseCfg||{

      },i=Array.isArray(r.dpis)?[...r.dpis]:[],o={
        ...r
      };
      if(t?.currentOnly)Number.isFinite(e?.index)&&(o.currentDpi=Math.max(0,Number(e.index)));
      else if(t?.maxOnly)Number.isFinite(e?.value)&&(o.maxDpiStage=Math.max(1,Math.min(8,Number(e.value))));
      else if(Number.isFinite(e?.gear)){
        const n=Number(e.gear)-1;
        if(n>=0){
          const r=i[n]||{

          },s={
            ...r
          };
          t?.xy?(Number.isFinite(e?.dpiXValue)&&(s.xValue=Number(e.dpiXValue)),Number.isFinite(e?.dpiYValue)&&(s.yValue=Number(e.dpiYValue)),Number.isFinite(e?.dpiXValue)&&(s.value=Number(e.dpiXValue))):Number.isFinite(e?.dpiValue)&&(s.value=Number(e.dpiValue),s.xValue=Number(e.dpiValue),r?.xyIndependent||(s.yValue=Number(e.dpiValue))),null!=e?.color&&(s.color=(0,a.l7)(e.color)),i[n]=s,o.dpis=i,!0===e?.applyNow&&(o.currentDpi=n)
        }
      }(0,a.syncMouseDeviceInfoToSubApp)({
        ...n,mouseCfg:o
      })
    }const c={
      getDPI:async()=>{
        const e=(0,r.getMouseSolutionName)();
        if(!e)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const t=await(0,r.getMouseProviderSdk)(e);
        return t?.getDPI?await t.getDPI():{
          code:204,message:"当前方案不支持 getDPI()",data:null
        }
      },setDPI:async e=>{
        const t=(0,r.getMouseSolutionName)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n=await(0,r.getMouseProviderSdk)(t);
        if(n?.setDPI){
          const a=await n.setDPI(e);
          return"beiying"===t||"zhanli"===t?(0,i.Fx)(a,void 0,{
            dispatchSyncEvent:!1
          }):(0,i.Fx)(a,()=>s(e),{
            dispatchSyncEvent:!1
          })
        }return{
          code:204,message:"当前方案不支持 setDPI()",data:null
        }
      },setAnotherDPI:async e=>{
        const t=(0,r.getMouseSolutionName)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n=await(0,r.getMouseProviderSdk)(t);
        if(n?.setAnotherDPI){
          const a=await n.setAnotherDPI(e);
          return"beiying"===t||"zhanli"===t?(0,i.Fx)(a,void 0,{
            dispatchSyncEvent:!1
          }):(0,i.Fx)(a,()=>s(e,{
            xy:!0
          }))
        }return{
          code:204,message:"当前方案不支持 setAnotherDPI()",data:null
        }
      },setCurrentDpiStage:async e=>{
        const t=(0,r.getMouseSolutionName)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        if("jiangmeng"===t)try{
          const t=(await Promise.resolve().then(n.bind(n,66221))).default,a=await t.Set_MS_CurrentDPI(e.index)?{
            code:200,message:"设置当前 DPI 档位成功",data:!0
          }:{
            code:204,message:"设置当前 DPI 档位失败",data:!1
          };
          return(0,i.Fx)(a,()=>s(e,{
            currentOnly:!0
          }))
        }catch(e){
          return{
            code:204,message:e?.message||"设置失败",data:null
          }
        }if("freq"===t){
          const t=await o.ZP.setCurrentDpiStage(e);
          return(0,i.Fx)(t,()=>s(e,{
            currentOnly:!0
          }),{
            dispatchSyncEvent:!1
          })
        }if("zhanli"===t){
          const t=await n.e(3776).then(n.bind(n,53776)),a=await t.default.setCurrentDpiStage(e);
          return(0,i.Fx)(a,void 0,{
            dispatchSyncEvent:!1
          })
        }return{
          code:204,message:"当前方案不支持 setCurrentDpiStage",data:null
        }
      },setMaxDpiStage:async e=>{
        const t=(0,r.getMouseSolutionName)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        if("jiangmeng"===t)try{
          const t=(await Promise.resolve().then(n.bind(n,66221))).default,a=await t.Set_MS_MaxDPI(e.value)?{
            code:200,message:"设置最大 DPI 档位成功",data:!0
          }:{
            code:204,message:"设置最大 DPI 档位失败",data:!1
          };
          return(0,i.Fx)(a,()=>s(e,{
            maxOnly:!0
          }))
        }catch(e){
          return{
            code:204,message:e?.message||"设置失败",data:null
          }
        }if("freq"===t){
          const t=await o.ZP.setMaxDpiStage(e);
          return(0,i.Fx)(t,()=>s(e,{
            maxOnly:!0
          }))
        }if("zhanli"===t){
          const t=await n.e(3776).then(n.bind(n,53776)),a=await t.default.setMaxDpiStage(e);
          return(0,i.Fx)(a,void 0,{
            dispatchSyncEvent:!1
          })
        }return{
          code:204,message:"当前方案不支持 setMaxDpiStage",data:null
        }
      }
    }
  },10994:(e,t,n)=>{
    n.d(t,{
      Ir:()=>q,ZP:()=>j,getFreqDeviceComm:()=>H,gq:()=>X,openFreqSession:()=>G
    });
    var a=n(46133),r=n(87448),i=n(22559);
    function o(e){
      let t=0,n=64;
      const a=e?.collections;
      if(!Array.isArray(a))return{
        vendorOutputReportId:t,vendorOutputByteLength:n
      };
      for(const e of a){
        const a=e?.outputReports;
        if(Array.isArray(a)&&0!==a.length)for(const e of a){
          const a=Number(e?.reportId),r=e?.items;
          if(!Array.isArray(r))continue;
          let i=0;
          for(const e of r)i+=(Number(e?.reportCount)||1)*(Number(e?.reportSize)||8);
          const o=Math.max(1,Math.ceil(i/8));
          if(o>=8)return t=Number.isFinite(a)?255&a:0,n=o,{
            vendorOutputReportId:t,vendorOutputByteLength:n
          }
        }
      }return{
        vendorOutputReportId:t,vendorOutputByteLength:n
      }
    }var s=n(56987);
    const c=85;
    function u(e){
      const t=255&(e[0]??0),n=255&(e[1]??0);
      return 170===t||240===t?0:170===n||240===n?1:0
    }function l(e,t){
      const n=255&(e[0]??0),a=255&(e[1]??0);
      if((170===n||240===n)&&a===t)return{
        off:0
      };
      if((170===a||240===a)&&(255&(e[2]??0))===t)return{
        off:1
      };
      const r=d(e);
      if(null!=r&&250===t){
        const t=t=>255&(e[r+t]??0);
        if((170===t(0)||240===t(0))&&250===t(1))return{
          off:r
        }
      }return null
    }function d(e){
      const t=Math.min(e.length-11,62);
      for(let n=0;
      n<=t;
      n++){
        const t=255&(e[n]??0),a=255&(e[n+1]??0);
        if((170===t||240===t)&&250===a)return n
      }return null
    }const f={
      id:"a",hidWriteMode:"a",buildGetMouseConfigCommand:function(){
        return[c,14,1,11,48]
      },isGetConfigResponseFrame:function(e){
        const t=u(e),n=255&(e[t]??0),a=255&(e[t+1]??0);
        return(170===n||240===n)&&14===a
      },parseConfigResponse:function(e,t,n){
        const a=u(e);
        return(0,s.Hf)(e,a,9,t,n)
      },buildGetMouseKeysCommand:function(){
        return[c,8,1,11,44,0,0,0]
      },parseMouseKeysResponse:function(e){
        const t=u(e),n=n=>255&(e[n+t]??0),a=n(0),r=n(1);
        if(170!==a&&240!==a||8!==r)return[];
        const i=[];
        for(let e=0;
        e<6;
        e++){
          const t=8+4*e;
          i.push({
            index:e,keyValue:e,keyName:"",lang:"",type:n(t),code1:n(t+1),code2:n(t+2),code3:n(t+3)
          })
        }return i
      },buildBatteryPollCommand:function(){
        return[c,48,1,11,46,1,1,1,0,0]
      },buildVersionInfoCommand:function(){
        return[c,3]
      },buildDongleVersionCommand:function(){
        return[c,4]
      },encodeSetMouseConfigPayload:function(e){
        const t=new Array(64).fill(0);
        t[0]=c,t[1]=15,t[2]=174,t[3]=10,t[4]=47,t[5]=1,t[6]=1,t[7]=1,t[8]=0,t[9]=e.light_mode,t[10]=e.report_rate+1,t[11]=e.dpi_count,t[12]=e.dpi_index+1,t[13]=(0,s.YV)(e.dpi1_value),t[14]=(0,s.nj)(e.dpi1_value),t[15]=(0,s.YV)(e.dpi2_value),t[16]=(0,s.nj)(e.dpi2_value),t[17]=(0,s.YV)(e.dpi3_value),t[18]=(0,s.nj)(e.dpi3_value),t[19]=(0,s.YV)(e.dpi4_value),t[20]=(0,s.nj)(e.dpi4_value),t[21]=(0,s.YV)(e.dpi5_value),t[22]=(0,s.nj)(e.dpi5_value),t[23]=(0,s.YV)(e.dpi6_value),t[24]=(0,s.nj)(e.dpi6_value),t[48]=e.scroll_flag,t[49]=e.lod_value,t[50]=e.sensor_flag,t[51]=e.key_respond,t[52]=e.sleep_light,t[53]=e.highspeed_mode;
        const n=15&Number(e.wakeup_flag??0),a=15&Number(e.move_light_flag??0);
        return t[54]=n<<4|a,t
      },buildSetMouseKeysBuffer:function(e){
        const t=new Array(64).fill(0);
        t[0]=c,t[1]=9,t[2]=165,t[3]=34,t[4]=44,t[5]=0,t[6]=0,t[7]=0;
        const n=Math.min(6,Array.isArray(e)?e.length:0);
        for(let a=0;
        a<n;
        a++)t[4*a+0+8]=e[a].type,t[4*a+1+8]=e[a].code1,t[4*a+2+8]=e[a].code2,t[4*a+3+8]=e[a].code3;
        return t
      },buildSetLightModeBuffer:function(e){
        const t=Math.max(0,Math.min(6,Math.trunc(Number(e)||0))),n=new Array(64).fill(0);
        return n[0]=c,n[1]=33,n[2]=1,n[4]=3,n[10]=t,n
      },parseInputReport:function(e){
        const t=new Uint8Array(e.data.buffer),n=Array.from(t),a={

        },r=d(n);
        if(null!=r){
          const e=e=>255&(n[r+e]??0);
          170!==e(0)&&240!==e(0)||250!==e(1)||(16===e(8)?a.statu={
            dpi:e(9)-1,reportRate:e(10)-1
          }:17===e(8)&&(a.mouse_light={
            light:e(9)
          }))
        }const i=l(n,48);
        if(i){
          const e=i.off,t=t=>255&(n[e+t]??0);
          170!==t(0)&&240!==t(0)||48!==t(1)||(a.battery={
            battery:t(8),charge_flag:t(9)
          })
        }const o=l(n,237);
        if(o){
          const e=o.off,t=t=>255&(n[e+t]??0);
          170!==t(0)&&240!==t(0)||237!==t(1)||(a.mouse_status={
            mouse_status:t(8)
          })
        }return a
      },maxMouseKeys:6
    },m=240;
    function g(){
      return new Array(64).fill(0)
    }function h(){
      const e=g();
      return e[0]=m,e[1]=4,e
    }function p(e){
      return 14==(255&(e[0]??0))
    }const y={
      id:"c",hidWriteMode:"c",buildGetMouseConfigCommand:function(){
        const e=g();
        return e[0]=m,e[1]=14,e[2]=165,e[3]=11,e[4]=46,e[5]=1,e[6]=1,e[7]=1,e[8]=0,e[9]=0,e
      },isGetConfigResponseFrame:p,parseConfigResponse:function(e,t,n){
        if(!p(e))return(0,s.qB)();
        const a=t=>255&(e[t]??0);
        return 0===a(13)&&0===a(14)&&0===a(15)||255===a(13)&&255===a(14)&&255===a(15)?{
          ...(0,s.qB)(),dpi5_value:5e3,sensor_flag:53,wakeup_flag:1,move_light_flag:0
        }:{
          light_mode:a(8),report_rate:a(9)-1,dpi_flag:a(10),dpi_count:a(10),dpi_index:a(11)-1>0?a(11)-1:0,dpi1_value:t((0,s.iP)([a(12),a(13)])),dpi2_value:t((0,s.iP)([a(14),a(15)])),dpi3_value:t((0,s.iP)([a(16),a(17)])),dpi4_value:t((0,s.iP)([a(18),a(19)])),dpi5_value:t((0,s.iP)([a(20),a(21)])),dpi6_value:t((0,s.iP)([a(22),a(23)])),scroll_flag:a(47),lod_value:a(48),sensor_flag:a(49),key_respond:a(50),sleep_light:a(51),highspeed_mode:a(52),wakeup_flag:a(53)>>4&15,move_light_flag:15&a(53)
        }
      },buildGetMouseKeysCommand:function(){
        const e=g();
        return e[0]=m,e[1]=8,e[2]=165,e[3]=11,e[4]=44,e
      },parseMouseKeysResponse:function(e){
        if(8!=(255&(e[0]??0)))return[];
        const t=e.slice(7),n=[];
        for(let e=0;
        e<5;
        e++){
          const a=4*e;
          n.push({
            index:e,keyValue:e,keyName:"",lang:"",type:255&(t[a]??0),code1:255&(t[a+1]??0),code2:255&(t[a+2]??0),code3:255&(t[a+3]??0)
          })
        }return n
      },buildBatteryPollCommand:function(){
        const e=g();
        return e[0]=m,e[1]=48,e[2]=165,e[3]=11,e[4]=46,e[5]=1,e[6]=1,e[7]=1,e[8]=0,e[9]=0,e
      },buildVersionInfoCommand:h,buildDongleVersionCommand:h,buildGetTimeSerialCommand:function(){
        const e=g();
        return e[0]=m,e[1]=82,e
      },parseTimeSerialResponse:function(e){
        if(82!=(255&(e[0]??0)))return"";
        if(!(255&(e[8]??0)))return"";
        let t="";
        for(let n=8;
        n<32&&n<e.length;
        n++){
          const a=255&(e[n]??0);
          if(0===a)break;
          a<32||a>126||(t+=String.fromCharCode(a))
        }return t
      },encodeSetMouseConfigPayload:function(e){
        const t=g();
        t[0]=m,t[1]=15,t[2]=174,t[3]=10,t[4]=47,t[5]=1,t[6]=1,t[7]=1,t[8]=0,t[9]=e.light_mode,t[10]=e.report_rate+1,t[11]=e.dpi_count,t[12]=e.dpi_index+1,t[13]=(0,s.YV)(e.dpi1_value),t[14]=(0,s.nj)(e.dpi1_value),t[15]=(0,s.YV)(e.dpi2_value),t[16]=(0,s.nj)(e.dpi2_value),t[17]=(0,s.YV)(e.dpi3_value),t[18]=(0,s.nj)(e.dpi3_value),t[19]=(0,s.YV)(e.dpi4_value),t[20]=(0,s.nj)(e.dpi4_value),t[21]=(0,s.YV)(e.dpi5_value),t[22]=(0,s.nj)(e.dpi5_value),t[23]=(0,s.YV)(e.dpi6_value),t[24]=(0,s.nj)(e.dpi6_value),t[48]=e.scroll_flag,t[49]=e.lod_value,t[50]=e.sensor_flag,t[51]=e.key_respond,t[52]=e.sleep_light,t[53]=e.highspeed_mode;
        const n=15&Number(e.wakeup_flag??0),a=15&Number(e.move_light_flag??0);
        return t[54]=n<<4|a,t
      },buildSetMouseKeysBuffer:function(e){
        const t=g();
        t[0]=m,t[1]=9,t[2]=165,t[3]=34,t[4]=44,t[8]=32,t[9]=1,t[12]=32,t[13]=2,t[16]=32,t[17]=4,t[20]=32,t[21]=8,t[24]=32,t[25]=16,t[28]=33,t[29]=85,t[32]=33,t[33]=56,t[34]=1,t[36]=33,t[37]=56,t[38]=255;
        const n=Math.min(5,Array.isArray(e)?e.length:0);
        for(let a=0;
        a<n;
        a++)t[4*a+0+8]=e[a].type,t[4*a+1+8]=e[a].code1,t[4*a+2+8]=e[a].code2,t[4*a+3+8]=e[a].code3;
        return t
      },buildResetMouseKeysBuffer:function(){
        const e=g();
        return e[0]=m,e[1]=9,e[2]=165,e[3]=34,e[4]=44,e[8]=32,e[9]=1,e[12]=32,e[13]=2,e[16]=32,e[17]=4,e[20]=32,e[21]=8,e[24]=32,e[25]=16,e
      },buildSetLightModeBuffer:function(e){
        return[]
      },parseVersionResponse:function(e){
        return e.filter(e=>!!(255&e)).slice(-5).map(e=>String.fromCharCode(255&e)).join("").replace(/[^\d.]/g,"")||"0.0.0"
      },parseInputReport:function(e){
        const t=new Uint8Array(e.data.buffer),n=Array.from(t),a={

        },r=255&(n[0]??0);
        return 250===r?208!=(255&(n[8]??0))&&(a.statu={
          dpi:(255&(n[8]??0))-1,reportRate:(255&(n[9]??0))-1
        }):48===r?a.battery={
          battery:255&(n[7]??0),charge_flag:255&(n[8]??0)
        }:237===r&&(a.mouse_status={
          mouse_status:255&(n[7]??0)
        }),a
      },buildMacroChunkCommand:function(e,t){
        return[m,13,0,255&e,...t]
      },buildMacroCommitCommand:function(){
        return[m,16,165,34,0,0,0,5]
      },maxMouseKeys:5
    };
    var v=n(19264),b=n(68174);
    const w=e=>[255&e,e>>8];
    function S(e){
      return"c"===e?y:f
    }const _={

    },D={

    },I=e=>{
      const t=e._address||self.crypto&&self.crypto.randomUUID&&self.crypto.randomUUID()||`path:${Math.random()}`;
      e._address=t;
      const n={
        _device:e,interface:1,vendorId:e.vendorId??-1,productId:e.productId??-1,address:t,productName:(a=e.productName,(a?.includes("USB DONGLE")?"USB DONGLE":a)??e.productName??"Unknown")
      };
      var a;
      return M.hid_cache[t]=n
    },M={
      hid_cache:{

      }
    };
    class C{
      constructor(e){
        var t;
        if(this.interface=-1,this.vendorId=-1,this.productId=-1,this.productName="",this.address="",this.openPromise=Promise.resolve(),this.vendorOutputReportId=0,this.vendorOutputByteLength=64,this.freqHidWriteMode="a",this.readP=(t=e=>this.read(e),()=>Promise.race([new Promise((e,n)=>{
          t((t,a)=>{
            t?n(t):e(a)
          })
        }),new Promise((e,t)=>{
          setTimeout(()=>{
            e([])
          },500)
        })])),this._hidDevice=M.hid_cache[e],this._hidDevice){
          this.vendorId=this._hidDevice.vendorId,this.productId=this._hidDevice.productId,this.address=this._hidDevice.address,this.interface=this._hidDevice.interface,this.productName=this._hidDevice.productName;
          const e=o(this._hidDevice._device);
          this.vendorOutputReportId=e.vendorOutputReportId,this.vendorOutputByteLength=e.vendorOutputByteLength,_[this.address]=_[this.address]||[],D[this.address]=D[this.address]||[],this._hidDevice._device.opened||(this.openPromise=this.doOpenInternal())
        }
      }async doOpenInternal(){
        if(this._hidDevice&&!this._hidDevice._device.opened&&await(0,v.ah)(this._hidDevice._device)){
          this.setupListeners();
          try{
            const e=o(this._hidDevice._device);
            this.vendorOutputReportId=e.vendorOutputReportId,this.vendorOutputByteLength=e.vendorOutputByteLength
          }catch{

          }
        }
      }async open(){
        this._hidDevice?._device.opened||(await this.openPromise,this._hidDevice?._device.opened||(this.openPromise=this.doOpenInternal(),await this.openPromise))
      }setFreqHidWriteMode(e){
        this.freqHidWriteMode=e
      }addListeners(e){
        this._hidDevice&&(this._hidDevice._device.oninputreport=e)
      }setupListeners(){
        this._hidDevice&&this._hidDevice._device.addEventListener("inputreport",e=>{
          const t=new Uint8Array(e.data.buffer);
          0!==D[this.address].length?D[this.address].shift()(t):_[this.address].push({
            currTime:Date.now(),message:t
          })
        })
      }read(e){
        D[this.address]=[],this.fastForwardGlobalBuffer(Date.now()),_[this.address].length>0?e(void 0,_[this.address].shift()?.message):D[this.address].push(t=>e(void 0,t))
      }flushReceiveBuffers(){
        _[this.address]=[],D[this.address]=[]
      }fastForwardGlobalBuffer(e){
        let t=_[this.address].length;
        for(;
        t&&(t--,_[this.address][0].currTime<e);
        )_[this.address].shift()
      }async hid_write(e){
        await this.openPromise;
        const t=new Uint8Array(e.slice(1));
        await(this._hidDevice?._device.sendReport(e[0],t))
      }async hid_send_feature_report(e,t){
        await this.openPromise;
        const n=new Uint8Array(t.slice(1));
        return await(this._hidDevice?._device.sendFeatureReport(e,n)),await(this._hidDevice?._device.receiveFeatureReport(e))
      }async hid_get_feature_report(e,t){
        return await this.openPromise,await(this._hidDevice?._device.receiveFeatureReport(e))
      }
    }const x={

    },k={

    },N=e=>new C(e);
    class K{
      constructor(e){
        if(this.test=!1,this.address=e,"demo"==e)this.test=!0,x[e]={
          hid:new C(e)
        };
        else if(!x[e]){
          const t=N(e);
          x[e]={
            hid:t
          }
        }
      }getVendorIdId(){
        return this.getHID().vendorId
      }getProductId(){
        return this.getHID().productId
      }refresh(e){
        this.address=e,x[e]={
          hid:N(e)
        }
      }get commandQueueWrapper(){
        return k[this.address]||(k[this.address]={
          isFlushing:!1,commandQueue:[]
        }),k[this.address]
      }async timeout(e){
        return new Promise((t,n)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:n,args:()=>new Promise(n=>setTimeout(()=>{
              n(),t(void 0)
            },e))
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async sendDeviceData(e=[]){
        return new Promise((t,n)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:n,args:["get",e]
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async flushQueue(){
        if(!0!==this.commandQueueWrapper.isFlushing){
          for(this.commandQueueWrapper.isFlushing=!0;
          0!==this.commandQueueWrapper.commandQueue.length;
          ){
            const{
              res:e,rej:t,args:n
            }=this.commandQueueWrapper.commandQueue.shift();
            if("function"==typeof n)await n(),e();
            else try{
              const t=n[1];
              e(await this.webhid_write_command(t))
            }catch(e){
              t(e)
            }
          }this.commandQueueWrapper.isFlushing=!1
        }
      }getHID(){
        return x[this.address].hid
      }async webhid_read_command(){
        return this.getHID().readP()
      }async webhid_write_command(e=[]){
        const t=this.getHID(),n=(a=t.freqHidWriteMode??"a",r=e,i=t.vendorOutputReportId??0,o=t.vendorOutputByteLength??64,"c"===a?function(e){
          const t=new Array(64).fill(0),n=Math.min(e.length,64);
          for(let a=0;
          a<n;
          a++)t[a]=255&e[a];
          return t
        }(r):function(e,t,n){
          const a=(r=e).length>0&&!(255&r[0])?r.slice(1):[...r];
          var r;
          const i=new Array(1+n).fill(0);
          i[0]=255&t;
          const o=Math.min(a.length,n);
          for(let e=0;
          e<o;
          e++)i[e+1]=255&a[e];
          return i
        }(r,i,o));
        var a,r,i,o;
        try{
          await t.hid_write(n)
        }catch{

        }return Array.from(await this.webhid_read_command())
      }
    }function E(e){
      const t={
        ControlLeft:224,ShiftLeft:225,AltLeft:226,MetaLeft:227,OSLeft:227,ControlRight:228,ShiftRight:229,AltRight:230,MetaRight:231,OSRight:231
      };
      if(void 0!==t[e])return t[e];
      const n=(0,i.WE)(e);
      return n&&1===n.type?n.value:0
    }class F{
      constructor(e,t){
        this.vendorId=0,this.productId=0,this.productName="Test Mouse",this.onListeners=[],this.mode="usb",this.lastMouseConfigInfo=null,this.lastWrittenDpiIndex=null,this.lastConfigWriteAt=0,this.api=e;
        const n=this.api.getHID();
        this.vendorId=n.vendorId,this.productId=n.productId,this.productName=n.productName,this.freqLinkScheme=t?.freqLinkHint??"a",this.applyHidWriteModeForScheme(this.freqLinkScheme),this.addListeners()
      }getCommScheme(){
        return S(this.freqLinkScheme)
      }applyHidWriteModeForScheme(e){
        const t=S(e);
        this.api.getHID().setFreqHidWriteMode(t.hidWriteMode)
      }async ensureFreqLinkScheme(){
        return this.applyHidWriteModeForScheme(this.freqLinkScheme),this.freqLinkScheme
      }addListeners(){
        this.api.getHID().addListeners(e=>{
          const t="c"===this.freqLinkScheme?y.parseInputReport(e):f.parseInputReport(e),n=(e,t)=>{
            const n=this.onListeners.find(t=>t.name===e);
            n&&n.fb(t)
          };
          t.statu&&n("statu",t.statu),"mouse_light"in t&&t.mouse_light&&n("mouse_light",t.mouse_light),t.battery&&n("battery",t.battery),t.mouse_status&&n("mouse_status",t.mouse_status);
          const a=new Uint8Array(e.data.buffer);
          if(19==a[0]&&226==a[1]){
            const e=this.onListeners.find(e=>"match"==e.name);
            e&&e.fb({

            })
          }
        })
      }async getConnectMode(){
        return 43172===this.api.getVendorIdId()?"wired":"wireless"
      }async getDongleVersion(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme().buildDongleVersionCommand();
        if(!e.length)return{
          version:"0.0.0"
        };
        const t=await this.api.sendDeviceData(e);
        let n="";
        return t[32]>=48&&t[32]<=57?(n+=String.fromCharCode(t[32]),n+="."):n+="0.",t[34]>=48&&t[34]<=57?(n+=String.fromCharCode(t[34]),n+="."):n+="0.",t[36]>=48&&t[36]<=57?n+=String.fromCharCode(t[36]):n+="0",{
          version:n
        }
      }async getMouseInfo(){
        if(await this.ensureFreqLinkScheme(),"c"!==this.freqLinkScheme)return"";
        const e=await this.api.sendDeviceData(y.buildGetTimeSerialCommand());
        return y.parseTimeSerialResponse(e)
      }async probeTimeSerialForLinkScheme(){
        const e=this.api.getHID(),t=e.freqHidWriteMode??"a";
        try{
          e.setFreqHidWriteMode("c");
          const t=await this.api.sendDeviceData(y.buildGetTimeSerialCommand()),n=y.parseTimeSerialResponse(t);
          return{
            productInfo:n,schemeHint:n?"c":"a"
          }
        }catch{
          return{
            productInfo:"",schemeHint:"a"
          }
        }finally{
          e.setFreqHidWriteMode(t),e.flushReceiveBuffers()
        }
      }lockFreqLinkScheme(e){
        this.freqLinkScheme=e,this.applyHidWriteModeForScheme(e)
      }async getVersionInfo(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme(),t=await this.api.sendDeviceData(e.buildVersionInfoCommand());
        let n="";
        if("c"===this.freqLinkScheme){
          const n="parseVersionResponse"in e?e.parseVersionResponse:null;
          return{
            version:n?n(t):"0.0.0"
          }
        }return t[23]>=48&&t[23]<=57?(n+=String.fromCharCode(t[23]),n+="."):n+="0.",t[24]>=48&&t[24]<=57?(n+=String.fromCharCode(t[24]),n+="."):n+="0.",t[25]>=48&&t[25]<=57?n+=String.fromCharCode(t[25]):n+="0",{
          version:n
        }
      }async getBatteryInfo(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme().buildBatteryPollCommand(),t=()=>new Promise(t=>{
          let n=!1;
          const a=e=>{
            n||(n=!0,clearTimeout(i),this.onListeners=this.onListeners.filter(e=>"battery"!==e.name),t(e))
          },r={
            name:"battery",fb:e=>{
              const t=e,n=Number(t?.battery);
              Number.isFinite(n)?a({
                battery_value:Math.max(0,Math.min(100,Math.trunc(n))),charge_flag:Number(t?.charge_flag)?1:0
              }):a(null)
            }
          },i=setTimeout(()=>a(null),800);
          this.onListeners.push(r),this.api.sendDeviceData(e).catch(()=>a(null))
        });
        for(let e=0;
        e<3;
        e++){
          const n=await t();
          if(n)return n;
          e<2&&await new Promise(e=>setTimeout(e,200))
        }return null
      }async getMouseKeys(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme(),t=await this.api.sendDeviceData(e.buildGetMouseKeysCommand());
        return e.parseMouseKeysResponse(t)
      }validateDpiValue(e){
        const t=(0,b.SY)();
        return isNaN(e)||e<50?50:e>t?t:e
      }async getMouseConfigInfo(){
        const e=await this.ensureFreqLinkScheme(),t=this.getCommScheme(),n=t.buildGetMouseConfigCommand();
        let a=[],r=!1;
        for(let e=0;
        e<2;
        e++)if(a=await this.api.sendDeviceData(n),t.isGetConfigResponseFrame(a)){
          r=!0;
          break
        }if(!r){
          if(this.lastMouseConfigInfo)return this.lastMouseConfigInfo;
          throw new Error(`读取配置失败：未收到方案 ${e.toUpperCase()} 配置应答`)
        }const i=this.lastMouseConfigInfo?.dpi_count;
        let o=t.parseConfigResponse(a,e=>this.validateDpiValue(e),i);
        return null!=this.lastWrittenDpiIndex&&Date.now()-this.lastConfigWriteAt<1500&&(o.dpi_index!==this.lastWrittenDpiIndex?o={
          ...o,dpi_index:this.lastWrittenDpiIndex
        }:this.lastWrittenDpiIndex=null),this.lastMouseConfigInfo=o,o
      }async setMouseKeys(e){
        await this.ensureFreqLinkScheme();
        const t=this.getCommScheme().buildSetMouseKeysBuffer(e);
        await this.api.sendDeviceData(t)
      }async resetAllMouseKeys(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme();
        if("c"===this.freqLinkScheme&&"buildResetMouseKeysBuffer"in e&&"function"==typeof e.buildResetMouseKeysBuffer)return void await this.api.sendDeviceData(e.buildResetMouseKeysBuffer());
        const t=e.maxMouseKeys,n=[{
          index:0,keyValue:0,keyName:"leftButton",type:32,code1:1,code2:0,code3:0
        },{
          index:1,keyValue:0,keyName:"rightButton",type:32,code1:2,code2:0,code3:0
        },{
          index:2,keyValue:0,keyName:"middleButton",type:32,code1:4,code2:0,code3:0
        },{
          index:3,keyValue:0,keyName:"backward",type:32,code1:8,code2:0,code3:0
        },{
          index:4,keyValue:0,keyName:"forward",type:32,code1:16,code2:0,code3:0
        },{
          index:5,keyValue:0,keyName:"dpiSwitch",type:240,code1:1,code2:3,code3:0
        }].slice(0,t);
        await this.setMouseKeys(n)
      }async setMouseConfigData(e){
        await this.ensureFreqLinkScheme();
        const t=this.getCommScheme().encodeSetMouseConfigPayload(e);
        await this.api.sendDeviceData(t),this.lastMouseConfigInfo={
          ...e
        };
        const n=Math.max(0,Math.min(7,Math.max(1,Math.min(8,Number(e.dpi_count)||6))-1));
        this.lastWrittenDpiIndex=Math.max(0,Math.min(n,Number(e.dpi_index)||0)),this.lastConfigWriteAt=Date.now()
      }async setLightMode(e){
        await this.ensureFreqLinkScheme();
        const t=Math.max(0,Math.min(6,Math.trunc(Number(e)||0))),n=this.getCommScheme().buildSetLightModeBuffer(t);
        n.length?(await this.api.sendDeviceData(n),this.lastMouseConfigInfo&&(this.lastMouseConfigInfo={
          ...this.lastMouseConfigInfo,light_mode:t
        })):this.lastMouseConfigInfo&&(this.lastMouseConfigInfo={
          ...this.lastMouseConfigInfo,light_mode:t
        })
      }async setMacro(e,t=0){
        await this.ensureFreqLinkScheme();
        const n=new Array(64).fill(0);
        let a=0;
        const r=[];
        e.map((e,t)=>{
          const i=[];
          for(let t=0;
          t<e.actions.length;
          t++){
            const n=e.actions[t];
            if("1"==n.type){
              const e=E(n.webCode||"");
              i.push({
                code:e,action:n.action,delay:n.delay||0
              })
            }if("3"==n.type){
              let e=1;
              "0"==n.webCode?e=1:"1"==n.webCode?e=4:"2"==n.webCode?e=2:"3"==n.webCode?e=8:"4"==n.webCode&&(e=16),i.push({
                code:e,action:n.action,delay:n.delay||0
              })
            }if("2"==n.type){
              const e=i.length-1;
              e>=0&&(i[e]={
                ...i[e],delay:i[e].delay+(n?.delay||10)
              })
            }
          }if(r.push({
            type:e.type,list:i
          }),i.length){
            const e=w(a+68);
            n[2*t]=e[0],n[2*t+1]=e[1],a+=4*i.length
          }
        });
        const i=[2,0,130,0],o=w(a+68);
        r.forEach((e,t)=>{
          e.list.length||(n[2*t]=o[0],n[2*t+1]=o[1])
        });
        const s=new Array(a+i.length).fill(0);
        let c=0;
        r.map(e=>{
          e.list.map((t,n)=>{
            const a=w(t.delay||2),r=n==e.list.length-1?1:0,i="keydown"==t.action||"mousedown"==t.action?1:0,o=(t.code>=224?1:"mousedown"==t.action||"mouseup"==t.action?3:2)|i<<6|r<<7;
            s[c]=a[0],s[c+1]=a[1],s[c+2]=o,s[c+3]=t.code>=224?1<<(15&t.code):t.code,c+=4
          })
        });
        for(let e=0;
        e<i.length;
        e++)s[c+e]=i[e];
        const u=function(e){
          const t=[];
          for(let n=0;
          n<e.length;
          n+=56)t.push(e.slice(n,n+56));
          return t
        }([...n,0,0,128,0,...s]);
        for(let e=0;
        e<u.length;
        e++){
          const n=w(2048*t+56*e),a=[u[e].length,n[0],n[1],0,...u[e]],r=255&a.reduce((e,t)=>e+t);
          "c"===this.freqLinkScheme&&"buildMacroChunkCommand"in this.getCommScheme()?await this.api.sendDeviceData(y.buildMacroChunkCommand(r,a)):await this.api.sendDeviceData([85,13,0,r,...a])
        }"c"===this.freqLinkScheme?await this.api.sendDeviceData(y.buildMacroCommitCommand()):await this.api.sendDeviceData([85,16,165,34,0,0,0,5])
      }
    }var A=n(51901),T=n(53317),R=n(25802),P=n(40548);
    const L=new Map;
    let B=null;
    const O=new WeakMap;
    function V(){
      if("undefined"==typeof window)return null;
      try{
        return localStorage.getItem("mouseCurrentStableId")
      }catch{
        return null
      }
    }function H(e){
      if(e)return L.get(e)??null;
      const t=V();
      if(t){
        const e=L.get(t)??null;
        if(e)return B=t,e
      }if(B){
        const e=L.get(B)??null;
        if(e)return e
      }return null
    }function q(e){
      if(e)return L.delete(e),void(B===e&&(B=null));
      L.clear(),B=null
    }function $(e,t){
      return"a"===t||"c"===t?t:(0,R.N)({
        productName:e.productName,vendorId:e.vendorId,productId:e.productId
      })
    }async function G(e,t,n){
      const i=L.get(t);
      if(i)return B=t,(0,r.clearStateCache)(),await i.api.getHID().open(),i;
      const o=function(e,t){
        const n=function(e){
          return I(e)
        }(e),a=new K(n.address);
        return new F(a,{
          freqLinkHint:$(e,t?.freqLinkHint)
        })
      }(e,{
        freqLinkHint:n?.freqLinkHint
      });
      return L.set(t,o),B=t,function(e,t){
        e.onListeners.push({
          name:"statu",fb:n=>{
            const r=V();
            if(null!=r&&r!==t)return;
            const i=n;
            "number"==typeof i?.dpi&&Number.isFinite(i.dpi)&&(0,a.PO)({
              dpi:i.dpi,reportRate:"number"==typeof i.reportRate&&Number.isFinite(i.reportRate)?i.reportRate:0
            }),z(e,n)
          }
        })
      }(o,t),(0,r.clearStateCache)(),await o.api.getHID().open(),o
    }function U(e,t){
      const n=e.mouseCfg||{

      },a=Number(n.maxDpiStage)||6,r="a"===n.freqLinkScheme||"c"===n.freqLinkScheme?(0,b.D$)()?(0,b.d0)():Math.max(6,a):a,i=Math.max(0,r-1),o=Math.max(0,Math.min(i,Math.floor(t.dpi))),s=[125,250,500,1e3];
      let c=Number(n.reportRate)||1e3;
      return"number"==typeof t.reportRate&&Number.isFinite(t.reportRate)&&(c=s[Math.max(0,Math.min(3,Math.floor(t.reportRate)))]??c),{
        ...e,mouseCfg:{
          ...n,currentDpi:o,reportRate:c
        }
      }
    }async function W(e,t){
      const n=t;
      if("number"!=typeof n?.dpi||!Number.isFinite(n.dpi))return;
      const i={
        dpi:n.dpi,reportRate:n.reportRate
      },o=e=>{
        (0,a.syncMouseDeviceInfoToSubApp)(e),(0,r.markWrite)(),(0,r.clearStateCache)()
      };
      try{
        const e=(0,a.fQ)(),t=e?.mouseCfg?.dpis,n=Array.isArray(t)&&t.length>0;
        if(e?.mouseCfg&&(n||(0,r.AM)()))return void o(U(e,i))
      }catch{

      }try{
        const t=await Z(e);
        if((0,r.AM)()){
          const e=(0,a.fQ)();
          if(e?.mouseCfg)return void o(U(e,i))
        }o(U(t,i))
      }catch(e){
        console.warn("[freq] DPI/回报率状态通知同步失败",e)
      }
    }function z(e,t){
      const n=O.get(e)??{
        running:!1,pending:null
      };
      n.pending=t,n.running?O.set(e,n):(n.running=!0,O.set(e,n),(async()=>{
        try{
          for(;
          null!=n.pending;
          ){
            const t=n.pending;
            n.pending=null,await W(e,t)
          }
        }finally{
          n.running=!1,null!=n.pending&&z(e,n.pending)
        }
      })())
    }async function Z(e){
      const t=await e.getMouseConfigInfo(),n=(await e.getMouseKeys()??[]).map(e=>({
        value:(0,A.Q2)(e)
      })),a=(0,b.m)(t.dpi_count||6),r=Math.max(0,Math.min(a-1,t.dpi_index??0)),i=[t.dpi1_value,t.dpi2_value,t.dpi3_value,t.dpi4_value,t.dpi5_value,t.dpi6_value].slice(0,a).map((e,t)=>({
        value:e,xValue:e,yValue:e,color:(0,T.Gj)(t)
      })),o=[125,250,500,1e3][t.report_rate??3]??1e3,c=!!(1&t.sensor_flag),u=Number(t.sleep_light),l=Number.isFinite(u)?Math.max(0,Math.min(100,u)):10;
      let d="";
      try{
        const t=e;
        d="function"==typeof t.getConnectMode?await t.getConnectMode():""
      }catch{
        d=""
      }const f=String(d||"").toLowerCase(),m="wired"===f||f.includes("wired")||f.includes("有线连接"),g=m?o>=8e3?3:2:o>=8e3?5:o>=4e3?1:o>=2e3?4:0;
      let h,p;
      if("c"!==e.freqLinkScheme)try{
        const t=await e.getBatteryInfo();
        if(t){
          const e=Number(t.battery_value);
          Number.isFinite(e)&&(h=e,p=Boolean(t.charge_flag))
        }
      }catch{

      }const y=(0,P.NzF)().mouse.find(t=>t.vendorId===e.vendorId&&t.productId===e.productId),v=!0===y?.reportRateSwitchable;
      return{
        uuid:`${e.vendorId}-${e.productId}-${e.productName}`,deviceOpen:!0,connectState:2,online:!0,profile:0,productName:e.productName,workMode:m?"0":"2",type:g,isWired:m,version:{
          device:(await e.getVersionInfo()).version,dongle:(await e.getDongleVersion()).version
        },...null!=h?{
          battery:{
            level:Math.max(0,Math.min(100,h)),charging:!!p
          },power:{
            level:Math.max(0,Math.min(100,h)),charging:!!p
          }
        }:{

        },mouseCfg:{
          freqLinkScheme:e.freqLinkScheme,keys:n,keysCount:n.length||6,maxDpiStage:a,currentDpi:r,dpis:i,reportRate:o,maxReportRateHz:1e3,reportRateSwitchable:v,sleepTime:l,freqSleepLight:l,freqScrollFlag:t.scroll_flag??0,...(0,T.yT)()?{
            freqWakeupFlag:(0,s.sc)(t.wakeup_flag??0)
          }:{

          },...(0,T.I3)()?{
            freqMoveLightFlag:(0,s.Sv)(t.move_light_flag??0)
          }:{

          },freqLightMode:255&Number(t.light_mode),sensor:{
            lod:t.lod_value??1,sensorMode:t.sensor_flag??0,motionSync:0,angle:c,ripple:0,angleTune:0
          },lightEffect:{
            mode:255&Number(t.light_mode),brightness:0,speed:0,color:"rgb(0,0,0)",state:!1,movingOffState:!1
          }
        },info:{
          cid:0,mid:0,type:g
        }
      }
    }async function X(e){
      for(let t=0;
      t<6;
      t++){
        const n=H(e);
        if(n)try{
          await n.api.getHID().open()
        }catch{

        }const a=H(e);
        if(a)try{
          const e=await Z(a);
          if("number"==typeof e?.type&&Number.isFinite(e.type))return e
        }catch{

        }t<5&&await new Promise(e=>setTimeout(e,t<2?200:350))
      }return null
    }const j={
      getDevices:async()=>{
        const e=Array.from(L.keys());
        return e.length?{
          ...(0,a.mI)("获取设备成功"),data:[...e.map(e=>({
            stableId:e
          }))]
        }:{
          ...(0,a.bK)("未连接富芮坤设备"),data:[]
        }
      },init:async e=>{
        try{
          return await a.HW.init("freq"),{
            ...(0,a.mI)("初始化成功"),data:null
          }
        }catch{
          return{
            ...(0,a.bK)("初始化失败"),data:null
          }
        }
      },getDevicesInfo:async()=>{
        const e=H();
        if(!e)return{
          ...(0,a.bK)("未连接富芮坤设备"),data:null
        };
        try{
          const t=await Z(e);
          return{
            ...(0,a.mI)("获取设备信息成功"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取设备信息失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getReportRate:async()=>{
        const e=H();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=[125,250,500,1e3][(await e.getMouseConfigInfo()).report_rate??3];
          return{
            ...(0,a.mI)("ok"),data:t
          }
        }catch{
          return{
            ...(0,a.bK)("获取回报率失败"),data:null
          }
        }
      },setReportRate:async e=>{
        const t=H();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.value);
        if(!Number.isFinite(n))return{
          ...(0,a.bK)("缺少有效回报率(Hz)"),data:null
        };
        const r=[125,250,500,1e3];
        let i=3,o=1/0;
        for(let e=0;
        e<r.length;
        e++){
          const t=Math.abs(r[e]-n);
          t<o&&(o=t,i=e)
        }try{
          const e=await t.getMouseConfigInfo();
          return e.report_rate=i,await t.setMouseConfigData(e),{
            ...(0,a.mI)("设置回报率成功"),data:r[i]
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置回报率失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getState:async(e,t)=>{
        const n=t?.mouseCfg||{

        };
        return{
          code:200,message:"success",data:{
            ...t,profile:0,mouseCfg:{
              ...n,keys:e,keysCount:e.length||Number(n.keysCount)||(Array.isArray(n.keys)?n.keys.length:0)
            }
          }
        }
      },closeDevice:async()=>{
        try{
          q(localStorage.getItem("mouseCurrentStableId")??void 0)
        }catch{
          q()
        }return{
          ...(0,a.mI)("已关闭"),data:null
        }
      }
    }
  },61793:(e,t,n)=>{
    n.r(t),n.d(t,{
      FREQ_BOARD_BLOB_SIZE:()=>m,FREQ_BOARD_MAGIC_A:()=>l,FREQ_BOARD_MAGIC_B:()=>d,FREQ_BOARD_SNAPSHOT_FORMAT:()=>g,FREQ_BOARD_VERSION:()=>f,FREQ_MAX_CLOUD_CONFIGS:()=>p,FREQ_MAX_CUSTOM_CONFIGS:()=>h,freqApplyBoardBlob:()=>O,freqGetBoardBlob:()=>P,isFreqBoardSnapshot:()=>T,readFullBoardSnapshot:()=>L,resolveFreqBoardPayload:()=>R,writeFullBoardSnapshot:()=>B
    });
    var a=n(87448),r=n(10994),i=n(14826),o=n(53317),s=n(56987),c=n(94777),u=n(26509);
    const l=70,d=82,f=1,m=256,g="freq-board-v1",h=20,p=20,y=0,v=2,b=3,w=4,S=28,_=29,D=30,I=32,M=44,C=45,x=46,k=47,N=48,K=49,E=50,F=51;
    function A(e){
      return"c"===e?.freqLinkScheme?5:6
    }function T(e){
      return"object"==typeof e&&null!==e&&e.format===g&&Array.isArray(e.blob)&&e.blob.length>0
    }function R(e,t="a"){
      return T(e)?e:(n=e,!Array.isArray(n)||n.length<F+1||n[y]!==l||n[y+1]!==d?null:{
        format:g,linkScheme:t,blob:[...e],macros:[],dpiColors:(0,o.gr)()
      });
      var n
    }async function P(){
      return(await L()).blob
    }async function L(){
      const e=(0,r.getFreqDeviceComm)();
      if(!e)throw new Error("未连接设备");
      await e.ensureFreqLinkScheme();
      const t=e.freqLinkScheme,n=A(e),a=await e.getMouseKeys(),i=function(e,t,n){
        const a=new Array(m).fill(0);
        a[y]=l,a[y+1]=d,a[v]=f,a[b]=n;
        let r=w;
        for(let t=0;
        t<n;
        t++){
          const n=e[t];
          a[r++]=255&Number(n?.type??0),a[r++]=255&Number(n?.code1??0),a[r++]=255&Number(n?.code2??0),a[r++]=255&Number(n?.code3??0)
        }return function(e,t){
          t[S]=255&Number(e.report_rate),t[_]=255&Number(e.dpi_index),t[D]=255&Number(e.dpi_count);
          const n=[e.dpi1_value,e.dpi2_value,e.dpi3_value,e.dpi4_value,e.dpi5_value,e.dpi6_value];
          let a=I;
          for(const e of n){
            const n=Math.max(0,Math.min(65535,Number(e)||0));
            t[a++]=255&n,t[a++]=n>>8&255
          }t[M]=255&Number(e.scroll_flag),t[C]=255&Number(e.lod_value),t[x]=255&Number(e.sensor_flag),t[k]=Math.max(0,Math.min(100,Number(e.sleep_light)||0)),t[N]=(0,s.sc)(e.wakeup_flag??0)<<4|15&Number(e.move_light_flag??0),t[K]=255&Number(e.highspeed_mode),t[E]=255&Number(e.light_mode),t[F]=255&Number(e.key_respond)
        }(t,a),a
      }((0,c.KX)(a,e),await e.getMouseConfigInfo(),n),h=(p=await(0,u.rK)(),Array.isArray(p)?p.map((e,t)=>{
        const n=e;
        return{
          name:"string"==typeof n?.name?n.name:`M${t}`,macroMode:Number(n?.macroMode??1)||1,actions:Array.isArray(n?.actions)?[...n.actions]:[]
        }
      }):[]);
      var p;
      return{
        format:g,linkScheme:t,blob:i,macros:h,dpiColors:(0,o.gr)()
      }
    }async function B(e){
      const t=(0,r.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      if(await t.ensureFreqLinkScheme(),e.linkScheme&&e.linkScheme!==t.freqLinkScheme)throw new Error(`板载方案不匹配：快照为 ${e.linkScheme.toUpperCase()}，当前设备为 ${t.freqLinkScheme.toUpperCase()}`);
      const n=e.blob instanceof Uint8Array?Array.from(e.blob):[...e.blob];
      if(n.length<F+1)throw new Error("板载数据长度不足");
      if(n[y]!==l||n[y+1]!==d)throw new Error("非富芮坤板载数据");
      if(n[v]!==f)throw new Error(`不支持的板载版本: ${n[v]}`);
      await async function(e,t){
        const n=Math.max(1,Math.min(6,255&e[b])),a=(0,c.KX)(await t.getMouseKeys(),t);
        for(let t=0;
        t<n;
        t++){
          const n=w+4*t;
          a[t]={
            ...a[t],type:255&e[n],code1:255&e[n+1],code2:255&e[n+2],code3:255&e[n+3]
          }
        }await t.setMouseKeys(a.slice(0,A(t)));
        const r=await t.getMouseConfigInfo();
        r.report_rate=Math.max(0,Math.min(3,255&e[S])),r.dpi_count=Math.max(1,Math.min(8,255&e[D])),r.dpi_flag=r.dpi_count;
        const o=Math.max(0,r.dpi_count-1);
        r.dpi_index=Math.max(0,Math.min(o,255&e[_]));
        const u=["dpi1_value","dpi2_value","dpi3_value","dpi4_value","dpi5_value","dpi6_value"];
        let l=I;
        for(let n=0;
        n<6;
        n++){
          const a=255&e[l]|(255&e[l+1])<<8;
          l+=2,r[u[n]]=t.validateDpiValue(a)
        }return r.scroll_flag=255&e[M],r.lod_value=255&e[C],r.sensor_flag=255&e[x],r.sleep_light=Math.max(0,Math.min(100,255&e[k])),r.wakeup_flag=(0,s.sc)(e[N]>>4&15),r.move_light_flag=15&e[N],r.highspeed_mode=255&e[K],r.light_mode=255&e[E],r.key_respond=255&e[F],await(0,i.Np)(t,r,{
          stageIndex:r.dpi_index,applyCurrentStage:!0
        }),"a"===t.freqLinkScheme&&"function"==typeof t.setLightMode&&await t.setLightMode(r.light_mode),r
      }(n,t),Array.isArray(e.macros)&&await(0,u.sM)(e.macros),(0,a.clearStateCache)(),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))
    }async function O(e){
      const t=(0,r.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      await t.ensureFreqLinkScheme();
      const n=R(e instanceof Uint8Array?Array.from(e):[...e],t.freqLinkScheme);
      if(!n)throw new Error("板载数据无效");
      await B(n)
    }
  },14826:(e,t,n)=>{
    n.d(t,{
      LG:()=>d,Np:()=>m,ZP:()=>g
    });
    var a=n(46133),r=n(10994),i=n(68174),o=n(53317);
    const s=["dpi1_value","dpi2_value","dpi3_value","dpi4_value","dpi5_value","dpi6_value"];
    function c(e){
      return(0,i.m)(e.dpi_count||6)
    }function u(e,t){
      if((0,i.D$)()){
        const t=(0,i.d0)();
        return e.dpi_count=t,void(e.dpi_flag=t)
      }Number.isFinite(Number(t))&&(e.dpi_count=Math.max(1,Math.min(8,Number(t))),e.dpi_flag=e.dpi_count)
    }function l(e){
      try{
        const t=(0,a.tV)();
        if(!t)return;
        const n=c(e),r=[1,2,3,4,5,6].slice(0,n).map((t,n)=>{
          const a=s[n],r=e[a]??800;
          return{
            value:r,xValue:r,yValue:r,color:(0,o.Gj)(n)
          }
        });
        (0,a.syncMouseDeviceInfoToSubApp)({
          ...t,mouseCfg:{
            ...t.mouseCfg,dpis:r,maxDpiStage:n,currentDpi:Math.max(0,Math.min(n-1,Number(e.dpi_index)||0))
          }
        })
      }catch{

      }
    }function d(e){
      l(e)
    }async function f(e){
      e<=0||await new Promise(t=>setTimeout(t,e))
    }async function m(e,t,n){
      if(!e)return;
      if(await e.setMouseConfigData(t),!n.applyCurrentStage||"c"!==e.freqLinkScheme)return;
      const a=c(t),r=Math.max(0,Math.min(a-1,n.stageIndex));
      if(a<=1)return;
      const i=r>0?r-1:r+1;
      if(i<0||i>=a||i===r)return;
      const o="wireless"===await e.getConnectMode()?120:40;
      await f(o),t.dpi_index=i,await e.setMouseConfigData(t),await f(o),t.dpi_index=r,await e.setMouseConfigData(t)
    }const g={
      getDPI:async()=>{
        const e=(0,r.getFreqDeviceComm)();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=await e.getMouseConfigInfo(),n=c(t),r=Math.max(0,Math.min(n-1,t.dpi_index??0)),i=[t.dpi1_value,t.dpi2_value,t.dpi3_value,t.dpi4_value,t.dpi5_value,t.dpi6_value].slice(0,n).map(e=>({
            dpi:e,value:e,dpiX:e,dpiY:e
          }));
          return{
            ...(0,a.mI)("ok"),data:{
              currentDpi:r,maxDpiStage:n,maxGear:n,list:i,dpis:i
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setDPI:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const n=await t.getMouseConfigInfo(),r=Number(e?.gear),i=e?.dpiValue??e?.value;
          if(!Number.isFinite(r)||r<1)return{
            ...(0,a.bK)("缺少有效 gear"),data:null
          };
          if(!Number.isFinite(Number(i)))return{
            ...(0,a.bK)("缺少 dpiValue"),data:null
          };
          const o=r-1,d=c(n);
          if(o>=d)return{
            ...(0,a.bK)("档位越界"),data:null
          };
          const f=Math.max(0,Math.min(d-1,Number(n.dpi_index)||0)),g=t.validateDpiValue(Number(i));
          n[s[o]]=g,u(n,e?.maxGear);
          const h=!0===e?.applyNow||o===f;
          return h&&(n.dpi_index=Math.max(0,Math.min(c(n)-1,o))),await m(t,n,{
            stageIndex:o,applyCurrentStage:h
          }),l(n),{
            ...(0,a.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setAnotherDPI:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const n=await t.getMouseConfigInfo(),r=Number(e?.gear),i=Number(e?.dpiXValue),o=Number.isFinite(Number(e?.dpiYValue))?Number(e?.dpiYValue):i;
          if(!Number.isFinite(r)||r<1)return{
            ...(0,a.bK)("缺少有效 gear"),data:null
          };
          if(!Number.isFinite(i))return{
            ...(0,a.bK)("缺少 dpiXValue"),data:null
          };
          const u=r-1,d=c(n);
          if(u>=d)return{
            ...(0,a.bK)("档位越界"),data:null
          };
          const f=Math.max(0,Math.min(d-1,Number(n.dpi_index)||0)),g=t.validateDpiValue(Math.max(i,o));
          n[s[u]]=g;
          const h=u===f;
          return h&&(n.dpi_index=u),await m(t,n,{
            stageIndex:u,applyCurrentStage:h
          }),l(n),{
            ...(0,a.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setAnotherDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setCurrentDpiStage:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const n=await t.getMouseConfigInfo();
          u(n);
          const a=c(n);
          return n.dpi_index=Math.max(0,Math.min(a-1,Number(e.index))),await t.setMouseConfigData(n),l(n),{
            code:200,message:"设置当前 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      },setMaxDpiStage:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const n=await t.getMouseConfigInfo();
          return u(n,(0,i.D$)()?(0,i.d0)():Number(e.value)),n.dpi_index>=n.dpi_count&&(n.dpi_index=n.dpi_count-1),await t.setMouseConfigData(n),{
            code:200,message:"设置最大 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      }
    }
  },53317:(e,t,n)=>{
    n.d(t,{
      Gj:()=>l,I3:()=>c,gr:()=>u,yT:()=>s
    });
    var a=n(68174);
    const r=[{
      r:255,g:0,b:0
    },{
      r:0,g:255,b:0
    },{
      r:0,g:0,b:255
    },{
      r:255,g:0,b:255
    },{
      r:255,g:255,b:0
    },{
      r:0,g:255,b:255
    }],i={
      s9se:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      },{
        r:0,g:255,b:255
      }],x23:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23max:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23se:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23se2:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23pro2:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23carbon:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23carbon2:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],x23lcarbon:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a6:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a6pro:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a6max:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a7se:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a7:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],a7pro:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],e7:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:128,g:0,b:128
      }],e7pro:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }],e9:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      },{
        r:0,g:255,b:255
      }],e9carbon:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }],e9procarbon:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }],e11:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }],e11pro:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:0,g:255,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }],s7:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],s7plus:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],s2:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],s7sea:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],s7se:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],g5:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:0,g:255,b:255
      }],g2sea:[{
        r:255,g:0,b:0
      },{
        r:0,g:255,b:0
      },{
        r:0,g:0,b:255
      },{
        r:255,g:255,b:0
      },{
        r:255,g:0,b:255
      }]
    };
    function o(e){
      const t=(0,a.II)(e);
      return t&&i[t]?i[t]:r
    }function s(e){
      const t=(0,a.II)(e);
      return"g2sea"===t||"s7plus"===t
    }function c(e){
      const t=(0,a.II)(e);
      return"g2sea"===t||"s7plus"===t
    }function u(e){
      return o(e)
    }function l(e,t){
      const n=o(t);
      return n[e%n.length]
    }
  },25802:(e,t,n)=>{
    n.d(t,{
      N:()=>i
    });
    var a=n(40548);
    function r(e){
      return"c"===e?.freqLinkHint?"c":"a"
    }function i(e){
      const t=String(e.productName??"").trim().toLowerCase(),n=e.vendorId,i=e.productId;
      if(!t||"number"!=typeof n||"number"!=typeof i)return"a";
      const o=(0,a.NzF)().mouse.filter(e=>"freq"===e?.solutionRovider&&e.vendorId===n&&e.productId===i&&String(e.productName??"").trim().toLowerCase()===t);
      if(0===o.length)return"a";
      if(1===o.length)return r(o[0]);
      const s=String(e.deviceId??"").trim().toLowerCase();
      if(s){
        const e=o.find(e=>String(e.deviceId??"").trim().toLowerCase()===s);
        if(e)return r(e)
      }const c=new Set(o.map(e=>r(e)));
      return 1===c.size&&c.has("c")?"c":"a"
    }
  },56987:(e,t,n)=>{
    n.d(t,{
      Hf:()=>l,Sv:()=>c,YV:()=>i,iP:()=>r,nj:()=>o,qB:()=>u,sc:()=>s
    });
    var a=n(68174);
    const r=([e,t])=>t<<8|e,i=e=>255&e,o=e=>e>>8;
    function s(e){
      return 15&Number(e)?1:0
    }function c(e){
      return 15&Number(e)?1:0
    }function u(){
      let e;
      try{
        const t=window,n=t.mouseStoreApi?.getState?.()?.deviceInfo?.mouseCfg?.freqLinkScheme;
        "a"!==n&&"c"!==n||(e=n)
      }catch{

      }const t=(0,a.d0)(void 0,e),n=(0,a.S)(Number.MAX_SAFE_INTEGER,void 0,e),r=e=>n[e]??n[n.length-1]??800;
      return{
        light_mode:0,report_rate:3,dpi_index:Math.min(2,t-1),dpi_flag:t,dpi_count:t,dpi1_value:r(0),dpi2_value:r(1),dpi3_value:r(2),dpi4_value:r(3),dpi5_value:r(4),dpi6_value:r(5),scroll_flag:0,lod_value:1,sensor_flag:0,key_respond:8,sleep_light:10,highspeed_mode:0,wakeup_flag:0,move_light_flag:1
      }
    }function l(e,t,n,a,i){
      const o=n=>255&(e[n+t]??0),c=n;
      if(0===o(c+4)&&0===o(c+5)&&0===o(c+6)||255===o(c+4)&&255===o(c+5)&&255===o(c+6))return u();
      const l=o(c+2),d=o(c+3),f=l>=1&&l<=8?l:Math.max(1,Math.min(8,i??6));
      let m=0;
      d>=1&&d<=f?m=d-1:d>=0&&d<f&&(m=d),m=Math.max(0,Math.min(f-1,m));
      const g=o(c+4),h=o(c+5),p=o(c+6),y=o(c+7),v=o(c+8),b=o(c+9),w=o(c+10),S=o(c+11),_=o(c+12),D=o(c+13),I=o(c+14),M=o(c+15),C=o(c+45),x=C>>4&15,k=15&C;
      return{
        light_mode:o(c),report_rate:o(c+1)-1,dpi_index:m,dpi_flag:f,dpi_count:f,dpi1_value:a(r([g,h])),dpi2_value:a(r([p,y])),dpi3_value:a(r([v,b])),dpi4_value:a(r([w,S])),dpi5_value:a(r([_,D])),dpi6_value:a(r([I,M])),scroll_flag:o(c+39),lod_value:o(c+40),sensor_flag:o(c+41),key_respond:o(c+42),sleep_light:o(c+43),highspeed_mode:o(c+44),wakeup_flag:s(x),move_light_flag:k>8?1:k
      }
    }
  },94777:(e,t,n)=>{
    n.d(t,{
      DF:()=>f,JI:()=>l,KX:()=>d,ZP:()=>m
    });
    var a=n(46133),r=n(79538),i=n(10994),o=n(51901);
    const s=112,c=[{
      index:0,keyValue:0,keyName:"",lang:"",type:32,code1:1,code2:0,code3:0
    },{
      index:1,keyValue:1,keyName:"",lang:"",type:32,code1:2,code2:0,code3:0
    },{
      index:2,keyValue:2,keyName:"",lang:"",type:32,code1:4,code2:0,code3:0
    },{
      index:3,keyValue:3,keyName:"",lang:"",type:32,code1:8,code2:0,code3:0
    },{
      index:4,keyValue:4,keyName:"",lang:"",type:32,code1:16,code2:0,code3:0
    },{
      index:5,keyValue:5,keyName:"",lang:"",type:240,code1:1,code2:3,code3:0
    }];
    function u(e){
      return"c"===e?.freqLinkScheme?5:6
    }function l(e){
      return d(void 0,e??(0,i.getFreqDeviceComm)()).map(e=>(0,o.Q2)(e))
    }function d(e,t){
      const n=u(t),a=e?.length?e.slice(0,n):[],r=[];
      for(let e=0;
      e<n;
      e++)r.push({
        ...c[e],...a[e],index:e,keyValue:e
      });
      return r
    }async function f(e){
      const t=(0,i.getFreqDeviceComm)();
      if(!t)return!1;
      const n=d(await t.getMouseKeys(),t);
      let a=!1;
      for(let t=0;
      t<n.length;
      t++){
        if((255&Number(n[t].type))!==s)continue;
        const r=255&Number(n[t].code1),i=e[r]?.actions;
        Array.isArray(i)&&i.length>0||(n[t]={
          ...c[t],index:t,keyValue:t
        },a=!0)
      }return a&&await t.setMouseKeys(n),a
    }const m={
      getKeyConfig:async()=>{
        const e=(0,i.getFreqDeviceComm)();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=d(await e.getMouseKeys(),e).map(e=>({
            value:(0,o.Q2)(e)
          }));
          return{
            ...(0,a.mI)("ok"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getKeyConfig 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setKeyFunction:async e=>{
        const t=(0,i.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index),r=u(t)-1;
        if(!Number.isFinite(n)||n<0||n>r)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const r=d(await t.getMouseKeys(),t);
          return r[n]=(0,o.w9)(r[n],e.keyFunction),await t.setMouseKeys(r),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setKeyFunction 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setMultimedia:async e=>{
        const t=(0,i.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index),r=u(t)-1;
        if(!Number.isFinite(n)||n<0||n>r)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const r=d(await t.getMouseKeys(),t);
          return r[n]=(0,o.w9)(r[n],{
            type:1005,param:"number"==typeof e.multimedia?e.multimedia:(0,o.fW)(e.multimedia)
          }),await t.setMouseKeys(r),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMultimedia 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setShortcutKey:async e=>{
        const t=(0,i.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index),o=u(t)-1;
        if(!Number.isFinite(n)||n<0||n>o)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const i=Array.isArray(e.shortCut)?e.shortCut:[];
          if(0===i.length)return{
            ...(0,a.bK)("shortCut 无效"),data:null
          };
          const o=i.every(e=>"number"==typeof e?Number.isFinite(e):"string"==typeof e&&""!==e.trim()&&Number.isFinite(Number(e))),s=d(await t.getMouseKeys(),t);
          if(o){
            const e=Number(i[0]),t=Number(i[1]),a=Number(i[2]);
            s[n]={
              ...s[n],type:16,code1:Number.isFinite(e)?e:0,code2:Number.isFinite(t)?t:0,code3:Number.isFinite(a)?a:0
            }
          }else{
            const e=i.map(e=>String(e)),t=e.reduce((e,t)=>"LCtrl"===t?1|e:"LShift"===t?2|e:"LAlt"===t?4|e:"LWin"===t?8|e:e,0),o=e.filter(e=>"LCtrl"!==e&&"LShift"!==e&&"LAlt"!==e&&"LWin"!==e),c=String(o[0]??""),u={
              Delete:"Del",PgUp:"PageUp",PgDn:"PageDn"
            }[c]??c;
            if(!u)return{
              ...(0,a.bK)("快捷键主键缺失"),data:null
            };
            const l=r.Z.textToHID(u);
            if(!l||"number"!=typeof l.value)return{
              ...(0,a.bK)("无法识别快捷键"),data:null
            };
            const d=0!==t,f=d?l.value:0,m=d?0:l.value;
            s[n]={
              ...s[n],type:16,code1:t,code2:f,code3:m
            }
          }return await t.setMouseKeys(s),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setShortcutKey 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      }
    }
  },51901:(e,t,n)=>{
    n.d(t,{
      xd:()=>b,Q2:()=>p,fW:()=>h,w9:()=>y
    });
    var a=n(46133),r=n(61029);
    const i=32,o=33,s=48,c=16,u=240,l=112;
    function d(e){
      const t=255&e;
      return`0x${({1:256,2:512,4:1024,8:2048,16:4096}[t]??t<<8).toString(16).padStart(4,"0")}`
    }const f=32,m=48,g={
      256:1,512:2,1024:4,2048:8,4096:16
    };
    function h(e){
      if(null==e)return 0;
      if("number"==typeof e&&Number.isFinite(e))return e>>>0;
      const t=String(e).trim();
      if(/^0x/i.test(t))return parseInt(t,16)>>>0;
      const n=parseInt(t,10);
      return Number.isFinite(n)?n>>>0:0
    }function p(e){
      const t=255&Number(e.type),n=255&Number(e.code1),r=255&Number(e.code2),f=255&Number(e.code3);
      return t===a.H2.FireKey?[a.H2.FireKey,n,r]:t===i||32===t?0===n?[a.H2.Disable,"0x0000"]:["0x01",d(n)]:function(e){
        const t=255&e;
        return t===o||t===s
      }(t)?function(e,t,n){
        return["1005",`0x${(255&e|(255&t)<<8|(255&n)<<16).toString(16).padStart(4,"0")}`]
      }(n,r,f):t===u?["0x02",`0x${({1:512,2:768,3:256}[r]??256).toString(16).padStart(4,"0")}`]:t===a.H2.ShortcutKey||t===c||16===t?[a.H2.ShortcutKey,n,r,f]:t===l?[a.H2.Macro,n,r,f]:["freq",t,n,r,f]
    }function y(e,t){
      const n=Number(t.type);
      if(n===a.H2.DPISwitch){
        const n={
          512:1,768:2,256:3
        }[h(t.param)];
        if(null!=n)return{
          ...e,type:u,code1:1,code2:n,code3:0
        }
      }if(1005===n){
        const n=h(t.param),a=255&n,r=n>>8&255,i=n>>16&255,s=56===a?o:m;
        return{
          ...e,type:s,code1:a,code2:r,code3:i
        }
      }if(n===a.H2.ShortcutKey&&Array.isArray(t.param)){
        const n=t.param;
        return{
          ...e,type:c,code1:255&Number(n[0]??0),code2:255&Number(n[1]??0),code3:255&Number(n[2]??0)
        }
      }if(n===a.H2.FireKey){
        if(Array.isArray(t.param)&&t.param.length>=2)return{
          ...e,type:a.H2.FireKey,code1:255&Number(t.param[0]??0),code2:255&Number(t.param[1]??0),code3:255&Number(t.param[2]??0)
        };
        const n=h(t.param);
        return{
          ...e,type:a.H2.FireKey,code1:n>>8&255,code2:255&n,code3:0
        }
      }if(n===a.H2.MouseKey){
        const n=h(t.param),a=g[n];
        if(null!=a)return{
          ...e,type:f,code1:a,code2:0,code3:0
        }
      }if(n===a.H2.Macro&&Array.isArray(t.param)&&t.param.length>=2){
        const n=(0,r.qw)(t.param.length>=3?t.param[2]:t.param[1]);
        return{
          ...e,type:l,code1:255&Number(t.param[0]),code2:0,code3:255&n
        }
      }if(n===a.H2.Disable)return{
        ...e,type:f,code1:0,code2:0,code3:0
      };
      let i=0,s=0,d=0;
      return Array.isArray(t.param)?(i=Number(t.param[0]??0),s=Number(t.param[1]??0),d=Number(t.param[2]??0)):null!=t.param&&"object"!=typeof t.param&&(i=h(t.param)),{
        ...e,type:n,code1:i,code2:s,code3:d
      }
    }const v={
      index:0,keyValue:0,keyName:"",lang:"",type:0,code1:0,code2:0,code3:0
    };
    function b(e){
      return p(y(v,e))
    }
  },26509:(e,t,n)=>{
    n.d(t,{
      ZP:()=>w,rK:()=>v,sM:()=>b
    });
    var a=n(46133),r=n(10994),i=n(61029),o=n(79538),s=n(94777);
    function c(e){
      return Promise.resolve({
        code:501,message:`${e} 暂未实现（富芮坤）`,data:null
      })
    }const u={
      1:"0",2:"2",3:"1",4:"4",5:"3"
    },l={
      224:"ControlLeft",225:"ShiftLeft",226:"AltLeft",227:"MetaLeft",228:"ControlRight",229:"ShiftRight",230:"AltRight",231:"MetaRight"
    };
    function d(e){
      const t=Math.trunc(e);
      if(l[t])return l[t];
      return o.Z.hidUsageToEventCode(t)||void 0
    }function f(e){
      let t=[];
      const n=e?.actions??[];
      for(let e=0;
      e<n.length;
      e++){
        const a=n[e];
        if("mouse"===a.type){
          const n=u[Number(a.value)]??String(Number(a.value)-1);
          t.push({
            id:e,type:"3",action:0===a.status?"mousedown":"mouseup",webCode:n,delay:a.delay??0
          });
          continue
        }const r=d(Number(a.value));
        r&&t.push({
          id:e,type:"1",action:0===a.status?"keydown":"keyup",webCode:r,delay:a.delay??0
        })
      }const a=e,r=(0,i.qw)(a.listType??a.type);
      return 0===r&&(t=function(e,t){
        const n=Math.max(1,Math.min(255,Math.trunc(t)||1));
        if(n<=1||0===e.length)return e;
        const a=[];
        let r=0;
        for(let t=0;
        t<n;
        t++)for(const t of e)a.push({
          ...t,id:r++
        });
        return a
      }(t,(0,i.u8)(a))),{
        name:e?.name??"macro",type:r,actions:t
      }
    }function m(){
      try{
        const e=window,t=e?.mouseStoreApi?.getState?.()?.deviceInfo?.mouseCfg?.macros;
        return Array.isArray(t)?t:[]
      }catch{
        return[]
      }
    }function g(e){
      try{
        const t=window,n=t?.mouseStoreApi,a=n?.getState?.()?.deviceInfo;
        if(!n||!a)return;
        const r=a.mouseCfg||{

        };
        n.getState().setDeviceInfo({
          ...a,mouseCfg:{
            ...r,macros:e
          }
        })
      }catch{

      }
    }function h(e,t){
      const n=[];
      for(let a=0;
      a<t;
      a++){
        const t=e?.[a];
        t&&"object"==typeof t?n.push(t):n.push({
          name:`M${a}`,macroMode:1,actions:[]
        })
      }return n
    }let p=null;
    const y=32;
    async function v(){
      const e=m();
      return e.length>0?h(e,y):h(p?.length?p:[],y)
    }async function b(e){
      const t=(0,r.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      const n=h(e,y);
      p=n,g(n);
      const a=n.map(e=>f(e));
      await t.setMacro(a,0),await(0,s.DF)(a)
    }const w={
      getMacroList:async()=>{
        try{
          const e=window.mouseStoreApi,t=e?.getState?.()?.deviceInfo?.mouseCfg?.macros;
          return Array.isArray(t)?{
            ...(0,a.mI)("ok"),data:t
          }:{
            ...(0,a.mI)("ok"),data:[]
          }
        }catch{
          return{
            ...(0,a.bK)("getMacroList 失败"),data:null
          }
        }
      },setMacro:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number.isFinite(Number(e?.macroIdx))?Number(e.macroIdx):Number(e?.index);
        if(!Number.isFinite(n)||n<0)return{
          ...(0,a.bK)("macroIdx 无效"),data:null
        };
        try{
          const r=32,i=m(),o=i.length>0?h(i,r):h(p||[],r);
          o[n]=e.macro,p=o,g(o);
          const c=o.map(e=>f(e));
          return await t.setMacro(c,0),await(0,s.DF)(c),{
            ...(0,a.mI)("success"),data:{
              macroIdx:n,provider:"freq"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMacro 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },deleteMacro:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index);
        if(!Number.isFinite(n)||n<0)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const e=32,r=m(),i=r.length>0?h(r,e):h(p||[],e);
          i[n]={
            name:`M${n}`,macroMode:1,actions:[]
          },p=i,g(i);
          const o=i.map(e=>f(e));
          return await t.setMacro(o,0),await(0,s.DF)(o),{
            ...(0,a.mI)("success"),data:{
              index:n,provider:"freq"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"deleteMacro 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },startRecordMacro:()=>c("startRecordMacro"),stopRecordMacro:()=>c("stopRecordMacro")
    }
  },61029:(e,t,n)=>{
    function a(e){
      const t=Number(e);
      return 0===t||2===t||3===t||4===t?t:0
    }function r(e){
      return 0!==a(e.listType??e.type)?1:Math.max(1,Math.min(255,Number(e.cycle??e.macroMode)||1))
    }n.d(t,{
      qw:()=>a,u8:()=>r
    })
  },66221:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>o
    });
    var a=n(46133),r=n(87448),i=n(8099);
    const o=new class{
      constructor(){
        this.currentDeviceId=null,this._legacyDeviceInfo=this._createDefaultDeviceInfo()
      }_createDefaultDeviceInfo(){
        return{
          deviceOpen:!1,connectState:0,online:!1,sleeping:!1,addr:[],info:{
            cid:1,mid:1,type:1
          },pairCID:0,type:"mouse",isWired:!1,maxReportRate:1e3,battery:{
            level:100,charging:!1,voltage:3728
          },batteryOptimizeInit:!1,batteryOptimize:!1,version:{
            dongle:"v3.0",device:"V3.1"
          },supportChangeProfile:!0,profile:0,isRestoring:!1,showOfflineDialog:!1,mouseCfg:{
            reportRate:1,maxDpiStage:4,currentDpi:2,xSpindown:0,ySpindown:0,debounceTime:8,supportLongDistance:!0,longDistance:!1,defaultLongDistance:!1,sensor:{
              cfg:{

              },type:"3950",lod:1,motionSync:!1,angle:!1,ripple:!1,performanceState:!1,performance:6,sensorMode:0,angleTune:0
            },dpis:Array(8).fill(null).map(()=>({
              value:400,color:"#ff0000"
            })),dpiEffect:{
              mode:1,state:!0,brightness:3,speed:3
            },lightEffect:{
              mode:2,brightness:3,speed:3,color:"#ff0000",state:!0,movingOffState:!1
            },sleepTime:3,keysCount:6,dongleRGBBar:{
              mode:1,brightness:9,speed:9,color:"rgb(255, 123, 0)"
            },keys:Array(8).fill(null).map(()=>({
              value:["1","0x0001"]
            })),shortCutKey:[],macros:[],trigger:{
              left:{
                triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
              },right:{
                triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
              }
            },magneticMicroswitchCal:{
              state:0,type:0,key:3,left:{
                currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
              },right:{
                currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
              }
            },keyCalibrationParam:{
              init:!1,type:0,left:{
                max:0,min:0
              },right:{
                max:0,min:0
              }
            }
          }
        }
      }setCurrentDevice(e){
        const t=a.HW.getAllDevices(),n=(0,i.BP)(e,t)??e;
        this.currentDeviceId=n;
        const o=this.getCurrentDevice();
        o&&(this._legacyDeviceInfo=o.getDeviceInfo(),this._legacyDeviceInfo?.deviceOpen&&((0,r.clearStateCache)(),(0,a.syncMouseDeviceInfoToSubApp)(this._legacyDeviceInfo),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))))
      }getCurrentDevice(){
        if(!this.currentDeviceId){
          const e=a.HW.getAllDevices();
          if(0===e.length)return null;
          if("undefined"!=typeof localStorage){
            const t=localStorage.getItem("mouseCurrentStableId");
            if(t){
              const n=(0,i.BP)(t,e);
              if(n)return this.currentDeviceId=n,a.HW.getDeviceInstance(this.currentDeviceId)
            }
          }this.currentDeviceId=e[0]
        }return a.HW.getDeviceInstance(this.currentDeviceId)
      }get deviceInfo(){
        const e=this.getCurrentDevice();
        return e?e.getDeviceInfo():this._legacyDeviceInfo
      }get flashData(){
        const e=this.getCurrentDevice();
        return e?e.flashData:new Uint8Array(8192)
      }async Request_Device(e,t){
        if(await a.HW.init(),!t)return!1;
        const n=await a.HW.connectDevice(t);
        return!!n&&(this.setCurrentDevice(n),!0)
      }async Device_Connect(){
        const e=this.getCurrentDevice();
        return!!e&&await e.connect()
      }async Device_Reconnect(){
        const e=this.getCurrentDevice();
        return!!e&&(await e.close(),await e.connect())
      }async Device_Close(){
        this.currentDeviceId&&(await a.HW.disconnectDevice(this.currentDeviceId),this.currentDeviceId=null,this._legacyDeviceInfo=this._createDefaultDeviceInfo())
      }async Get_Device_Info(){
        const e=this.getCurrentDevice();
        if(e){
          const t=e.getDeviceInfo().info;
          return{
            cid:t.cid,mid:t.mid,type:t.type
          }
        }return null
      }async Set_MS_LOD(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLOD(e)
      }async Set_MS_DebounceTime(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDebounceTime(e)
      }async Set_MS_MotionSync(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setMotionSync(e)
      }async Set_MS_LightOffTime(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setSleepTime(e)
      }async Set_MS_Angle(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setAngle(e)
      }async Set_MS_Ripple(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setRipple(e)
      }async Set_MS_SensorMode(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setSensorMode(e)
      }async Set_MS_SensorFPS20K(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setSensorFPS20k(e)
      }async Set_MS_AngleTune(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setAngleTune(e)
      }async Set_MS_KeyFunction(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setKeyFunction(e,t)
      }async Set_MS_Multimedia(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setMultimedia(e,t)
      }async Set_MS_ShortcutKey(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setShortcutKey(e,t)
      }async Set_MS_MacroName(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setMacroName(e,t)
      }async Set_MS_MacroContext(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setMacroContext(e,t)
      }async Set_MS_Macro(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setMacro(e,t)
      }async Restore_MS_Macro(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.restoreMacro(e)
      }async Set_MS_ReportRate(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setReportRate(e)
      }async Set_MS_MaxDPI(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setMaxDPI(e)
      }async Set_MS_CurrentDPI(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setCurrentDPI(e)
      }async Set_MS_DPIValue(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setDPIValue(e,t)
      }async Set_MS_DPIValue_XYAxis(e,t,n){
        const a=this.getCurrentDevice();
        return!!a&&await a.setDPIValue_XYAxis(e,t,n)
      }async Set_MS_DPIValue_XAxis(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setDPIValue_XAxis(e,t)
      }async Set_MS_DPIValue_YAxis(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setDPIValue_YAxis(e,t)
      }async Set_MS_DPIColor(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setDPIColor(e,t)
      }async Set_MS_PerformanceState(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setPerformanceState(e)
      }async Set_MS_PerformanceTime(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setPerformanceTime(e)
      }async Set_MS_DPILightMode(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDPILightMode(e)
      }async Set_MS_DPILightBrightness(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDPILightBrightness(e)
      }async Set_MS_DPILightSpeed(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDPILightSpeed(e)
      }async Set_MS_DPILightOff(){
        const e=this.getCurrentDevice();
        return!!e&&await e.setDPILightOff()
      }async Set_MS_DPILightState(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDPILightState(e)
      }async Set_MS_Light(){
        const e=this.getCurrentDevice();
        return!!e&&await e._setMouseLight()
      }async Set_MS_LightColor(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLightColor(e)
      }async Set_MS_LightMode(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLightMode(e)
      }async Set_MS_LightBrightness(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLightBrightness(e)
      }async Set_MS_LightSpeed(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLightSpeed(e)
      }async Set_MS_LightState(e){
        return console.warn("[GlobalDeviceManager] Set_MS_LightState 暂未实现"),!1
      }async Set_MS_MovingOffState(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setMovingOffState(e)
      }async Get_Device_DongleRGB(){
        const e=this.getCurrentDevice();
        return!!e&&await e.getDeviceDongleRGB()
      }async Set_Device_DongleRGB(){
        const e=this.getCurrentDevice();
        return!!e&&await e.setDeviceDongleRGB()
      }async Set_Device_LightMode(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDeviceLightMode(e)
      }async Set_Device_LightBrightness(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDeviceLightBrightness(e)
      }async Set_Device_LightSpeed(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDeviceLightSpeed(e)
      }async Set_Device_LightColor(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setDeviceLightColor(e)
      }async Device_Restore(){
        const e=this.getCurrentDevice();
        return!!e&&await e.deviceRestore()
      }async Set_Device_Profile(e){
        const t=this.getCurrentDevice(),n=!!t&&await t.setDeviceProfile(e);
        return n&&"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync")),n
      }async Set_Device_LongDistance(e){
        const t=this.getCurrentDevice();
        return!!t&&await t.setLongDistance(e)
      }Set_Visit_Mode(e){
        const t=this.getCurrentDevice();
        t&&t.setVisitMode(e)
      }Set_DriverOnline(e){
        const t=this.getCurrentDevice();
        t&&t.setDriverOnline(e)
      }Set_Pair_CID(e){
        const t=this.getCurrentDevice();
        t&&t.setPairCID(e)
      }async Set_Device_EnterPairMode(){
        const e=this.getCurrentDevice();
        return!!e&&await e.enterPairMode()
      }async Get_Device_PairResult(){
        const e=this.getCurrentDevice();
        return e?await e.getPairResult():null
      }async Get_Device_Battery(){
        const e=this.getCurrentDevice();
        e&&await e._getDeviceBattery()
      }async Get_Device_Version(){
        const e=this.getCurrentDevice();
        return e?await e.getDeviceVersion():""
      }async Get_Dongle_Version(){
        const e=this.getCurrentDevice();
        return e?await e.getDongleVersion():""
      }async Set_MS_ButtonTrigger(e,t){
        const n=this.getCurrentDevice();
        return!!n&&await n.setButtonTrigger(e,t)
      }async Set_MS_ButtonFastTrigger(e,t,n){
        const a=this.getCurrentDevice();
        return!!a&&await a.setButtonFastTrigger(e,t,n)
      }async Set_MS_ButtonTactileFeedback(e,t,n){
        const a=this.getCurrentDevice();
        return!!a&&await a.setButtonTactileFeedback(e,t,n)
      }async Set_Device_MagneticMicroswitchCal(e,t=0,n=3){
        const a=this.getCurrentDevice();
        return!!a&&(1!==e||a.isInductiveTriggerModule()||await a.ensureHallMagneticTriggerSession(),await a.setMagneticMicroswitchCal(e,t,n))
      }async Write_Mouse_Flash(e){
        const t=this.getCurrentDevice(),n=!!t&&await t.writeMouseFlash(e);
        return n&&"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync")),n
      }async Read_Mouse_Flash(){
        const e=this.getCurrentDevice();
        if(!e)return!1;
        try{
          return await e.readMouseFlash(),!0
        }catch{
          return!1
        }
      }Index_To_DPILightBrightness(e){
        return 0
      }DPILightBrightness_To_Index(e){
        return 0
      }get MouseKeyFunction(){
        return{
          Disable:0,MouseKey:1,LeftKey:256,DPISwitch:2,LeftRightRoll:3,FireKey:4,ShortcutKey:5,Macro:6,ReportRateSwitch:7,LightSwitch:8,ProfileSwitch:9,DPILock:10,UpDownRoll:11
        }
      }get DevicePairResult(){
        return{
          Pairing:1,Fail:2,Success:3
        }
      }get DeviceConectState(){
        return{
          Disconnected:0,Connecting:1,Connected:2,TimeOut:3
        }
      }get pairResult(){
        const e=this.getCurrentDevice();
        return e?e.pairResult:{
          pairStatus:0,pairLeftTime:20
        }
      }get visit(){
        return!1
      }get driverOnlineFlag(){
        const e=this.getCurrentDevice();
        return!!e&&e.driverOnlineFlag
      }async Ensure_LiveTriggerRouteSession(){
        const e=this.getCurrentDevice();
        e&&await e.ensureHallMagneticTriggerSession()
      }async End_LiveTriggerRouteSession(){
        const e=this.getCurrentDevice();
        e&&await e.endHallMagneticTriggerSession()
      }get devicePID(){
        const e=this.getCurrentDevice();
        return e?e.device.productId:0
      }get defaultDongleRGBBar(){
        return{
          mode:1,brightness:9,speed:8,color:"rgb(255, 0, 255)"
        }
      }
    }
  },83374:(e,t,n)=>{
    n.d(t,{
      ZP:()=>i,y0:()=>r
    });
    const a=[3050,3420,3480,3540,3600,3660,3720,3760,3800,3840,3880,3920,3940,3960,3980,4e3,4020,4040,4060,4080,4110];
    function r(e,t){
      let n=0,r=0,i=-1;
      if(e>a[a.length-1])n=100;
      else{
        for(let t=0;
        t<a.length;
        t++)if(e<a[t]){
          i=t;
          break
        }-1!=i&&(0==i?n=0:(r=(a[i]-a[i-1])/5,n=(e-a[i-1])/r+5*(i-1)),0!=n&&15!=n||n++)
      }return n=Math.round(n),n
    }const i=function(){
      let e=!1,t=!1,n=!1,a=0,i=0,o=null,s=null,c=!1,u=!1,l=0,d=[];
      function f(){
        c&&(e?a>l&&a<100&&(a-10>l&&l++,l>=85&&(c=!1,u=!0)):a<l&&l>0&&l--)
      }function m(){
        u&&(l<99&&e&&l++,l>100&&(l=100))
      }return{
        batteryHandleInit:function(n,i){
          if(!n||!Array.isArray(n)||n.length<3)return void console.warn("[BatteryHandle] batteryHandleInit: Invalid addr",n);
          e=i.charging,t=i.voltage>0,a=t?r(i.voltage,i.charging):i.level,d=n;
          const g=d[0].toString(16).padStart(2,"0")+d[1].toString(16).padStart(2,"0")+d[2].toString(16).padStart(2,"0"),h=localStorage.getItem("bat_"+g);
          let p=0,y=0;
          const v=Math.floor((new Date).getTime()/1e3);
          let b=2e3;
          if(h){
            const e=JSON.parse(h);
            p=Number.parseInt(e.level),y=Number.parseInt(e.time),b=v-y
          }l=function(e,t,n){
            let a=0,r=0,i=0;
            return n>1800?a=t:n<60?a=e:(r=.028*n,r=r+e>100?100:r+e,i=.014*n,i=i>e||e-i<0?0:e-i,a=t>r?r:t<i?i:e),a
          }(p,a,b),null==s&&(s=setInterval(m,6e4)),null==o&&(o=setInterval(f,1e4)),l>95&&e?u=!1:c=!0
        },setDisplayLevel:function(o){
          t=o.voltage>0;
          const s=a=t?r(o.voltage,o.charging):o.level;
          if(e=o.charging,l>=85&&s>=95&&e?(c&&(c=!1),0==u&&(u=!0)):(0==c&&(c=!0),u&&(u=!1)),0==e?(i=0,0==o.level&&(l=0),l>=15&&o.level<=15&&0==n&&(n=!0,l=15)):(n=!1,100==o.level?(i<10&&i++,8==i&&(l=100)):i=0),!d||d.length<3)return void console.warn("[BatteryHandle] setDisplayLevel: mouseAdd not initialized",d);
          const f={
            level:l,time:Math.floor((new Date).getTime()/1e3)
          };
          localStorage.setItem("bat_"+d[0].toString(16).padStart(2,"0")+d[1].toString(16).padStart(2,"0")+d[2].toString(16).padStart(2,"0"),JSON.stringify(f))
        },batteryHandleExit:function(){
          o&&(clearInterval(o),o=null),s&&(clearInterval(s),s=null),c=!1,u=!1
        },getDisplayLevel:function(){
          return l
        },get displayLevel(){
          return l
        }
      }
    }()
  },49817:(e,t,n)=>{
    n.r(t),n.d(t,{
      Command:()=>h,DeviceConectState:()=>D,DevicePairResult:()=>_,MouseEepromAddr:()=>p,MouseKeyFunction:()=>S,ReportId:()=>g,default:()=>I
    });
    var a=n(40548),r=n(19264),i=n(79538),o=n(83374),s=n(91342),c=n(80883),u=n(8099),l=n(46133),d=n(66221),f=n(1404);
    const m=JSON.parse('{"3065":{"office":[800,1000,1300,1600]},"3104":{"range":[{"min":200,"max":4000,"step":100,"DPIex":0},{"min":4200,"max":8000,"step":200,"DPIex":17}],"values":[5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50,52,55,58,60,63,66,68,71,74,76,79,82,84,87,89,92,95,97,100,103,105]},"3205":{"office":[600,800,1000,1300,1600]},"3212":{"range":[{"min":200,"max":2400,"step":100,"DPIex":0},{"min":2600,"max":4800,"step":200,"DPIex":17}],"values":[5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50,52,55,58,60,63]},"3220":{"range":[{"min":50,"max":4000,"step":50,"DPIex":0},{"min":4100,"max":8000,"step":100,"DPIex":17}],"values":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80]},"3311":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":12000,"step":100,"DPIex":34},{"min":12100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":24000,"step":200,"DPIex":51}],"values":[1,2,3,4,5,6,8,9,10,11,12,14,15,16,17,18,19,21,22,23,24,25,27,28,29,30,31,32,34,35,36,37,38,39,41,42,43,44,45,47,48,49,50,51,52,54,55,56,57,58,59,61,62,63,64,65,67,68,69,70,71,72,74,75,76,77,78,79,81,82,83,84,85,87,88,89,90,91,92,94,95,96,97,98,99,101,102,103,104,105,107,108,109,110,111,112,114,115,116,117,118,119,121,122,123,124,125,127,128,129,130,131,132,134,135,136,137,138,139,141,142,143,144,145,147,148,149,150,151,152,154,155,156,157,158,159,161,162,163,164,165,167,168,169,170,171,172,174,175,176,177,178,179,181,182,183,184,185,187,188,189,190,191,192,194,195,196,197,198,199,201,202,203,204,205,207,208,209,210,211,212,214,215,216,217,218,219,221,222,223,224,225,227,228,229,230,231,232,234,235]},"3315":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":16000,"step":100,"DPIex":34},{"min":16100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":32000,"step":200,"DPIex":51}],"values":[0,1,3,4,5,7,8,9,10,11,13,14,15,16,17,19,20,21,22,23,25,26,27,28,29,30,32,33,34,35,36,38,39,40,41,42,44,45,46,47,48,50,51,52,53,54,55,57,58,59,61,63,64,65,66,67,69,70,71,72,73,75,76,77,78,79,80,82,83,84,85,86,88,89,90,91,92,94,95,96,97,98,100,101,102,103,104,105,107,108,109,110,111,113,114,115,116,117,119,120,121,122,123,125,126,127,128,129,131,132,133,134,135,136,138,139,140,141,142,144,145,146,147,148,150,151,152,153,154,156,157,158,159,160,161,163,164,165,166,167,169,170,171,172,173,175,176,177,178,179,181,182,183,184,185,186,188,189,190,191,192,194,195,196,197,198,200,201,202,203,204,206,207,208,209,210,211,213,214,215,216,217,219,220,221,222,223,225,226,227,228,229,231,232,233,234,235,237,238]},"3325":{"range":[{"min":200,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[4,6,8,11,13,15,18,20,22,25,27,29,32,34,36,39,41,43,46,48,50,52,55,57,59,62,64,66,69,71,73,76,78,80,83,85,87,90,92,94,97,99,101,104,106,108,111,113,115]},"3335":{"range":[{"min":100,"max":16000,"step":100,"DPIex":0},{"min":16200,"max":32000,"step":200,"DPIex":17}],"values":[0,2,3,4,5,6,7,9,10,11,12,13,14,16,17,18,19,20,22,23,24,25,26,27,29,30,31,32,33,35,37,38,39,40,41,42,44,45,46,47,48,50,51,52,53,54,56,57,58,59,60,62,63,64,65,66,68,69,70,71,72,74,75,76,77,78,80,81,82,83,84,86,87,88,89,90,92,93,94,95,96,98,99,100,101,102,104,105,106,107,108,110,111,112,113,114,116,117,118,119,120,122,123,124,125,126,128,129,130,131,132,134,135,136,137,138,140,141,142,143,144,146,147,148,149,150,152,153,154,155,156,158,159,160,161,162,164,165,166,167,168,170,171,172,173,174,176,177,178,179,180,181,182,183,184,185,186,187,188,189]},"3370":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":19000,"step":100,"DPIex":34},{"min":19100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":38000,"step":200,"DPIex":51}]},"3395":{"range":[{"min":50,"max":26000,"step":50,"DPIex":0},{"min":26100,"max":52000,"step":100,"DPIex":17}]},"3950":{"range":[{"min":50,"max":30000,"step":50,"DPIex":0},{"min":30100,"max":60000,"step":100,"DPIex":17}]},"3955":{"range":[{"min":1,"max":42000,"step":1,"DPIex":0},{"min":42002,"max":84000,"step":2,"DPIex":17}]},"4090":{"range":[{"min":200,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[4,6,8,11,13,15,18,20,22,25,27,29,32,34,36,39,41,43,46,48,50,52,55,57,59,62,64,66,69,71,73,76,78,80,83,85,87,90,92,94,97,99,101,104,106,108,111,113,115]},"8920":{"range":[{"min":100,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[3,6,10,13,16,19,22,25,28,31,35,39,41,44,47,50,53,56,60,63,66,69,72,75,78,81,84,87,91,94,97,100,103,106,110,113,116,119,122,125,128,131,134,138,141,144,147,150,153,156]},"8980":{"range":[{"min":100,"max":26000,"step":100,"DPIex":0},{"min":26200,"max":52000,"step":200,"DPIex":17}],"values":[2,3,5,6,8,9,11,13,14,16,17,19,20,22,23,25,27,28,30,31,33,34,36,38,39,41,42,44,45,47,48,50,52,53,55,56,58,59,61,63,64,66,67,69,70,72,74,75,77,78,80,81,83,84,86,88,89,91,92,94,95,97,98,100,102,103,105,106,108,109,111,113,114,116,117,119,120,122,123,125,127,128,130,131,133,134,136,138,139,141,142,144,145,147,148,150,152,153,155,156,158,159,161,163,164,166,167,169,170,172,173,175,177,178,180,181,183,184,186,188,189,191,192,194,195,197,198,200,202,203,205,206,208,209,211,213,214,216,217,219,220,222,223,225,227,228,230,231,233,234,236,238,239,241,242,244,245,247,248,250,252,253,255,256,258,259,261,263,264,266,267,269,270,272,273,275,277,278,280,281,283,284,286,288,289,291,292,294,295,297,298,300,302,303,305,306,308,309,311,313,314,316,317,319,320,322,323,325,327,328,330,331,333,334,336,338,339,341,342,344,345,347,348,350,352,353,355,356,358,359,361,363,364,366,367,369,370,372,373,375,377,378,380,381,383,384,386,388,389,391,392,394,395,397,398,400,402,403,405,406]},"Setting":["3395","3311","3370","3335","3950","3955","8980"],"ModeSelect":["3395","3311","3370","3335","3950","3955","8980"],"LOD":["3395","3370","3335","3950","3955","8980"],"Ripple":["3395","3311","3370","3335","3950","3955","8980"],"Angle":["3395","3311","3370","3335","3950","3955","8980"],"MotionSync":["3395","3950","3955"],"OM76":{"range":[{"min":10,"max":10000,"step":10,"DPIex":0},{"min":10100,"max":30000,"step":100,"DPIex":34},{"min":30200,"max":45000,"step":200,"DPIex":51}]},"S312":{"range":[{"min":50,"max":20000,"step":50,"DPIex":0},{"min":20100,"max":40000,"step":100,"DPIex":17}]},"3220DB":{"range":[{"min":100,"max":4000,"step":100,"DPIex":0},{"min":4200,"max":8000,"step":200,"DPIex":17}],"values":[2,5,8,10,13,15,18,20,23,25,28,30,33,35,38,40,43,45,48,50,53,55,58,60,63,65,68,70,73,75,78,80,83,85,88,90,93,95,98,100]},"3220LU":{"range":[{"min":100,"max":1900,"step":100,"DPIex":0},{"min":2000,"max":3800,"step":200,"DPIex":17}],"values":[2,5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50]},"V108":{"office":[400,500,600,800,1000,1200,1600]}}'),g=8,h={
      EncryptionData:1,PCDriverStatus:2,DeviceOnLine:3,BatteryLevel:4,DongleEnterPair:5,GetPairState:6,WriteFlashData:7,ReadFlashData:8,ClearSetting:9,StatusChanged:10,SetDeviceVidPid:11,SetDeviceDescriptorString:12,EnterUsbUpdateMode:13,GetCurrentConfig:14,SetCurrentConfig:15,ReadCIDMID:16,EnterMTKMode:17,ReadVersionID:18,Set4KDongleRGB:20,Get4KDongleRGBValue:21,SetLongRangeMode:22,GetLongRangeMode:23,SetDongleRGB:24,GetDongleRGB:25,GetDongleVersion:29,GetKeyCalibrationParam:51,SetMagneticMicroswitchCal:46,MusicColorful:176,MusicSingleColor:177,WriteKBCIdMID:240,ReadKBCIdMID:241
    },p={
      ReportRate:0,maxDpiStage:2,CurrentDPI:4,LOD:10,DPIValue:12,DPIColor:44,DPIEffectMode:76,DPIEffectBrightness:78,DPIEffectSpeed:80,DPIEffectState:82,Light:160,DebounceTime:169,MotionSync:171,SleepTime:173,Angle:175,Ripple:177,MovingOffLight:179,MovingOffState:179,LongDistance:172,DongleRGB:288,PerformanceState:181,Performance:183,PerformanceTime:183,SensorMode:185,AngleTuneState:191,AngleTune:189,SensorFPS20K:225,KeyFunction:96,ShortcutKey:256,Profile:144,Macro:768,Sensor3955DPI:6912,LeftTrigger:239,LeftFastTrigger:241,LeftTactileFeedback:243,RightTrigger:245,RightFastTrigger:247,RightTactileFeedback:249
    },y=new Set;
    let v=!1;
    function b(){
      return"undefined"!=typeof document&&document.hidden
    }function w(e,t,n){
      const a=127&e;
      if(0===a)return 0;
      if(t)return a>10?a/10:a;
      const r=Number(n?.min)||0,i=Number(n?.max)||0;
      if(i>r&&i<=150){
        const e=i-r,t=Math.max(r,Math.min(i,a));
        return Math.min(10,Math.max(0,(t-r)/e*10))
      }return Math.min(10,a/10)
    }const S={
      Disable:0,MouseKey:1,LeftKey:256,DPISwitch:2,LeftRightRoll:3,FireKey:4,ShortcutKey:5,Macro:6,ReportRateSwitch:7,LightSwitch:8,ProfileSwitch:9,DPILock:10,UpDownRoll:11
    },_={
      Pairing:1,Fail:2,Success:3
    },D={
      Disconnected:0,Connecting:1,Connected:2,TimeOut:3
    },I=class{
      constructor(e,t={

      }){
        this._profileSeq=0,this.device=e,this.stableId=t.stableId||this._generateStableId(),this.visit=t.visit||!1,this.driverOnlineFlag=t.driverOnlineFlag||!1,this._deviceInitInFlight=!1,this.receivedData=new Uint8Array(64),this.sendingFlag=!1,this.flashData=new Uint8Array(8192).fill(0),this._hidMutex=Promise.resolve(),this._configMutex=Promise.resolve(),this.timers={
          getFlash:null,online:null,onlineCheck:null,battery:null,pair:null,sendHIDBuffer:null,keyCalibrationParam:null
        },this.getFlashTimerTickCount=0,this.getPairResultTimeCount=0,this.pairCID=0,this.getBatteryFlag=!1,this._pcDriverOnlineActive=!1,this._legacyMagneticTriggerSessionActive=!1,this._hallCalibratingActive=!1,this.pairResult={
          pairStatus:0,pairLeftTime:20
        },this.deviceInfo=this._createDefaultDeviceInfo(),this.deviceInfo.uuid=`${this.device.vendorId}-${this.device.productId}-${this.deviceInfo.info.cid}-${this.deviceInfo.info.mid}-${this.deviceInfo.info.type}`
      }_generateStableId(){
        const{
          vendorId:e,productId:t,serialNumber:n
        }=this.device;
        return`mouse-${e}-${t}-${n||"unknown"}`
      }_createDefaultDeviceInfo(){
        return{
          deviceOpen:!1,connectState:D.Disconnected,online:!1,sleeping:!0,addr:[],info:{
            cid:1,mid:1,type:1
          },pairCID:0,type:"mouse",isWired:!1,maxReportRate:1e3,battery:{
            level:100,charging:!1,voltage:3728
          },batteryOptimizeInit:!1,batteryOptimize:!1,version:{
            dongle:"v3.0",device:"V3.1"
          },supportChangeProfile:!0,profile:0,isRestoring:!1,showOfflineDialog:!1,mouseCfg:{
            reportRate:1,maxDpiStage:4,currentDpi:2,xSpindown:0,ySpindown:0,debounceTime:8,supportLongDistance:!0,longDistance:!1,defaultLongDistance:!1,sensor:{
              cfg:{

              },type:"3950",lod:1,motionSync:!1,angle:!1,ripple:!1,performanceState:!1,performance:6,sensorMode:0,angleTune:0,fps20k:0
            },dpis:Array(8).fill(null).map(()=>({
              value:400,color:"#ff0000"
            })),dpiEffect:{
              mode:1,state:!0,brightness:3,speed:3
            },lightEffect:{
              mode:2,brightness:3,speed:3,color:"#ff0000",state:!0,movingOffState:!1
            },sleepTime:3,keysCount:6,dongleRGBBar:{
              mode:1,brightness:9,speed:9,color:"rgb(255, 123, 0)"
            },keys:[{
              value:["1","0x0100"]
            },{
              value:["1","0x0200"]
            },{
              value:["1","0x0400"]
            },{
              value:["1","0x0800"]
            },{
              value:["1","0x1000"]
            },{
              value:["2","0x0100"]
            }],shortCutKey:[],macros:[],trigger:{
              left:{
                triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
              },right:{
                triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
              }
            },magneticMicroswitchCal:{
              state:0,type:0,key:3,left:{
                currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
              },right:{
                currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
              }
            },keyCalibrationParam:{
              init:!1,type:0,left:{
                max:0,min:0
              },right:{
                max:0,min:0
              }
            }
          }
        }
      }_ensureKeyCalibrationParam(){
        const e=this.deviceInfo.mouseCfg;
        e.keyCalibrationParam||(e.keyCalibrationParam={
          init:!1,type:0,left:{
            max:0,min:0
          },right:{
            max:0,min:0
          }
        })
      }_reportPayloadIndex(e){
        return e+(this.receivedData[0]===g?1:0)
      }isInductiveTriggerModule(){
        return e=this.deviceInfo.info,41===Number(e.cid)&&24===Number(e.mid);
        var e
      }_ensureTriggerCfg(){
        const e=this.deviceInfo.mouseCfg;
        if(e.trigger||(e.trigger={
          left:{
            triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
          },right:{
            triggerPoint:0,fastTriggerState:0,fastTrigger:0,tactileFeedback:0,buttonSound:0,currentRoute:0
          }
        }),e.magneticMicroswitchCal){
          const t=e.magneticMicroswitchCal;
          "number"!=typeof t.type&&(t.type=0),"number"!=typeof t.key&&(t.key=3)
        }else e.magneticMicroswitchCal={
          state:0,type:0,key:3,left:{
            currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
          },right:{
            currentRoute:0,pressCalCompleted:!1,releaseCalCompleted:!1
          }
        }
      }_isEepromPairValid(e,t){
        return 85==(e[t]+e[t+1]&255)
      }_parseTriggerFromFlash(e){
        this._ensureTriggerCfg();
        const{
          trigger:t
        }=this.deviceInfo.mouseCfg;
        if(t){
          if(this._isEepromPairValid(e,p.LeftTrigger)&&(t.left.triggerPoint=e[p.LeftTrigger]),this._isEepromPairValid(e,p.LeftFastTrigger)){
            const n=e[p.LeftFastTrigger];
            t.left.fastTriggerState=n>>7,t.left.fastTrigger=127&n
          }if(this._isEepromPairValid(e,p.LeftTactileFeedback)){
            const n=e[p.LeftTactileFeedback];
            t.left.buttonSound=n>>7,t.left.tactileFeedback=15&n
          }if(this._isEepromPairValid(e,p.RightTrigger)&&(t.right.triggerPoint=e[p.RightTrigger]),this._isEepromPairValid(e,p.RightFastTrigger)){
            const n=e[p.RightFastTrigger];
            t.right.fastTriggerState=n>>7,t.right.fastTrigger=127&n
          }if(this._isEepromPairValid(e,p.RightTactileFeedback)){
            const n=e[p.RightTactileFeedback];
            t.right.buttonSound=n>>7,t.right.tactileFeedback=15&n
          }
        }
      }_handleTriggerRouteFromStatusReport(){
        this._ensureTriggerCfg();
        const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal,t=this.deviceInfo.mouseCfg.trigger;
        if(!t)return;
        const n=this.receivedData[0]===g?1:0,a=127&(this.receivedData[13+n]??0),r=127&(this.receivedData[14+n]??0),i=Boolean(e?.state)||this._hallCalibratingActive&&!this.isInductiveTriggerModule(),o=!this.isInductiveTriggerModule()&&!i;
        this._ensureKeyCalibrationParam();
        const s=this.deviceInfo.mouseCfg.keyCalibrationParam,c=o&&s?{
          min:s.left.min,max:s.left.max
        }:void 0,u=o&&s?{
          min:s.right.min,max:s.right.max
        }:void 0,d=w(a,i,c),f=w(r,i,u);
        i&&e?(e.state||(e.state=1),e.left.currentRoute=d,e.right.currentRoute=f,100!==a||e.left.pressCalCompleted||(e.left.pressCalCompleted=!0),0===a&&e.left.pressCalCompleted&&!e.left.releaseCalCompleted&&(e.left.releaseCalCompleted=!0),100!==r||e.right.pressCalCompleted||(e.right.pressCalCompleted=!0),0===r&&e.right.pressCalCompleted&&!e.right.releaseCalCompleted&&(e.right.releaseCalCompleted=!0),e.left.pressCalCompleted&&e.left.releaseCalCompleted&&e.right.pressCalCompleted&&e.right.releaseCalCompleted&&(e.state=0)):(t.left.currentRoute=d,t.right.currentRoute=f),(0,l.eb)({
          left:d,right:f,calibrating:i,calLeft:i?d:void 0,calRight:i?f:void 0
        }),i&&e&&this._syncToStore()
      }_handleMagneticMicroswitchCalResponse(){
        this._ensureTriggerCfg();
        const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal;
        if(!e)return;
        const t=this.receivedData[this._reportPayloadIndex(5)]??0;
        e.state=t,1===t&&(e.type=this.receivedData[this._reportPayloadIndex(6)]??e.type??0,e.key=this.receivedData[this._reportPayloadIndex(7)]??e.key??3,e.left.pressCalCompleted=!1,e.left.releaseCalCompleted=!1,e.right.pressCalCompleted=!1,e.right.releaseCalCompleted=!1),this._syncToStore()
      }async _getKeyCalibrationParam(e=!1){
        if(this.visit||!this.device?.opened)return;
        if(b())return;
        if(!await this._getDeviceOnline())return;
        if(this._ensureKeyCalibrationParam(),this.isInductiveTriggerModule())return void await this._sendCommandWithValue(h.GetKeyCalibrationParam,[0,e?0:3,e?0:3]);
        const t=this.deviceInfo.mouseCfg.keyCalibrationParam,n="number"==typeof t.type?t.type:0;
        await this._sendCommandWithValue(h.GetKeyCalibrationParam,[n,3,3])
      }_handleKeyCalibrationParamResponse(){
        this._ensureKeyCalibrationParam();
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam,t=e=>this.receivedData[this._reportPayloadIndex(e)]??0;
        e.type=t(5),e.left.max=(t(6)<<8)+t(7),e.left.min=(t(8)<<8)+t(9),e.right.max=(t(10)<<8)+t(11),e.right.min=(t(12)<<8)+t(13),e.init||2!==e.type||(e.init=!0),this._syncKeyCalibrationParamPolling()
      }_registerKeyCalibrationBackgroundPolling(){
        y.add(this),v||"undefined"==typeof document||(v=!0,document.addEventListener("visibilitychange",()=>{
          for(const e of y)e._handleKeyCalibrationPageVisibilityChange()
        }))
      }_unregisterKeyCalibrationBackgroundPolling(){
        y.delete(this)
      }_handleKeyCalibrationPageVisibilityChange(){
        this._ensureKeyCalibrationParam();
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam;
        if(b())this._clearTimer("keyCalibrationParam");
        else{
          if(this.isInductiveTriggerModule())return e.init?(this._getKeyCalibrationParam(!1),void this._syncKeyCalibrationParamPolling()):void this._getKeyCalibrationParam(!0);
          this._getKeyCalibrationParam(!1),this._syncKeyCalibrationParamPolling()
        }
      }async ensureHallMagneticTriggerSession(){
        this.visit||!this.device?.opened||this.isInductiveTriggerModule()||(this._legacyMagneticTriggerSessionActive=!0,this.driverOnlineFlag=!0,await this._setPCDriverStatus(1),await this._getKeyCalibrationParam(!1),this._syncKeyCalibrationParamPolling())
      }async endHallMagneticTriggerSession(){
        this._legacyMagneticTriggerSessionActive&&(this._legacyMagneticTriggerSessionActive=!1,this._clearTimer("keyCalibrationParam"),await this._clearPCDriverOnlineIfNeeded())
      }_syncKeyCalibrationParamPolling(){
        this._ensureKeyCalibrationParam();
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam,t=this.isInductiveTriggerModule()&&e.init,n=this._legacyMagneticTriggerSessionActive;
        if(t||n){
          if(this._registerKeyCalibrationBackgroundPolling(),b())return void this._clearTimer("keyCalibrationParam");
          this.timers.keyCalibrationParam||(this.timers.keyCalibrationParam=setInterval(()=>{
            this._getKeyCalibrationParam(!1)
          },1e3))
        }else this._unregisterKeyCalibrationBackgroundPolling(),this._clearTimer("keyCalibrationParam")
      }async _setPCDriverStatus(e){
        !this.visit&&this.device?.opened&&(await this._sendCommandWithValue(h.PCDriverStatus,[e]),this._pcDriverOnlineActive=1===e)
      }_applyDriverOnlineFlagFromModelCfg(){
        const e=Number(this.deviceInfo.info.cid),t=Number(this.deviceInfo.info.mid);
        if(!Number.isFinite(e)||!Number.isFinite(t))return;
        const n=(0,c.Ox)(e,t);
        n?.driverOnline&&(this.driverOnlineFlag=!0)
      }_maybeEnableDriverOnlineForMagneticTrigger(){
        (this._isEepromPairValid(this.flashData,p.LeftTrigger)||this._isEepromPairValid(this.flashData,p.RightTrigger))&&(this.driverOnlineFlag=!0)
      }async _syncPCDriverOnlineIfNeeded(){
        this.driverOnlineFlag&&await this._setPCDriverStatus(1)
      }async _clearPCDriverOnlineIfNeeded(){
        this._pcDriverOnlineActive&&await this._setPCDriverStatus(0)
      }async connect(){
        try{
          return!(!this.device.opened&&this.device.open&&!await(0,r.ah)(this.device))&&(this.deviceInfo.deviceOpen=!0,this._setupInputReportListener(),this._setupDisconnectListener(),await this._getDeviceInfo(),await this._getOnlineInterval()||(this.timers.online=setInterval(()=>this._getOnlineInterval(),1e3)),!0)
        }catch(e){
          return console.error(`[JiangmengHIDDevice] 连接失败: ${this.stableId}`,e),!1
        }
      }_setupInputReportListener(){
        this.device.oninputreport=async e=>{
          e.reportId===g&&(this.receivedData=new Uint8Array(e.data.buffer),await this._handleInputReport())
        }
      }_setupDisconnectListener(){

      }async _handleInputReport(){
        const e=this.receivedData[0]===g,t=e?this.receivedData[1]:this.receivedData[0],n=e?2:1;
        if(0===this.receivedData[n])switch(t){
          case h.DongleEnterPair:this.pairResult.pairStatus=_.Pairing,this.pairResult.pairLeftTime=20;
          break;
          case h.GetPairState:2===this.receivedData[5]?(this.pairResult.pairStatus=this.receivedData[6]??0,this.pairResult.pairLeftTime=this.receivedData[7]??0):(this.pairResult.pairStatus=this.receivedData[5]??0,this.pairResult.pairLeftTime=this.receivedData[6]??0);
          break;
          case h.StatusChanged:this._handleTriggerRouteFromStatusReport(),await this._handleStatusChanged(this.receivedData[e?6:5]??0);
          break;
          case h.SetMagneticMicroswitchCal:this._handleMagneticMicroswitchCalResponse();
          break;
          case h.DeviceOnLine:await this._handleDeviceOnLine();
          break;
          case h.BatteryLevel:await this._handleBatteryLevel();
          break;
          case h.EncryptionData:this._handleEncryptionData();
          break;
          case h.GetCurrentConfig:this.deviceInfo.supportChangeProfile=!0,this.deviceInfo.profile=this.receivedData[5];
          break;
          case h.ReadVersionID:this.deviceInfo.version.device=`v${this.receivedData[5]}.${this.receivedData[6].toString(16).padStart(2,"0")}`;
          break;
          case h.GetDongleVersion:this.deviceInfo.version.dongle=`v${this.receivedData[5]}.${this.receivedData[6].toString(16).padStart(2,"0")}`;
          break;
          case h.GetDongleRGB:this.deviceInfo.mouseCfg.dongleRGBBar.mode=this.receivedData[5],this.deviceInfo.mouseCfg.dongleRGBBar.color=s.Z.Buffer_To_Color(this.receivedData,6),this.deviceInfo.mouseCfg.dongleRGBBar.speed=this.receivedData[9],this.deviceInfo.mouseCfg.dongleRGBBar.brightness=this.receivedData[10];
          break;
          case h.GetLongRangeMode:this.deviceInfo.mouseCfg.supportLongDistance=!0,this.deviceInfo.mouseCfg.longDistance=1===this.receivedData[5];
          break;
          case h.GetKeyCalibrationParam:this._handleKeyCalibrationParamResponse()
        }else if(1===this.receivedData[n])switch(t){
          case h.GetLongRangeMode:this.deviceInfo.mouseCfg.supportLongDistance=!1;
          break;
          case h.GetCurrentConfig:this.deviceInfo.supportChangeProfile=!1
        }this.sendingFlag=!1
      }async _handleDeviceOnLine(){
        this.deviceInfo.online,this.deviceInfo.online=this.deviceInfo.isWired||1===this.receivedData[5],this._syncOnlineToWindow(this.deviceInfo.online),0!==this.receivedData[5]||this.deviceInfo.isWired?this.deviceInfo.sleeping&&(this.deviceInfo.sleeping=!1,"undefined"!=typeof window&&(window.__MOUSE_SLEEP_MAP__=window.__MOUSE_SLEEP_MAP__??{

        },window.__MOUSE_SLEEP_MAP__[this.stableId]=!1),this.timers.onlineCheck||(this.timers.onlineCheck=setInterval(()=>this._checkDeviceOnlineFast(),500)),this._dispatchEvent("mouseDeviceSleeping",{
          sleeping:!1,stableId:this.stableId,vendorId:this.device.vendorId,productId:this.device.productId,productName:this.device.productName,serialNumber:this.device.serialNumber,cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        })):this.deviceInfo.sleeping||(this.deviceInfo.sleeping=!0,"undefined"!=typeof window&&(window.__MOUSE_SLEEP_MAP__=window.__MOUSE_SLEEP_MAP__??{

        },window.__MOUSE_SLEEP_MAP__[this.stableId]=!0),this._clearTimer("onlineCheck"),this.timers.online||(this.timers.online=setInterval(()=>this._getOnlineInterval(),1e3)),this._dispatchEvent("mouseDeviceSleeping",{
          sleeping:!0,stableId:this.stableId,vendorId:this.device.vendorId,productId:this.device.productId,productName:this.device.productName,serialNumber:this.device.serialNumber,cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        })),this.deviceInfo.addr=[this.receivedData[8],this.receivedData[7],this.receivedData[6]]
      }async _handleBatteryLevel(){
        const e=this.receivedData[5],t=1===this.receivedData[6],n=(this.receivedData[7]<<8)+this.receivedData[8];
        this.deviceInfo.battery.charging=t,this.deviceInfo.battery.voltage=n,this.deviceInfo.battery.level=n>0?Math.round((0,o.y0)(n,t)):Math.min(100,Math.max(0,e)),this._dispatchEvent("mouseBatteryChanged",{
          level:this.deviceInfo.battery.level,charging:this.deviceInfo.battery.charging,voltage:this.deviceInfo.battery.voltage,stableId:this.stableId,vendorId:this.device.vendorId,productId:this.device.productId,productName:this.device.productName,serialNumber:this.device.serialNumber,cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        })
      }async _handleStatusChanged(e){
        if(64&e&&(this.getBatteryFlag=!0,await this._sendCommand(h.BatteryLevel)),47&e){
          if(this.deviceInfo.sleeping&&!this.deviceInfo.isWired)return;
          const t=this.deviceInfo.profile;
          try{
            if(!await this._readMouseFlash())return;
            4&e&&await this._getCurrentConfig();
            const n=this.deviceInfo.profile;
            4&e&&"number"==typeof n&&!Number.isNaN(n)&&"number"==typeof t&&!Number.isNaN(t)&&n!==t&&(0,l.Dq)(n,{
              source:"device"
            }),this._syncToStore()
          }catch(e){
            console.warn("[JiangmengHIDDevice] StatusChanged 拉取失败",e)
          }
        }
      }_handleEncryptionData(){
        this.deviceInfo.info.cid=this.receivedData[9],this.deviceInfo.info.mid=this.receivedData[10],this.deviceInfo.info.type=this.receivedData[11];
        const e=Number(this.deviceInfo.info.cid),t=Number(this.deviceInfo.info.mid),n=Number(this.deviceInfo.info.type),r=Number(this.device.vendorId),i=Number(this.device.productId),o=(0,a.NzF)().mouse.filter(a=>"jiangmeng"===a?.solutionRovider&&Number(a?.customerId)===e&&Number(a?.moudleId)===t&&Number(a?.type)===n),s=o.find(e=>Number(e?.vendorId)===r&&Number(e?.productId)===i)??null??o[0],c=String(s?.sensor??"").trim();
        if(c){
          this.deviceInfo.mouseCfg.sensor.type=c;
          const e=m?.[c];
          this.deviceInfo.mouseCfg.sensor.cfg=e??{

          }
        }const u=this.deviceInfo.info.type;
        this.deviceInfo.maxReportRate={
          0:1e3,1:4e3,2:1e3,3:8e3,4:2e3,5:8e3
        }[u]||1e3,2===u||3===u?(this.deviceInfo.isWired=!0,this.deviceInfo.online=!0,this.deviceInfo.sleeping=!1,this._syncOnlineToWindow(!0),this._syncSleepToWindow(!1)):this.deviceInfo.isWired=!1
      }async _checkDeviceOnlineFast(){
        this.device&&this.device.opened&&await this._sendCommand(h.DeviceOnLine)
      }async _getOnlineInterval(){
        if(await this._getDeviceOnline()){
          if(this._deviceInitInFlight)return!0;
          this._deviceInitInFlight=!0,this._clearTimer("online");
          try{
            this.deviceInfo.connectState=D.Connecting,await this._readMouseFlash(),await this._getCurrentConfig(),await this._getDeviceVersion(),await this._getDongleVersion(),await this._getDongleRGB(),this.deviceInfo.isWired||await this._getLongDistance(),this._applyDriverOnlineFlagFromModelCfg(),this._maybeEnableDriverOnlineForMagneticTrigger(),await this._syncPCDriverOnlineIfNeeded(),b()?this._registerKeyCalibrationBackgroundPolling():this.isInductiveTriggerModule()&&await this._getKeyCalibrationParam(!0),this.getBatteryFlag=!0,await this._sendCommand(h.BatteryLevel),this.deviceInfo.connectState=D.Connected,this._syncToStore(),this._clearTimer("getFlash"),this.timers.battery||(this.getBatteryFlag=!0,this.timers.battery=setInterval(()=>this._getDeviceBattery(),6e4))
          }catch(e){
            return console.error(`[JiangmengHIDDevice] 设备初始化失败: ${this.stableId}`,e),this.close(),!1
          }finally{
            this._deviceInitInFlight=!1
          }return!0
        }return!1
      }async _getDeviceOnline(){
        return!!this.deviceInfo.isWired||(await this._sendCommand(h.DeviceOnLine),await this._sleep(50),this.deviceInfo.online)
      }async _getDeviceInfo(){
        const e=Array(8).fill(0).map((e,t)=>t<4?Math.floor(256*Math.random()):0);
        return await this._sendCommandWithValue(h.EncryptionData,e)?{
          cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        }:null
      }async _getDeviceBattery(){
        this.getBatteryFlag&&(await this._getDeviceOnline()?await this._sendCommand(h.BatteryLevel):(this.getBatteryFlag=!1,this._clearTimer("keyCalibrationParam"),this._clearTimer("onlineCheck"),this._clearTimer("online"),this.timers.online=setInterval(()=>this._getOnlineInterval(),1e3)))
      }async _sendCommand(e){
        const t=new Uint8Array(16);
        t[0]=e,t[15]=239;
        const n=this._getCrc(t);
        return t[15]=n-g,await this._sendHIDBuffer(t)
      }async _sendCommandWithValue(e,t){
        const n=new Uint8Array(16);
        n[0]=e,n[4]=t.length;
        for(let e=0;
        e<t.length;
        e++)n[5+e]=t[e];
        n[15]=239;
        const a=this._getCrc(n);
        return n[15]=a-g,await this._sendHIDBuffer(n)
      }async _sendHIDBufferInternal(e){
        if(this.visit||!this.device||!this.device.opened)return!1;
        for(let t=0;
        t<5;
        t++){
          this.sendingFlag=!0,this.receivedData.fill(0);
          try{
            if(!this.device.sendReport)return console.error("[JiangmengHIDDevice] sendReport 方法不存在"),!1;
            await this.device.sendReport(g,e)
          }catch(e){
            return console.error(`[JiangmengHIDDevice] 发送失败: ${this.stableId}`,e),!1
          }let t=0;
          for(;
          this.sendingFlag&&t<40;
          )await this._sleep(5),t++;
          if(this.sendingFlag){
            this.sendingFlag=!1;
            continue
          }const n=8===e[0]?5:3;
          let a=!0;
          if(this.receivedData.length<n)a=!1;
          else for(let t=0;
          t<n;
          t++){
            if(1===this.receivedData[1])return!0;
            if(e[t]!==this.receivedData[t]){
              a=!1;
              break
            }
          }if(a)return!0;
          await this._sleep(20)
        }return!1
      }async _sendHIDBuffer(e){
        let t;
        const n=this._hidMutex;
        this._hidMutex=new Promise(e=>{
          t=e
        }),await n;
        try{
          return await this._sendHIDBufferInternal(e)
        }finally{
          t()
        }
      }async _getEepromBuffer(e,t){
        const n=new Uint8Array(16);
        n[0]=h.ReadFlashData,n[2]=e>>8&255,n[3]=255&e,n[4]=255&t,n[15]=239;
        const a=this._getCrc(n);
        if(n[15]=a-g,!await this._sendHIDBuffer(n))return!1;
        const r=Math.min(t,Math.max(0,this.receivedData.length-5));
        for(let t=0;
        t<r;
        t++)this.flashData[e+t]=this.receivedData[5+t];
        return!0
      }async _loadDeviceConfig(){
        this._syncToStore()
      }_parseKeyConfig(){
        const e=this.deviceInfo.mouseCfg.keysCount||6,t=[];
        for(let n=0;
        n<e;
        n++){
          const e=p.KeyFunction+4*n,a=this.flashData[e],r=this.flashData[e+1]<<8|this.flashData[e+2];
          t[n]={
            value:[a.toString(),`0x${r.toString(16).padStart(4,"0")}`]
          }
        }this.deviceInfo.mouseCfg.keys=t
      }async _readMouseFlash(){
        let e;
        const t=this._configMutex;
        this._configMutex=new Promise(t=>{
          e=t
        }),await t;
        let n=!1;
        try{
          this.deviceInfo.connectState=D.Connecting;
          const e=new Uint8Array(this.flashData);
          if(this.flashData.fill(255),n=await this._readDeviceFlash(0,256),"3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim()){
            const e=await this._readDeviceFlash(p.Sensor3955DPI,p.Sensor3955DPI+48);
            n=n&&e
          }return n?(await this._updateMouseInfo(),await this._getMouseFunctionKeys(),!0):(this.flashData.set(e),!1)
        }finally{
          e()
        }
      }async _readDeviceFlash(e,t){
        const n=new Uint8Array(16);
        n[0]=h.ReadFlashData,n[15]=239;
        let a=e,r=!0;
        for(;
        a<t;
        ){
          const e=t-a>10?10:t-a;
          n[2]=a>>8&255,n[3]=255&a,n[4]=e;
          const i=this._getCrc(n);
          n[15]=i-g;
          let o=0,s=!1;
          for(;
          o<3&&!s;
          ){
            if(await this._sendHIDBuffer(n)){
              let t=!0;
              if(this.receivedData.length<5+e)t=!1;
              else for(let e=0;
              e<5;
              e++)if(n[e]!==this.receivedData[e]){
                t=!1;
                break
              }if(t){
                for(let t=0;
                t<e;
                t++)this.flashData[a+t]=this.receivedData[t+5];
                s=!0
              }
            }s||(o++,await this._sleep(20))
          }s||(console.warn(`[JiangmengHIDDevice] Flash读取失败: addr=0x${a.toString(16)}`),r=!1),a+=10
        }return r
      }async _updateMouseInfo(){
        const{
          flashData:e,deviceInfo:t
        }=this,{
          mouseCfg:n
        }=t,a=s.Z.reportRateHzFromFlashByte(e[0]);
        void 0!==a&&(n.reportRate=a>t.maxReportRate?t.maxReportRate:a),n.maxReportRateHz=t.maxReportRate,n.sensor.lod=e[p.LOD],this._updateMouseDpi(),n.maxDpiStage=e[p.maxDpiStage],n.currentDpi=e[p.CurrentDPI],n.dpiEffect.mode=e[p.DPIEffectMode],n.dpiEffect.brightness=this._dpiLightBrightnessToIndex(e[p.DPIEffectBrightness]),n.dpiEffect.speed=e[p.DPIEffectSpeed],n.dpiEffect.state=1===e[p.DPIEffectState],n.lightEffect.mode=e[p.Light],n.lightEffect.color=s.Z.Buffer_To_Color(e,161),n.lightEffect.speed=Math.min(e[164],9),n.lightEffect.brightness=Math.min(e[165],9),n.lightEffect.state=1===e[167],n.lightEffect.movingOffState=1===e[p.MovingOffLight],n.sleepTime=e[p.SleepTime],n.debounceTime=e[p.DebounceTime],n.sensor.motionSync=1===e[p.MotionSync],n.sensor.performance=e[p.Performance],n.sensor.angle=1===e[p.Angle],n.sensor.ripple=1===e[p.Ripple],n.sensor.performanceState=1===e[p.PerformanceState];
        const r=e[p.SensorMode];
        n.sensor.sensorMode=2===r?256:r,this.deviceInfo.isWired&&(n.sensor.sensorMode=256);
        const i=e[p.AngleTune],o=i>127?i-256:i;
        n.sensor.angleTune=o;
        const c=p.SensorFPS20K;
        85==(e[c]+e[c+1]&255)?n.sensor.fps20k=e[c]?1:0:n.sensor.fps20k=0,this._parseTriggerFromFlash(e),this._parseDongleRGBFromFlash(),this._parseLongDistanceFromFlash()
      }_isLongDistanceFlashValid(){
        const e=p.LongDistance;
        if(this.flashData.length<=e)return!1;
        const t=this.flashData[e];
        return 0===t||1===t
      }_parseLongDistanceFromFlash(){
        return!!this._isLongDistanceFlashValid()&&(this.deviceInfo.mouseCfg.longDistance=1===this.flashData[p.LongDistance],!0)
      }async _persistLongDistanceToEeprom(){
        const e=this.deviceInfo.mouseCfg.longDistance?1:0,t=await this._setEepromValue(p.LongDistance,e);
        return t&&(this.flashData[p.LongDistance]=e),t
      }async _applyLongDistanceAfterBoardWrite(){
        if(!this.deviceInfo.isWired&&this.deviceInfo.mouseCfg.supportLongDistance&&this._isLongDistanceFlashValid())try{
          const e=1===this.flashData[p.LongDistance];
          await this.setLongDistance(e?1:0)
        }catch(e){
          console.warn("[JiangmengHIDDevice] apply long distance after board write failed",e)
        }
      }_isDongleRGBFlashValid(){
        const e=p.DongleRGB;
        if(this.flashData.length<=e+5)return!1;
        const t=this.flashData[e];
        return 255!==t&&254!==t
      }_parseDongleRGBFromFlash(){
        if(!this._isDongleRGBFlashValid())return!1;
        const e=p.DongleRGB,t=this.deviceInfo.mouseCfg.dongleRGBBar;
        return t.mode=this.flashData[e],t.color=this._bufferToColor(this.flashData,e+1),t.speed=this.flashData[e+4],t.brightness=this.flashData[e+5],!0
      }async _persistDongleRGBToEeprom(){
        const e=p.DongleRGB,t=this.deviceInfo.mouseCfg.dongleRGBBar,n=this._colorToBuffer(t.color),a=new Uint8Array([255&t.mode,n[0],n[1],n[2],255&t.speed,255&t.brightness,1,0]),r=await this._setEepromArray(e,a);
        return r&&this.flashData.set(a,e),r
      }async _applyDongleRGBAfterBoardWrite(){
        if(!this.deviceInfo.isWired&&this._isDongleRGBFlashValid())try{
          await this.setDeviceDongleRGB(),await this._getDongleRGB()
        }catch(e){
          console.warn("[JiangmengHIDDevice] apply dongle RGB after board write failed",e)
        }
      }_updateMouseDpi(){
        const e="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        for(let t=0;
        t<8;
        t++){
          const n=e?6*t+p.Sensor3955DPI:4*t+p.DPIValue,a=e?4:2,r=3&this.flashData[n+a],i=(48&this.flashData[n+a])>>4,o=(12&this.flashData[n+a])>>2,c=(192&this.flashData[n+a])>>6,u=e?this.flashData[n]+(this.flashData[n+1]<<8)+(o<<16):this.flashData[n]+(o<<8),l=e?this.flashData[n+2]+(this.flashData[n+3]<<8)+(c<<16):this.flashData[n+1]+(c<<8),d=this._convertDpiValue(u,!(1&~r),!(2&~r)),f=this._convertDpiValue(l,!(1&~i),!(2&~i));
          this.deviceInfo.mouseCfg.dpis[t].value=d,this.deviceInfo.mouseCfg.dpis[t].xValue=d,this.deviceInfo.mouseCfg.dpis[t].yValue=f;
          const m=p.DPIColor+4*t;
          this.deviceInfo.mouseCfg.dpis[t].color=s.Z.Buffer_To_Color(this.flashData,m)
        }
      }_syncDpiFromFlashAfterWrite(e){
        if(!e)return;
        const t=this.deviceInfo.mouseCfg;
        this._updateMouseDpi(),t.maxDpiStage=this.flashData[p.maxDpiStage],t.currentDpi=this.flashData[p.CurrentDPI],this._syncToStore()
      }_convertDpiValue(e,t,n){
        const a=this.deviceInfo.mouseCfg.sensor.cfg;
        let r=e;
        if(void 0!==a.values&&null!==a.values){
          let t=0;
          for(t=0;
          t<a.values.length&&a.values[t]!==e;
          t++);
          r=t*(a.range?.[0]?.step||50)+(a.range?.[0]?.min||0)
        }else r=(e+1)*(a.range?.[0]?.step||50);
        return t&&(r*=2),n&&(r*=2),r
      }_dpiLightBrightnessToIndex(e){
        if(e%30==0)return e/30+1;
        switch(e){
          case 16:return 1;
          case 128:default:return 5;
          case 230:return 9;
          case 255:return 10
        }
      }async _getMouseFunctionKeys(){
        if(this.deviceInfo.connectState===D.Connecting){
          this.deviceInfo.mouseCfg.shortCutKey=[],this.deviceInfo.mouseCfg.macros=[];
          for(let e=0;
          e<this.deviceInfo.mouseCfg.keysCount;
          e++){
            const t=4*e+96,n=(this.flashData[t+1]<<8)+this.flashData[t+2],a=this.flashData[t],r=[a.toString(16),"0x"+n.toString(16).padStart(4,"0")];
            if(this.deviceInfo.mouseCfg.keys[e]={
              value:r
            },a===S.ShortcutKey){
              const t=await this._getShortcutKeyData(e);
              this.deviceInfo.mouseCfg.shortCutKey[e]=t?this._parseShortcutKey(e):{
                isMedia:!1,contexts:[]
              }
            }else this.deviceInfo.mouseCfg.shortCutKey[e]={
              isMedia:!1,contexts:[]
            };
            const i=this.flashData[t+2];
            if(a===S.Macro){
              const t=await this._getMacroData(e)?this._parseMacro(e):null;
              this.deviceInfo.mouseCfg.macros[e]={
                name:t?.name||"",contexts:t?.contexts||[],cycleTimes:i
              }
            }else this.deviceInfo.mouseCfg.macros[e]={
              name:"",contexts:[],cycleTimes:0
            }
          }this._syncToStore()
        }
      }async _getShortcutKeyData(e){
        const t=p.ShortcutKey+32*e;
        return await this._readDeviceFlash(t,t+32)
      }_parseShortcutKey(e){
        const t=p.ShortcutKey+32*e,n=this.flashData[t];
        if(255===n||0===n)return{
          isMedia:!1,contexts:[]
        };
        const a=Math.min(n,32),r=[];
        for(let e=0;
        e<Math.floor(a/2)&&!(t+3*e+3>=t+32);
        e++){
          const n=15&this.flashData[t+3*e+1],a=(this.flashData[t+3*e+3]<<8)+this.flashData[t+3*e+2];
          r.push({
            type:n,value:a
          })
        }return 1===r.length&&2===r[0].type?{
          isMedia:!0,contexts:[{
            type:r[0].type,value:"0x"+r[0].value.toString(16).padStart(4,"0").toUpperCase()
          }]
        }:{
          isMedia:!1,contexts:r
        }
      }_updateMouseShortcutKey(e){
        return this._parseShortcutKey(e)
      }async _getMacroName(e){
        const t=p.Macro+384*e;
        if(!await this._getEepromBuffer(t,10))return!1;
        const n=this.flashData[t]+1;
        if(n>10&&n<=31){
          const e=n-10;
          await this._getEepromBuffer(t+10,e)
        }return!0
      }async _getMacroContext(e){
        const t=p.Macro+384*e+31;
        if(!await this._getEepromBuffer(t,10))return!1;
        const n=this.flashData[t];
        if(n>2&&n<=70){
          const e=5*n+2;
          if(e>10){
            const n=e-10;
            await this._getEepromBuffer(t+10,n)
          }
        }return!0
      }async _getMacroData(e){
        return await this._getMacroName(e),await this._getMacroContext(e),!0
      }_parseMacro(e){
        const t=p.Macro+384*e,n=this.flashData[t],a=this.flashData[t+31];
        if(!(n<=30&&n>0&&a<=70))return null;
        const r=new Uint8Array(n);
        for(let e=0;
        e<n;
        e++)r[e]=this.flashData[t+1+e];
        const i=this._utf8ToString(r),o=[];
        for(let e=0;
        e<a;
        e++){
          const n=this.flashData[t+32+5*e];
          let a=n>>6;
          a=2===a?0:1;
          const r=15&n,i=(this.flashData[t+32+5*e+2]<<8)+this.flashData[t+32+5*e+1],s=(this.flashData[t+32+5*e+3]<<8)+this.flashData[t+32+5*e+4];
          o.push({
            status:a,type:r,value:i,delay:s
          })
        }return{
          name:i,contexts:o
        }
      }async _getCurrentConfig(){
        await this._sendCommand(h.GetCurrentConfig)
      }async _getDeviceVersion(){
        await this._sendCommand(h.ReadVersionID)
      }async _getDongleVersion(){
        await this._sendCommand(h.GetDongleVersion)
      }async _getDongleRGB(){
        await this._sendCommand(h.GetDongleRGB)
      }async _getLongDistance(){
        await this._sendCommand(h.GetLongRangeMode)
      }_getCrc(e){
        let t=0;
        for(let n=0;
        n<e.length-1;
        n++)t+=e[n];
        return t&=255,85-t
      }_sleep(e){
        return new Promise(t=>setTimeout(t,e))
      }_dispatchEvent(e,t){
        "undefined"!=typeof window&&window.dispatchEvent(new CustomEvent(e,{
          detail:t
        }))
      }_syncToStore(){
        if("undefined"==typeof window)return void console.warn("[_syncToStore] window 不存在");
        const e=function(){
          try{
            if("undefined"!=typeof localStorage){
              const e=localStorage.getItem("mouseCurrentStableId");
              if(e){
                const t=l.HW.getAllDevices();
                return(0,u.BP)(e,t)??e
              }
            }
          }catch{

          }try{
            const e=d.default.getCurrentDevice();
            if(e&&"object"==typeof e&&"getStableId"in e&&"function"==typeof e.getStableId)return e.getStableId()
          }catch{

          }return null
        }();
        (null==e||(0,a.zdH)(e,this.stableId)||(0,a.u16)(e,this.stableId))&&(0,l.syncMouseDeviceInfoToSubApp)({
          ...this.deviceInfo
        })
      }_syncSleepToWindow(e){
        "undefined"!=typeof window&&(window.__MOUSE_SLEEP_MAP__=window.__MOUSE_SLEEP_MAP__??{

        },window.__MOUSE_SLEEP_MAP__[this.stableId]=e)
      }_syncOnlineToWindow(e){
        "undefined"!=typeof window&&(window.__MOUSE_ONLINE_MAP__=window.__MOUSE_ONLINE_MAP__??{

        },window.__MOUSE_ONLINE_MAP__[this.stableId]=e)
      }_clearTimer(e){
        this.timers[e]&&(clearInterval(this.timers[e]),this.timers[e]=null)
      }_clearAllTimers(){
        Object.keys(this.timers).forEach(e=>{
          this._clearTimer(e)
        })
      }async close(){
        await this._clearPCDriverOnlineIfNeeded(),this._unregisterKeyCalibrationBackgroundPolling(),this._clearAllTimers();
        const e=this.deviceInfo.mouseCfg?.keyCalibrationParam;
        if(e&&(e.init=!1),this.deviceInfo.batteryOptimize=!1,this.deviceInfo.batteryOptimizeInit=!1,this.deviceInfo.deviceOpen=!1,this.deviceInfo.online=!1,this.deviceInfo.sleeping=!0,this._syncOnlineToWindow(!1),this._syncSleepToWindow(!0),this.getBatteryFlag=!1,!this.visit&&this.device&&this.device.opened&&this.device.close)try{
          await this.device.close()
        }catch(e){
          console.error(`[JiangmengHIDDevice] 关闭设备失败: ${this.stableId}`,e)
        }
      }getDeviceInfo(){
        return this.deviceInfo
      }getStableId(){
        return this.stableId
      }async _setEepromValue(e,t){
        const n=new Uint8Array(16);
        n[0]=h.WriteFlashData,n[2]=e>>8&255,n[3]=255&e,n[4]=2,n[5]=t,n[6]=85-t,n[15]=239;
        const a=this._getCrc(n);
        n[15]=a-g;
        const r=await this._sendHIDBuffer(n);
        return r&&(this.flashData[e]=t,this.flashData[e+1]=n[6]),r
      }async _setEepromArray(e,t){
        let n=e,a=0;
        for(;
        a<t.length;
        ){
          const e=Math.min(10,t.length-a),r=new Uint8Array(16);
          r[0]=h.WriteFlashData,r[2]=n>>8&255,r[3]=255&n,r[4]=e;
          for(let n=0;
          n<e;
          n++)r[5+n]=t[a+n];
          r[15]=239;
          const i=this._getCrc(r);
          if(r[15]=i-g,!await this._sendHIDBuffer(r))return console.error("[_setEepromArray] 分包发送失败",{
            addr:"0x"+n.toString(16),offset:a,chunkLength:e
          }),!1;
          for(let r=0;
          r<e;
          r++)this.flashData[n+r]=t[a+r];
          n+=e,a+=e
        }return!0
      }async setLOD(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.LOD,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.lod=e,this._syncToStore()),t
        }return!1
      }async setDebounceTime(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.DebounceTime,e);
          return t&&(this.deviceInfo.mouseCfg.debounceTime=e,this._syncToStore()),t
        }return!1
      }async setMotionSync(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.MotionSync,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.motionSync=1===e,this._syncToStore()),t
        }return!1
      }async setSleepTime(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.SleepTime,e);
          return t&&(this.deviceInfo.mouseCfg.sleepTime=e,this._syncToStore()),t
        }return!1
      }async setAngle(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.Angle,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.angle=1===e,this._syncToStore()),t
        }return!1
      }async setRipple(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.Ripple,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.ripple=1===e,this._syncToStore()),t
        }return!1
      }async setSensorFPS20k(e){
        if(!await this._getDeviceOnline())return!1;
        const t=e?1:0,n=await this._setEepromValue(p.SensorFPS20K,t);
        return n&&(this.deviceInfo.mouseCfg.sensor.fps20k=t,this._syncToStore()),n
      }async _setReportRateOnly(e){
        if(!await this._getDeviceOnline())return!1;
        let t=1;
        t=e<=1e3?1e3/e:e/2e3*16;
        const n=await this._setEepromValue(p.ReportRate,t);
        return n&&(this.deviceInfo.mouseCfg.reportRate=e,this._syncToStore()),n
      }async _setSensorModeEepromOnly(e){
        if(this.deviceInfo.isWired)return!1;
        if(!await this._getDeviceOnline())return!1;
        const t=256===e?2:255&e,n=await this._setEepromValue(p.SensorMode,t);
        return n&&(this.deviceInfo.mouseCfg.sensor.sensorMode=e,this._syncToStore()),n
      }async setSensorMode(e){
        if(this.deviceInfo.isWired)return!1;
        if(!await this._getDeviceOnline())return!1;
        const t=(0,f.$R)(e,this.deviceInfo.mouseCfg.reportRate,this.deviceInfo.maxReportRate);
        if(void 0!==t&&!await this._setReportRateOnly(t))return!1;
        const n=await this._setSensorModeEepromOnly(e);
        return(0,f.yv)(),n
      }async setAngleTune(e){
        if(await this._getDeviceOnline()){
          const t=Math.round(e),n=t<0?t+256:t;
          0!==t?1!==this.flashData[p.AngleTuneState]&&await this._setEepromValue(p.AngleTuneState,1):0!==this.flashData[p.AngleTuneState]&&await this._setEepromValue(p.AngleTuneState,0);
          const a=await this._setEepromValue(p.AngleTune,255&n);
          return a&&(this.deviceInfo.mouseCfg.sensor.angleTune=t,this._syncToStore()),a
        }return!1
      }_dpiValueToEepromValue(e){
        let t=0,n=0,a=1,r=-1;
        const i=this.deviceInfo.mouseCfg.sensor.cfg||{

        },o=Array.isArray(i.range)?i.range:[],s=Number(o?.[0]?.step)||50,c=Number(o?.[0]?.min)||0;
        for(r=o.length-1;
        r>=0&&!(e>=(o?.[r]?.min||0));
        r--);
        if(o.length>0&&r>=0&&(n=Number(o[r]?.DPIex)||0,3===r?a=4:1!==r&&2!==r||(a=2)),t=e/a,Array.isArray(i.values)&&i.values.length>0){
          const e=Math.round((t-c)/s),n=Math.max(0,Math.min(i.values.length-1,e));
          t=Number(i.values[n])||0
        }else t=Math.round(t/s)-1,t="3955"===String(this.deviceInfo.mouseCfg.sensor?.type).trim()?Math.max(0,Math.min(262143,t)):Math.max(0,Math.min(1023,t));
        return{
          val:t,dpiEx:n,div:a
        }
      }_pack3955DpiControlByteLinked(e,t){
        const n=255&e,a=255&t;
        let r=n<<2|n<<6|a|a<<4;
        return r|=a,255&r
      }_pack3955DpiControlByteXY(e,t,n,a){
        return 255&((255&e)<<2|(255&t)<<6|255&n|(255&a)<<4)
      }_decode3955SlotHumanDpi(e){
        const t=e[4],n=3&t,a=(48&t)>>4,r=(12&t)>>2,i=(192&t)>>6,o=e[0]+(e[1]<<8)+(r<<16),s=e[2]+(e[3]<<8)+(i<<16);
        return{
          x:this._convertDpiValue(o,!(1&~n),!(2&~n)),y:this._convertDpiValue(s,!(1&~a),!(2&~a))
        }
      }async setMaxDPI(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.maxDpiStage,e);
          return this._syncDpiFromFlashAfterWrite(t),t
        }return!1
      }async setCurrentDPI(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.CurrentDPI,e);
          return this._syncDpiFromFlashAfterWrite(t),t
        }return!1
      }async setDPIValue(e,t){
        const n=await this._getDeviceOnline(),a="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(n){
          const n=this._dpiValueToEepromValue(t),r=a?p.Sensor3955DPI+6*e:p.DPIValue+4*e,i=a?new Uint8Array(6):new Uint8Array(4);
          if(a){
            const e=n.val>>16&255;
            i[0]=255&n.val,i[1]=n.val>>8&255,i[2]=255&n.val,i[3]=n.val>>8&255,i[4]=this._pack3955DpiControlByteLinked(e,n.dpiEx),i[5]=this._getCrc(i)
          }else i[0]=255&n.val,i[1]=255&n.val,i[2]=(n.val>>8&3)<<6|(n.val>>8&3)<<2|51&n.dpiEx,i[3]=this._getCrc(i);
          const o=await this._setEepromArray(r,i);
          return this._syncDpiFromFlashAfterWrite(o),o
        }return!1
      }async setDPIValue_XAxis(e,t){
        const n=await this._getDeviceOnline(),a="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(n){
          const n=this._dpiValueToEepromValue(t),r=a?p.Sensor3955DPI+6*e:p.DPIValue+4*e,i=a?new Uint8Array([this.flashData[r],this.flashData[r+1],this.flashData[r+2],this.flashData[r+3],this.flashData[r+4],this.flashData[r+5]]):new Uint8Array([this.flashData[r],this.flashData[r+1],this.flashData[r+2],this.flashData[r+3]]);
          if(a){
            const e=this._decode3955SlotHumanDpi(i),t=this._dpiValueToEepromValue(e.y),a=n.val>>16&255,r=t.val>>16&255;
            i[0]=255&n.val,i[1]=n.val>>8&255,i[4]=this._pack3955DpiControlByteXY(a,r,n.dpiEx,t.dpiEx),i[5]=this._getCrc(i)
          }else{
            const e=n,t=i[2]>>6&3,a=48&i[2];
            i[0]=255&e.val;
            const r=e.val>>8&3;
            i[2]=t<<6|r<<2|a|3&e.dpiEx,i[3]=this._getCrc(i)
          }const o=await this._setEepromArray(r,i);
          return this._syncDpiFromFlashAfterWrite(o),o
        }return!1
      }async setDPIValue_YAxis(e,t){
        const n=await this._getDeviceOnline(),a="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(n){
          const n=this._dpiValueToEepromValue(t),r=a?p.Sensor3955DPI+6*e:p.DPIValue+4*e,i=a?new Uint8Array([this.flashData[r],this.flashData[r+1],this.flashData[r+2],this.flashData[r+3],this.flashData[r+4],this.flashData[r+5]]):new Uint8Array([this.flashData[r],this.flashData[r+1],this.flashData[r+2],this.flashData[r+3]]);
          if(a){
            const e=this._decode3955SlotHumanDpi(i),t=this._dpiValueToEepromValue(e.x),a=t.val>>16&255,r=n.val>>16&255;
            i[2]=255&n.val,i[3]=n.val>>8&255,i[4]=this._pack3955DpiControlByteXY(a,r,t.dpiEx,n.dpiEx),i[5]=this._getCrc(i)
          }else{
            const e=n,t=i[2]>>2&3,a=3&i[2];
            i[1]=255&e.val;
            const r=e.val>>8&3;
            i[2]=r<<6|t<<2|48&e.dpiEx|a,i[3]=this._getCrc(i)
          }const o=await this._setEepromArray(r,i);
          return this._syncDpiFromFlashAfterWrite(o),o
        }return!1
      }async setDPIValue_XYAxis(e,t,n){
        const a=await this._getDeviceOnline(),r="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(a){
          const a=this._dpiValueToEepromValue(t),i=this._dpiValueToEepromValue(n),o=r?p.Sensor3955DPI+6*e:p.DPIValue+4*e,s=r?new Uint8Array(6):new Uint8Array(4);
          r?(s[0]=255&a.val,s[1]=a.val>>8&255,s[2]=255&i.val,s[3]=i.val>>8&255,s[4]=this._pack3955DpiControlByteXY(a.val>>16&255,i.val>>16&255,a.dpiEx,i.dpiEx),s[5]=this._getCrc(s)):(s[0]=255&a.val,s[1]=255&i.val,s[2]=(i.val>>8&3)<<6|(a.val>>8&3)<<2|48&i.dpiEx|3&a.dpiEx,s[3]=this._getCrc(s));
          const c=await this._setEepromArray(o,s);
          return this._syncDpiFromFlashAfterWrite(c),c
        }return!1
      }async setDPIColor(e,t){
        if(await this._getDeviceOnline()){
          const n=p.DPIColor+4*e,a=this._colorToBuffer(t),r=new Uint8Array([a[0],a[1],a[2],0]);
          r[3]=0,r[3]=this._getCrc(r);
          const i=await this._setEepromArray(n,r);
          return i&&this.deviceInfo.mouseCfg.dpis[e]&&(this.deviceInfo.mouseCfg.dpis[e].color=s.Z.Buffer_To_Color(this.flashData,n)),i
        }return!1
      }async setDPILightMode(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.DPIEffectMode,e);
          return t&&(this.deviceInfo.mouseCfg.dpiEffect.mode=e),t
        }return!1
      }async setDPILightBrightness(e){
        if(await this._getDeviceOnline()){
          const t=this._indexToDPILightBrightness(e),n=await this._setEepromValue(p.DPIEffectBrightness,t);
          return n&&(this.deviceInfo.mouseCfg.dpiEffect.brightness=e),n
        }return!1
      }async setDPILightSpeed(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.DPIEffectSpeed,e);
          return t&&(this.deviceInfo.mouseCfg.dpiEffect.speed=e),t
        }return!1
      }async setDPILightState(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.DPIEffectState,e?1:0);
          return t&&(this.deviceInfo.mouseCfg.dpiEffect.state=e),t
        }return!1
      }async setDPILightOff(){
        return await this.setDPILightState(!1)
      }_indexToDPILightBrightness(e){
        const t={
          1:16,5:128,9:230,10:255
        };
        return t[e]?t[e]:e>=2&&e<=8?30*(e-1):128
      }async setReportRate(e){
        if(!await this._setReportRateOnly(e))return!1;
        if(!this.deviceInfo.isWired)try{
          const t=(0,f.o4)(e,(0,f.pJ)(this.deviceInfo.mouseCfg?.sensor?.sensorMode));
          void 0!==t&&await this._setSensorModeEepromOnly(t)
        }catch{

        }return(0,f.yv)(),!0
      }async setPerformanceState(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.PerformanceState,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.performanceState=1===e,this._syncToStore()),t
        }return!1
      }async setPerformanceTime(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.PerformanceTime,e);
          return t&&(this.deviceInfo.mouseCfg.sensor.performance=e,this._syncToStore()),t
        }return!1
      }_colorToBuffer(e){
        const t=e.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/);
        return t?new Uint8Array([parseInt(t[1]),parseInt(t[2]),parseInt(t[3])]):new Uint8Array([0,0,0])
      }_bufferToColor(e,t=0){
        return`rgb(${e[t]},${e[t+1]},${e[t+2]})`
      }_stringToUTF8(e){
        return(new TextEncoder).encode(e)
      }_utf8ToString(e){
        return(new TextDecoder).decode(e)
      }async setKeyFunction(e,t){
        if(await this._getDeviceOnline()){
          const n=p.KeyFunction+4*e,a=new Uint8Array(4);
          a[0]=t.type,a[1]=t.param>>8,a[2]=255&t.param,a[3]=0,a[3]=this._getCrc(a);
          const r=await this._setEepromArray(n,a);
          if(r){
            const n=[t.type.toString(16),"0x"+t.param.toString(16).padStart(4,"0")];
            this.deviceInfo.mouseCfg.keys[e]={
              value:n
            }
          }return r
        }return!1
      }async setMultimedia(e,t){
        if(console.log("[setMultimedia] 开始",{
          index:e,multimedia:t
        }),await this._getDeviceOnline()){
          const n=p.KeyFunction+4*e,a=new Uint8Array(4);
          a[0]=S.ShortcutKey,a[1]=e>>8,a[2]=255&e,a[3]=0,a[3]=this._getCrc(a),console.log("[setMultimedia] 写入 KeyFunction",{
            addr:n.toString(16),data:Array.from(a).map(e=>"0x"+e.toString(16).padStart(2,"0")).join(" ")
          });
          const r=await this._setEepromArray(n,a);
          if(console.log("[setMultimedia] KeyFunction 结果",r),!r)return console.error("[setMultimedia] KeyFunction 写入失败"),!1;
          await new Promise(e=>setTimeout(e,50));
          const i=p.ShortcutKey+32*e,o="string"==typeof t?parseInt(t.replace(/^0x/i,""),16):t,s=new Uint8Array(8);
          s[0]=2,s[1]=130,s[2]=255&o,s[3]=o>>8,s[4]=66,s[5]=255&o,s[6]=o>>8,s[7]=0,s[7]=this._getCrc(s);
          const c=await this._setEepromArray(i,s);
          if(c){
            for(let e=0;
            e<s.length;
            e++)this.flashData[i+e]=s[e];
            this.deviceInfo.mouseCfg.keys[e]={
              value:["5",`0x${e.toString(16).padStart(4,"0")}`]
            };
            const t=this._updateMouseShortcutKey(e);
            this.deviceInfo.mouseCfg.shortCutKey||(this.deviceInfo.mouseCfg.shortCutKey=[]),this.deviceInfo.mouseCfg.shortCutKey[e]=t,this._syncToStore()
          }return c
        }return!1
      }async setShortcutKey(e,t){
        if(!await this._getDeviceOnline())return!1;
        if(!Array.isArray(t)||0===t.length)return console.error("[setShortcutKey] shortCut 为空",t),!1;
        const n=t.slice(0,5),a=p.KeyFunction+4*e,r=new Uint8Array(4);
        if(r[0]=S.ShortcutKey,r[1]=e>>8,r[2]=255&e,r[3]=0,r[3]=this._getCrc(r),!await this._setEepromArray(a,r))return!1;
        await this._sleep(50);
        const o=p.ShortcutKey+32*e,s=[];
        s.push(2*n.length);
        for(let e=0;
        e<n.length;
        e++){
          const t=i.Z.textToHID(n[e]);
          if(!t){
            console.warn("[setShortcutKey] 未找到 HID 映射:",n[e]);
            continue
          }const a="string"==typeof t.type?parseInt(t.type,10):t.type;
          s.push(15&a|128),s.push(255&t.value),s.push(t.value>>8&255)
        }for(let e=0;
        e<n.length;
        e++){
          const t=i.Z.textToHID(n[n.length-1-e]);
          if(!t)continue;
          const a="string"==typeof t.type?parseInt(t.type,10):t.type;
          s.push(15&a|64),s.push(255&t.value),s.push(t.value>>8&255)
        }s.push(0);
        const c=Uint8Array.from(s);
        c[c.length-1]=this._getCrc(c);
        const u=await this._setEepromArray(o,c);
        if(u){
          for(let e=0;
          e<c.length;
          e++)this.flashData[o+e]=c[e];
          this.deviceInfo.mouseCfg.keys[e]={
            value:[S.ShortcutKey.toString(16),"0x"+e.toString(16).padStart(4,"0")]
          };
          const t=this._updateMouseShortcutKey(e);
          this.deviceInfo.mouseCfg.shortCutKey||(this.deviceInfo.mouseCfg.shortCutKey=[]),this.deviceInfo.mouseCfg.shortCutKey[e]=t,this._syncToStore()
        }return u
      }async setMacroName(e,t){
        if(await this._getDeviceOnline()){
          const n=this._stringToUTF8(t),a=new Uint8Array(31);
          a.fill(255),a[0]=n.length;
          for(let e=0;
          e<n.length&&e<30;
          e++)a[e+1]=n[e];
          const r=p.Macro+384*e,i=await this._setEepromArray(r,a);
          return i&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].name=t,this._syncToStore()),i
        }return!1
      }async setMacroContext(e,t){
        if(await this._getDeviceOnline()){
          const n=[];
          n[0]=t.length;
          for(let e=0;
          e<t.length;
          e++){
            const a=((0===t[e].status?2:1)<<6)+t[e].type;
            n.push(a),n.push(255&t[e].value),n.push(t[e].value>>8),n.push(t[e].delay>>8),n.push(255&t[e].delay)
          }n.push(0);
          const a=Uint8Array.from(n);
          a[a.length-1]=this._getCrc(a);
          const r=p.Macro+384*e+31,i=await this._setEepromArray(r,a);
          return i&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].contexts=t,this._syncToStore()),i
        }return!1
      }async setMacro(e,t){
        if(await this._getDeviceOnline()){
          const n=t.name,a=t.contexts,r=this._stringToUTF8(n),i=new Uint8Array(33+5*a.length);
          i.fill(255),i[0]=r.length;
          for(let e=0;
          e<r.length&&e<30;
          e++)i[e+1]=r[e];
          i[31]=a.length;
          const o=[];
          for(let e=0;
          e<a.length;
          e++){
            const t=((0===a[e].status?2:1)<<6)+a[e].type;
            o.push(t),o.push(255&a[e].value),o.push(a[e].value>>8),o.push(a[e].delay>>8),o.push(255&a[e].delay)
          }o.push(0);
          const s=Uint8Array.from(o);
          s[s.length-1]=this._getCrc(s)-a.length;
          for(let e=0;
          e<s.length;
          e++)i[32+e]=s[e];
          const c=p.Macro+384*e,u=await this._setEepromArray(c,i);
          return u&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].name=n,this.deviceInfo.mouseCfg.macros[e].contexts=a,this._syncToStore()),u
        }return!1
      }async restoreMacro(e){
        if(await this._getDeviceOnline()){
          const t=new Uint8Array(384);
          t.fill(255);
          const n={
            name:"",contexts:[],cycleTimes:1
          };
          this.deviceInfo.mouseCfg.macros[e]=n;
          const a=p.Macro+384*e,r=await this._setEepromArray(a,t);
          return r&&this._syncToStore(),r
        }return!1
      }async setMovingOffState(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.MovingOffState,e);
          return t&&(this.deviceInfo.mouseCfg.lightEffect.movingOffState=1===e,this._syncToStore()),t
        }return!1
      }async getDeviceDongleRGB(){
        return await this._getEepromBuffer(p.DongleRGB,8)
      }async setDeviceDongleRGB(){
        if(await this._getDeviceOnline()){
          const e=new Uint8Array(10);
          e[0]=this.deviceInfo.mouseCfg.dongleRGBBar.mode;
          const t=this._colorToBuffer(this.deviceInfo.mouseCfg.dongleRGBBar.color);
          e[1]=t[0],e[2]=t[1],e[3]=t[2],e[4]=this.deviceInfo.mouseCfg.dongleRGBBar.speed,e[5]=this.deviceInfo.mouseCfg.dongleRGBBar.brightness,e[6]=1,e[7]=0,e[8]=0,e[9]=0;
          const n=await this._sendCommandWithValue(h.SetDongleRGB,Array.from(e));
          return n&&await this._persistDongleRGBToEeprom(),n
        }return!1
      }async _setMouseLight(){
        const e=new Uint8Array(7);
        e[0]=this.deviceInfo.mouseCfg.lightEffect.mode;
        const t=this._colorToBuffer(this.deviceInfo.mouseCfg.lightEffect.color);
        return e[1]=t[0],e[2]=t[1],e[3]=t[2],e[4]=this.deviceInfo.mouseCfg.lightEffect.speed,e[5]=this.deviceInfo.mouseCfg.lightEffect.brightness,e[6]=this._getCrc(e.slice(0,6)),await this._setEepromArray(p.Light,e)
      }async setLightMode(e){
        if(await this._getDeviceOnline()){
          this.deviceInfo.mouseCfg.lightEffect.mode=e;
          const t=await this._setMouseLight();
          return t&&this._syncToStore(),t
        }return!1
      }async setLightBrightness(e){
        if(await this._getDeviceOnline()){
          this.deviceInfo.mouseCfg.lightEffect.brightness=e;
          const t=await this._setMouseLight();
          return t&&this._syncToStore(),t
        }return!1
      }async setLightSpeed(e){
        if(await this._getDeviceOnline()){
          this.deviceInfo.mouseCfg.lightEffect.speed=e;
          const t=await this._setMouseLight();
          return t&&this._syncToStore(),t
        }return!1
      }async setLightColor(e){
        if(await this._getDeviceOnline()){
          const t=this._colorToBuffer(e);
          this.deviceInfo.mouseCfg.lightEffect.color=this._bufferToColor(t,0);
          const n=await this._setMouseLight();
          return n&&this._syncToStore(),n
        }return!1
      }async setDeviceLightMode(e){
        return!!await this._getDeviceOnline()&&(this.deviceInfo.mouseCfg.dongleRGBBar.mode=e,await this.setDeviceDongleRGB())
      }async setDeviceLightBrightness(e){
        return!!await this._getDeviceOnline()&&(this.deviceInfo.mouseCfg.dongleRGBBar.brightness=e,await this.setDeviceDongleRGB())
      }async setDeviceLightSpeed(e){
        return!!await this._getDeviceOnline()&&(this.deviceInfo.mouseCfg.dongleRGBBar.speed=e,await this.setDeviceDongleRGB())
      }async setDeviceLightColor(e){
        if(await this._getDeviceOnline()){
          const t=this._colorToBuffer(e);
          return this.deviceInfo.mouseCfg.dongleRGBBar.color=this._bufferToColor(t,0),await this.setDeviceDongleRGB()
        }return!1
      }async deviceRestore(){
        if(!await this._getDeviceOnline())return!1;
        const e=await this._sendCommand(h.ClearSetting);
        await this._sleep(1500);
        try{
          this.deviceInfo.connectState=D.Connecting,await this._readMouseFlash(),await this._getCurrentConfig(),await this._getDeviceVersion(),await this._getDongleVersion(),await this._getDongleRGB(),this.deviceInfo.isWired||await this._getLongDistance(),this.deviceInfo.connectState=D.Connected,this._syncToStore()
        }catch(e){
          console.warn("[JiangmengHIDDevice] deviceRestore 后重读参数失败",e)
        }return e
      }async setDeviceProfile(e){
        const t=Math.max(0,Math.min(3,e));
        if(!await this._getDeviceOnline())return!1;
        if(!await this._sendCommandWithValue(h.SetCurrentConfig,[t]))return!1;
        this.deviceInfo.profile=t,this.deviceInfo.connectState=D.Connected,this._syncToStore();
        const n=++this._profileSeq;
        return(async()=>{
          try{
            if(await this._sleep(200),this._profileSeq!==n)return;
            if(await this._readMouseFlash(),await this._getDongleRGB(),this._profileSeq!==n)return;
            this.deviceInfo.connectState=D.Connected,this._syncToStore(),(0,f.yv)()
          }catch{

          }
        })(),!0
      }async setLongDistance(e){
        if(!await this._getDeviceOnline())return!1;
        const t=[1===e?1:0,0,0,0,0,0,0,0,0,0];
        await this._sendCommandWithValue(h.SetLongRangeMode,t),await this._sleep(20);
        try{
          await this._getLongDistance()
        }catch{
          this.deviceInfo.mouseCfg.longDistance=1===e
        }return await this._persistLongDistanceToEeprom(),this._syncToStore(),this.deviceInfo.mouseCfg.longDistance===(1===e)
      }setVisitMode(e){
        this.visit=e
      }setDriverOnline(e){
        this.driverOnlineFlag=e,e?this._syncPCDriverOnlineIfNeeded():this._clearPCDriverOnlineIfNeeded()
      }setPairCID(e){
        this.pairCID=e
      }async enterPairMode(){
        const e=new Uint8Array(16);
        e.fill(0),e[0]=h.DongleEnterPair,e[4]=2,e[5]=0,e[6]=0,e[7]=255&this.pairCID,e[15]=239;
        const t=this._getCrc(e);
        return e[15]=t-g,await this._sendHIDBuffer(e)
      }async getPairResult(){
        return await this._sendCommand(h.GetPairState),await new Promise(e=>setTimeout(e,60)),this.pairResult
      }async getDeviceVersion(){
        const e=new Uint8Array(64);
        return e.fill(0),e[0]=g,e[1]=h.ReadVersionID,await this._sendHIDBuffer(e),await new Promise(e=>setTimeout(e,100)),this.deviceInfo.version?.device||""
      }async getDongleVersion(){
        const e=new Uint8Array(64);
        return e.fill(0),e[0]=g,e[1]=h.GetDongleVersion,await this._sendHIDBuffer(e),await new Promise(e=>setTimeout(e,100)),this.deviceInfo.version?.dongle||""
      }async writeMouseFlash(e){
        if(!await this._getDeviceOnline())return!1;
        const t=Math.min(e.length,512);
        if(t<=0)return!1;
        let n=!0;
        for(let a=0;
        a<t;
        a+=10){
          const r=Math.min(10,t-a),i=e.subarray(a,a+r),o=await this._setEepromArray(a,i);
          if(n=n&&o,!o)break;
          await this._sleep(20)
        }return!!n&&(this.flashData.set(e.subarray(0,t)),await this.readBoardFlash({
          applyPeripheralSync:!0
        }),this.deviceInfo.connectState=D.Connected,this._syncToStore(),!0)
      }async readBoardFlash(e){
        let t;
        const n=this._configMutex;
        this._configMutex=new Promise(e=>{
          t=e
        }),await n;
        try{
          this.deviceInfo.connectState=D.Connecting,this.flashData.fill(255),await this._readDeviceFlash(0,512),"3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim()&&await this._readDeviceFlash(p.Sensor3955DPI,p.Sensor3955DPI+48),await this._updateMouseInfo(),await this._getMouseFunctionKeys(),(e?.applyPeripheralSync??e?.applyDongleRGB??!1)&&(await this._applyDongleRGBAfterBoardWrite(),await this._applyLongDistanceAfterBoardWrite()),this.deviceInfo.connectState=D.Connected
        }finally{
          t()
        }
      }async readMouseFlash(){
        await this.readBoardFlash()
      }async setButtonTrigger(e,t){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const n=0===e?p.LeftTrigger:p.RightTrigger,a=0===e?"left":"right",r=await this._setEepromValue(n,t);
        return r&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[a].triggerPoint=t,this._syncToStore()),r
      }async setButtonFastTrigger(e,t,n){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const a=((1&t)<<7)+(127&n),r=0===e?p.LeftFastTrigger:p.RightFastTrigger,i=0===e?"left":"right",o=await this._setEepromValue(r,a);
        return o&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[i].fastTriggerState=1&t,this.deviceInfo.mouseCfg.trigger[i].fastTrigger=127&n,this._syncToStore()),o
      }async setButtonTactileFeedback(e,t,n){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const a=((1&t)<<7)+(15&n),r=0===e?p.LeftTactileFeedback:p.RightTactileFeedback,i=0===e?"left":"right",o=await this._setEepromValue(r,a);
        return o&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[i].buttonSound=1&t,this.deviceInfo.mouseCfg.trigger[i].tactileFeedback=15&n,this._syncToStore()),o
      }async setMagneticMicroswitchCal(e,t=0,n=3){
        if(!await this._getDeviceOnline())return!1;
        1===e&&(this.driverOnlineFlag=!0,await this._setPCDriverStatus(1));
        const a=Array.from({
          length:8
        },()=>0);
        a[0]=e?1:0,a[1]=t,a[2]=n;
        const r=await this._sendCommandWithValue(h.SetMagneticMicroswitchCal,a);
        if(!this.isInductiveTriggerModule())if(r&&1===e){
          this._hallCalibratingActive=!0,this._ensureTriggerCfg();
          const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal;
          e&&(e.state=1,e.type=t,e.key=n,e.left.pressCalCompleted=!1,e.left.releaseCalCompleted=!1,e.right.pressCalCompleted=!1,e.right.releaseCalCompleted=!1,this._syncToStore())
        }else r&&0===e&&(this._hallCalibratingActive=!1);
        return r
      }
    }
  },79538:(e,t,n)=>{
    n.d(t,{
      Z:()=>i
    });
    const a={
      Escape:{
        value:41,text:"Esc",type:1
      },F1:{
        value:58,text:"F1",type:1
      },F2:{
        value:59,text:"F2",type:1
      },F3:{
        value:60,text:"F3",type:1
      },F4:{
        value:61,text:"F4",type:1
      },F5:{
        value:62,text:"F5",type:1
      },F6:{
        value:63,text:"F6",type:1
      },F7:{
        value:64,text:"F7",type:1
      },F8:{
        value:65,text:"F8",type:1
      },F9:{
        value:66,text:"F9",type:1
      },F10:{
        value:67,text:"F10",type:1
      },F11:{
        value:68,text:"F11",type:1
      },F12:{
        value:69,text:"F12",type:1
      },Backquote:{
        value:53,text:"`",type:1
      },Digit1:{
        value:30,text:"1",type:1
      },Digit2:{
        value:31,text:"2",type:1
      },Digit3:{
        value:32,text:"3",type:1
      },Digit4:{
        value:33,text:"4",type:1
      },Digit5:{
        value:34,text:"5",type:1
      },Digit6:{
        value:35,text:"6",type:1
      },Digit7:{
        value:36,text:"7",type:1
      },Digit8:{
        value:37,text:"8",type:1
      },Digit9:{
        value:38,text:"9",type:1
      },Digit0:{
        value:39,text:"0",type:1
      },Minus:{
        value:45,text:"-",type:1
      },Equal:{
        value:46,text:"+",type:1
      },Backspace:{
        value:42,text:"Backspace",type:1
      },Tab:{
        value:43,text:"Tab",type:1
      },KeyQ:{
        value:20,text:"Q",type:1
      },KeyW:{
        value:26,text:"W",type:1
      },KeyE:{
        value:8,text:"E",type:1
      },KeyR:{
        value:21,text:"R",type:1
      },KeyT:{
        value:23,text:"T",type:1
      },KeyY:{
        value:28,text:"Y",type:1
      },KeyU:{
        value:24,text:"U",type:1
      },KeyI:{
        value:12,text:"I",type:1
      },KeyO:{
        value:18,text:"O",type:1
      },KeyP:{
        value:19,text:"P",type:1
      },BracketLeft:{
        value:47,text:"[",type:1
      },BracketRight:{
        value:48,text:"]",type:1
      },Backslash:{
        value:49,text:"]",type:1
      },CapsLock:{
        value:57,text:"CapsLock",type:1
      },KeyA:{
        value:4,text:"A",type:1
      },KeyS:{
        value:22,text:"S",type:1
      },KeyD:{
        value:7,text:"D",type:1
      },KeyF:{
        value:9,text:"F",type:1
      },KeyG:{
        value:10,text:"G",type:1
      },KeyH:{
        value:11,text:"H",type:1
      },KeyJ:{
        value:13,text:"J",type:1
      },KeyK:{
        value:14,text:"K",type:1
      },KeyL:{
        value:15,text:"L",type:1
      },Semicolon:{
        value:51,text:":",type:1
      },Quote:{
        value:52,text:"'",type:1
      },Enter:{
        value:40,text:"Enter",type:1
      },ShiftLeft:{
        value:2,text:"LShift",type:0
      },KeyZ:{
        value:29,text:"Z",type:1
      },KeyX:{
        value:27,text:"X",type:1
      },KeyC:{
        value:6,text:"C",type:1
      },KeyV:{
        value:25,text:"V",type:1
      },KeyB:{
        value:5,text:"B",type:1
      },KeyN:{
        value:17,text:"N",type:1
      },KeyM:{
        value:16,text:"M",type:1
      },Comma:{
        value:54,text:",",type:1
      },Period:{
        value:55,text:".",type:1
      },Slash:{
        value:56,text:"/",type:1
      },ShiftRight:{
        value:32,text:"RShift",type:0
      },ControlLeft:{
        value:1,text:"LCtrl",type:0
      },MetaLeft:{
        value:8,text:"LWin",type:0
      },AltLeft:{
        value:4,text:"LAlt",type:0
      },Space:{
        value:44,text:"Space",type:1
      },AltRight:{
        value:64,text:"RAlt",type:0
      },MetaRight:{
        value:128,text:"RWin",type:0
      },ContextMenu:{
        value:1,text:"FN",type:"7"
      },ControlRight:{
        value:16,text:"RCtrl",type:0
      },PrintScreen:{
        value:70,text:"Screen",type:1
      },ScrollLock:{
        value:71,text:"Scroll",type:1
      },Pause:{
        value:72,text:"Pause",type:1
      },Insert:{
        value:73,text:"Insert",type:1
      },Home:{
        value:74,text:"Home",type:1
      },PageUp:{
        value:75,text:"PageUp",type:1
      },Delete:{
        value:76,text:"Del",type:1
      },End:{
        value:77,text:"End",type:1
      },PageDown:{
        value:78,text:"PageDn",type:1
      },ArrowUp:{
        value:82,text:"↑",type:1
      },ArrowLeft:{
        value:80,text:"←",type:1
      },ArrowDown:{
        value:81,text:"↓",type:1
      },ArrowRight:{
        value:79,text:"→",type:1
      },NumLock:{
        value:83,text:"NumLock",type:1
      },NumpadDivide:{
        value:84,text:"Num/",type:1
      },NumpadMultiply:{
        value:85,text:"Num*",type:1
      },NumpadSubtract:{
        value:86,text:"Num-",type:1
      },NumpadAdd:{
        value:87,text:"Num+",type:1
      },NumpadDecimal:{
        value:99,text:"Num.",type:1
      },NumpadEnter:{
        value:88,text:"Enter",type:1
      },Numpad1:{
        value:89,text:"Num1",type:1
      },Numpad2:{
        value:90,text:"Num2",type:1
      },Numpad3:{
        value:91,text:"Num3",type:1
      },Numpad4:{
        value:92,text:"Num4",type:1
      },Numpad5:{
        value:93,text:"Num5",type:1
      },Numpad6:{
        value:94,text:"Num6",type:1
      },Numpad7:{
        value:95,text:"Num7",type:1
      },Numpad8:{
        value:96,text:"Num8",type:1
      },Numpad9:{
        value:97,text:"Num9",type:1
      },Numpad0:{
        value:98,text:"Num0",type:1
      }
    };
    let r=null;
    const i={
      keyToHID:function(e){
        return a[e]||null
      },HIDToKey:function(e){
        for(const t in a)if(a[t].type==e.type&&a[t].value==e.value)return a[t];
        return null
      },textToHID:function(e){
        for(const t in a)if(a[t].text==e)return a[t];
        return null
      },hidUsageToEventCode:function(e){
        return function(){
          if(r)return r;
          const e=new Map;
          for(const t of Object.keys(a)){
            const n=a[t];
            "number"==typeof n.type&&1===n.type&&(e.has(n.value)||e.set(n.value,t))
          }return r=e,e
        }().get(Math.trunc(e))
      }
    }
  },91342:(e,t,n)=>{
    n.d(t,{
      Z:()=>o
    });
    const a=new Set([8,4,2,1,16,32,64]);
    function r(e){
      const t=255&e;
      if(function(e){
        return a.has(255&e)
      }(t))return t>=16?t/16*2e3:1e3/t
    }function i(e){
      const t=Array.isArray(e)?[]:{

      };
      for(const n in e)Object.prototype.hasOwnProperty.call(e,n)&&("object"==typeof e[n]&&null!==e[n]?t[n]=i(e[n]):t[n]=e[n]);
      return t
    }const o={
      String_To_Hex:function(e){
        return parseInt(e,16)
      },reportRateHzFromFlashByte:r,ReportRate_To_FlashData:function(e){
        let t=1;
        return t=e>1e3?e/1e3*16:1e3/e,t
      },FlashData_To_ReportRate:function(e){
        return r(e)??1e3
      },Buffer_To_Color:function(e,t){
        return`rgb(${e[t]},${e[t+1]},${e[t+2]})`
      },Color_To_Buffer:function(e){
        const t=e.match(/^rgb\((\d+),\s*(\d+),\s*(\d+)\)$/);
        return t?[parseInt(t[1],10),parseInt(t[2],10),parseInt(t[3],10)]:[0,0,0]
      },LightMode_To_Disable:function(e){
        const t={
          color:!1,brightness:!1,speed:!1
        };
        switch(e){
          case 0:t.color=!0,t.brightness=!0,t.speed=!0;
          break;
          case 1:case 4:case 5:t.color=!0;
          break;
          case 6:t.color=!0,t.speed=!0;
          break;
          case 2:default:break;
          case 3:t.speed=!0
        }return t
      },String_To_UTF8:function(e){
        return(new TextEncoder).encode(e)
      },UTF8_To_String:function(e){
        return(new TextDecoder).decode(e)
      },Deep_Clone_Array:function e(t){
        return t.map(t=>Array.isArray(t)?e(t):"object"==typeof t&&null!==t?i(t):t)
      }
    }
  },85689:(e,t,n)=>{
    n.r(t),n.d(t,{
      JIANGMENG_BOARD_BLOB_SIZE:()=>c,JIANGMENG_BOARD_MAIN_SIZE:()=>o,JIANGMENG_BOARD_SHORTCUT_SIZE:()=>s,JIANGMENG_BOARD_SNAPSHOT_FORMAT:()=>i,JIANGMENG_MAX_CLOUD_CONFIGS:()=>d,JIANGMENG_MAX_CUSTOM_CONFIGS:()=>l,JIANGMENG_PROFILE_COUNT:()=>u,applyBoardBlobToBuffer:()=>Y,buildBoardBlobFromCloudConfig:()=>z,buildBoardBlobFromModelCfg:()=>Q,buildDefaultBoardBlob:()=>ce,createJiangmengBoardSnapshot:()=>W,extractBoardBlob:()=>X,humanizeJiangmengDpiValue:()=>V,isJiangmengBoardConfigEnabled:()=>ue,isJiangmengBoardSnapshot:()=>G,normalizeBoardBlob:()=>j,parseBoardBlobToConfig:()=>U,parseJiangmengTriggerFromBoardBlob:()=>se,resolveJiangmengBoardBlobFromPayload:()=>Z,validateBoardBlob:()=>J
    });
    var a=n(91342),r=n(80883);
    const i="jiangmeng-board-v1",o=256,s=256,c=r._3.boardConfig?.blobSize??o+s,u=r._3.boardConfig?.profileCount??4,l=r._3.boardConfig?.maxCustomConfigs??20,d=r._3.boardConfig?.maxCloudConfigs??20,f=0,m=2,g=4,h=10,p=12,y=44,v=76,b=78,w=80,S=82,_=96,D=288,I=160,M=169,C=171,x=172,k=173,N=175,K=177,E=181,F=183,A=185,T=189,R=191,P=225;
    function L(e){
      return!(P+1>=e.length)&&85==(e[P]+e[P+1]&255)&&0!==e[P]
    }function B(e){
      if(!Array.isArray(e)||e.length<2)return{
        type:1,param:256
      };
      const t=Number.parseInt(String(e[0]),16)||Number(e[0])||1,n=String(e[1]);
      return{
        type:t,param:Number.parseInt(n.replace(/^0x/i,""),16)||0
      }
    }function O(e,t){
      return[255&e,t>>8&255,255&t]
    }function V(e){
      const t=Number(e);
      return!Number.isFinite(t)||t<=0?800:t>=50&&t%50==0?t:50*(Math.floor(t)+1)
    }function H(e){
      let t=Math.max(50,Math.round(Number(e)||800));
      t=50*Math.round(t/50);
      let n=0,a=t;
      Math.round(t/50)-1>1023&&(Math.round(t/4/50)-1<=1023?(n=3,a=50*Math.round(t/4/50)):(n=1,a=50*Math.round(t/2/50)));
      let r=Math.round(a/50)-1;
      r=Math.max(0,Math.min(1023,r));
      const i=r>>8&3,o=255&r;
      return[o,o,i<<6|i<<2|(3&n)<<4|3&n,0]
    }function q(e,t){
      const n=e[t]??0,a=e[t+2]??0;
      return function(e,t){
        let n=50*(Math.max(0,Math.floor(e))+1);
        return 1&~t||(n*=2),2&~t||(n*=2),n
      }(n+((12&a)>>2<<8),3&a)
    }function $(e,t){
      const n=_+4*t;
      if(n+2>=e.length)return["1","0x0100"];
      const a=e[n]??1,r=(e[n+1]??0)<<8|(e[n+2]??0);
      return[String(a),`0x${r.toString(16).padStart(4,"0")}`]
    }function G(e){
      return"object"==typeof e&&null!==e&&e.format===i&&"object"==typeof e.config&&null!==e.config
    }function U(e){
      const t=j(e instanceof Uint8Array?Array.from(e):e)??new Array(c).fill(255),n=Math.max(1,Math.min(8,t[m]??6)),r=[];
      for(let e=0;
      e<n;
      e++){
        const n=p+4*e,i=y+4*e;
        r.push({
          index:e,value:q(t,n),color:a.Z.Buffer_To_Color(t,i)
        })
      }const i=[];
      for(let e=0;
      e<6;
      e++)i.push({
        index:e,value:$(t,e)
      });
      const o={
        mode:t[v]??0,brightness:t[b]??5,speed:t[w]??3,show:0!==(t[S]??1)
      };
      let s;
      return D+5<t.length&&(s={
        mode:t[D]??1,color:a.Z.Buffer_To_Color(t,D+1),speed:t[D+4]??9,brightness:t[D+5]??9,time:1
      }),{
        keys:i,defaultDpi:Math.max(0,Math.min(n-1,t[g]??0)),dpis:r,reportRate:a.Z.FlashData_To_ReportRate(t[f]??1),sensorMode:t[A]??0,lod:t[h]??1,performance:t[M]??8,performanceState:0!==(t[E]??0),ripple:0!==(t[K]??0),angle:0!==(t[N]??0),motionSync:0!==(t[C]??1),sleepTime:t[k]??6,dpiEffect:o,dongleRGBBar:s,longDistance:0!==(t[x]??0),fps20k:L(t),angleTune:(u=t[T]??0,u>127?u-256:u)
      };
      var u
    }function W(e){
      const t=j(e instanceof Uint8Array?Array.from(e):e);
      return{
        format:i,config:U(t??[])
      }
    }function z(e){
      return Q({
        ...e,defaultDebounce:e.performance??8
      })
    }function Z(e){
      return G(e)?z(e.config):"object"==typeof e&&null!==e&&!Array.isArray(e)&&"keys"in e&&"dpis"in e?z(e):j(e)
    }function X(e){
      const t=e instanceof Uint8Array?e:new Uint8Array(e),n=new Array(c).fill(255),a=Math.min(c,t.length);
      for(let e=0;
      e<a;
      e++)n[e]=255&t[e];
      return n
    }function j(e){
      if(!Array.isArray(e)||0===e.length)return null;
      const t=new Array(c).fill(255),n=Math.min(c,e.length);
      for(let a=0;
      a<n;
      a++){
        const n=Number(e[a]);
        t[a]=Number.isFinite(n)?Math.max(0,Math.min(255,Math.floor(n))):255
      }return t
    }function J(e){
      return Uint8Array,e.length>=o
    }function Y(e,t){
      const n=t instanceof Uint8Array?t:new Uint8Array(t),a=Math.min(c,n.length,e.length);
      e.set(n.subarray(0,a))
    }function Q(e){
      const t=new Array(c).fill(255);
      t[f]=a.Z.ReportRate_To_FlashData(e.reportRate??1e3);
      const n=Array.isArray(e.dpis)?e.dpis:[],r=Math.max(1,Math.min(8,n.length||6));
      if(t[m]=r,t[g]=Math.max(0,Math.min(r-1,Number(e.defaultDpi??0))),t[h]=255&Number(e.lod??1),t[M]=255&Number(e.defaultDebounce??8),t[C]=e.motionSync?1:0,t[x]=e.longDistance?1:0,t[k]=255&Number(e.sleepTime??6),t[N]=e.angle?1:0,t[K]=e.ripple?1:0,t[E]=e.performanceState?1:0,t[F]=255&Number(e.performance??6),t[A]=255&Number(e.sensorMode??0),void 0!==e.angleTune){
        const n=function(e){
          const t=Math.max(-128,Math.min(127,Math.round(e)));
          return t<0?t+256:t
        }(e.angleTune);
        t[T]=n,t[R]=0!==e.angleTune?1:0
      }!function(e,t){
        P+1>=e.length||(t?(e[P]=1,e[P+1]=84):(e[P]=0,e[P+1]=85))
      }(t,Boolean(e.fps20k));
      for(let e=0;
      e<Math.min(8,n.length);
      e++){
        const r=n[e],i=p+4*e,o=H(Number(r?.value??800));
        t[i]=o[0],t[i+1]=o[1],t[i+2]=o[2];
        const s=a.Z.Color_To_Buffer(String(r?.color??"rgb(255,255,255)")),c=y+4*e;
        t[c]=s[0],t[c+1]=s[1],t[c+2]=s[2]
      }const i=e.dpiEffect??{
        mode:0,brightness:5,speed:3,show:!0
      };
      t[v]=255&Number(i.mode??0),t[b]=255&Number(i.brightness??5),t[w]=255&Number(i.speed??3),t[S]=!1===i.show?0:1;
      const o=e.dongleRGBBar;
      if(o&&D+6<c){
        t[D]=255&Number(o.mode??1);
        const e=a.Z.Color_To_Buffer(String(o.color??"rgb(255,0,0)"));
        t[D+1]=e[0],t[D+2]=e[1],t[D+3]=e[2],t[D+4]=255&Number(o.speed??9),t[D+5]=255&Number(o.brightness??9)
      }const s=Array.isArray(e.keys)?e.keys:[];
      for(let e=0;
      e<s.length;
      e++){
        const n=s[e],{
          type:a,param:r
        }=B(n?.value),i=_+4*Number(n?.index??e);
        if(i+3>=c)continue;
        const o=O(a,r);
        t[i]=o[0],t[i+1]=o[1],t[i+2]=o[2]
      }return t[I]=0,t
    }const ee=239,te=241,ne=243,ae=245,re=247,ie=249;
    function oe(e,t){
      return!(t+1>=e.length)&&85==(e[t]+e[t+1]&255)
    }function se(e){
      const t=e instanceof Uint8Array?Array.from(e):e,n={
        triggerPoint:4,fastTriggerState:1,fastTrigger:0,tactileFeedback:0,buttonSound:0
      },a={
        triggerPoint:4,fastTriggerState:1,fastTrigger:0,tactileFeedback:0,buttonSound:0
      };
      if(oe(t,ee)&&(n.triggerPoint=t[ee]??n.triggerPoint),oe(t,te)){
        const e=t[te]??0;
        n.fastTriggerState=e>>7,n.fastTrigger=127&e
      }if(oe(t,ne)){
        const e=t[ne]??0;
        n.buttonSound=e>>7,n.tactileFeedback=15&e
      }if(oe(t,ae)&&(a.triggerPoint=t[ae]??a.triggerPoint),oe(t,re)){
        const e=t[re]??0;
        a.fastTriggerState=e>>7,a.fastTrigger=127&e
      }if(oe(t,ie)){
        const e=t[ie]??0;
        a.buttonSound=e>>7,a.tactileFeedback=15&e
      }return{
        left:n,right:a
      }
    }function ce(e,t){
      const n=(0,r.Ox)(e,t);
      return n?Q(n):new Array(c).fill(255)
    }function ue(){
      return!1!==r._3.boardConfig?.supportCustom&&!1!==r._3.boardConfig?.supportCloud
    }
  },6403:(e,t,n)=>{
    n.d(t,{
      $n:()=>a.$n,CX:()=>s,H2:()=>a.H2,PR:()=>c,Uh:()=>i,Z3:()=>o,ZK:()=>a.ZK,_A:()=>d,cQ:()=>a.cQ,cg:()=>a.cg,j:()=>u,vV:()=>l,z_:()=>a.z_
    });
    var a=n(46133);
    const r=e=>`0x${e.toString(16).padStart(2,"0")}`,i={
      Disabled:`${r(a.H2.Disable)},0x0000`,Left:`${r(a.H2.MouseKey)},0x0100`,Right:`${r(a.H2.MouseKey)},0x0200`,Middle:`${r(a.H2.MouseKey)},0x0400`,Forward:`${r(a.H2.MouseKey)},0x1000`,Backward:`${r(a.H2.MouseKey)},0x0800`
    },o={
      Profile1:`${r(a.H2.ProfileSwitch)},0x0100`,Profile2:`${r(a.H2.ProfileSwitch)},0x0200`,Profile3:`${r(a.H2.ProfileSwitch)},0x0300`,Profile4:`${r(a.H2.ProfileSwitch)},0x0400`,Cycle:`${r(a.H2.ProfileSwitch)},0x0500`
    },s={
      Increase:`${r(a.H2.DPISwitch)},0x0200`,Decrease:`${r(a.H2.DPISwitch)},0x0300`,Cycle:`${r(a.H2.DPISwitch)},0x0100`
    },c={
      TiltLeft:`${r(a.H2.LeftRightRoll)},0x0100`,TiltRight:`${r(a.H2.LeftRightRoll)},0x0200`,ScrollUp:`${r(a.H2.UpDownRoll)},0x0100`,ScrollDown:`${r(a.H2.UpDownRoll)},0x0200`
    },u={
      BrightnessUp:"1005,0x006F",BrightnessDown:"1005,0x0070",MediaPlayer:"1005,0x0183",Stop:"1005,0x00B7",PlayPause:"1005,0x00CD",MyComputer:"1005,0x0194",PrevTrack:"1005,0x00B6",NextTrack:"1005,0x00B5",Mute:"1005,0x00E2",VolumeUp:"1005,0x00E9",VolumeDown:"1005,0x00EA",Email:"1005,0x018A",HomePage:"1005,0x0223",Search:"1005,0x0221",Refresh:"1005,0x0227",Calculator:"1005,0x0192",WebForward:"1005,0x0225",WebBack:"1005,0x0224",WebStop:"1005,0x0226"
    },l=[{
      value:0,option:"Off"
    },{
      value:1,option:"Steady"
    },{
      value:2,option:"Breathing"
    }],d=[{
      value:0,option:"Off"
    },{
      value:1,option:"Rainbow"
    },{
      value:2,option:"Single Color Breath"
    },{
      value:3,option:"Fixed Color"
    },{
      value:4,option:"Neon"
    },{
      value:5,option:"Rainbow Breath"
    },{
      value:6,option:"Fixed Rainbow"
    }]
  },80883:(e,t,n)=>{
    n.d(t,{
      Ox:()=>r,dq:()=>i,_3:()=>a
    });
    const a=JSON.parse('{"vid":"0x3554","pid":{"mouse":{"wireless":["0xF59F","0xFB35","0xFB45","0xFB48","0xF5B2","0xF5B5","0xF5D5","0xF517","0xF510"],"wired":["0xF5A0","0xFB47","0xF5B3","0xF511","0xF515","0xFB36"]}},"showBatteryValue":true,"boardConfig":{"profileCount":4,"blobSize":512,"supportCustom":true,"supportCloud":true,"maxCustomConfigs":20,"maxCloudConfigs":20},"mouse":[{"cid":41,"cfg":[{"mid":2,"sensor":"3395","maxDpi":26000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[178,340],"index":0,"value":["1","0x0100"]},{"location":[64,256],"index":1,"value":["1","0x0200"]},{"location":[150,220],"index":2,"value":["1","0x0400"]},{"location":[378,318],"index":4,"value":["1","0x1000"]},{"location":[480,238],"index":3,"value":["1","0x0800"]},{"location":[328,100],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":12000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":3,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,350],"index":0,"value":["1","0x0100"]},{"location":[108,265],"index":1,"value":["1","0x0200"]},{"location":[192,232],"index":2,"value":["1","0x0400"]},{"location":[412,280],"index":4,"value":["1","0x1000"]},{"location":[485,240],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":42000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":4,"sensor":"3395","maxDpi":32000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]}],"defaultDpi":1,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,0,255)"},{"index":2,"value":1600,"color":"rgb(96, 252, 46)"},{"index":3,"value":2400,"color":"rgb(255,255,0)"},{"index":4,"value":3200,"color":"rgb(0,255,255)"},{"index":5,"value":6400,"color":"rgb(242, 46, 253)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":5,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,326],"index":0,"value":["1","0x0100"]},{"location":[120,265],"index":1,"value":["1","0x0200"]},{"location":[200,232],"index":2,"value":["1","0x0400"]},{"location":[385,268],"index":4,"value":["1","0x1000"]},{"location":[442,222],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":6,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[222,340],"index":0,"value":["1","0x0100"]},{"location":[100,274],"index":1,"value":["1","0x0200"]},{"location":[190,230],"index":2,"value":["1","0x0400"]},{"location":[408,290],"index":4,"value":["1","0x1000"]},{"location":[472,230],"index":3,"value":["1","0x0800"]},{"location":[310,120],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":7,"sensor":"3395","maxDpi":32000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,326],"index":0,"value":["1","0x0100"]},{"location":[120,265],"index":1,"value":["1","0x0200"]},{"location":[200,232],"index":2,"value":["1","0x0400"]},{"location":[404,270],"index":4,"value":["1","0x1000"]},{"location":[460,242],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":1,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,255,0)"},{"index":4,"value":6400,"color":"rgb(0,255,255)"},{"index":5,"value":26000,"color":"rgb(255,0,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":3,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":8,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[260,126],"index":0,"value":["1","0x0100"]},{"location":[380,126],"index":1,"value":["1","0x0200"]},{"location":[321,140],"index":2,"value":["1","0x0400"]},{"location":[200,210],"index":4,"value":["1","0x1000"]},{"location":[203,279],"index":3,"value":["1","0x0800"]},{"location":[260,230],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":9,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[178,340],"index":0,"value":["1","0x0100"]},{"location":[64,256],"index":1,"value":["1","0x0200"]},{"location":[150,220],"index":2,"value":["1","0x0400"]},{"location":[378,318],"index":4,"value":["1","0x1000"]},{"location":[480,238],"index":3,"value":["1","0x0800"]},{"location":[328,100],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"lightEffect":{"mode":0,"brightness":3,"speed":8,"movingOffState":false,"show":false},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":10,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]},{"location":[420,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(0,255,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(255,0,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":11,"sensor":"3395","maxDpi":30000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]},{"location":[420,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":12,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[222,340],"index":0,"value":["1","0x0100"]},{"location":[100,274],"index":1,"value":["1","0x0200"]},{"location":[190,230],"index":2,"value":["1","0x0400"]},{"location":[408,290],"index":4,"value":["1","0x1000"]},{"location":[472,230],"index":3,"value":["1","0x0800"]},{"location":[310,120],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":[13,14,15],"sensor":"3395","maxDpi":26000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[265,134],"index":0,"value":["1","0x0100"]},{"location":[372,134],"index":1,"value":["1","0x0200"]},{"location":[322,148],"index":2,"value":["1","0x0400"]},{"location":[200,206],"index":4,"value":["1","0x1000"]},{"location":[202,272],"index":3,"value":["1","0x0800"]},{"location":[386,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":false,"FpsScanShow":false,"supportAngleTune":false,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":16,"sensor":"3955","maxDpi":50000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[216,330],"index":0,"value":["1","0x0100"]},{"location":[114,290],"index":1,"value":["1","0x0200"]},{"location":[168,272],"index":2,"value":["1","0x0400"]},{"location":[354,288],"index":4,"value":["1","0x1000"]},{"location":[418,242],"index":3,"value":["1","0x0800"]},{"location":[440,300],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":17,"sensor":"3955","maxDpi":50000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[216,330],"index":0,"value":["1","0x0100"]},{"location":[114,290],"index":1,"value":["1","0x0200"]},{"location":[200,228],"index":2,"value":["1","0x0400"]},{"location":[390,288],"index":4,"value":["1","0x1000"]},{"location":[452,242],"index":3,"value":["1","0x0800"]},{"location":[440,330],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false}]}]}');
    function r(e,t){
      const n=a.mouse?.find(t=>t.cid===e);
      if(n)return n.cfg.find(e=>function(e,t){
        return Array.isArray(e)?e.includes(t):e===t
      }(e.mid,t))
    }const i=a.boardConfig??{
      profileCount:4,blobSize:512,supportCustom:!0,supportCloud:!0,maxCustomConfigs:20,maxCloudConfigs:20
    }
  },63548:(e,t,n)=>{
    n.r(t),n.d(t,{
      DPIKey:()=>s.CX,DPI_EFFECT_OPTIONS:()=>s.vV,DeviceConnectState:()=>s.$n,DevicePairResult:()=>s.ZK,GlobalDeviceManager:()=>a.default,JIANGMENG_BOARD_BLOB_SIZE:()=>u.JIANGMENG_BOARD_BLOB_SIZE,JIANGMENG_BOARD_MAIN_SIZE:()=>u.JIANGMENG_BOARD_MAIN_SIZE,JIANGMENG_BOARD_SHORTCUT_SIZE:()=>u.JIANGMENG_BOARD_SHORTCUT_SIZE,JIANGMENG_BOARD_SNAPSHOT_FORMAT:()=>u.JIANGMENG_BOARD_SNAPSHOT_FORMAT,JIANGMENG_MAX_CLOUD_CONFIGS:()=>u.JIANGMENG_MAX_CLOUD_CONFIGS,JIANGMENG_MAX_CUSTOM_CONFIGS:()=>u.JIANGMENG_MAX_CUSTOM_CONFIGS,JIANGMENG_PROFILE_COUNT:()=>u.JIANGMENG_PROFILE_COUNT,JiangmengBatteryHandle:()=>o.ZP,JiangmengHIDDevice:()=>r.default,JiangmengHIDHandle:()=>a.default,JiangmengHIDKey:()=>i.Z,LIGHT_MODE_OPTIONS:()=>s._A,MouseKey:()=>s.Uh,MouseKeyFunction:()=>s.H2,MultimediaKey:()=>s.j,PERFORMANCE_OPTIONS:()=>s.cg,ProfileKey:()=>s.Z3,REPORT_RATES:()=>s.cQ,SENSOR_MODE_OPTIONS:()=>s.z_,WheelKey:()=>s.PR,applyBoardBlobToBuffer:()=>u.applyBoardBlobToBuffer,buildBoardBlobFromCloudConfig:()=>u.buildBoardBlobFromCloudConfig,buildBoardBlobFromModelCfg:()=>u.buildBoardBlobFromModelCfg,buildDefaultBoardBlob:()=>u.buildDefaultBoardBlob,createJiangmengBoardSnapshot:()=>u.createJiangmengBoardSnapshot,extractBoardBlob:()=>u.extractBoardBlob,findMouseModelCfg:()=>c.Ox,humanizeJiangmengDpiValue:()=>u.humanizeJiangmengDpiValue,isJiangmengBoardConfigEnabled:()=>u.isJiangmengBoardConfigEnabled,isJiangmengBoardSnapshot:()=>u.isJiangmengBoardSnapshot,jiangmengBoardConfig:()=>c.dq,jiangmengKeyRemapApi:()=>p,jiangmengLightingApi:()=>h,jiangmengMacroApi:()=>I,jiangmengMouseBasicApi:()=>m,jiangmengPerformanceApi:()=>g.ZP,jiangmengTriggerApi:()=>M,mouseDeviceCfg:()=>c._3,normalizeBoardBlob:()=>u.normalizeBoardBlob,parseBoardBlobToConfig:()=>u.parseBoardBlobToConfig,parseJiangmengTriggerFromBoardBlob:()=>u.parseJiangmengTriggerFromBoardBlob,resolveJiangmengBoardBlobFromPayload:()=>u.resolveJiangmengBoardBlobFromPayload,sdkApi:()=>K,validateBoardBlob:()=>u.validateBoardBlob
    });
    var a=n(66221),r=n(49817),i=n(79538),o=n(83374),s=n(6403),c=n(80883),u=n(85689),l=n(46133);
    const d=e=>{
      if("string"==typeof e)return e;
      if(e&&"object"==typeof e){
        const t=e,n=Number(t.r??t.red??t.R??255),a=Number(t.g??t.green??t.G??255),r=Number(t.b??t.blue??t.B??255);
        return`rgb(${Math.max(0,Math.min(255,n))},${Math.max(0,Math.min(255,a))},${Math.max(0,Math.min(255,r))})`
      }return"rgb(255,255,255)"
    },f={
      getDevices:async()=>{
        const e=l.HW.getAllDevices();
        return e.length>0?{
          ...(0,l.mI)("获取设备成功"),data:e.map(e=>({
            stableId:e
          }))
        }:{
          ...(0,l.bK)("没有设备连接"),data:[]
        }
      },init:async e=>{
        try{
          return await l.HW.init("jiangmeng"),{
            ...(0,l.mI)("初始化成功"),data:null
          }
        }catch(e){
          return{
            ...(0,l.bK)("初始化失败"),data:null
          }
        }
      },getDevicesInfo:async()=>{
        try{
          await l.HW.init("jiangmeng");
          const e=l.HW.getAllDevices();
          if(!e||0===e.length)return{
            ...(0,l.bK)("获取设备信息失败"),data:null
          };
          const t=a.default.deviceInfo;
          return t?.deviceOpen?{
            ...(0,l.mI)("获取设备信息成功"),data:t
          }:{
            ...(0,l.bK)("获取设备信息失败"),data:null
          }
        }catch(e){
          return{
            ...(0,l.bK)("获取设备信息异常"),data:null
          }
        }
      },getDPI:async()=>{
        const e=a.default.deviceInfo;
        return e&&e.mouseCfg?{
          ...(0,l.mI)("获取 DPI 成功"),data:{
            currentDpi:e.mouseCfg.currentDpi,maxDpiStage:e.mouseCfg.maxDpiStage,dpis:e.mouseCfg.dpis
          }
        }:{
          ...(0,l.bK)("获取 DPI 失败"),data:null
        }
      },setDPI:async e=>{
        const t=Number(e?.gear),n=Number(e?.dpiValue??e?.value),r=Number(e?.maxGear),i=e?.color;
        if(!0===e?.colorOnly){
          if(!Number.isFinite(t)||null==i)return{
            ...(0,l.bK)("缺少 DPI 颜色参数"),data:null
          };
          const e=Math.max(0,t-1),n=d(i);
          return await a.default.Set_MS_DPIColor(e,n)?{
            ...(0,l.mI)("设置 DPI 颜色成功"),data:!0
          }:{
            ...(0,l.bK)("设置 DPI 颜色失败"),data:null
          }
        }let o=!0;
        if(Number.isFinite(t)&&Number.isFinite(n)){
          const e=Math.max(0,t-1);
          o=await a.default.Set_MS_DPIValue(e,n)&&o
        }else{
          if(!Number.isFinite(n))return{
            ...(0,l.bK)("缺少 DPI 参数"),data:null
          };
          o=await a.default.Set_MS_CurrentDPI(n)&&o
        }if(Number.isFinite(r)&&(o=await a.default.Set_MS_MaxDPI(r)&&o),Number.isFinite(t)&&null!=i){
          const e=Math.max(0,t-1),n=d(i);
          o=await a.default.Set_MS_DPIColor(e,n)&&o
        }return o?{
          ...(0,l.mI)("设置 DPI 成功"),data:!0
        }:{
          ...(0,l.bK)("设置 DPI 失败"),data:null
        }
      },setAnotherDPI:async e=>{
        const t=Number(e?.gear),n=Number(e?.dpiXValue),r=Number(e?.dpiYValue);
        if(!Number.isFinite(t)||!Number.isFinite(n))return{
          ...(0,l.bK)("缺少 DPI 参数"),data:null
        };
        const i=Math.max(0,t-1),o=Number.isFinite(r)?r:n;
        let s=await a.default.Set_MS_DPIValue_XYAxis(i,n,o);
        if(null!=e?.color){
          const t=d(e.color);
          s=await a.default.Set_MS_DPIColor(i,t)&&s
        }return s?{
          ...(0,l.mI)("设置 DPI 成功"),data:!0
        }:{
          ...(0,l.bK)("设置 DPI 失败"),data:null
        }
      },getReportRate:async()=>{
        const e=a.default.deviceInfo;
        return e&&e.mouseCfg?{
          ...(0,l.mI)("获取回报率成功"),data:e.mouseCfg.reportRate
        }:{
          ...(0,l.bK)("获取回报率失败"),data:null
        }
      },setReportRate:async e=>{
        const t=await a.default.Set_MS_ReportRate(e.value);
        return t?{
          ...(0,l.mI)("设置回报率成功"),data:t
        }:{
          ...(0,l.bK)("设置回报率失败"),data:null
        }
      },getState:async(e,t)=>{
        try{
          const t=a.default.deviceInfo;
          if(!t)return null;
          const n=Array.isArray(t?.mouseCfg?.keys)&&t.mouseCfg.keys.length>0?t.mouseCfg.keys:e,r=Number(t?.mouseCfg?.keysCount)||(Array.isArray(n)?n.length:0),i=(t.mouseCfg?.dpis||[]).map(e=>({
            ...e,color:(0,l.l7)(e?.color)
          })),o=t.mouseCfg||{

          },s=o.trigger,c=o.magneticMicroswitchCal;
          return{
            code:200,message:"success",data:{
              ...t,mouseCfg:{
                ...o,keys:n,keysCount:r,dpis:i.length>0?i:o.dpis,trigger:s?{
                  left:{
                    ...s.left
                  },right:{
                    ...s.right
                  }
                }:s,magneticMicroswitchCal:c?{
                  ...c,left:{
                    ...c.left
                  },right:{
                    ...c.right
                  }
                }:c
              }
            }
          }
        }catch{
          return null
        }
      },closeDevice:async()=>{
        try{
          return await a.default.Device_Close(),{
            ...(0,l.mI)("关闭设备成功"),data:null
          }
        }catch(e){
          return{
            ...(0,l.bK)("关闭设备失败"),data:null
          }
        }
      }
    },m=f;
    var g=n(1404);
    const h={
      getMouseLight:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.lightEffect?{
          ...(0,l.mI)("success"),data:e.mouseCfg.lightEffect
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseLightMode:async e=>{
        const t=await a.default.Set_MS_LightMode(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseLightColor:async e=>{
        const t=await a.default.Set_MS_LightColor(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseLightBrightness:async e=>{
        const t=await a.default.Set_MS_LightBrightness(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseLightSpeed:async e=>{
        const t=await a.default.Set_MS_LightSpeed(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseLightOffTime:async e=>{
        const t=await a.default.Set_MS_LightOffTime(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMouseMovingOffState:async e=>{
        const t=await a.default.Set_MS_MovingOffState(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },getDPILight:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.dpiEffect?{
          ...(0,l.mI)("success"),data:e.mouseCfg.dpiEffect
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDPILightMode:async e=>{
        const t=await a.default.Set_MS_DPILightMode(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDPILightBrightness:async e=>{
        const t=await a.default.Set_MS_DPILightBrightness(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDPILightSpeed:async e=>{
        const t=await a.default.Set_MS_DPILightSpeed(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDPILightState:async e=>{
        const t="object"==typeof e&&e?e.value??e.enabled:e,n="boolean"==typeof t?t:1===Number(t),r=await a.default.Set_MS_DPILightState(n);
        return r?{
          ...(0,l.mI)("success"),data:r
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDPILightEffect:async e=>{
        let t=!0;
        return void 0!==e.state&&(t=await a.default.Set_MS_DPILightState(e.state)&&t),void 0!==e.mode&&(t=await a.default.Set_MS_DPILightMode(e.mode)&&t),t?{
          ...(0,l.mI)("success"),data:!0
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },getDongleLight:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.dongleRGBBar?{
          ...(0,l.mI)("success"),data:e.mouseCfg.dongleRGBBar
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDongleLightMode:async e=>{
        const t=await a.default.Set_Device_LightMode(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDongleLightColor:async e=>{
        const t=await a.default.Set_Device_LightColor(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDongleLightBrightness:async e=>{
        const t=await a.default.Set_Device_LightBrightness(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setDongleLightSpeed:async e=>{
        const t=await a.default.Set_Device_LightSpeed(e.value);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      }
    },p={
      getKeyConfig:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.keys?{
          ...(0,l.mI)("success"),data:e.mouseCfg.keys
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setKeyFunction:async e=>{
        const t=await a.default.Set_MS_KeyFunction(e.index,e.keyFunction);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMultimedia:async e=>{
        const t=await a.default.Set_MS_Multimedia(e.index,e.multimedia);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setShortcutKey:async e=>{
        const t=await a.default.Set_MS_ShortcutKey(e.index,e.shortCut);
        return t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      }
    };
    var y=n(22559);
    const v=(e,t,n)=>Math.max(t,Math.min(n,Math.trunc(e))),b=(e,t=0)=>{
      const n="number"==typeof e?e:Number(e);
      return Number.isFinite(n)?Math.trunc(n):t
    },w=e=>{
      const t=b(e,0);
      switch(t){
        case 1:return 1;
        case 2:return 2;
        case 3:return 4;
        case 4:return 16;
        case 5:return 8;
        default:return t
      }
    },S=e=>{
      const t=b(e,0);
      switch(t){
        case 1:return 1;
        case 2:return 2;
        case 4:return 3;
        case 16:return 4;
        case 8:return 5;
        default:return t
      }
    },_=e=>Array.isArray(e)?e.map(e=>{
      const t=e||{

      },n=1===t.status?1:0,a=b(t.value,0),r="string"==typeof t.nativeKey?t.nativeKey:"",i=((e,t,n)=>{
        const a=n?(0,y.WE)(n):null;
        return 0===a?.type||0===(r=e)?0:"keyboard"===r||1===r?1:"mouse"===r||4===r?4:1;
        var r
      })(t.type,0,r),o=b(e?.nativeEventCode,NaN);
      return{
        status:n,type:i,value:4===i?Number.isFinite(o)?w(0===o?1:2===o?2:1===o?3:3===o?5:4===o?4:a):w(a):a,delay:v(b(t.delay,50),0,6e4)
      }
    }):[],D={
      getMacroList:async()=>{
        const e=a.default.deviceInfo;
        if(e?.mouseCfg?.macros){
          const t=e.mouseCfg.macros.map((e,t)=>((e,t)=>{
            const n=e||{

            };
            return{
              name:"string"==typeof n.name&&n.name?n.name:`M${t}`,macroMode:Math.max(1,b(n.macroMode??n.cycleTimes,1)),actions:Array.isArray(n.actions)?n.actions:(a=n.contexts,Array.isArray(a)?a.map(e=>{
                const t=e||{

                },n=(e=>4===Number(e)?"mouse":"keyboard")(t.type),a=b(t.value,0);
                return{
                  status:1===t.status?1:0,type:n,value:"mouse"===n?S(a):a,delay:v(b(t.delay,50),0,6e4)
                }
              }):[])
            };
            var a
          })(e,t));
          return{
            ...(0,l.mI)("success"),data:t
          }
        }return{
          ...(0,l.bK)("fail"),data:null
        }
      },setMacro:async e=>{
        const t=b(e?.index,-1);
        if(t<0)return{
          ...(0,l.bK)("index 无效"),data:null
        };
        const n=(e=>{
          const t=e||{

          },n=Array.isArray(t.actions)?_(t.actions):_(t.contexts);
          return{
            name:"string"==typeof t.name?t.name:"",contexts:n,cycleTimes:Math.max(1,b(t.macroMode??t.cycleTimes,1))
          }
        })(e?.macro);
        return await a.default.Set_MS_Macro(t,n)?{
          ...(0,l.mI)("success"),data:{
            index:t,provider:"jiangmeng"
          }
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },deleteMacro:async e=>{
        const t=b(e?.index,-1);
        if(t<0)return{
          ...(0,l.bK)("index 无效"),data:null
        };
        const n=await a.default.Restore_MS_Macro(t);
        return n?{
          ...(0,l.mI)("success"),data:n
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },startRecordMacro:async()=>({
        ...(0,l.bK)("startRecordMacro not implemented in SDK layer"),data:null
      }),stopRecordMacro:async()=>({
        ...(0,l.bK)("stopRecordMacro not implemented in SDK layer"),data:null
      })
    },I=D,M={
      getTriggerSettings:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.trigger?{
          ...(0,l.mI)("success"),data:{
            trigger:e.mouseCfg.trigger,magneticMicroswitchCal:e.mouseCfg.magneticMicroswitchCal
          }
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setButtonTrigger:async e=>{
        const t=await a.default.Set_MS_ButtonTrigger(e.button,e.value);
        return t&&(0,g.yv)(),t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setButtonFastTrigger:async e=>{
        const t=await a.default.Set_MS_ButtonFastTrigger(e.button,e.state,e.power);
        return t&&(0,g.yv)(),t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setButtonTactileFeedback:async e=>{
        const t=await a.default.Set_MS_ButtonTactileFeedback(e.button,e.sound,e.power);
        return t&&(0,g.yv)(),t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },setMagneticMicroswitchCal:async e=>{
        const t=await a.default.Set_Device_MagneticMicroswitchCal(e.state,e.type??0,e.key??3);
        return t&&(0,g.yv)(),t?{
          ...(0,l.mI)("success"),data:t
        }:{
          ...(0,l.bK)("fail"),data:null
        }
      },ensureLiveTriggerRouteSession:async()=>(await a.default.Ensure_LiveTriggerRouteSession(),{
        ...(0,l.mI)("success"),data:null
      }),endLiveTriggerRouteSession:async()=>(await a.default.End_LiveTriggerRouteSession(),{
        ...(0,l.mI)("success"),data:null
      })
    };
    var C=n(87448);
    function x(){
      (0,C.clearStateCache)(),(0,l.syncMouseDeviceInfoToSubApp)(a.default.deviceInfo),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync",{
        detail:{
          force:!0
        }
      }))
    }const k=[{
      type:1,param:256
    },{
      type:1,param:512
    },{
      type:1,param:1024
    },{
      type:1,param:2048
    },{
      type:1,param:4096
    },{
      type:2,param:256
    }],N={
      reset:async()=>{
        try{
          const e=await a.default.Device_Restore();
          return e&&x(),e?{
            ...(0,l.mI)("已恢复出厂设置"),data:null
          }:{
            ...(0,l.bK)("恢复出厂设置失败"),data:null
          }
        }catch(e){
          return console.error("[Jiangmeng] reset 异常:",e),{
            ...(0,l.bK)("恢复出厂设置失败"),data:null
          }
        }
      },resetMouseKey:async()=>{
        try{
          const e=a.default.deviceInfo?.mouseCfg?.keysCount??6,t=k.slice(0,e);
          for(let e=0;
          e<t.length;
          e++)if(!await a.default.Set_MS_KeyFunction(e,t[e]))return{
            ...(0,l.bK)("恢复按键失败"),data:null
          };
          return x(),{
            ...(0,l.mI)("按键已恢复默认"),data:null
          }
        }catch(e){
          return console.error("[Jiangmeng] resetMouseKey 异常:",e),{
            ...(0,l.bK)("恢复按键失败"),data:null
          }
        }
      },resetDpi:async()=>({
        ...(0,l.bK)("匠盟方案暂不支持单独 resetDpi，请使用恢复出厂设置"),data:null
      })
    },K={
      ...m,...g.ZP,...h,...p,...I,...N,...M
    }
  },1404:(e,t,n)=>{
    n.d(t,{
      $R:()=>l,ZP:()=>d,o4:()=>c,pJ:()=>s,yv:()=>o
    });
    var a=n(66221),r=n(46133),i=n(87448);
    function o(){
      (0,i.clearStateCache)(),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))
    }function s(e){
      const t=Number(e);
      return 256===t||2===t?256:1===t?1:0
    }function c(e,t){
      return e>1e3&&256!==t?256:e<=1e3&&256===t?0:void 0
    }const u=2e3;
    function l(e,t,n){
      return 0===e||1===e?t>1e3?1e3:void 0:256===e&&t<=1e3?"number"==typeof n&&n>1e3?n:u:void 0
    }const d={
      getLOD:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.lod
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setLOD:async e=>{
        const t=await a.default.Set_MS_LOD(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getDebounceTime:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?{
          ...(0,r.mI)("success"),data:e.mouseCfg.debounceTime
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setDebounceTime:async e=>{
        const t=await a.default.Set_MS_DebounceTime(e.value);
        return t?(o(),{
          ...(0,r.mI)("success"),data:t
        }):{
          ...(0,r.bK)("fail"),data:null
        }
      },getMotionSync:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.motionSync
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setMotionSync:async e=>{
        const t=await a.default.Set_MS_MotionSync(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getAngleSnapping:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.angle
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setAngleSnapping:async e=>{
        const t=await a.default.Set_MS_Angle(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getRippleControl:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.ripple
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setRippleControl:async e=>{
        const t=await a.default.Set_MS_Ripple(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getSensorMode:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.sensorMode
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setSensorMode:async e=>{
        const t=await a.default.Set_MS_SensorMode(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getSensorFPS20k:async()=>{
        const e=a.default.deviceInfo,t=e?.mouseCfg?.sensor?.fps20k;
        return null==t?{
          ...(0,r.bK)("fail"),data:null
        }:{
          ...(0,r.mI)("success"),data:1===Number(t)?1:0
        }
      },setSensorFPS20k:async e=>{
        const t=1===Number(e?.value??e)?1:0;
        return await a.default.Set_MS_SensorFPS20K(t)?{
          ...(0,r.mI)("success"),data:!0
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },getAngleTune:async()=>{
        const e=a.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,r.mI)("success"),data:e.mouseCfg.sensor.angleTune
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setAngleTune:async e=>{
        const t=await a.default.Set_MS_AngleTune(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setPerformanceState:async e=>{
        const t=await a.default.Set_MS_PerformanceState(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      },setPerformanceTime:async e=>{
        const t=await a.default.Set_MS_PerformanceTime(e.value);
        return t?{
          ...(0,r.mI)("success"),data:t
        }:{
          ...(0,r.bK)("fail"),data:null
        }
      }
    }
  },22559:(e,t,n)=>{
    n.d(t,{
      Qg:()=>i,WE:()=>o
    });
    var a=n(91342),r=n(63548);
    function i(e){
      return a.Z.LightMode_To_Disable(e)
    }function o(e){
      const t=r.JiangmengHIDKey.keyToHID(e);
      return t?{
        type:Number(t.type),value:t.value
      }:null
    }
  },83011:(e,t,n)=>{
    n.r(t),n.d(t,{
      sdkMouseKeyRemapApi:()=>l
    });
    var a=n(46133),r=n(83143),i=n(51901),o=n(87448);
    const s={
      zhanli:n(1810).qG,freq:i.xd
    };
    function c(e){
      const t="undefined"!=typeof localStorage?localStorage.getItem("solutionRoviderName"):null,n=e?.keyFunction,r=t?s[t]:void 0;
      return r&&n&&!function(e){
        return e?.type===a.H2.ShortcutKey&&Array.isArray(e.param)&&e.param.some(e=>"string"==typeof e&&""!==e.trim()&&!/^\d+$/.test(e.trim()))
      }(n)?r(n):function(e){
        const t=e?.keyFunction,n=Number(t?.type)||0;
        return Array.isArray(t?.param)?[n,...t.param]:null!=e?.multimedia?[1005,e.multimedia]:null!=e?.shortCut?[n,...Array.isArray(e.shortCut)?e.shortCut:[e.shortCut]]:null!=t?.param&&"object"!=typeof t.param?[n,t.param]:[n]
      }(e)
    }function u(e){
      if("undefined"==typeof window)return;
      const t=Number(e?.index);
      if(!Number.isFinite(t)||t<0)return;
      const n=e?.keyFunction;
      if(!n)return;
      const r=(0,a.fQ)();
      if(!r)return;
      const i=r.mouseCfg||{

      },o=Array.isArray(i.keys)?i.keys:[],s=Math.max(Number(i.keysCount)||0,o.length,t+1,5),u=[];
      for(let n=0;
      n<s;
      n++){
        if(n===t){
          u[n]={
            value:c(e)
          };
          continue
        }const a=o[n];
        (Array.isArray(a)&&a.length>0||a&&"object"==typeof a&&Array.isArray(a.value)&&a.value.length>0)&&(u[n]=a)
      }(0,a.syncMouseDeviceInfoToSubApp)({
        ...r,mouseCfg:{
          ...i,keys:u,keysCount:s
        }
      })
    }const l={
      getKeyConfig:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getKeyConfig():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setKeyFunction:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setKeyFunction(e);
        return(0,o.Fx)(n,()=>u(e),(0,o.dG)())
      },setMultimedia:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setMultimedia(e);
        return(0,o.Fx)(n,()=>u({
          index:e?.index,keyFunction:{
            type:1005,param:e?.multimedia
          }
        }),(0,o.dG)())
      },setShortcutKey:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n=await t.setShortcutKey(e);
        return(0,o.Fx)(n,()=>u({
          index:e?.index,keyFunction:{
            type:5,param:e?.shortCut
          }
        }),(0,o.dG)())
      }
    }
  },69639:(e,t,n)=>{
    n.d(t,{
      Al:()=>R,Ao:()=>F,SA:()=>K,YR:()=>T,q6:()=>E,tX:()=>A
    });
    var a=n(72606),r=n(46133),i=n(79538),o=n(85689),s=n(61793),c=n(95993),u=n(51901);
    const l=[125,250,500,1e3,2e3,4e3,8e3],d=[125,250,500,1e3],f=4,m=3,g=28,h=44,p=45,y=46,v=47,b=50,w=51,S=["left","right","middle","side1","side2"];
    function _(e,t){
      if(e&&e.length>=2&&Number(e[0])===r.H2.ShortcutKey){
        const t=String(e[1]??"").toLowerCase(),n=i.Z.HIDToKey({
          type:r.H2.ShortcutKey,value:parseInt(t.replace(/^0x/i,""),16)
        });
        if(n?.text)return n.text
      }return(0,a.resolveJiangmengMouseKeyLabel)(e,t)
    }function D(e){
      const t=l.indexOf(e);
      if(t>=0)return t;
      let n=3,a=1/0;
      return l.forEach((t,r)=>{
        const i=Math.abs(t-e);
        i<a&&(a=i,n=r)
      }),n
    }function I(e,t){
      const n={

      };
      return S.forEach((a,r)=>{
        const i=e.find(e=>e.index===r)??e[r];
        n[a]=_(i?.value,t)
      }),n
    }function M(e,t){
      const n=f+4*t;
      return{
        type:e[n]??0,code1:e[n+1]??0,code2:e[n+2]??0,code3:e[n+3]??0
      }
    }function C(e){
      const t=e.blob??[],n=Math.max(1,Math.min(t[m]??5,"c"===e.linkScheme?5:6)),a={

      };
      for(let e=0;
      e<Math.min(n,S.length);
      e++)a[S[e]]=(0,u.Q2)(M(t,e));
      return a
    }function x(e){
      const t=e.match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
      return t?{
        r:Number(t[1]),g:Number(t[2]),b:Number(t[3])
      }:{
        r:255,g:255,b:255
      }
    }function k(e){
      return{
        triggerPoint:e,fastTriggerState:1,fastTrigger:0,tactileFeedback:0,buttonSound:0
      }
    }function N(e,t){
      return null==e?k(t):"number"==typeof e?k(e):{
        triggerPoint:Number(e.triggerPoint??t),fastTriggerState:Number(e.fastTriggerState??1)?1:0,fastTrigger:Number(e.fastTrigger??0),tactileFeedback:Number(e.tactileFeedback??0),buttonSound:Number(e.buttonSound??0)?1:0
      }
    }function K(e,t,n=4){
      const a=e.trigger??{

      },r=t.selectedButton??("string"==typeof a.selectedButton?a.selectedButton:"both");
      return{
        ...e,trigger:{
          ...a,selectedButton:r,left:N(t.left??a.left,n),right:N(t.right??a.right,n)
        }
      }
    }function E(e,t,n){
      const r=Number(e.performance??8),i=(e.dpis??[]).map((e,t)=>{
        const n=(0,o.humanizeJiangmengDpiValue)(e.xValue??e.value),a=(0,o.humanizeJiangmengDpiValue)(e.yValue??e.value??n);
        return{
          id:t,enabled:!0,xValue:n,yValue:a,color:x(String(e.color??"rgb(255,255,255)")),xyIndependent:n!==a,label:`DPI ${t+1}`
        }
      });
      return{
        dpi:{
          activeIndex:Math.max(0,e.defaultDpi??0),profiles:i
        },changeKey:I(e.keys??[],n),trigger:{
          left:k(r),right:k(r),selectedButton:"both"
        },performance:{
          reportRate:D(e.reportRate??1e3),sensorMode:(0,a.normalizeMouseSensorMode)(e.sensorMode),sleepTime:e.sleepTime,debounceTime:r,motionSync:e.motionSync,ripple:e.ripple,angle:e.angle,lod:e.lod
        },debounceTime:r,sleepTime:e.sleepTime,lod:e.lod,longDistance:e.longDistance,sensor:{
          motionSync:e.motionSync,ripple:e.ripple,angle:e.angle,lod:e.lod,angleTune:e.angleTune??0,fps20k:Boolean(e.fps20k)
        },lighting:{
          receiver:e.dongleRGBBar,dpi:e.dpiEffect?{
            mode:e.dpiEffect.mode,brightness:e.dpiEffect.brightness,speed:e.dpiEffect.speed,state:e.dpiEffect.show,show:e.dpiEffect.show
          }:void 0
        },dongleRGBBar:e.dongleRGBBar,dpiEffect:e.dpiEffect,_boardSnapshot:t??{
          format:"jiangmeng-board-v1",config:e
        },_boardProvider:"jiangmeng"
      }
    }function F(e,t){
      const n=e.config,a=(n.dpi?.dpis??[]).map((e,t)=>({
        id:t,enabled:!0,xValue:e.xValue??e.value,yValue:e.yValue??e.value,color:e.color??{
          r:0,g:200,b:83
        },xyIndependent:(e.xValue??e.value)!==(e.yValue??e.value),label:`DPI ${t+1}`
      })),r=(n.keys??[]).slice(0,5),i={

      };
      S.forEach((e,n)=>{
        const a=r[n]?.value;
        Array.isArray(a)&&(i[e]=_(a,t))
      });
      const o=Number(n.performance?.debounceTime??5),s=Number(n.performance?.workMode??n.sensor?.workMode??1),c=Number.isFinite(s)?s:1;
      return{
        dpi:{
          activeIndex:Math.max(0,n.dpi?.currentDpi??0),profiles:a
        },changeKey:i,trigger:{
          left:o,right:o,selectedButton:"both"
        },performance:{
          reportRate:D(n.performance?.reportRate??1e3),workMode:c,sleepTime:n.performance?.sleepTime,debounceTime:o,motionSync:n.performance?.motionSync,ripple:n.performance?.ripple,angle:n.performance?.angle,lod:n.performance?.lod
        },sensor:{
          workMode:c,motionSync:n.performance?.motionSync,ripple:n.performance?.ripple,angle:n.performance?.angle,lod:n.performance?.lod
        },debounceTime:o,sleepTime:n.performance?.sleepTime,lod:n.performance?.lod,sensorAngle:n.sensorAngle,keyRate:n.keyRate,lighting:{
          receiver:n.lighting?.lightEffect?{
            mode:n.lighting.lightEffect.mode,color:n.lighting.lightEffect.color,brightness:n.lighting.lightEffect.brightness,speed:n.lighting.lightEffect.speed,state:n.lighting.lightEffect.state
          }:void 0,dpi:n.lighting?.dpiEffect
        },_boardSnapshot:e,_boardProvider:"beiying"
      }
    }function A(e,t){
      const n=e.blob??[],a=Math.max(1,Math.min(6,n[30]??6)),r=Math.max(0,Math.min(a-1,n[29]??0)),i=e.dpiColors??[],o=function(e,t){
        const n=e.blob??[],a=Math.max(1,Math.min(n[m]??5,"c"===e.linkScheme?5:6)),r={

        };
        for(let e=0;
        e<Math.min(a,S.length);
        e++){
          const a=(0,u.Q2)(M(n,e));
          r[S[e]]=_(a,t)
        }return r
      }(e,t),s=Number(n[w]??8),c=Number(n[p]??1),l=!!(1&Number(n[y]??0)),f=Number(n[b]??6),I=Math.max(0,Math.min(d.length-1,n[g]??3));
      return{
        dpi:{
          activeIndex:r,profiles:Array.from({
            length:a
          },(e,t)=>{
            const a=32+2*t,r=(n[a]??0)+((n[a+1]??0)<<8);
            return{
              id:t,enabled:!0,xValue:r||800,yValue:r||800,color:i[t]??{
                r:255,g:0,b:0
              },xyIndependent:!1,label:`DPI ${t+1}`
            }
          })
        },changeKey:o,changeKeyRaw:C(e),trigger:{
          left:s,right:s,selectedButton:"both"
        },performance:{
          reportRate:D(d[I]??1e3),sleepMinutes:n[v]??50,freqSleepLight:n[v]??50,freqScrollFlag:n[h]??0,scrollFlag:n[h]??0,freqLightMode:f,lod:c,angle:l
        },sensor:{
          lod:c,angle:l
        },debounceTime:s,lighting:{
          freq:{
            mode:f
          }
        },_boardSnapshot:e,_boardProvider:"freq"
      }
    }function T(e,t){
      return{
        _boardSnapshot:{
          format:e.format,blob:[...e.blob],...void 0!==e.sourceScene?{
            sourceScene:e.sourceScene
          }:{

          }
        },_boardProvider:"zhanli"
      }
    }function R(e,t,n){
      const a=String(e._boardProvider??t??"jiangmeng"),r=e._boardSnapshot;
      if("freq"===a){
        const t=r&&"object"==typeof r?(0,s.isFreqBoardSnapshot)(r)?r:(0,s.resolveFreqBoardPayload)(r):null;
        if(t){
          const a=A(t,n),r=e.changeKey,i=r&&Object.keys(r).length>0;
          return{
            ...a,...e,changeKey:i?r:a.changeKey,changeKeyRaw:a.changeKeyRaw??e.changeKeyRaw,trigger:{
              ...a.trigger,...e.trigger
            },performance:{
              ...a.performance,...e.performance
            },sensor:a.sensor??e.sensor,lighting:a.lighting??e.lighting,debounceTime:a.debounceTime??e.debounceTime,_boardSnapshot:e._boardSnapshot??a._boardSnapshot,_boardProvider:"freq"
          }
        }
      }if(e.dpi&&"object"==typeof e.dpi){
        if("beiying"===a&&r&&"object"==typeof r){
          const t=F(r,n);
          return{
            ...t,...e,changeKey:t.changeKey??e.changeKey,performance:{
              ...t.performance,...e.performance
            },sensor:t.sensor??e.sensor,sensorAngle:t.sensorAngle??e.sensorAngle,keyRate:t.keyRate??e.keyRate,_boardSnapshot:e._boardSnapshot??t._boardSnapshot,_boardProvider:"beiying"
          }
        }if("zhanli"===a&&r&&"object"==typeof r&&(0,c.isZhanliBoardBinSnapshot)(r)){
          const t=T(r);
          return{
            ...t,...e,_boardSnapshot:e._boardSnapshot??t._boardSnapshot,_boardProvider:"zhanli"
          }
        }if(r&&"object"==typeof r){
          if("jiangmeng"===a){
            const t=r;
            if("jiangmeng-board-v1"===t.format){
              const a=E(t.config,t,n);
              return{
                ...a,...e,dpi:a.dpi,_boardSnapshot:t,_boardProvider:"jiangmeng"
              }
            }
          }if("freq"===a){
            const t=(0,s.isFreqBoardSnapshot)(r)?r:(0,s.resolveFreqBoardPayload)(r);
            if(t)return{
              ...A(t,n),...e,_boardSnapshot:t,_boardProvider:"freq"
            }
          }
        }return"jiangmeng"===a?function(e){
          const t=e.dpi;
          return t&&Array.isArray(t.profiles)?{
            ...e,dpi:{
              ...t,profiles:t.profiles.map(e=>{
                const t=(0,o.humanizeJiangmengDpiValue)(e.xValue??e.value??e.x),n=(0,o.humanizeJiangmengDpiValue)(e.yValue??e.y??t);
                return{
                  ...e,xValue:t,yValue:n
                }
              })
            }
          }:e
        }(e):e
      }if("jiangmeng"===a){
        if(Array.isArray(r)){
          const e=(0,o.createJiangmengBoardSnapshot)(r);
          return E(e.config,e)
        }if(r&&"object"==typeof r&&"jiangmeng-board-v1"===r.format){
          const e=r;
          return E(e.config,e)
        }
      }if("beiying"===a&&r&&"object"==typeof r)return F(r,n);
      if("zhanli"===a&&r&&"object"==typeof r&&(0,c.isZhanliBoardBinSnapshot)(r))return T(r);
      if("freq"===a&&r&&"object"==typeof r){
        const e=(0,s.isFreqBoardSnapshot)(r)?r:(0,s.resolveFreqBoardPayload)(r);
        if(e)return A(e,n)
      }return e
    }
  },57607:(e,t,n)=>{
    n.r(t),n.d(t,{
      sdkMousePerformanceApi:()=>s
    });
    var a=n(46133),r=n(83143),i=n(87448);
    function o(e){
      return"zhanli"===(0,r.getMouseSolutionName)()?(0,i.Fx)(e,void 0,{
        dispatchSyncEvent:!1
      }):(0,i.Fx)(e)
    }const s={
      getSensorInfo:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?e?.getSensorInfo?await e.getSensorInfo():{
          code:204,message:"当前方案不支持 getSensorInfo",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getLOD:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getLOD():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setLOD:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setLOD(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getDebounceTime:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getDebounceTime():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setDebounceTime:async e=>{
        const t=(0,r.getMouseSolutionName)(),n=await(0,r.getMouseSolutionSdk)();
        if(!n)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const s=e?.value??e,c=await n.setDebounceTime(e);
        if("jiangmeng"===t){
          const e=Number(s);
          return(0,i.Fx)(c,Number.isFinite(e)?()=>function(e){
            const t=(0,a.tV)();
            if(!t)return;
            const n=t.mouseCfg||{

            };
            (0,a.syncMouseDeviceInfoToSubApp)({
              ...t,mouseCfg:{
                ...n,debounceTime:e
              }
            })
          }(e):void 0,{
            dispatchSyncEvent:!1
          })
        }return o(c)
      },getMotionSync:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getMotionSync():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setMotionSync:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setMotionSync(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getAngleSnapping:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getAngleSnapping():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setAngleSnapping:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setAngleSnapping(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getRippleControl:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getRippleControl():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setRippleControl:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setRippleControl(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getSensorMode:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getSensorMode():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setSensorMode:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setSensorMode(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getSensorFPS20k:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?e.getSensorFPS20k?await e.getSensorFPS20k():{
          code:204,message:"当前方案不支持 getSensorFPS20k",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setSensorFPS20k:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?t.setSensorFPS20k?o(await t.setSensorFPS20k(e)):{
          code:204,message:"当前方案不支持 setSensorFPS20k",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getAngleTune:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?await e.getAngleTune():{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setAngleTune:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setAngleTune(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },getVirtualOffset:async()=>{
        const e=await(0,r.getMouseSolutionSdk)();
        return e?e.getVirtualOffset?await e.getVirtualOffset():{
          code:204,message:"当前方案不支持 getVirtualOffset",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setVirtualOffset:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?t.setVirtualOffset?o(await t.setVirtualOffset(e)):{
          code:204,message:"当前方案不支持 setVirtualOffset",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setPerformanceState:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setPerformanceState(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setPerformanceTime:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?o(await t.setPerformanceTime(e)):{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setPerformance:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        return t?t?.setPerformance?o(await t.setPerformance(e)):{
          code:204,message:"当前方案不支持 setPerformance",data:null
        }:{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        }
      },setSleepLevel:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const n="object"==typeof e&&e&&"value"in e?e.value:Number(e);
        return t?.setSleepLevel?o(await t.setSleepLevel(n)):{
          code:204,message:"当前方案不支持 setSleepLevel",data:null
        }
      },setLongDistance:async e=>{
        const t=(0,r.getMouseSolutionName)();
        if(!t)return{
          ...(0,a.bK)("请先选择鼠标方案"),data:null
        };
        const o=await(0,r.getMouseSolutionSdk)(),s=Number("object"==typeof e&&e&&"value"in e?e.value:e);
        if(!Number.isFinite(s))return{
          ...(0,a.bK)("参数错误"),data:null
        };
        if("jiangmeng"===t)try{
          const e=(await n.e(9828).then(n.bind(n,66221))).default,t=await e.Set_Device_LongDistance(s)?{
            ...(0,a.mI)("设置长距离模式成功"),data:!0
          }:{
            ...(0,a.bK)("设置长距离模式失败"),data:!1
          };
          return(0,i.Fx)(t)
        }catch(e){
          return{
            ...(0,a.bK)(e?.message||"设置长距离模式异常"),data:null
          }
        }if(o?.Set_Device_LongDistance){
          const e=await o.Set_Device_LongDistance(s)?{
            ...(0,a.mI)("设置长距离模式成功"),data:!0
          }:{
            ...(0,a.bK)("设置长距离模式失败"),data:!1
          };
          return(0,i.Fx)(e)
        }return{
          code:204,message:"当前方案不支持 setLongDistance",data:null
        }
      },setFreqSleepLight:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t?.setFreqSleepLight)return{
          code:204,message:"当前方案不支持 setFreqSleepLight",data:null
        };
        const n=await t.setFreqSleepLight(e);
        return(0,i.Fx)(n)
      },setFreqLightMode:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t?.setFreqLightMode)return{
          code:204,message:"当前方案不支持 setFreqLightMode",data:null
        };
        const n=await t.setFreqLightMode(e);
        return(0,i.Fx)(n)
      },setFreqScrollFlag:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t?.setFreqScrollFlag)return{
          code:204,message:"当前方案不支持 setFreqScrollFlag",data:null
        };
        const n=await t.setFreqScrollFlag(e);
        return(0,i.Fx)(n)
      },setFreqWakeupFlag:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t?.setFreqWakeupFlag)return{
          code:204,message:"当前方案不支持 setFreqWakeupFlag",data:null
        };
        const n=await t.setFreqWakeupFlag(e);
        return(0,i.Fx)(n)
      },setFreqMoveLightFlag:async e=>{
        const t=await(0,r.getMouseSolutionSdk)();
        if(!t?.setFreqMoveLightFlag)return{
          code:204,message:"当前方案不支持 setFreqMoveLightFlag",data:null
        };
        const n=await t.setFreqMoveLightFlag(e);
        return(0,i.Fx)(n)
      }
    }
  },51819:(e,t,n)=>{
    n.d(t,{
      loginAuth:()=>r
    });
    var a=n(93656);
    async function r(e,t){
      if(e.authenticated&&!t?.force)return!0;
      t?.force&&(e.authenticated=!1);
      const n=await e.sendFrame(0,8,[...a.RK],1,t?.timeoutMs);
      if(0!==n[1]||1!==n[4])throw e.authenticated=!1,new Error(`展立登录鉴权失败(status=0x${(n[1]??255).toString(16).padStart(2,"0")})`);
      return e.markAuthenticated(),!0
    }
  },22313:(e,t,n)=>{
    n.d(t,{
      EL:()=>N,IV:()=>T,ZP:()=>W,beginZhanliProfileNotifyMute:()=>_,beginZhanliRfStatusNotifyMute:()=>M,buildZhanliDeviceInfoForStore:()=>U,buildZhanliStableIdFromHid:()=>E,endZhanliProfileNotifyMute:()=>D,endZhanliRfStatusNotifyMute:()=>C,getZhanliDeviceComm:()=>A,openZhanliSession:()=>R,probeZhanliCardSleeping:()=>q,setCurrentZhanliStableId:()=>K,tY:()=>x
    });
    var a=n(46133),r=n(87448),i=n(1810),o=n(62987),s=n(51819),c=n(93656),u=n(61073),l=n(21546),d=n(5912);
    const f=new Map;
    let m=null,g=0,h=0;
    const p=new Map;
    let y=0,v=0;
    function b(e){
      return"USB"===(0,c.mV)(Number(e.vendorId),Number(e.productId))
    }function w(e){
      return Math.max(0,Math.min(100,Number(e)||0))
    }function S(e,t,n){
      if(!n&&"mouse"!==t.usb_role){
        const t=e.lastMouseBattery;
        return t?{
          batteryLevel:t.level,charging:t.charging
        }:{

        }
      }return{
        batteryLevel:w(t.battery_value),charging:1===t.charge_flag||2===t.charge_flag
      }
    }function _(){
      g+=1
    }function D(){
      g=Math.max(0,g-1)
    }function I(){
      return g>0
    }function M(){
      h+=1
    }function C(){
      h=Math.max(0,h-1)
    }async function x(e){
      _();
      try{
        return await e()
      }finally{
        D()
      }
    }function k(){
      if("undefined"==typeof window)return null;
      try{
        return localStorage.getItem("mouseCurrentStableId")
      }catch{
        return null
      }
    }function N(e,t){
      const n=Math.max(1,t),a=Number(e);
      return Number.isFinite(a)?Math.max(0,Math.min(n-1,Math.floor(a))):0
    }function K(e){
      m=e
    }function E(e){
      const t=e?.vendorId,n=e?.productId;
      return"number"!=typeof t||"number"!=typeof n?null:`mouse-${t}-${n}-${("string"==typeof e.productName?e.productName:"").replace(/-/g,"_").trim()||"unknown"}`
    }function F(e){
      const t=e.match(/^mouse-(\d+)-(\d+)-(.*)$/);
      if(!t)return null;
      const n=Number(t[1]),a=Number(t[2]);
      return Number.isFinite(n)&&Number.isFinite(a)?{
        vid:n,pid:a,productName:t[3].replace(/_/g,"-")
      }:null
    }function A(e){
      const t=function(e){
        const t=[];
        e&&t.push(e),m&&t.push(m);
        const n=k();
        n&&t.push(n);
        for(const e of t)if(e&&f.has(e))return e;
        const a=e=>e.trim().toLowerCase();
        for(const e of t){
          const t=e?F(e):null;
          if(!t)continue;
          const n=a(t.productName);
          for(const e of f.keys()){
            const r=F(e);
            if(r&&r.vid===t.vid&&r.pid===t.pid&&a(r.productName)===n)return e
          }
        }return null
      }(e);
      return t?(m=t,f.get(t)??null):null
    }function T(e){
      if(e)return f.delete(e),p.delete(e),V(e),void(m===e&&(m=null));
      for(const e of Array.from(f.keys()))V(e);
      f.clear(),p.clear(),m=null
    }async function R(e,t){
      const a=f.get(t);
      if(a){
        m=t,await a.api.getHID().open(),a.authenticated||await(0,s.loginAuth)(a),a.rebindStatusListeners(),$(a);
        try{
          const e=await a.getDeviceInfo(),n=b(a),r=!!n||(null!=a.rfOnline?a.rfOnline:p.has(t)?!0!==p.get(t):1===e.connect_status);
          H(a,t,r,{
            ...S(a,e,n),emitEvent:!0
          })
        }catch{

        }return(async()=>{
          try{
            const{
              persistMouseConfigNamesCache:e
            }=await Promise.resolve().then(n.bind(n,15743));
            e(await a.getAllConfigNames())
          }catch{

          }
        })(),a
      }const r=function(e){
        const t=(0,o.s6)(e),n=new o.zw(t.address);
        return new o.FN(n)
      }(e);
      f.set(t,r),m=t,await r.api.getHID().open(),await(0,s.loginAuth)(r),r.rebindStatusListeners(),$(r);
      const i=await r.getDeviceInfo(),c=b(r);
      return H(r,t,c||1===i.connect_status,{
        ...S(r,i,c),emitEvent:!0
      }),"3955"!==i.device_id&&console.warn(`[zhanli] 固件 device_id=${i.device_id}，预期 3955（Alpha7）`),(async()=>{
        try{
          const{
            persistMouseConfigNamesCache:e
          }=await Promise.resolve().then(n.bind(n,15743));
          e(await r.getAllConfigNames())
        }catch{

        }
      })(),r
    }function P(e,t){
      const n=t.find(t=>t.value===e);
      if(!n)return 1e3;
      const a=n.name.match(/(\d+)/);
      return a?Number(a[1]):1e3
    }function L(e,t=(0,u.A0)()){
      const n=t.usbReportRate,a=Math.max(0,Math.min(n.length-1,e-1));
      return P(n[a]?.value??1,n)
    }function B(e){
      for(const[t,n]of f)if(n===e)return t;
      return m||k()
    }function O(e,t,n){
      if("undefined"==typeof window||!t)return;
      const a=window;
      a[e]=a[e]??{

      },a[e][t]=n
    }function V(e){
      if("undefined"==typeof window||!e)return;
      const t=window;
      t.__MOUSE_SLEEP_MAP__&&e in t.__MOUSE_SLEEP_MAP__&&delete t.__MOUSE_SLEEP_MAP__[e],t.__MOUSE_ONLINE_MAP__&&e in t.__MOUSE_ONLINE_MAP__&&delete t.__MOUSE_ONLINE_MAP__[e]
    }function H(e,t,n,i){
      const s=!1!==i?.emitEvent;
      if(b(e))return e.rfOnline=!0,p.set(t,!1),O("__MOUSE_ONLINE_MAP__",t,!0),void O("__MOUSE_SLEEP_MAP__",t,!1);
      const c=!0===p.get(t),u=!n;
      if(e.rfOnline=n,p.set(t,u),O("__MOUSE_ONLINE_MAP__",t,n),O("__MOUSE_SLEEP_MAP__",t,u),function(e){
        const t={
          online:e.online,sleeping:e.sleeping,connectState:e.online?2:1
        };
        if(null!=e.batteryLevel||null!=e.charging){
          const n=(0,a.tV)(),r=n?.battery,i=Number(r?.level),o=e.batteryLevel??(Number.isFinite(i)?i:0),s=e.charging??Boolean(r?.charging);
          t.battery={
            level:o,charging:s
          },t.power={
            level:o,charging:s
          }
        }(0,a.pi)(t)
      }({
        online:n,sleeping:u,batteryLevel:i?.batteryLevel,charging:i?.charging
      }),s&&c!==u&&(function(e,t,n){
        "undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceSleeping",{
          detail:{
            sleeping:n,stableId:t,vendorId:e.vendorId,productId:e.productId,productName:e.productName
          }
        }))
      }(e,t,u),!u)){
        const n=++v;
        window.setTimeout(()=>{
          (async()=>{
            try{
              if(n!==v)return;
              if(A(t)!==e)return;
              if(!0===p.get(t))return;
              const i=r.m3.writeRev,s=await U(e);
              if(n!==v)return;
              if(A(t)!==e)return;
              if(!0===p.get(t))return;
              if(r.m3.writeRev!==i)return void window.setTimeout(()=>{
                n===v&&A(t)===e&&!0!==p.get(t)&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync",{
                  detail:{
                    force:!0
                  }
                }))
              },o.WRITE_SETTLE_MS);
              (0,a.syncMouseDeviceInfoToSubApp)(s),(0,r.markWrite)(),(0,r.clearStateCache)()
            }catch{

            }
          })()
        },100)
      }
    }function q(e){
      if(!e)return null;
      if(!0===p.get(e))return!0;
      if("undefined"==typeof window)return null;
      const t=window.__MOUSE_SLEEP_MAP__;
      return t&&e in t?!0===t[e]:null
    }function $(e){
      e.onListeners.some(e=>"statu"===e.name)||e.onListeners.push({
        name:"statu",fb:t=>{
          const n=t;
          n?.length&&(209===n[0]&&function(e,t){
            if(209!==t[0])return;
            if(h>0)return;
            if(e.donglePairing)return;
            const n=B(e);
            if(!n)return;
            const a=function(e){
              const t=e.length>=7&&3===e[3],n=t?e[4]??0:e[1]??0,a=t?e[5]??0:e[2]??0,r=t?e[6]??0:e[3]??0;
              return{
                online:1===n,batteryLevel:w(a),charging:1===r||2===r
              }
            }(t),r=function(e,t,n){
              return t>0||n?(e.lastMouseBattery={
                level:t,charging:n
              },e.lastMouseBattery):e.lastMouseBattery
            }(e,a.batteryLevel,a.charging);
            H(e,n,a.online,{
              batteryLevel:r?.level,charging:r?.charging
            }),r&&(r.level>0||r.charging)&&function(e,t,n){
              "undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("zhanliMouseBattery",{
                detail:{
                  stableId:t,level:n.level,charging:n.charging,vendorId:e.vendorId,productId:e.productId
                }
              }))
            }(e,n,r)
          }(e,n),210===n[0]&&(function(e){
            if(210!==e[0])return;
            const t=e[1]>>4&15,n=e[2]??0,r=15&n,i=n>>4&15,o=(e[3]??0)|(e[4]??0)<<8,s=(e[5]??0)|(e[6]??0)<<8,c=1===r?2*(o+1):o+1,u=1===i?2*(s+1):s+1;
            try{
              const e=(0,a.tV)();
              if(!e?.mouseCfg)return;
              const n={
                ...e.mouseCfg
              },r={
                ...n,currentDpi:t
              };
              if(c>=10){
                const e=Array.isArray(n.dpis)?[...n.dpis]:[];
                e[t]&&(e[t]={
                  ...e[t],value:c,xValue:c,yValue:u
                },r.dpis=e)
              }(0,a.syncMouseDeviceInfoToSubApp)({
                ...e,mouseCfg:r
              })
            }catch{

            }
          }(n),(0,r.markWrite)(),(0,r.clearStateCache)()),211===n[0]&&function(e){
            if(211!==e[0])return;
            if(I())return;
            const t=e[1]??0;
            if(t>3)return;
            const n=A();
            if(!n)return;
            const i=++y;
            (async()=>{
              try{
                const e=Math.max(o.WRITE_SETTLE_MS,o.WRITE_SETTLE_MS-n.msSinceLastWrite());
                if(await new Promise(t=>setTimeout(t,e)),i!==y)return;
                if(I())return;
                if(A()!==n)return;
                const s=await U(n);
                if(i!==y)return;
                if(A()!==n)return;
                s.profile=t,(0,a.syncMouseDeviceInfoToSubApp)(s),(0,a.Dq)(t,{
                  source:"device"
                }),(0,r.markWrite)(),(0,r.clearStateCache)()
              }catch{

              }
            })()
          }(n))
        }
      })
    }async function G(e){
      try{
        const t=await e.getDeviceInfo();
        return(0,u.$9)(t.device_id).usbReportRate
      }catch{
        return(0,u.A0)().usbReportRate
      }
    }async function U(e){
      const t=await e.getDeviceInfo(),r=(0,u.$9)(t.device_id);
      let o=1;
      try{
        o=await e.getReportRate()
      }catch{

      }const s=b(e),c=P(o,r.usbReportRate),f=L(t.report_max,r);
      let m=0;
      try{
        m=await e.getSceneIndex()
      }catch{

      }let g=6,h=0,y=(v=r,(0,l.$H)(v.name).map(e=>({
        value:e.value,xValue:e.xValue,yValue:e.yValue,color:e.color
      })));
      var v;
      let S=function(e){
        return(e.DefaultProfile?.mouseKeys??[]).map((e,t)=>({
          value:(0,i.J4)({
            index:t,keyValue:t,keyName:"",lang:"",type:Number(e.type)||0,code1:Number(e.code1)||0,code2:Number(e.code2)||0,code3:Number(e.code3)||0
          })
        }))
      }(r);
      const _=`${e.vendorId}-${e.productId}-${e.productName}`,D=String(t.device_id||"3955");
      try{
        const t=await e.getDpiValues();
        if(t.slots.length>0){
          g=t.slots.length,h=N(t.index,g);
          const n=await e.getDpiColors(),r=["dpi1_color","dpi2_color","dpi3_color","dpi4_color","dpi5_color","dpi6_color"];
          y=t.slots.map((e,t)=>({
            value:e.dpiX,xValue:e.dpiX,yValue:e.dpiY,color:(0,a.l7)(n[r[t]]??y[t]?.color??"#ff0000")
          }))
        }
      }catch{

      }try{
        const t=await e.getMouseKeys(),{
          ensureZhanliKeys:a
        }=await n.e(9167).then(n.bind(n,59167)),{
          loadScenedMouseKeyValues:r,mergeScenedMacroIdentity:o,saveScenedMouseKeyValues:s
        }=await n.e(2514).then(n.bind(n,42514)),{
          finalizeZhanliKeyStoreValue:c
        }=await Promise.resolve().then(n.bind(n,1810));
        S=o(a(t).map(e=>({
          value:(0,i.J4)(e)
        })),r(D,m)).map(e=>({
          value:c(e.value)
        })),s(D,m,S)
      }catch{

      }let I=[];
      try{
        const{
          loadZhanliMacrosForConnect:e
        }=await n.e(5170).then(n.bind(n,96665));
        I=e(S,_)
      }catch{
        I=Array.from({
          length:4
        },(e,t)=>({
          name:`M${t}`,macroMode:2,cycle:1,actions:[]
        }))
      }const M=r.DefaultProfile?.mouseFuncInfo??{

      },C=Number(M.lod_value);
      let x=Number.isFinite(C)?C:2,k=1===Number(M.sensor_motionsync),K=1===Number(M.sensor_anglesnapping),E=1===Number(M.sensor_ripple),F=Number(M.sensorMode)||2,A=0,T=!1,R=0,V=Number(M.sleep_light)||3;
      const H=Number(M.key_respond);
      let q=Number.isFinite(H)?H:8;
      try{
        const e=globalThis.__MOUSE_DEVICE_INFO_LAST__?.mouseCfg,t=e?.sensor&&"object"==typeof e.sensor?e.sensor:void 0;
        "boolean"==typeof t?.virtualOffsetEnable&&(T=t.virtualOffsetEnable),"number"==typeof t?.virtualOffsetUi&&Number.isFinite(t.virtualOffsetUi)&&(R=t.virtualOffsetUi),"number"==typeof e?.debounceTime&&Number.isFinite(e.debounceTime)&&(q=e.debounceTime),"number"==typeof e?.sleepTime&&Number.isFinite(e.sleepTime)&&(V=e.sleepTime)
      }catch{

      }let $=1===Number(M.move_wakeup);
      const G={
        showSensor:1===Number(M.showSensor??1),showLod:1===Number(M.showLod??1),showKeyRespond:1===Number(M.showKeyRespond??1),showWakeup:!1
      };
      let U=Number(M.lightMode)||0,W=4,z=4,Z=Number(M.dpiLightMode)||0,X=Number(M.dpiLightBrightness??4),j=Number(M.dpiLightSpeed??4);
      try{
        const t=await e.getSensorData();
        x=t.lod_value??x,k=1===t.sensor_motionsync,K=1===t.direction_fixed,E=1===t.sensor_ripple,A=t.sensor_angle??0,e.sensorFuncInfo={
          ...t
        }
      }catch{

      }try{
        const t=await e.getVirtualOffset();
        T=1===t.enable,R=t.ui
      }catch{

      }try{
        const t=await e.getSleepData();
        V=t.sleep_light??V,q=t.button_respondtime??q,$=1===t.move_wakeup
      }catch{

      }try{
        F=await e.getSensorMode()
      }catch{

      }F=await async function(e,t,n,a){
        const r=(0,d.IO)(t,n,a);
        if(r===n)return n;
        try{
          await e.setReportRateAndSensorMode(t,r)||console.warn("[Zhanli] sensorMode 读回与回报率不一致，写回校验失败",{
            reportRaw:t,readMode:n,expectedMode:r
          })
        }catch(e){
          console.warn("[Zhanli] sensorMode 读回修正写入失败",e)
        }return r
      }(e,o,F,t.ic_type);
      try{
        const t=await e.getMainLight();
        U=t.mode??U,W=Math.min(4,Math.round((t.brightness??100)/25)),z=Math.min(4,Math.round((t.speed??100)/25)),Z=Number(t.mode)||0,X=Math.max(0,Math.min(4,Math.round(((t.brightness??100)-10)/22.5))),j=Math.max(1,Math.min(4,Math.round((t.speed??100)/25)));
        const{
          saveScenedDpiLight:a,loadScenedDpiLight:r
        }=await n.e(2514).then(n.bind(n,42514));
        if(a(D,m,{
          mode:Z,brightness:X,speed:j
        }),0===Z&&0===X){
          const e=r(D,m);
          e&&(Z=e.mode,X=e.brightness,j=e.speed)
        }
      }catch{
        try{
          const{
            loadScenedDpiLight:e
          }=await n.e(2514).then(n.bind(n,42514)),t=e(D,m);
          t&&(Z=t.mode,X=t.brightness,j=t.speed,U=t.mode,W=t.brightness,z=t.speed)
        }catch{

        }
      }let J,Y={
        enable:0,mode:0,points:[[0,1],[25,1.1],[50,1.2],[75,1.35],[100,1.5]],customPoints:[[0,1],[25,1.1],[50,1.2],[75,1.35],[100,1.5]]
      };
      try{
        const{
          buildDynamicSensitivityFromDevice:t,getDefaultDynamicPoints:a
        }=await n.e(4218).then(n.bind(n,4218)),r=await e.getDynamicSensitivity();
        Y=5===r.points.length?t(r):{
          enable:0,mode:0,points:a(0),customPoints:a(3)
        }
      }catch{

      }if(!s)try{
        const t=await e.getDongleLight();
        J={
          mode:t.mode,brightness:t.brightness,speed:t.speed,color:t.color
        }
      }catch{

      }const Q=B(e),ee=!!s||(e.rfOnline??1===t.connect_status),te=!s&&(Q?p.get(Q)??!ee:!ee);
      Q&&!s&&(p.set(Q,te),O("__MOUSE_SLEEP_MAP__",Q,te),O("__MOUSE_ONLINE_MAP__",Q,ee));
      const ne=function(e,t,n){
        const a=w(t.battery_value),r=1===t.charge_flag||2===t.charge_flag;
        if(n||"mouse"===t.usb_role)return(a>0||r)&&(e.lastMouseBattery={
          level:a,charging:r
        }),{
          level:a,charging:r
        };
        const i=e.lastMouseBattery;
        return i&&(i.level>0||i.charging)?i:a>0||r?(e.lastMouseBattery={
          level:a,charging:r
        },{
          level:a,charging:r
        }):i??{
          level:0,charging:!1
        }
      }(e,t,s);
      return{
        uuid:_,deviceOpen:!0,connectState:ee?2:1,online:ee,sleeping:te,profile:m,productName:e.productName,workMode:s?"0":"2",isWired:s,zhanliFirmwareId:t.device_id,icType:t.ic_type,version:{
          device:t.firmware_version,dongle:s?"":t.local_firmware_version||""
        },battery:ne,power:ne,mouseCfg:{
          keys:S,keysCount:S.length||8,maxDpiStage:g,currentDpi:h,dpis:y,reportRate:c,maxReportRateHz:f,reportRateSwitchable:!0,sleepTime:V,debounceTime:q,moveWakeup:$,zhanliUi:G,macros:I,dpiEffect:{
            state:Z>0,mode:Z>0?Z:0,brightness:Math.min(10,Math.max(1,Math.round(1+9*X/4))),speed:Math.min(5,Math.max(1,Math.round(5*j/4)))
          },sensor:{
            type:(0,u.eg)(t.device_id),lod:x,motionSync:k,angle:K,ripple:E,sensorMode:F,angleTune:A,virtualOffsetEnable:T,virtualOffsetUi:R,performanceState:!1,performance:0,cfg:{
              range:[],values:[]
            }
          },lightEffect:{
            mode:U,brightness:W,speed:z,color:"rgb(255,0,0)",state:U>0,movingOffState:!1
          },dynamicSensitivity:Y,...J?{
            dongleRGBBar:J
          }:{

          }
        },info:{
          cid:0,mid:0
        }
      }
    }const W={
      getDevices:async()=>{
        const e=Array.from(f.keys());
        return e.length?{
          ...(0,a.mI)("获取设备成功"),data:e.map(e=>({
            stableId:e
          }))
        }:{
          ...(0,a.bK)("未连接展立设备"),data:[]
        }
      },init:async e=>{
        try{
          return await a.HW.init("zhanli"),{
            ...(0,a.mI)("初始化成功"),data:null
          }
        }catch{
          return{
            ...(0,a.bK)("初始化失败"),data:null
          }
        }
      },getDevicesInfo:async()=>{
        const e=A();
        if(!e)return{
          ...(0,a.bK)("未连接展立设备"),data:null
        };
        try{
          const t=await U(e);
          return{
            ...(0,a.mI)("获取设备信息成功"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取设备信息失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getReportRate:async()=>{
        const e=A();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=P(await e.getReportRate(),await G(e));
          return{
            ...(0,a.mI)("ok"),data:t
          }
        }catch{
          return{
            ...(0,a.bK)("获取回报率失败"),data:null
          }
        }
      },setReportRate:async e=>{
        const t=A();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.value);
        if(!Number.isFinite(n))return{
          ...(0,a.bK)("缺少有效回报率(Hz)"),data:null
        };
        const i=await G(t),o=await t.getDeviceInfo(),s=L(o.report_max,(0,u.$9)(o.device_id)),c=Math.min(n,s),l=function(e,t){
          let n=t[t.length-1]?.value??1,a=1/0;
          for(const r of t){
            const t=r.name.match(/(\d+)/),i=t?Number(t[1]):0,o=Math.abs(i-e);
            o<a&&(a=o,n=r.value)
          }return n
        }(c,i);
        try{
          let n;
          if(e?.skipSensorMode)await t.setReportRate(l);
          else{
            const r=void 0!==e?.sensorMode&&Number.isFinite(Number(e.sensorMode))?Math.trunc(Number(e.sensorMode)):await t.getSensorMode();
            if(n=(0,d.IO)(l,r,o.ic_type),!await t.setReportRateAndSensorMode(l,n))return{
              ...(0,a.bK)("回报率/传感器模式写入后回读不一致"),data:null
            }
          }const i=(0,a.tV)();
          if(i){
            const e=i.mouseCfg||{

            },t=e.sensor||{

            };
            (0,a.syncMouseDeviceInfoToSubApp)({
              ...i,icType:o.ic_type,mouseCfg:{
                ...e,reportRate:c,...void 0!==n?{
                  sensor:{
                    ...t,sensorMode:n
                  }
                }:{

                }
              }
            })
          }return(0,r.markWrite)(),(0,r.clearStateCache)(),{
            ...(0,a.mI)("设置回报率成功"),data:{
              reportRate:c,sensorMode:n
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置回报率失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getState:async(e,t)=>{
        const n=t?.mouseCfg||{

        },a="number"==typeof t?.profile&&t.profile>=0&&t.profile<=3?t.profile:0;
        return{
          code:200,message:"success",data:{
            ...t,profile:a,mouseCfg:{
              ...n,keys:e,keysCount:e.length||Number(n.keysCount)||(Array.isArray(n.keys)?n.keys.length:0)
            }
          }
        }
      },closeDevice:async()=>{
        try{
          T(localStorage.getItem("mouseCurrentStableId")??void 0)
        }catch{
          T()
        }return(0,r.markWrite)(),(0,r.clearStateCache)(),{
          ...(0,a.mI)("已关闭"),data:null
        }
      }
    }
  },95993:(e,t,n)=>{
    n.r(t),n.d(t,{
      ZHANLI_BOARD_BIN_SNAPSHOT_FORMAT:()=>m,ZHANLI_BOARD_BLOB_SIZE:()=>y,ZHANLI_MAX_CLOUD_CONFIGS:()=>p,ZHANLI_MAX_CUSTOM_CONFIGS:()=>h,ZHANLI_PROFILE_COUNT:()=>g,isZhanliBoardBinSnapshot:()=>b,isZhanliBoardConfig:()=>w,readFullBoardConfig:()=>S,readSceneBoardBinSnapshot:()=>_,resolveZhanliBoardConfigFromPayload:()=>I,writeFullBoardConfig:()=>x,writeSceneBoardBinSnapshot:()=>D
    });
    var a=n(46133),r=n(87448),i=n(22313),o=n(53776),s=n(96665),c=n(54357),u=n(4218),l=n(1810),d=n(59167),f=n(93656);
    const m="zhanli-board-bin-v1",g=4,h=20,p=0,y=0;
    function v(e){
      const t=(0,a.l7)(e);
      return{
        r:Math.max(0,Math.min(255,Math.floor(t.r))),g:Math.max(0,Math.min(255,Math.floor(t.g))),b:Math.max(0,Math.min(255,Math.floor(t.b)))
      }
    }function b(e){
      if("object"!=typeof e||null===e)return!1;
      const t=e;
      return t.format===m&&Array.isArray(t.blob)&&t.blob.length>0
    }function w(e){
      if("object"!=typeof e||null===e||Array.isArray(e))return!1;
      const t=e;
      return"object"==typeof t.dpi&&null!==t.dpi&&Array.isArray(t.keys)&&Array.isArray(t.macros)
    }async function S(){
      const e=(0,i.getZhanliDeviceComm)();
      if(!e)throw new Error("未连接展立设备");
      return function(e){
        const t=(Array.isArray(e.dpis)?e.dpis:[]).map(e=>{
          const t=Number(e?.value??e?.xValue??800)||800;
          return{
            value:t,xValue:Number(e?.xValue??t)||t,yValue:Number(e?.yValue??t)||t,color:v(e?.color)
          }
        }),n=(Array.isArray(e.keys)?e.keys:[]).map(e=>({
          value:Array.isArray(e?.value)?[...e.value]:[1,"0x0100"]
        })),a=(Array.isArray(e.macros)?e.macros:[]).map((e,t)=>({
          name:String(e?.name??`M${t}`),macroMode:Number(e?.macroMode??2)||2,cycle:Number(e?.cycle)||1,actions:Array.isArray(e?.actions)?[...e.actions]:[]
        })),r=e.sensor||{

        },i=e.dpiEffect||{

        },o=e.lightEffect||{

        },s=e.dongleRGBBar,c=e.dynamicSensitivity;
        return{
          dpi:{
            maxDpiStage:Number(e.maxDpiStage)||t.length||6,currentDpi:Number(e.currentDpi)||0,dpis:t
          },keys:n,macros:a,reportRate:Number(e.reportRate)||1e3,sleepTime:Number(e.sleepTime)||3,debounceTime:Number(e.debounceTime)||0,moveWakeup:Boolean(e.moveWakeup),sensor:{
            lod:(()=>{
              const e=Number(r.lod);
              return Number.isFinite(e)?e:2
            })(),motionSync:Boolean(r.motionSync),angle:Boolean(r.angle),ripple:Boolean(r.ripple),sensorMode:Number(r.sensorMode)||2,angleTune:Number(r.angleTune)||0,virtualOffsetEnable:Boolean(r.virtualOffsetEnable),virtualOffsetUi:Math.max(-100,Math.min(100,Math.trunc(Number(r.virtualOffsetUi)||0)))
          },dpiEffect:{
            state:Boolean(i.state)&&Number(i.mode)>0,mode:i.state?Number(i.mode)||1:0,brightness:Number(i.brightness)||5,speed:Number(i.speed)||3
          },lightEffect:{
            mode:Number(o.mode)||0,brightness:Number(o.brightness)||5,speed:Number(o.speed)||3,state:Boolean(o.state),color:"string"==typeof o.color?o.color:"rgb(255,0,0)"
          },...s?{
            dongleRGBBar:{
              mode:Number(s.mode)||0,brightness:Number(s.brightness)||0,speed:Number(s.speed)||0,color:String(s.color??"#ff0000")
            }
          }:{

          },...c?{
            dynamicSensitivity:{
              enable:Number(c.enable)?1:0,mode:Number(c.mode)||0,points:Array.isArray(c.points)?c.points.map(e=>[Number(e[0]),Number(e[1])]):[],customPoints:Array.isArray(c.customPoints)?c.customPoints.map(e=>[Number(e[0]),Number(e[1])]):void 0
            }
          }:{

          }
        }
      }((await(0,i.buildZhanliDeviceInfoForStore)(e)).mouseCfg||{

      })
    }async function _(e){
      const t=(0,i.getZhanliDeviceComm)();
      if(!t)throw new Error("未连接展立设备");
      const n=Math.floor(Number(e));
      if(!Number.isFinite(n)||n<0||n>3)throw new Error("配置槽位越界（仅支持 0~3）");
      const a=await t.exportSceneConfig(n);
      if(!a?.length)throw new Error("导出配置为空");
      return{
        format:m,blob:Array.from(a),sourceScene:n
      }
    }async function D(e,t){
      const n=(0,i.getZhanliDeviceComm)();
      if(!n)throw new Error("未连接展立设备");
      const a=Math.floor(Number(e));
      if(!Number.isFinite(a)||a<0||a>3)throw new Error("配置槽位越界（仅支持 0~3）");
      if(!b(t))throw new Error("板载二进制快照无效");
      await n.importSceneConfig(a,new Uint8Array(t.blob)),(0,r.markWrite)(),(0,r.clearStateCache)()
    }function I(e){
      return w(e)?e:null
    }function M(e){
      if(!Array.isArray(e)||e.length<1)return null;
      const t=(0,l.rQ)(e);
      if("zhanli"===String(t[0]).toLowerCase()&&t.length>=5){
        const e=Number(t[1]);
        return Number.isFinite(e)?{
          type:e,param:[Number(t[2])||0,Number(t[3])||0,Number(t[4])||0]
        }:null
      }const n=t[0],r="string"==typeof n?/^0x/i.test(n)?Number.parseInt(n,16):Number.parseInt(String(n),10):Number(n);
      if(!Number.isFinite(r))return null;
      if(r===a.H2.ShortcutKey||128===r)return{
        type:128===r?128:a.H2.ShortcutKey,param:t.slice(1).map(e=>Number(e)||0)
      };
      if(r===a.H2.Macro)return{
        type:r,param:t.slice(1).map(e=>Number(e)||0)
      };
      let i=t[1];
      if("string"==typeof i&&/^0x/i.test(i))i=Number.parseInt(i.replace(/^0x/i,""),16);
      else if("string"==typeof i&&""!==i.trim()){
        const e=Number(i);
        Number.isFinite(e)&&(i=e)
      }return{
        type:r,param:i
      }
    }function C(e){
      const t=String(e||"#ff0000").trim();
      if(/^#?[0-9a-fA-F]{
        6
      }$/.test(t))return t.startsWith("#")?t:`#${t}`;
      const n=t.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
      if(n){
        const e=e=>Math.max(0,Math.min(255,Number(e)||0)).toString(16).padStart(2,"0");
        return`#${e(n[1])}${e(n[2])}${e(n[3])}`
      }return"#ff0000"
    }async function x(e){
      if(!(0,i.getZhanliDeviceComm)())throw new Error("未连接展立设备");
      await async function(e){
        const t=Array.isArray(e)?e:[];
        for(let e=0;
        e<s.wV;
        e++){
          const n=t[e]??{
            name:`M${e}`,macroMode:2,cycle:1,actions:[]
          },a=await s.ZP.setMacro({
            index:e,macroIdx:e,macro:{
              name:String(n.name??`M${e}`),macroMode:Number(n.macroMode)||2,cycle:Number(n.cycle)||1,actions:Array.isArray(n.actions)?n.actions:[]
            }
          });
          if(200!==a?.code)throw new Error(a?.message||`宏槽 ${e} 写入失败`)
        }
      }(e.macros),await async function(e){
        const t=Math.max(1,Math.min(6,e.maxDpiStage||e.dpis.length||6)),n=Math.max(0,Math.min(t-1,e.currentDpi||0))+1,a=[];
        for(let e=1;
        e<=t;
        e++)e!==n&&a.push(e);
        a.push(n);
        for(const n of a){
          const a=e.dpis[n-1];
          if(!a)continue;
          const r=a.xValue??a.value,i=a.yValue??a.value,s=await o.default.setDPI({
            gear:n,dpiValue:r,dpiYValue:i!==r?i:void 0,color:a.color,maxGear:t,applyNow:!0,xyIndependent:r!==i
          });
          if(200!==s?.code)throw new Error(s?.message||`DPI 档位 ${n} 写入失败`)
        }
      }(e.dpi),await async function(e){
        const t=await i.ZP.setReportRate({
          value:e.reportRate,sensorMode:e.sensor.sensorMode
        });
        if(200!==t?.code)throw new Error(t?.message||"回报率写入失败");
        await c.Z.setLOD({
          value:e.sensor.lod
        }),await c.Z.setMotionSync({
          value:e.sensor.motionSync
        }),await c.Z.setAngleSnapping({
          value:e.sensor.angle
        }),await c.Z.setRippleControl({
          value:e.sensor.ripple
        }),await c.Z.setAngleTune({
          value:e.sensor.angleTune
        }),await c.Z.setVirtualOffset({
          enable:Boolean(e.sensor.virtualOffsetEnable),ui:Number(e.sensor.virtualOffsetUi)||0
        }),await c.Z.setSleepLevel(e.sleepTime),await c.Z.setMoveWakeup({
          value:e.moveWakeup
        }),"number"==typeof e.debounceTime&&await c.Z.setDebounceTime({
          value:e.debounceTime
        })
      }(e),await async function(e){
        const t=(0,i.getZhanliDeviceComm)();
        if(!t)throw new Error("未连接展立设备");
        const n=(0,f.mV)(t.vendorId,t.productId),a=e.dpiEffect.state&&Number(e.dpiEffect.mode)>0?Number(e.dpiEffect.mode):0,r=(o=e.dpiEffect.brightness,Math.min(4,Math.max(0,Math.round(4*((Number(o)||1)-1)/9))));
        var o;
        const s=function(e){
          return Math.min(4,Math.max(1,Math.round(4*(Number(e)||3)/5)))
        }(e.dpiEffect.speed);
        await t.setDpiLight(a,r,s);
        const c=e.dongleRGBBar;
        if(!c)return;
        if("2.4G"!==n)return;
        const u=(e,t)=>{
          const n=Number(e);
          return Number.isFinite(n)?Math.min(100,Math.max(0,Math.trunc(n))):t
        },l={
          mode:Math.trunc(Number(c.mode)||0),brightness:u(c.brightness,100),speed:u(c.speed,100),color:C(c.color)
        };
        try{
          await t.setDongleLight(l)
        }catch{
          await new Promise(e=>setTimeout(e,120));
          try{
            await t.setDongleLight(l)
          }catch{

          }
        }
      }(e),e.dynamicSensitivity&&await u.ZP.setDynamicSensitivity({
        enable:e.dynamicSensitivity.enable?1:0,mode:e.dynamicSensitivity.mode,points:e.dynamicSensitivity.points??[],customPoints:e.dynamicSensitivity.customPoints
      }),await async function(e){
        const t=(0,i.getZhanliDeviceComm)();
        if(!t)throw new Error("未连接展立设备");
        const n=(0,d.getZhanliDefaultProtocolKeys)().map(e=>({
          ...e
        })),a=Array.isArray(e)?e:[];
        for(let e=0;
        e<d.t9;
        e++){
          const t=M(a[e]?.value??[]);
          t&&(n[e]={
            ...(0,l.Gj)(n[e],t),index:e,keyValue:e
          })
        }await t.setMouseKeys(n)
      }(e.keys),(0,r.markWrite)(),(0,r.clearStateCache)(),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))
    }
  },15743:(e,t,n)=>{
    n.d(t,{
      ONBOARD_NAME_MAX_BYTES:()=>r,SM:()=>f,T9:()=>a,persistMouseConfigNamesCache:()=>l,qi:()=>c,readMouseConfigNamesCache:()=>d,truncateUtf8ByBytes:()=>s,xP:()=>u
    });
    const a=16,r=15,i=4,o="mouseConfigs";
    function s(e,t){
      const n=(new TextEncoder).encode(e||"");
      if(n.length<=t)return e||"";
      let a=t;
      for(;
      a>0&&128==(192&n[a]);
      )a--;
      return new TextDecoder("utf-8",{
        fatal:!1
      }).decode(n.subarray(0,a))
    }function c(e){
      const t=s((e||"").trim(),r),n=(new TextEncoder).encode(t),i=new Array(a).fill(0);
      for(let e=0;
      e<Math.min(n.length,r);
      e++)i[e]=n[e];
      return i[a-1]=0,i
    }function u(e){
      const t=[],n=Math.min(a,e.length);
      for(let a=0;
      a<n;
      a++){
        const n=255&(e[a]??0);
        if(0===n)break;
        t.push(n)
      }if(!t.length)return"";
      try{
        return new TextDecoder("utf-8",{
          fatal:!1
        }).decode(Uint8Array.from(t)).trim()
      }catch{
        return""
      }
    }function l(e){
      if("undefined"!=typeof window)try{
        const t={

        };
        for(let n=0;
        n<i;
        n++){
          const a=s(String(e[n]??"").trim(),r);
          a&&(t[String(n)]=a)
        }window.localStorage.setItem(o,JSON.stringify(t))
      }catch{

      }
    }function d(){
      const e=Array.from({
        length:i
      },()=>"");
      if("undefined"==typeof window)return e;
      try{
        const t=window.localStorage.getItem(o);
        if(!t)return e;
        const n=JSON.parse(t);
        for(let t=0;
        t<i;
        t++)e[t]=String(n[String(t)]??n[t]??"").trim()
      }catch{

      }return e
    }function f(){
      if("undefined"!=typeof window)try{
        window.localStorage.removeItem(o)
      }catch{

      }
    }
  },93656:(e,t,n)=>{
    n.d(t,{
      E4:()=>d,H3:()=>m,J4:()=>r,Nf:()=>g,RK:()=>o,VC:()=>i,a4:()=>l,mV:()=>u
    });
    var a=n(40548);
    const r=65281,i=16,o=[239,9,176,138,238,200,61,124],s={
      USB:{
        VID:2189,PID:1582
      },DONGLE:{
        VID:2205,PID:1583
      }
    },c={
      USB:{
        name:"EXX Mouse (USB)",VID:4617,PID:14983,usagePage:r,usage:i,latestFirmwareVersion:"v1.7.6"
      },DONGLE:{
        name:"EXX Mouse (2.4G)",VID:4617,PID:14984,usagePage:r,usage:i,latestFirmwareVersion:"v1.7.6"
      }
    };
    function u(e,t){
      const n=Number(e),r=Number(t);
      if(!Number.isFinite(n)||!Number.isFinite(r))return;
      const i=((0,a.NzF)().mouse||[]).find(e=>"zhanli"===e.solutionRovider&&e.vendorId===n&&e.productId===r);
      return i?!0===i.is4G?"2.4G":"USB":void 0
    }function l(e,t){
      return u(e,t)??"USB"
    }function d(e,t){
      const{
        USB:n,DONGLE:a
      }=c,r=s;
      return e===n.VID&&t===n.PID?n.latestFirmwareVersion:e===a.VID&&t===a.PID?a.latestFirmwareVersion:e===r.USB.VID&&t===r.USB.PID?n.latestFirmwareVersion:e===r.DONGLE.VID&&t===r.DONGLE.PID?a.latestFirmwareVersion:null
    }const f={
      alpha7:"alpha7",z7max:"z7max","z7max-2.4g":"z7max"
    };
    function m(e){
      const t=e=>{
        if(!e?.trim())return null;
        const t=function(e){
          const t=String(e).trim().toLowerCase();
          return"z7max-2.4g"===t?"z7max":t
        }(e);
        return f[t]?t:null
      },n=t(e);
      if(n)return n;
      if("undefined"!=typeof window)try{
        const e=t(localStorage.getItem("currentDeviceId"));
        if(e)return e;
        const n=localStorage.getItem("equipmentData");
        if(n){
          const e=JSON.parse(n),r=t("string"==typeof e.deviceId?e.deviceId:void 0);
          if(r)return r;
          const i=Number(e.vendorId),o=Number(e.productId),s=String(e.productName??"").trim();
          if(Number.isFinite(i)&&Number.isFinite(o)){
            const e=((0,a.NzF)().mouse||[]).filter(e=>"zhanli"===e.solutionRovider&&e.vendorId===i&&e.productId===o),n=e.length<=1?e[0]:e.find(e=>String(e.productName??"")===s),r=t(n?.deviceId);
            if(r)return r
          }
        }
      }catch{

      }return"alpha7"
    }function g(e){
      const t=m(e);
      return f[t]??"alpha7"
    }
  },61073:(e,t,n)=>{
    n.d(t,{
      Gd:()=>s,A0:()=>l,$9:()=>u,eg:()=>d
    });
    const a=JSON.parse('{"name":"3955","type":"V1","keysLayout":[{"keyLeft":-103,"keyTop":12,"line1Left":-43,"line1Top":32,"line1Width":44,"line2Left":-4,"line2Top":48,"line2Width":76,"line2Rotate":26,"keyDotLeft":68,"keyDotTop":62},{"keyLeft":290,"keyTop":12,"line1Left":245,"line1Top":32,"line1Width":44,"line2Left":177,"line2Top":48,"line2Width":76,"line2Rotate":-26,"keyDotLeft":173,"keyDotTop":62},{"keyLeft":290,"keyTop":75,"line1Left":130,"line1Top":95,"line1Width":160,"line2Left":230,"line2Top":100,"line2Width":0,"line2Rotate":0,"keyDotLeft":125,"keyDotTop":90},{"keyLeft":-103,"keyTop":240,"line1Left":-43,"line1Top":260,"line1Width":47,"line2Left":-4,"line2Top":263,"line2Width":0,"line2Rotate":0,"keyDotLeft":2,"keyDotTop":254},{"keyLeft":-103,"keyTop":170,"line1Left":-43,"line1Top":190,"line1Width":44,"line2Left":-4,"line2Top":193,"line2Width":0,"line2Rotate":0,"keyDotLeft":-3,"keyDotTop":184}],"dpi":[{"key":"0","dpiValue":400,"dpiColor":"#FF0000","enable":true},{"key":"1","dpiValue":800,"dpiColor":"#00FF00","enable":true},{"key":"2","dpiValue":1600,"dpiColor":"#0000FF","enable":true},{"key":"3","dpiValue":3200,"dpiColor":"#FF00FF","enable":true},{"key":"4","dpiValue":6400,"dpiColor":"#FFFF00","enable":true},{"key":"5","dpiValue":40000,"dpiColor":"#00FFFF","enable":true}],"usbReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1},{"name":"2000Hz","value":16},{"name":"4000Hz","value":32},{"name":"8000Hz","value":64}],"dongleReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1},{"name":"2000Hz","value":16},{"name":"4000Hz","value":32},{"name":"8000Hz","value":64}],"dongleLight":{"mode":1,"speed":100,"brightness":100,"color":"#FF0000"},"DefaultProfile":{"mouseKeys":[{"index":0,"keyValue":0,"keyName":"左键","lang":"102","type":32,"code1":1,"code2":0,"code3":0},{"index":1,"keyValue":1,"keyName":"右键","lang":"104","type":32,"code1":2,"code2":0,"code3":0},{"index":2,"keyValue":2,"keyName":"中键","lang":"105","type":32,"code1":4,"code2":0,"code3":0},{"index":3,"keyValue":3,"keyName":"后退","lang":"107","type":32,"code1":8,"code2":0,"code3":0},{"index":4,"keyValue":4,"keyName":"前进","lang":"106","type":32,"code1":16,"code2":0,"code3":0},{"index":5,"keyValue":5,"keyName":"DPI","lang":"110","type":80,"code1":1,"code2":0,"code3":0}],"mouseFuncInfo":{"profile":1,"report_rate":1,"report_flag":0,"dpi_index":2,"dpi_flag":6,"dpi_count":6,"dpi1_value":400,"dpi2_value":800,"dpi3_value":1600,"dpi4_value":3200,"dpi5_value":6400,"dpi6_value":40000,"dpi7_value":40000,"dpi1_y_value":400,"dpi2_y_value":800,"dpi3_y_value":1600,"dpi4_y_value":3200,"dpi5_y_value":6400,"dpi6_y_value":40000,"dpi7_y_value":40000,"dpi1_color":"#FF0000","dpi2_color":"#00FF00","dpi3_color":"#0000FF","dpi4_color":"#FF00FF","dpi5_color":"#FFFF00","dpi6_color":"#00FFFF","dpi7_color":"#000000","scroll_flag":0,"lod_value":2,"sensor_flag":53,"sensor_ripple":0,"sensor_anglesnapping":0,"sensor_motionsync":0,"key_respond":8,"sleep_light":3,"move_wakeup":1,"move_closelight":1,"highspeed_mode":0,"showSensor":1,"showLod":1,"showKeyRespond":1,"showWakeup":0,"lightMode":3,"sensorMode":2,"dpiLightMode":0,"dpiLightBrightness":4,"dpiLightSpeed":4}}}'),r=JSON.parse('{"name":"3311","type":"V1","keysLayout":[{"keyLeft":-103,"keyTop":12,"line1Left":-43,"line1Top":32,"line1Width":44,"line2Left":-4,"line2Top":48,"line2Width":76,"line2Rotate":26,"keyDotLeft":68,"keyDotTop":62},{"keyLeft":290,"keyTop":12,"line1Left":245,"line1Top":32,"line1Width":44,"line2Left":177,"line2Top":48,"line2Width":76,"line2Rotate":-26,"keyDotLeft":173,"keyDotTop":62},{"keyLeft":290,"keyTop":75,"line1Left":130,"line1Top":95,"line1Width":160,"line2Left":230,"line2Top":100,"line2Width":0,"line2Rotate":0,"keyDotLeft":125,"keyDotTop":90},{"keyLeft":-103,"keyTop":240,"line1Left":-43,"line1Top":260,"line1Width":47,"line2Left":-4,"line2Top":263,"line2Width":0,"line2Rotate":0,"keyDotLeft":2,"keyDotTop":254},{"keyLeft":-103,"keyTop":170,"line1Left":-43,"line1Top":190,"line1Width":44,"line2Left":-4,"line2Top":193,"line2Width":0,"line2Rotate":0,"keyDotLeft":-3,"keyDotTop":184}],"dpi":[{"key":"0","dpiValue":400,"dpiColor":"#FF0000","enable":true},{"key":"1","dpiValue":800,"dpiColor":"#00FF00","enable":true},{"key":"2","dpiValue":1600,"dpiColor":"#0000FF","enable":true},{"key":"3","dpiValue":3200,"dpiColor":"#FFFF00","enable":true},{"key":"4","dpiValue":6400,"dpiColor":"#FE1966","enable":true},{"key":"5","dpiValue":40000,"dpiColor":"#FF4400","enable":true},{"key":"6","dpiValue":40000,"dpiColor":"#00FFFF","enable":true}],"usbReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1}],"dongleReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1}],"dongleLight":{"mode":1,"speed":100,"brightness":100,"color":"#FF0000"},"DefaultProfile":{"mouseKeys":[{"index":0,"keyValue":0,"keyName":"左键","lang":"102","type":32,"code1":1,"code2":0,"code3":0},{"index":1,"keyValue":1,"keyName":"右键","lang":"104","type":32,"code1":2,"code2":0,"code3":0},{"index":2,"keyValue":2,"keyName":"中键","lang":"105","type":32,"code1":4,"code2":0,"code3":0},{"index":3,"keyValue":3,"keyName":"后退","lang":"107","type":32,"code1":8,"code2":0,"code3":0},{"index":4,"keyValue":4,"keyName":"前进","lang":"106","type":32,"code1":16,"code2":0,"code3":0},{"index":5,"keyValue":5,"keyName":"DPI","lang":"110","type":80,"code1":1,"code2":0,"code3":0}],"mouseFuncInfo":{"profile":1,"report_rate":1,"report_flag":0,"dpi_index":2,"dpi_flag":6,"dpi_count":6,"dpi1_value":400,"dpi2_value":800,"dpi3_value":1600,"dpi4_value":3200,"dpi5_value":6400,"dpi6_value":40000,"dpi7_value":40000,"dpi1_y_value":400,"dpi2_y_value":800,"dpi3_y_value":1600,"dpi4_y_value":3200,"dpi5_y_value":6400,"dpi6_y_value":40000,"dpi7_y_value":40000,"dpi1_color":"#FF0000","dpi2_color":"#00FF00","dpi3_color":"#0000FF","dpi4_color":"#FFFF00","dpi5_color":"#FE1966","dpi6_color":"#FF4400","dpi7_color":"#00FFFF","scroll_flag":0,"lod_value":2,"sensor_flag":53,"sensor_ripple":0,"sensor_anglesnapping":0,"sensor_motionsync":1,"key_respond":8,"sleep_light":180,"move_wakeup":0,"move_closelight":1,"highspeed_mode":0,"showSensor":1,"showLod":1,"showKeyRespond":1,"showWakeup":0,"lightMode":0,"sensorMode":2,"dpiLightMode":0,"dpiLightBrightness":4,"dpiLightSpeed":4}}}'),i=JSON.parse('{"name":"3395","type":"V1","keysLayout":[{"keyLeft":-103,"keyTop":12,"line1Left":-43,"line1Top":32,"line1Width":44,"line2Left":-4,"line2Top":48,"line2Width":76,"line2Rotate":26,"keyDotLeft":68,"keyDotTop":62},{"keyLeft":290,"keyTop":12,"line1Left":245,"line1Top":32,"line1Width":44,"line2Left":177,"line2Top":48,"line2Width":76,"line2Rotate":-26,"keyDotLeft":173,"keyDotTop":62},{"keyLeft":290,"keyTop":75,"line1Left":130,"line1Top":95,"line1Width":160,"line2Left":230,"line2Top":100,"line2Width":0,"line2Rotate":0,"keyDotLeft":125,"keyDotTop":90},{"keyLeft":-103,"keyTop":240,"line1Left":-43,"line1Top":260,"line1Width":47,"line2Left":-4,"line2Top":263,"line2Width":0,"line2Rotate":0,"keyDotLeft":2,"keyDotTop":254},{"keyLeft":-103,"keyTop":170,"line1Left":-43,"line1Top":190,"line1Width":44,"line2Left":-4,"line2Top":193,"line2Width":0,"line2Rotate":0,"keyDotLeft":-3,"keyDotTop":184}],"dpi":[{"key":"0","dpiValue":400,"dpiColor":"#FF0000","enable":true},{"key":"1","dpiValue":800,"dpiColor":"#00FF00","enable":true},{"key":"2","dpiValue":1600,"dpiColor":"#0000FF","enable":true},{"key":"3","dpiValue":3200,"dpiColor":"#FFFF00","enable":true},{"key":"4","dpiValue":6400,"dpiColor":"#FE1966","enable":true},{"key":"5","dpiValue":40000,"dpiColor":"#FF4400","enable":true}],"usbReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1}],"dongleReportRate":[{"name":"125Hz","value":8},{"name":"250Hz","value":4},{"name":"500Hz","value":2},{"name":"1000Hz","value":1}],"settingsConfig":{"liftOffDistance":{"name":"静默高度","options":[{"name":"1.0mm","value":0,"description":"低静默高度，适合精确操作"},{"name":"1.5mm","value":1,"description":"中等静默高度，平衡设置"},{"name":"2.0mm","value":2,"description":"高静默高度，适合快速移动"},{"name":"2.5mm","value":3,"description":"超高静默高度，适合厚鼠标垫"}],"default":2},"keyResponseTime":{"name":"按键响应时间","min":1,"max":20,"step":1,"unit":"ms","default":8,"description":"按键响应延迟时间，数值越小响应越快","presets":[{"name":"极速","value":1,"description":"最快响应，适合竞技游戏"},{"name":"快速","value":4,"description":"快速响应，日常使用"},{"name":"标准","value":8,"description":"标准响应，平衡设置"},{"name":"稳定","value":15,"description":"稳定响应，避免误触"}]},"drawingPerformance":{"name":"画线性能","options":[{"name":"波纹控制","key":"sensor_ripple","description":"减少传感器波纹干扰"},{"name":"直线修正","key":"sensor_anglesnapping","description":"自动修正直线绘制"},{"name":"运动同步","key":"sensor_motionsync","description":"优化运动轨迹同步"}],"presets":[{"name":"绘图模式","description":"适合绘图和设计工作","settings":{"sensor_ripple":1,"sensor_anglesnapping":1,"sensor_motionsync":1}},{"name":"游戏模式","description":"适合游戏，原始输入","settings":{"sensor_ripple":0,"sensor_anglesnapping":0,"sensor_motionsync":0}},{"name":"办公模式","description":"适合日常办公使用","settings":{"sensor_ripple":0,"sensor_anglesnapping":1,"sensor_motionsync":1}}]},"sleepSettings":{"name":"休眠设置","sleepTime":{"min":1,"max":60,"step":1,"unit":"分钟","default":10,"presets":[{"name":"从不","value":0,"description":"永不休眠"},{"name":"5分钟","value":5,"description":"短时间休眠"},{"name":"10分钟","value":10,"description":"标准休眠时间"},{"name":"30分钟","value":30,"description":"长时间休眠"}]},"wakeupOptions":[{"name":"移动唤醒","key":"move_wakeup","description":"鼠标移动时自动唤醒"},{"name":"移动关灯","key":"move_closelight","description":"移动时关闭灯效节省电量"}]}},"dongleLight":{"mode":1,"speed":100,"brightness":100,"color":"#FF0000"},"DefaultProfile":{"mouseKeys":[{"index":0,"keyValue":0,"keyName":"左键","lang":"102","type":32,"code1":1,"code2":0,"code3":0},{"index":1,"keyValue":1,"keyName":"右键","lang":"104","type":32,"code1":2,"code2":0,"code3":0},{"index":2,"keyValue":2,"keyName":"中键","lang":"105","type":32,"code1":4,"code2":0,"code3":0},{"index":3,"keyValue":3,"keyName":"后退","lang":"107","type":32,"code1":8,"code2":0,"code3":0},{"index":4,"keyValue":4,"keyName":"前进","lang":"106","type":32,"code1":16,"code2":0,"code3":0},{"index":5,"keyValue":5,"keyName":"DPI","lang":"110","type":80,"code1":1,"code2":0,"code3":0}],"mouseFuncInfo":{"profile":1,"report_rate":1,"report_flag":0,"dpi_index":2,"dpi_flag":6,"dpi_count":6,"dpi1_value":400,"dpi2_value":800,"dpi3_value":1600,"dpi4_value":3200,"dpi5_value":6400,"dpi6_value":40000,"dpi7_value":40000,"dpi1_y_value":400,"dpi2_y_value":800,"dpi3_y_value":1600,"dpi4_y_value":3200,"dpi5_y_value":6400,"dpi6_y_value":40000,"dpi7_y_value":40000,"dpi1_color":"#FF0000","dpi2_color":"#00FF00","dpi3_color":"#0000FF","dpi4_color":"#FFFF00","dpi5_color":"#FE1966","dpi6_color":"#FF4400","dpi7_color":"#00FFFF","scroll_flag":0,"lod_value":2,"sensor_flag":53,"sensor_ripple":0,"sensor_anglesnapping":0,"sensor_motionsync":1,"key_respond":8,"sleep_light":180,"move_wakeup":0,"move_closelight":1,"highspeed_mode":0,"showSensor":0,"showLod":0,"showKeyRespond":0,"showWakeup":0,"lightMode":0,"sensorMode":2,"dpiLightMode":0,"dpiLightBrightness":4,"dpiLightSpeed":4,"dynamic_sensitivity_enable":0,"dynamic_sensitivity_mode":0,"dynamic_sensitivity_points":[[0,1],[25,1.1],[50,1.2],[75,1.35],[100,1.5]],"dynamic_sensitivity_custom_points":[[0,1],[25,1.1],[50,1.2],[75,1.35],[100,1.5]]}}}'),o="3955",s="3955A",c={
      3955:a,M156:a,m156:a,3311:r,3395:i
    };
    function u(e){
      const t=String(e??"").trim();
      if(!t)return c[o];
      if(c[t])return c[t];
      const n=t.toUpperCase();
      return c[n]?c[n]:c[o]
    }function l(){
      return c[o]
    }function d(e){
      const t=String(e??o).trim();
      return"3955"===t||"M156"===t.toUpperCase()?s:t||s
    }
  },62987:(e,t,n)=>{
    n.d(t,{
      FN:()=>_,WRITE_SETTLE_MS:()=>S,s6:()=>d,zw:()=>y
    });
    var a=n(93656),r=n(19264),i=n(86879),o=n(15743),s=n(72924);
    const c={

    },u={

    },l=()=>self.crypto?.randomUUID?.()||`path:${Math.random()}`;
    function d(e){
      const t=e._address||l();
      e._address=t;
      const n={
        _device:e,interface:2,vendorId:e.vendorId??-1,productId:e.productId??-1,address:t,productName:e.productName||"Unknown Device"
      };
      return f.hid_cache[t]=n
    }const f={
      hid_cache:{

      }
    };
    class m{
      constructor(e){
        this.interface=-1,this.vendorId=-1,this.productId=-1,this.productName="",this.address="",this.openPromise=Promise.resolve(),this.notificationListeners=[],this.onInputReport=e=>{
          const t=function(e){
            const t=e?.data;
            return!t||t.byteLength<=0?new Uint8Array(0):new Uint8Array(t.buffer,t.byteOffset,t.byteLength)
          }(e);
          if(!t.length)return;
          if(this.isNotificationReport(t))return void this.dispatchNotification(t);
          const n=u[this.address];
          n?(void 0===n.expectedCmd||t[0]===n.expectedCmd||void 0!==n.expectedCmd&&0!==n.expectedCmd&&0===t[0]&&t.length>=5&&!this.isNotificationReport(t))&&this.finishPendingRead(t):c[this.address].push({
            currTime:Date.now(),message:t
          })
        },this._hidDevice=f.hid_cache[e],this._hidDevice&&(this.vendorId=this._hidDevice.vendorId,this.productId=this._hidDevice.productId,this.address=this._hidDevice.address,this.interface=this._hidDevice.interface,this.productName=this._hidDevice.productName,c[this.address]=c[this.address]||[],u[this.address]=u[this.address]??null,this._hidDevice._device.opened?this.setupListeners():this.openPromise=this.doOpenInternal())
      }addNotificationListener(e){
        this.notificationListeners.push(e)
      }setNotificationListener(e){
        this.notificationListeners=[e]
      }isNotificationReport(e){
        const t=e[0];
        return 209===t||210===t||211===t||212===t||217===t
      }formatCmd(e){
        return void 0===e?"any":`0x${e.toString(16).padStart(2,"0")}`
      }takeFromGlobalBuffer(e){
        const t=c[this.address]??[];
        for(let n=0;
        n<t.length;
        n++){
          const a=t[n].message;
          if(this.isNotificationReport(a))t.splice(n,1),n--;
          else{
            if(void 0===e||a[0]===e)return t.splice(n,1),a;
            t.splice(n,1),n--
          }
        }return null
      }clearBufferedCmd(e){
        const t=c[this.address];
        if(t?.length)for(let n=t.length-1;
        n>=0;
        n--)t[n].message[0]===e&&t.splice(n,1)
      }finishPendingRead(e){
        const t=u[this.address];
        t&&(clearTimeout(t.timer),u[this.address]=null,t.resolve(e))
      }rejectPendingRead(e){
        const t=u[this.address];
        t&&(clearTimeout(t.timer),u[this.address]=null,t.reject(e))
      }cancelPendingRead(e="HID read cancelled"){
        this.rejectPendingRead(new Error(e))
      }dispatchNotification(e){
        for(const t of this.notificationListeners)try{
          t(e)
        }catch{

        }
      }async doOpenInternal(){
        this._hidDevice&&!this._hidDevice._device.opened&&await(0,r.ah)(this._hidDevice._device)&&this.setupListeners()
      }async open(){
        this._hidDevice?._device.opened?this.setupListeners():(await this.openPromise,this._hidDevice?._device.opened?this.setupListeners():(this.openPromise=this.doOpenInternal(),await this.openPromise))
      }setupListeners(){
        const e=this._hidDevice?._device;
        if(e){
          try{
            e.removeEventListener?.("inputreport",this.onInputReport)
          }catch{

          }e.oninputreport=this.onInputReport
        }
      }readExpected(e,t=2e3){
        const n=this.takeFromGlobalBuffer(e);
        return n?Promise.resolve(n):u[this.address]?Promise.reject(new Error("HID read already pending")):new Promise((n,a)=>{
          const r=setTimeout(()=>{
            u[this.address]=null,a(new Error(`HID read timeout (expected CMD ${this.formatCmd(e)})`))
          },t);
          u[this.address]={
            expectedCmd:e,resolve:n,reject:a,timer:r
          };
          const i=this.takeFromGlobalBuffer(e);
          i&&this.finishPendingRead(i)
        })
      }async hid_write(e){
        await this.openPromise;
        const t=new Uint8Array(e.slice(1));
        await(this._hidDevice?._device.sendReport?.(e[0],t))
      }
    }const g={

    },h={

    },p=e=>new m(e);
    class y{
      constructor(e){
        this.address=e,g[e]||(g[e]={
          hid:p(e)
        })
      }getProductId(){
        return this.getHID().productId
      }getVendorId(){
        return this.getHID().vendorId
      }getConnectMode(){
        return(0,a.a4)(this.getVendorId(),this.getProductId())
      }get commandQueueWrapper(){
        return h[this.address]||(h[this.address]={
          isFlushing:!1,commandQueue:[]
        }),h[this.address]
      }async getDeviceData(e=[]){
        return new Promise((t,n)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:n,args:["get",e]
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async sendDeviceData(e=[],t){
        return new Promise((n,a)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:n,rej:a,args:["get",e],timeoutMs:t
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async sendDeviceDataNoResp(e=[]){
        return new Promise((t,n)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:n,args:["write_only",e]
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async flushQueue(){
        if(!this.commandQueueWrapper.isFlushing){
          this.commandQueueWrapper.isFlushing=!0;
          try{
            for(;
            0!==this.commandQueueWrapper.commandQueue.length;
            ){
              const{
                res:e,rej:t,args:n,timeoutMs:a
              }=this.commandQueueWrapper.commandQueue.shift();
              if("function"==typeof n)try{
                await n(),e()
              }catch(e){
                t(e)
              }else if("write_only"===n[0])try{
                const[,...t]=n;
                await this.webhid_write_only(...t),e()
              }catch(e){
                t(e)
              }else try{
                const[,...t]=n;
                e(await this.webhid_write_command(t[0]??[],a))
              }catch(e){
                t(e)
              }
            }
          }finally{
            this.commandQueueWrapper.isFlushing=!1,0!==this.commandQueueWrapper.commandQueue.length&&this.flushQueue()
          }
        }
      }getHID(){
        return g[this.address].hid
      }async webhid_read_command(e,t=2e3){
        return this.getHID().readExpected(e,t)
      }zhanliHidReadTimeoutMs(){
        return"2.4G"===this.getConnectMode()?8e3:2e3
      }async webhid_write_command(e=[],t){
        const n=[...e],a=n.length>33?65:33,r=new Array(a).fill(0);
        n.forEach((e,t)=>{
          r[t]=e
        });
        const i=a>33?n[1]:void 0;
        void 0!==i&&this.getHID().clearBufferedCmd(i);
        const o=this.webhid_read_command(i,t??this.zhanliHidReadTimeoutMs());
        o.catch(()=>{

        });
        try{
          await this.getHID().hid_write(r)
        }catch(e){
          throw this.getHID().cancelPendingRead("HID write failed"),e
        }return Array.from(await o)
      }async webhid_write_only(e=[]){
        const t=[...e],n=t.length>33?65:33,a=new Array(n).fill(0);
        t.forEach((e,t)=>{
          a[t]=e
        }),await this.getHID().hid_write(a)
      }
    }function v(e,t){
      return`v${255&t}.${e>>4&15}.${15&e}`
    }function b(e,t){
      const n=Number(e);
      return Number.isFinite(n)?Math.min(100,Math.max(0,Math.trunc(n))):t
    }function w(e){
      const t=/^#?([a-f\d]{
        2
      })([a-f\d]{
        2
      })([a-f\d]{
        2
      })$/i.exec(e);
      return t?{
        r:parseInt(t[1],16),g:parseInt(t[2],16),b:parseInt(t[3],16)
      }:{
        r:0,g:0,b:0
      }
    }const S=120;
    class _{
      constructor(e){
        this.vendorId=0,this.productId=0,this.productName="Test Mouse",this.onListeners=[],this.authenticated=!1,this.pairNotify=null,this.donglePairing=!1,this.lastWriteAt=0,this.sensorFuncInfo=null,this.rfOnline=null,this.lastMouseBattery=null,this.configNameQueue=Promise.resolve(),this.api=e;
        const t=this.api.getHID();
        this.vendorId=t.vendorId,this.productId=t.productId,this.productName=t.productName,this.addListeners()
      }msSinceLastWrite(){
        return this.lastWriteAt?Date.now()-this.lastWriteAt:1/0
      }markAuthenticated(){
        this.authenticated=!0
      }addListeners(){
        this.api.getHID().setNotificationListener(e=>{
          if(209!==e[0]&&210!==e[0]&&211!==e[0]&&212!==e[0]||this.onListeners.filter(e=>"statu"===e.name).forEach(t=>{
            try{
              t.fb(e)
            }catch{

            }
          }),217===e[0]){
            this.pairNotify={
              code:e[1]??255,at:Date.now()
            },this.donglePairing=!1;
            const t=this.onListeners.find(e=>"pair"===e.name);
            t?.fb(e)
          }
        }),this.api.getHID().setupListeners()
      }rebindStatusListeners(){
        this.addListeners()
      }async getConnectMode(){
        return this.api.getConnectMode()
      }async sendData(e){
        const t=[...e];
        let n=0;
        for(let e=5;
        e<32;
        e++)n+=t[e]??0;
        return t[32]=255&n,this.api.sendDeviceData(t)
      }async sendFrame(e,t,a,r=1,i){
        const o=new Array(65).fill(0);
        o[0]=0,o[1]=e,o[2]=0,o[3]=r,o[4]=t;
        for(let e=0;
        e<a.length&&e<59;
        e++)o[5+e]=a[e];
        let s=await this.api.sendDeviceData(o,i);
        if(5===(s[1]??255)&&0!==e){
          this.authenticated=!1;
          const{
            loginAuth:e
          }=await Promise.resolve().then(n.bind(n,51819));
          await e(this),s=await this.api.sendDeviceData(o,i)
        }return this.lastWriteAt=Date.now(),s
      }async sendFrameNoResp(e,t,n,a=1){
        const r=new Array(65).fill(0);
        r[0]=0,r[1]=e,r[2]=0,r[3]=a,r[4]=t;
        for(let e=0;
        e<n.length&&e<59;
        e++)r[5+e]=n[e];
        await this.api.sendDeviceDataNoResp(r),this.lastWriteAt=Date.now()
      }async startPairMode(){
        this.pairNotify=null,this.donglePairing=!0,await this.sendFrame(196,1,[1])
      }async readPairInfo(){
        await this.sendFrame(197,0,[])
      }getPairStatus(){
        return this.pairNotify?0===this.pairNotify.code?3:2:1
      }async getDeviceInfo(){
        const e=await this.sendFrame(48,0,[]),t=e[1]??255,n=(e[3]??0)>=14;
        let r="";
        for(let t=0;
        t<4;
        t++){
          const n=e[4+t];
          n>32&&n<127&&(r+=String.fromCharCode(n))
        }const i=v(e[8]??0,e[9]??0),o=n?v(e[16]??0,e[17]??0):"",s=(0,a.a4)(this.vendorId,this.productId),c=e[11]??0;
        let u="unknown";
        u=n&&170===c?"receiver":n&&187===c?"mouse":"2.4G"===s?"receiver":"mouse";
        const l="2.4G"===s?o:o||i,d=2===t?0:e[14]??0;
        return"USB"===s&&(this.rfOnline=!0),{
          device_id:r||"3955",firmware_version:i,local_firmware_version:l,usb_role:u,ic_type:e[10]??0,report_max:7,charge_flag:e[12]??0,battery_value:e[13]??0,connect_status:d
        }
      }async getReportRate(){
        return(await this.sendFrame(18,0,[]))[4]??0
      }async setReportRate(e){
        const t=(await this.sendFrame(2,1,[255&e]))[1]??255;
        if(5===t)throw new Error("未鉴权，无法写入回报率");
        if(0!==t)throw new Error(`写入回报率失败 status=0x${t.toString(16)}`)
      }async getDpiValues(){
        const e=await this.sendFrame(19,0,[]),t=(0,s.SO)(e);
        return{
          index:t.index,slots:t.slots
        }
      }async setDpiValues(e,t){
        const n=e.length,a=2+5*n,r=[0,t<<4|n];
        for(const t of e){
          const e=15&t.scaleX|(15&t.scaleY)<<4;
          r.push(e),r.push(255&t.rawX,t.rawX>>8&255),r.push(255&t.rawY,t.rawY>>8&255)
        }await this.sendFrame(3,a,r)
      }async getDpiColors(){
        const e=await this.sendFrame(20,0,[]),t=(e,t,n)=>`#${e.toString(16).padStart(2,"0")}${t.toString(16).padStart(2,"0")}${n.toString(16).padStart(2,"0")}`;
        return{
          dpi1_color:t(e[4],e[5],e[6]),dpi2_color:t(e[7],e[8],e[9]),dpi3_color:t(e[10],e[11],e[12]),dpi4_color:t(e[13],e[14],e[15]),dpi5_color:t(e[16],e[17],e[18]),dpi6_color:t(e[19],e[20],e[21])
        }
      }async setDpiColors(e){
        const t=["dpi1_color","dpi2_color","dpi3_color","dpi4_color","dpi5_color","dpi6_color"],n=[];
        for(const a of t){
          const{
            r:t,g:r,b:i
          }=w(e[a]||"#ff0000");
          n.push(t,r,i)
        }await this.sendFrame(4,18,n)
      }async getMouseKeys(){
        const e=await this.sendFrame(17,0,[]),t=e[1]??255;
        if(5===t)throw new Error("未鉴权，无法读取按键");
        if(0!==t)throw new Error(`读取按键失败 status=0x${t.toString(16)}`);
        const n=e[3]??0,a=Math.min(8,Math.max(0,Math.floor(n/3))),r=[];
        for(let t=0;
        t<8;
        t++){
          const n=4+3*t,i=t<a;
          r.push({
            index:t,keyValue:t,keyName:"",lang:"",type:i?e[n]??0:0,code1:i?e[n+1]??0:0,code2:i?e[n+2]??0:0,code3:0
          })
        }return r
      }async setMouseKeys(e){
        const t=[];
        for(let n=0;
        n<8;
        n++){
          const a=e[n];
          a?t.push(255&Number(a.type),255&Number(a.code1),255&Number(a.code2)):t.push(32,0,0)
        }const n=(await this.sendFrame(9,24,t))[1]??255;
        if(5===n)throw new Error("未鉴权，无法写入按键");
        if(0!==n)throw new Error(`写入按键失败 status=0x${n.toString(16)}`)
      }async resetAllMouseKeys(e){
        const{
          getZhanliDefaultProtocolKeys:t
        }=await n.e(9167).then(n.bind(n,59167));
        await this.setMouseKeys(t(e))
      }async getMainLight(){
        const e=await this.sendFrame(21,0,[]);
        return{
          mode:e[4]??0,speed:e[5]??100,brightness:e[6]??100
        }
      }async setMainLight(e){
        await this.setDpiLight(Number(e.mode)||0,Number(e.brightness)||0,Number(e.speed)||1)
      }async setDpiLight(e,t,n){
        const a=0===e?100:Math.min(100,Math.max(10,Math.round(10+22.5*t))),r=Math.min(100,Math.max(25,Math.round(25*n))),i=(await this.sendFrame(5,3,[e,r,a]))[1]??255;
        if(5===i)throw new Error("未鉴权，无法写入 DPI 灯");
        if(0!==i)throw new Error(`写入 DPI 灯失败 status=0x${i.toString(16)}`)
      }async setSensorData(e){
        const t=e.sensor_angle??0,n=t<0?256+t:t;
        await this.sendFrame(6,5,[e.lod_value??2,e.direction_fixed??0,e.sensor_ripple??0,e.sensor_motionsync??0,255&n])
      }async getSensorData(){
        const e=await this.sendFrame(22,0,[]),t=e[8]??0,n=t>=128?t-256:t;
        return{
          lod_value:e[4]??0,direction_fixed:e[5]??0,sensor_ripple:e[6]??0,sensor_motionsync:e[7]??0,sensor_angle:n
        }
      }async setVirtualOffset(e){
        const t=!0===e.enable||1===Number(e.enable)?1:0,n=Math.max(-100,Math.min(100,Math.trunc(Number(e.ui)||0))),a=n<0?256+n&255:255&n,r=(await this.sendFrame(46,2,[t,a]))[1]??255;
        if(5===r)throw new Error("未鉴权，无法写入虚拟偏移");
        if(3===r)throw new Error("虚拟偏移参数错误");
        if(0!==r)throw new Error(`写入虚拟偏移失败(status=0x${r.toString(16).padStart(2,"0")})`)
      }async getVirtualOffset(){
        const e=await this.sendFrame(47,0,[]),t=e[1]??255;
        if(5===t)throw new Error("未鉴权，无法读取虚拟偏移");
        if(0!==t)throw new Error(`读取虚拟偏移失败(status=0x${t.toString(16).padStart(2,"0")})`);
        const n=e[4]?1:0,a=255&(e[5]??0);
        let r=a>=128?a-256:a;
        return r=Math.max(-100,Math.min(100,r)),{
          enable:n,ui:r
        }
      }async setSleepData(e){
        await this.sendFrame(7,4,[e.sleep_light??0,e.move_wakeup??0,e.move_closelight??0,e.key_respond??0])
      }async getSleepData(){
        const e=await this.sendFrame(23,0,[]);
        return{
          sleep_light:e[4]??0,move_wakeup:e[5]??0,move_closelight:e[6]??0,button_respondtime:e[7]??0
        }
      }async setSensorMode(e){
        const t=(await this.sendFrame(11,1,[255&e]))[1]??255;
        if(5===t)throw new Error("未鉴权，无法写入传感器模式");
        if(0!==t)throw new Error(`写入传感器模式失败 status=0x${t.toString(16)}`)
      }async getSensorMode(){
        const e=(await this.sendFrame(25,0,[]))[4]??0;
        return 0===e?1:e
      }async setReportRateAndSensorMode(e,t){
        await this.setReportRate(e),await this.setSensorMode(t);
        const n=await this.getReportRate(),a=await this.getSensorMode();
        return n===(255&e)&&a===t
      }async restoreFactorySettings(){
        await this.sendFrameNoResp(15,1,[0])
      }async setMouseMacro(e){
        const t=e.length,n=Math.ceil(t/27)||1;
        for(let a=0;
        a<n;
        a++){
          const r=a===n-1&&t%27||27,i=27*a,o=[];
          for(let t=0;
          t<r;
          t++)o.push(e[i+t]??0);
          const s=15&n|(15&a)<<4,c=(await this.sendFrame(8,r,o,s))[1]??255;
          if(5===c)throw new Error("未鉴权，无法写入宏");
          if(0!==c)throw new Error(`写入宏失败 status=0x${c.toString(16)}`)
        }
      }async setDpiCorrection(e,t){
        const n=e.length,a=2+4*n,r=e=>{
          const t=(65535&e)>>>0;
          return[255&t,t>>8&255]
        },i=[0,t<<4|n];
        for(const t of e){
          const[e,n]=r(t.fixedX),[a,o]=r(t.fixedY);
          i.push(e,n,a,o)
        }await this.sendFrame(12,a,i)
      }async getDpiCorrection(){
        const e=await this.sendFrame(26,0,[]),t=15&(e[4]??0),n=(e,t)=>{
          const n=65535&(e|t<<8);
          return n>=32768?n-415030:n
        },a=[];
        for(let r=0;
        r<t;
        r++){
          const t=5+4*r;
          a.push({
            fixedX:n(e[t]??0,e[t+1]??0),fixedY:n(e[t+2]??0,e[t+3]??0)
          })
        }return a
      }async setDongleLight(e){
        const{
          r:t,g:n,b:a
        }=w(e.color),r=(await this.sendFrame(10,6,[e.mode,b(e.speed,100),b(e.brightness,100),t,n,a]))[1]??255;
        if(5===r)throw new Error("未鉴权，无法写入接收器灯");
        if(0!==r)throw new Error(`写入接收器灯失败 status=0x${r.toString(16)}`)
      }async getDongleLight(){
        const e=await this.sendFrame(27,0,[]),t=e[7]??255,n=e[8]??0,a=e[9]??0,r=e=>e.toString(16).padStart(2,"0");
        return{
          mode:e[4]??1,speed:e[5]??100,brightness:e[6]??100,color:`#${r(t)}${r(n)}${r(a)}`
        }
      }async setDynamicSensitivity(e,t){
        const n=(0,i.ui)(e,t);
        await this.sendFrame(44,i.Uq,n)
      }async getDynamicSensitivity(){
        const e=await this.sendFrame(45,0,[]),t=e[3]??0;
        return t<i.Uq?{
          enable:0,points:[]
        }:(0,i.zX)(e.slice(4,4+t))
      }async getSceneIndex(){
        const e=await this.sendFrame(35,0,[]),t=e[1]??255;
        if(0!==t)throw new Error(`读取配置索引失败 status=0x${t.toString(16)}`);
        return Math.max(0,Math.min(3,e[4]??0))
      }async setSceneIndex(e){
        const t=Math.floor(Number(e));
        if(!Number.isFinite(t)||t<0||t>3)throw new Error("配置索引越界（仅支持 0~3）");
        const n=(await this.sendFrame(34,1,[t]))[1]??255;
        if(3===n)throw new Error("配置索引参数错误");
        if(0!==n)throw new Error(`切换配置失败 status=0x${n.toString(16)}`)
      }async exportSceneConfig(e){
        return this.runConfigNameTask(`exportScene:${e}`,()=>this.exportSceneConfigUnlocked(e))
      }async exportSceneConfigUnlocked(e){
        const t=Math.floor(Number(e));
        if(!Number.isFinite(t)||t<0||t>3)throw new Error("配置槽位越界（仅支持 0~3）");
        const n=await this.sendFrame(37,3,[t,255,255]);
        if(0!==(n[1]??255))throw new Error("导出配置元信息失败");
        if(255!==(n[4]??0))throw new Error("导出配置元信息标志异常");
        const a=(n[5]??0)|(n[6]??0)<<8,r=Math.max(1,Math.min(56,n[7]??56));
        if(a<=0)throw new Error("导出配置长度为 0");
        const i=new Uint8Array(a);
        let o=0,s=0;
        for(;
        o<a;
        ){
          const e=await this.sendFrame(37,3,[t,255&s,s>>8&255]);
          if(0!==(e[1]??255))throw new Error(`导出配置分包失败 packet=${s}`);
          const n=(e[4]??0)|(e[5]??0)<<8;
          if(n!==s)throw new Error(`导出配置包序号不匹配 expect=${s} got=${n}`);
          const c=Math.max(0,(e[3]??0)-2),u=Math.min(c,r,a-o);
          for(let t=0;
          t<u;
          t++)i[o+t]=e[6+t]??0;
          if(o+=u,s+=1,s>512)throw new Error("导出配置分包过多")
        }return i
      }async importSceneConfig(e,t){
        return this.runConfigNameTask(`importScene:${e}`,()=>this.importSceneConfigUnlocked(e,t))
      }async importSceneConfigUnlocked(e,t){
        const n=Math.floor(Number(e));
        if(!Number.isFinite(n)||n<0||n>3)throw new Error("配置槽位越界（仅支持 0~3）");
        const a=t instanceof Uint8Array?t:Uint8Array.from(t.map(e=>255&e));
        if(!a.length)throw new Error("导入数据为空");
        if(0!==((await this.sendFrame(36,2,[0,n]))[1]??255))throw new Error("导入配置选槽失败");
        const r=Math.ceil(a.length/56);
        for(let e=0;
        e<r;
        e++){
          const t=56*e,n=Math.min(t+56,a.length),r=a.subarray(t,n),i=[1,255&e,e>>8&255];
          for(let e=0;
          e<56;
          e++)i.push(e<r.length?r[e]:0);
          if(0!==((await this.sendFrame(36,59,i))[1]??255))throw new Error(`导入配置分包失败 packet=${e}`)
        }if(0!==((await this.sendFrame(36,1,[255]))[1]??255))throw new Error("导入配置提交失败")
      }runConfigNameTask(e,t){
        const n=this.configNameQueue.then(t,t);
        return this.configNameQueue=n.then(()=>{

        },()=>{

        }),n
      }async setConfigName(e,t){
        return this.runConfigNameTask(`set:${e}`,()=>this.setConfigNameUnlocked(e,t))
      }async setConfigNameUnlocked(e,t){
        if(e<0||e>3)throw new Error(`无效的配置槽位: ${e}`);
        const n=[255&e,...(0,o.qi)(t)],a=(await this.sendFrame(29,17,n))[1]??255;
        if(5===a)throw new Error("未授权，无法写入配置名称");
        if(0!==a)throw new Error(`写入配置名称失败(status=0x${a.toString(16).padStart(2,"0")})`)
      }async getConfigName(e){
        return this.runConfigNameTask(`get:${e}`,()=>this.getConfigNameUnlocked(e))
      }async getConfigNameUnlocked(e){
        if(e<0||e>3)throw new Error(`无效的配置槽位: ${e}`);
        const t=await this.sendFrame(30,1,[255&e]),n=t[1]??255;
        if(5===n)throw new Error("未授权，无法读取配置名称");
        if(0!==n)throw new Error(`读取配置名称失败(status=0x${n.toString(16).padStart(2,"0")})`);
        const a=(255&(t[4]??255))==(255&e)?t.slice(5,5+o.T9):t.slice(4,4+o.T9);
        return(0,o.xP)(a)
      }async getAllConfigNames(){
        return this.runConfigNameTask("getAll",()=>this.getAllConfigNamesUnlocked())
      }async setConfigNameAndGetAll(e,t){
        return this.runConfigNameTask(`setAndGetAll:${e}`,async()=>{
          await this.setConfigNameUnlocked(e,t),await new Promise(e=>setTimeout(e,120));
          const n=await this.getAllConfigNamesUnlocked(),a=String(n[e]??"").trim();
          return t.trim()&&!a&&(n[e]=t.trim()),n
        })
      }async getAllConfigNamesUnlocked(){
        const e=[];
        for(let t=0;
        t<4;
        t++)e.push(await this.getConfigNameUnlocked(t));
        return e
      }
    }
  },53776:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>p
    });
    var a=n(46133),r=n(22313),i=n(72924),o=n(21546);
    const s=o.VC,c=["dpi1_color","dpi2_color","dpi3_color","dpi4_color","dpi5_color","dpi6_color"];
    function u(e){
      const t=(0,a.l7)(e),n=e=>e.toString(16).padStart(2,"0");
      return`#${n(t.r)}${n(t.g)}${n(t.b)}`
    }function l(e){
      const t=(0,o.$H)()[e]?.color;
      return t?u(t):"#ff0000"
    }async function d(e,t){
      const n=function(e){
        const t={
          ...e
        };
        return c.forEach((e,n)=>{
          String(t[e]??"").trim()||(t[e]=l(n))
        }),t
      }(t);
      return await e.setDpiColors(n),n
    }function f(e,t,n){
      if(e.length)try{
        const r=(0,a.tV)();
        if(!r)return;
        const i=r.mouseCfg||{

        },o=Array.isArray(i.dpis)?i.dpis:[],s=e.map((e,t)=>({
          value:e.dpiX,xValue:e.dpiX,yValue:e.dpiY,color:(0,a.l7)(n?.[c[t]]??o[t]?.color??l(t))
        }));
        (0,a.syncMouseDeviceInfoToSubApp)({
          ...r,mouseCfg:{
            ...i,dpis:s,maxDpiStage:e.length,currentDpi:t
          }
        })
      }catch{

      }
    }function m(){
      try{
        const e=(0,a.tV)(),t=e?.mouseCfg,n=Array.isArray(t?.dpis)?t.dpis:[];
        if(0===n.length)return null;
        const r=n.map(e=>{
          const t=Number(e?.xValue??e?.value)||800;
          return{
            dpiX:t,dpiY:Number(e?.yValue??e?.xValue??e?.value)||t
          }
        });
        return{
          slots:r,index:Math.max(0,Math.min(r.length-1,Number(t?.currentDpi)||0))
        }
      }catch{
        return null
      }
    }async function g(e){
      const t=m();
      if(t?.slots?.length)return t;
      const n=await e.getDpiValues(),a=n.slots.map(e=>({
        dpiX:e.dpiX,dpiY:e.dpiY
      }));
      return{
        slots:a,index:(0,r.EL)(n.index,a.length)
      }
    }function h(e,t,n){
      const r=Math.max(1,Math.min(s,n)),i=[...e],c=[...t],u=function(){
        try{
          const e=(0,a.tV)(),t=e?.mouseCfg?.sensor,n=String(t?.type??"").trim(),r=(0,o.Kz)(n||void 0);
          if(r.length>0)return r
        }catch{

        }return(0,o.Kz)()
      }();
      for(;
      i.length<r;
      ){
        const e=u[i.length]??u[u.length-1]??800;
        i.push(e),c.push(e)
      }return{
        xValues:i.slice(0,r),yValues:c.slice(0,r)
      }
    }const p={
      getDPI:async()=>{
        const e=(0,r.getZhanliDeviceComm)();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const{
            index:t,slots:n
          }=await e.getDpiValues();
          if(0===n.length)return{
            ...(0,a.bK)("无 DPI 档位数据"),data:null
          };
          const i=await e.getDpiColors(),o=Math.max(1,Math.min(s,n.length||6)),u=(0,r.EL)(t,o),l=n.map((e,t)=>({
            dpi:e.dpiX,value:e.dpiX,dpiX:e.dpiX,dpiY:e.dpiY,color:i[c[t]]??"#ff0000"
          }));
          return f(n.map(e=>({
            dpiX:e.dpiX,dpiY:e.dpiY
          })),u,i),{
            ...(0,a.mI)("ok"),data:{
              currentDpi:u,maxDpiStage:o,maxGear:o,list:l,dpis:l
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setDPI:async e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          if(Array.isArray(e?.stages)&&e.stages.length>0){
            const n=e.stages.map(e=>(0,i.VF)(Number(e?.x??e?.xValue)||800)),r=e.stages.map((e,t)=>{
              const a=Number(e?.y??e?.yValue);
              return(0,i.VF)(Number.isFinite(a)?a:n[t]??800)
            }),o=!0===e?.xyIndependent||n.some((e,t)=>e!==r[t]),s=m(),c=Number.isFinite(Number(e?.index))?Number(e.index):s?.index??0,u=Math.max(0,Math.min(n.length-1,c));
            return f(n.map((e,t)=>({
              dpiX:e,dpiY:r[t]??e
            })),u),await t.setDpiValues((0,i.S2)(n,r,o),u),{
              ...(0,a.mI)("设置 DPI 成功"),data:!0
            }
          }const n=Number(e?.gear);
          if(!Number.isFinite(n)||n<1)return{
            ...(0,a.bK)("缺少有效 gear"),data:null
          };
          const r=n-1;
          if(!0===e?.colorOnly){
            if(null==e?.color)return{
              ...(0,a.bK)("缺少 color"),data:null
            };
            const{
              slots:n,index:i
            }=await g(t);
            if(r>=n.length)return{
              ...(0,a.bK)("档位越界"),data:null
            };
            const o=await t.getDpiColors();
            return o[c[r]]=u(e.color),f(n,i,await d(t,o)),{
              ...(0,a.mI)("设置 DPI 颜色成功"),data:!0
            }
          }const o=e?.dpiValue??e?.value;
          if(!Number.isFinite(Number(o)))return{
            ...(0,a.bK)("缺少 dpiValue"),data:null
          };
          const s=await g(t);
          let l=s.slots.map(e=>e.dpiX),p=s.slots.map(e=>e.dpiY);
          if(Number.isFinite(Number(e?.maxGear))){
            const t=h(l,p,Number(e.maxGear));
            l=t.xValues,p=t.yValues
          }if(r>=l.length)return{
            ...(0,a.bK)("档位越界"),data:null
          };
          if(l[r]=(0,i.VF)(Number(o)),!0===e?.xyIndependent){
            const t=Number(e?.dpiYValue);
            p[r]=(0,i.VF)(Number.isFinite(t)?t:l[r])
          }else p[r]=l[r];
          const y=Math.max(0,Math.min(l.length-1,s.index)),v=!0===e?.applyNow||r===y?r:y,b=!0===e?.xyIndependent||l.some((e,t)=>e!==(p[t]??e)),w=l.map((e,t)=>({
            dpiX:e,dpiY:p[t]??e
          }));
          if(f(w,v),await t.setDpiValues((0,i.S2)(l,p,b),v),null!=e?.color){
            const n=await t.getDpiColors();
            n[c[r]]=u(e.color),f(w,v,await d(t,n))
          }return{
            ...(0,a.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setAnotherDPI:async e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const n=Number(e?.gear),r=Number(e?.dpiXValue),o=Number.isFinite(Number(e?.dpiYValue))?Number(e?.dpiYValue):r;
          if(!Number.isFinite(n)||n<1)return{
            ...(0,a.bK)("缺少有效 gear"),data:null
          };
          if(!Number.isFinite(r))return{
            ...(0,a.bK)("缺少 dpiXValue"),data:null
          };
          const s=await g(t),l=n-1;
          if(l>=s.slots.length)return{
            ...(0,a.bK)("档位越界"),data:null
          };
          const m=s.slots.map(e=>e.dpiX),h=s.slots.map(e=>e.dpiY);
          m[l]=(0,i.VF)(r),h[l]=(0,i.VF)(o);
          const p=Math.max(0,Math.min(s.slots.length-1,s.index)),y=l===p?l:p,v=m.map((e,t)=>({
            dpiX:e,dpiY:h[t]
          }));
          if(f(v,y),await t.setDpiValues((0,i.S2)(m,h,!0),y),null!=e?.color){
            const n=await t.getDpiColors();
            n[c[l]]=u(e.color),f(v,y,await d(t,n))
          }return{
            ...(0,a.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setAnotherDPI 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setCurrentDpiStage:async e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const{
            slots:n
          }=await g(t);
          if(0===n.length)return{
            code:204,message:"无 DPI 档位数据",data:null
          };
          const a=Math.max(0,Math.min(n.length-1,Number(e.index))),r=n.some(e=>e.dpiX!==e.dpiY);
          return f(n,a),await t.setDpiValues((0,i.S2)(n.map(e=>e.dpiX),n.map(e=>e.dpiY),r),a),{
            code:200,message:"设置当前 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      },setMaxDpiStage:async e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const n=Math.max(1,Math.min(s,Number(e?.value)));
          if(!Number.isFinite(n))return{
            code:204,message:"缺少有效 value",data:null
          };
          const{
            index:a,slots:o
          }=await t.getDpiValues();
          if(0===o.length)return{
            code:204,message:"无 DPI 档位数据",data:null
          };
          const c=h(o.map(e=>e.dpiX),o.map(e=>e.dpiY),n),u=(0,r.EL)(a,o.length),l=Math.min(u,n-1);
          await t.setDpiValues((0,i.S2)(c.xValues,c.yValues),l);
          const d=await t.getDpiColors();
          return f(c.xValues.map((e,t)=>({
            dpiX:e,dpiY:c.yValues[t]??e
          })),l,d),{
            code:200,message:"设置最大 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      },getDpiCorrection:async()=>{
        const e=(0,r.getZhanliDeviceComm)();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=await e.getDpiCorrection();
          return{
            ...(0,a.mI)("ok"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取 DPI 矫正失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setDpiCorrection:async e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=e?.corrections;
        if(!Array.isArray(n)||0===n.length)return{
          ...(0,a.bK)("缺少 corrections"),data:null
        };
        const i=Number.isFinite(Number(e?.index))?Number(e.index):0;
        try{
          return await t.setDpiCorrection(n,i),{
            ...(0,a.mI)("设置 DPI 矫正成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置 DPI 矫正失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      }
    }
  },21546:(e,t,n)=>{
    n.d(t,{
      $H:()=>o,Kz:()=>s,VC:()=>i
    });
    var a=n(46133),r=n(61073);
    const i=6;
    function o(e){
      const t=e?(0,r.$9)(e):(0,r.A0)(),n=t.DefaultProfile?.mouseFuncInfo;
      if(n){
        const e=function(e){
          const t=[];
          for(let n=1;
          n<=i;
          n++){
            const r=Number(e[`dpi${n}_value`]);
            if(!Number.isFinite(r))continue;
            const i=Number(e[`dpi${n}_y_value`]),o=e[`dpi${n}_color`];
            t.push({
              value:r,xValue:r,yValue:Number.isFinite(i)?i:r,color:(0,a.l7)("string"==typeof o?o:"#ffffff")
            })
          }return t
        }(n);
        if(e.length>0)return e
      }return function(e){
        return(e.dpi??[]).slice(0,i).map(e=>({
          value:e.dpiValue,xValue:e.dpiValue,yValue:e.dpiValue,color:(0,a.l7)(e.dpiColor)
        }))
      }(t)
    }function s(e){
      return o(e).map(e=>e.value)
    }
  },72924:(e,t,n)=>{
    function a(e){
      return e>4e4?{
        raw:Math.round(e/2)-1,scale:1
      }:{
        raw:e-1,scale:0
      }
    }function r(e,t){
      return 1===t?2*(e+1):e+1
    }function i(e,t,n=!1){
      return e.map((e,r)=>{
        const i=n?t?.[r]??e:e,{
          raw:o,scale:s
        }=a(e||800),{
          raw:c,scale:u
        }=a(i||e||800);
        return{
          rawX:o,rawY:c,scaleX:s,scaleY:u
        }
      })
    }function o(e){
      const t=e[4]??0,n=15&t;
      let a=t>>4&15;
      const i=[];
      for(let t=0;
      t<n;
      t++){
        const n=5+5*t,a=e[n]??0,o=15&a,s=a>>4&15,c=(e[n+1]??0)|(e[n+2]??0)<<8,u=(e[n+3]??0)|(e[n+4]??0)<<8;
        i.push({
          rawX:c,rawY:u,scaleX:o,scaleY:s,dpiX:r(c,o),dpiY:r(u,s)
        })
      }return a>=i.length&&i.length>0&&(a=Math.min(a,i.length-1)),{
        index:a,count:i.length,slots:i
      }
    }function s(e,t=5e4){
      const n=Math.round(e);
      return Number.isFinite(n)?Math.max(10,Math.min(t,n)):800
    }n.d(t,{
      S2:()=>i,SO:()=>o,VF:()=>s,X_:()=>r,ZD:()=>a
    })
  },4218:(e,t,n)=>{
    n.d(t,{
      ZP:()=>c,buildDynamicSensitivityFromDevice:()=>s,getDefaultDynamicPoints:()=>i.yt
    });
    var a=n(46133),r=n(22313),i=n(86879);
    function o(e){
      const t=(0,a.tV)();
      if(!t)return;
      const n=t.mouseCfg||{

      },r=n.dynamicSensitivity||{
        enable:0,mode:0,points:(0,i.yt)(0),customPoints:(0,i.yt)(3)
      };
      (0,a.syncMouseDeviceInfoToSubApp)({
        ...t,mouseCfg:{
          ...n,dynamicSensitivity:{
            ...r,...e
          }
        }
      })
    }function s(e,t){
      if(5!==e.points.length)return{
        enable:0,mode:0,points:(0,i.yt)(0),customPoints:(0,i.yt)(3)
      };
      const n=(0,i.xz)(e.points),a=5===t?.length?(0,i.hS)(t.map(e=>[...e])):3===n?(0,i.hS)(e.points.map(e=>[...e])):(0,i.yt)(3);
      return{
        enable:e.enable?1:0,mode:n,points:e.points.map(e=>[...e]),customPoints:a
      }
    }const c={
      getDynamicSensitivity:async()=>{
        try{
          const e=(0,r.getZhanliDeviceComm)();
          if(!e)return{
            ...(0,a.bK)("未连接展立设备"),data:null
          };
          const t=await e.getDynamicSensitivity(),n=(0,a.tV)(),i=(n?.mouseCfg||{

          }).dynamicSensitivity,c=s(t,i?.customPoints);
          return o(c),{
            ...(0,a.mI)("ok"),data:c
          }
        }catch(e){
          return{
            ...(0,a.bK)(e instanceof Error?e.message:"读取失败"),data:null
          }
        }
      },setDynamicSensitivity:async e=>{
        try{
          const t=(0,r.getZhanliDeviceComm)();
          if(!t)return{
            ...(0,a.bK)("未连接展立设备"),data:null
          };
          const n=(0,i.hS)((e.points??(0,i.yt)(0)).map(e=>[...e]));
          await t.setDynamicSensitivity(e.enable?1:0,n);
          const s=(0,i.hS)((e.customPoints??n).map(e=>[...e])),c={
            enable:e.enable?1:0,mode:e.mode,points:n,customPoints:s
          };
          return o(c),{
            ...(0,a.mI)("ok"),data:c
          }
        }catch(e){
          return{
            ...(0,a.bK)(e instanceof Error?e.message:"写入失败"),data:null
          }
        }
      },subscribeDynamicNotify:e=>{
        const t=(0,r.getZhanliDeviceComm)();
        if(!t)return()=>{

        };
        const n={
          name:"statu",fb:t=>{
            const n=t;
            if(!n?.length||212!==Number(n[0]))return;
            const a=(0,i.hu)(n);
            a&&e(a)
          }
        };
        return t.onListeners.push(n),()=>{
          const e=t.onListeners.indexOf(n);
          e>=0&&t.onListeners.splice(e,1)
        }
      }
    }
  },59167:(e,t,n)=>{
    n.d(t,{
      ZP:()=>M,_f:()=>f,ensureZhanliKeys:()=>g,getZhanliDefaultProtocolKeys:()=>d,t9:()=>u
    });
    var a=n(46133),r=n(79538),i=n(22313),o=n(93656),s=n(61073),c=n(1810);
    const u=8,l=[{
      index:0,keyValue:0,keyName:"",lang:"",type:32,code1:1,code2:0,code3:0
    },{
      index:1,keyValue:1,keyName:"",lang:"",type:32,code1:2,code2:0,code3:0
    },{
      index:2,keyValue:2,keyName:"",lang:"",type:32,code1:4,code2:0,code3:0
    },{
      index:3,keyValue:3,keyName:"",lang:"",type:32,code1:8,code2:0,code3:0
    },{
      index:4,keyValue:4,keyName:"",lang:"",type:32,code1:16,code2:0,code3:0
    },{
      index:5,keyValue:5,keyName:"",lang:"",type:80,code1:1,code2:0,code3:0
    },{
      index:6,keyValue:6,keyName:"",lang:"",type:48,code1:1,code2:0,code3:0
    },{
      index:7,keyValue:7,keyName:"",lang:"",type:48,code1:255,code2:0,code3:0
    }];
    function d(e){
      const t=(0,s.$9)(e).DefaultProfile?.mouseKeys??[];
      return l.map((e,n)=>{
        const a=t[n];
        return a?{
          ...e,type:Number(a.type)||e.type,code1:Number.isFinite(Number(a.code1))?Number(a.code1):e.code1,code2:Number.isFinite(Number(a.code2))?Number(a.code2):e.code2,code3:Number.isFinite(Number(a.code3))?Number(a.code3):e.code3,index:n,keyValue:n
        }:{
          ...e,index:n,keyValue:n
        }
      })
    }function f(e){
      return d(e).map(e=>(0,c.J4)(e))
    }function m(e){
      return!e||!(Number(e.type)||Number(e.code1)||Number(e.code2)||Number(e.code3))
    }function g(e){
      const t=e?.length?e.slice(0,u):[],n=[];
      for(let e=0;
      e<u;
      e++){
        const a=t[e];
        n.push({
          ...l[e],...m(a)?{

          }:a,index:e,keyValue:e
        })
      }return n
    }function h(e,t,n){
      const a=t.map((e,t)=>({
        ...e,index:t,keyValue:t
      }));
      return a[n]={
        ...a[n],index:n,keyValue:n
      },e.setMouseKeys(a)
    }function p(e){
      const t=e instanceof Error?e.message:String(e??"");
      return/HID read timeout|HID read already pending/i.test(t)
    }const y="__zhanliKeyRemapInFlight__";
    function v(e){
      if("undefined"==typeof window)return;
      const t=window,n=Math.max(0,Number(t[y]||0)+e);
      t[y]=n
    }async function b(e){
      const t=[0,150,350];
      let n;
      for(let a=0;
      a<t.length;
      a++){
        t[a]>0&&await new Promise(e=>setTimeout(e,t[a]));
        try{
          return await e()
        }catch(e){
          if(n=e,!p(e)||a===t.length-1)throw e
        }
      }throw n
    }function w(e){
      if(!Array.isArray(e)||e.length<1)return null;
      const t=(0,c.rQ)(e);
      if("zhanli"===String(t[0]).toLowerCase()&&t.length>=5){
        const e=Number(t[1]);
        return Number.isFinite(e)?{
          type:e,param:[Number(t[2])||0,Number(t[3])||0,Number(t[4])||0]
        }:null
      }const n=t[0],r="string"==typeof n?/^0x/i.test(n)?Number.parseInt(n,16):Number.parseInt(String(n),10):Number(n);
      if(!Number.isFinite(r))return null;
      if(r===a.H2.ShortcutKey||128===r)return{
        type:128===r?128:a.H2.ShortcutKey,param:t.slice(1).map(e=>Number(e)||0)
      };
      if(r===a.H2.Macro)return{
        type:r,param:t.slice(1).map(e=>Number(e)||0)
      };
      let i=t[1];
      if("string"==typeof i&&/^0x/i.test(i))i=Number.parseInt(i.replace(/^0x/i,""),16);
      else if("string"==typeof i&&""!==i.trim()){
        const e=Number(i);
        Number.isFinite(e)&&(i=e)
      }return{
        type:r,param:i
      }
    }function S(e){
      return 112==(255&Number(e.type))
    }function _(e){
      return Number(e?.type)===a.H2.ProfileSwitch
    }async function D(e,t,n){
      if(6===t||7===t)return;
      let a=0;
      try{
        a=await e.getSceneIndex()
      }catch{
        return
      }const r={
        ...n,index:t,keyValue:t
      };
      await(0,i.tY)(async()=>{
        for(let n=0;
        n<4;
        n++)if(n!==a)try{
          await e.setSceneIndex(n),await new Promise(e=>setTimeout(e,40));
          const a=g(await e.getMouseKeys());
          a[t]={
            ...r
          },await h(e,a,t)
        }catch(e){
          console.warn(`[zhanli] sync key binding to scene ${n} failed`,e)
        }try{
          await e.setSceneIndex(a),await new Promise(e=>setTimeout(e,40))
        }catch(e){
          console.warn("[zhanli] restore scene after key sync failed",e)
        }
      })
    }function I(e,t,n){
      return{
        ...(0,c.Gj)(e[t],n),index:t,keyValue:t
      }
    }const M={
      getKeyConfig:async()=>{
        const e=(0,i.getZhanliDeviceComm)();
        if(!e)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        try{
          const t=g(await e.getMouseKeys()).map(e=>({
            value:(0,c.J4)(e)
          }));
          return{
            ...(0,a.mI)("ok"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getKeyConfig 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setKeyFunction:async e=>{
        const t=(0,i.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const r=Number(e?.index);
        if(!Number.isFinite(r)||r<0||r>=u)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          if(v(1),await async function(e){
            if(await e.api.getHID().open(),!e.authenticated){
              const{
                loginAuth:t
              }=await Promise.resolve().then(n.bind(n,51819));
              await t(e)
            }if("2.4G"===(0,o.a4)(e.vendorId,e.productId)&&!1===e.rfOnline)throw new Error("鼠标离线或休眠，请晃动鼠标唤醒后重试")
          }(t),6===r||7===r){
            if(_(e.keyFunction))return{
              ...(0,a.bK)("滚轮按键不支持配置循环，请选择其他键值"),data:null
            };
            const t=Number(e.keyFunction?.type);
            if(t===a.H2.FireKey||64===t||64===t)return{
              ...(0,a.bK)("滚轮按键不支持火力按键，请选择其他键值"),data:null
            };
            if(t===a.H2.Macro||6===t||160===t||160===t)return{
              ...(0,a.bK)("滚轮按键不支持快捷指令，请选择其他键值"),data:null
            }
          }const s=await async function(e){
            try{
              return g(await b(()=>e.getMouseKeys()))
            }catch(e){
              console.warn("[zhanli] getMouseKeys 失败，回退 store/缓存键表",e)
            }const t=await e.getDeviceInfo().catch(()=>null),r=d(t?.device_id??null).map((e,t)=>({
              ...e,index:t,keyValue:t
            }));
            let i=null;
            try{
              const a=await e.getSceneIndex().catch(()=>0),{
                loadScenedMouseKeyValues:r
              }=await n.e(2514).then(n.bind(n,42514)),o=r(String(t?.device_id||"3955"),a);
              Array.isArray(o)&&o.length&&(i=o)
            }catch{

            }if(!i){
              const e=(0,a.tV)(),t=e?.mouseCfg?.keys;
              Array.isArray(t)&&t.length&&(i=t)
            }if(i)for(let e=0;
            e<u;
            e++){
              const t=i[e],n=Array.isArray(t)?t:Array.isArray(t?.value)?t.value:null;
              if(!n?.length)continue;
              const a=w(n);
              a&&(r[e]={
                ...(0,c.Gj)(r[e],a),index:e,keyValue:e
              })
            }return r
          }(t),f=S(s[r]);
          if(s[r]=I(s,r,e.keyFunction),6===Number(e.keyFunction?.type)){
            const{
              encodeZhanliMacroSlot:a,ZHANLI_MACRO_DEVICE_SLOTS:i
            }=await Promise.resolve().then(n.bind(n,22802)),o=255&Number(s[r].code3)||15&Number(s[r].code1),c=Array.isArray(e.macroActions)?e.macroActions:null,{
              resolveZhanliMacroActionsForSlot:u
            }=await n.e(6665).then(n.bind(n,96665)),{
              actions:l
            }=c?{
              actions:c
            }:u(o);
            if(o<i){
              const e=a(o,l);
              await t.setMouseMacro(e)
            }for(let e=0;
            e<s.length;
            e++){
              if(160!==s[e].type)continue;
              const t=255&Number(s[e].code3)||15&Number(s[e].code1),n=Number(s[e].code1)>>4&15;
              s[e]={
                ...s[e],code1:15&t|(15&n)<<4,code3:15&t
              }
            }
          }await(0,i.tY)(async()=>{
            await b(()=>h(t,s,r))
          });
          try{
            let e=0;
            try{
              e=await t.getSceneIndex()
            }catch{

            }const a=String((await t.getDeviceInfo().catch(()=>null))?.device_id||"3955"),{
              saveScenedMouseKeyValues:r
            }=await n.e(2514).then(n.bind(n,42514));
            r(a,e,s.map(e=>({
              value:(0,c.J4)(e)
            })))
          }catch{

          }return _(e.keyFunction)||S(s[r])?(await D(t,r,s[r]),{
            ...(0,a.mI)("已同步配置循环到全部 4 套板载"),data:!0
          }):f?(await D(t,r,function(e){
            return{
              ...l[e]??l[0],index:e,keyValue:e
            }
          }(r)),{
            ...(0,a.mI)("已取消其它板载的配置循环（已还原默认）"),data:!0
          }):{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setKeyFunction 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }finally{
          v(-1)
        }
      },setMultimedia:async e=>{
        const t=(0,i.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index);
        if(!Number.isFinite(n)||n<0||n>=u)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const r=g(await t.getMouseKeys());
          return r[n]=I(r,n,{
            type:1005,param:"number"==typeof e.multimedia?e.multimedia:(0,c.fW)(e.multimedia)
          }),await h(t,r,n),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMultimedia 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setShortcutKey:async e=>{
        const t=(0,i.getZhanliDeviceComm)();
        if(!t)return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const n=Number(e?.index);
        if(!Number.isFinite(n)||n<0||n>=u)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const i=Array.isArray(e.shortCut)?e.shortCut:[];
          if(0===i.length)return{
            ...(0,a.bK)("shortCut 无效"),data:null
          };
          const o=i.every(e=>"number"==typeof e?Number.isFinite(e):"string"==typeof e&&""!==e.trim()&&Number.isFinite(Number(e))),s=g(await t.getMouseKeys());
          if(o)s[n]=I(s,n,{
            type:a.H2.ShortcutKey,param:i.map(e=>Number(e))
          });
          else{
            const e=i.map(e=>String(e)),t=e.reduce((e,t)=>"LCtrl"===t?1|e:"LShift"===t?2|e:"LAlt"===t?4|e:"LWin"===t?8|e:e,0),o=e.filter(e=>"LCtrl"!==e&&"LShift"!==e&&"LAlt"!==e&&"LWin"!==e),c=String(o[0]??"");
            if(!c)return{
              ...(0,a.bK)("快捷键主键缺失"),data:null
            };
            const u=r.Z.textToHID(c);
            if(!u||"number"!=typeof u.value)return{
              ...(0,a.bK)("无法识别快捷键"),data:null
            };
            s[n]=I(s,n,{
              type:128,param:[t,u.value,0]
            })
          }return await h(t,s,n),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setShortcutKey 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      }
    }
  },96665:(e,t,n)=>{
    n.d(t,{
      B6:()=>v,ZP:()=>C,loadZhanliMacrosForConnect:()=>D,r_:()=>S,resolveZhanliMacroActionsForSlot:()=>_,wV:()=>s
    });
    var a=n(46133),r=n(22313),i=n(59167),o=n(22802);
    const s=o.ZHANLI_MACRO_DEVICE_SLOTS;
    function c(e){
      return Promise.resolve({
        code:501,message:`${e} 暂未实现（展立）`,data:null
      })
    }function u(e){
      let t="";
      try{
        "true"===localStorage.getItem("isDemoMode")&&(t="demo:")
      }catch{

      }return null!=e&&String(e).trim()?`${t}mouse_macros_${e}`:`${t}mouse_macros`
    }function l(e){
      return{
        name:`M${e}`,macroMode:2,cycle:1,actions:[]
      }
    }function d(e){
      try{
        const t=window.mouseStoreApi,n=t?.getState?.()?.deviceInfo;
        if(!t||!n)return;
        const a=n.mouseCfg||{

        };
        t.getState().setDeviceInfo({
          ...n,mouseCfg:{
            ...a,macros:e
          }
        })
      }catch{

      }
    }function f(e,t=s){
      const n=[];
      for(let a=0;
      a<t;
      a++){
        const t=e?.[a];
        t&&"object"==typeof t?n.push({
          name:t.name||`M${a}`,macroMode:Number(t.macroMode)||2,cycle:Number(t.cycle)||1,actions:Array.isArray(t.actions)?t.actions:[]
        }):n.push(l(a))
      }return n
    }function m(e){
      if(!e)return f([]);
      try{
        const t=JSON.parse(e),n=[];
        for(let e=0;
        e<s;
        e++){
          const a=t?.[String(e)];
          a&&"object"==typeof a?n.push({
            name:a.name||`M${e}`,macroMode:Number(a.macroMode)||2,cycle:Number(a.cycle)||1,actions:Array.isArray(a.actions)?a.actions:[]
          }):n.push(l(e))
        }return n
      }catch{
        return f([])
      }
    }function g(e){
      try{
        const t=localStorage.getItem(u(e));
        if(!t)return null;
        const n=JSON.parse(t);
        if(n&&"object"==typeof n&&!Array.isArray(n))return n
      }catch{

      }return null
    }const h="__ZHANLI_MACRO_CACHE__";
    let p=null;
    function y(e){
      p=e;
      try{
        window[h]=e
      }catch{

      }
    }function v(){
      y(null)
    }function b(e){
      const t=null!=e&&""!==String(e).trim()?g(e):null;
      if(t)return m(JSON.stringify(t));
      const n=g(null);
      if(n)return m(JSON.stringify(n));
      const a=function(){
        try{
          const e=window[h];
          if(Array.isArray(e))return e
        }catch{

        }return p
      }();
      return f(a?.length?a:function(){
        try{
          const e=window.mouseStoreApi?.getState?.()?.deviceInfo?.mouseCfg?.macros;
          return Array.isArray(e)?e:[]
        }catch{
          return[]
        }
      }())
    }function w(e,t){
      try{
        const n={

        };
        e.forEach((e,t)=>{
          n[String(t)]=e
        });
        const a=JSON.stringify(n);
        if(localStorage.setItem(u(t),a),null!=t&&String(t).trim()){
          const e=u(null);
          e!==u(t)&&localStorage.setItem(e,a)
        }
      }catch{

      }
    }function S(e,t,n){
      if(!Number.isFinite(e)||e<0||e>=s)return f([]);
      const a=b(n);
      return a[e]={
        ...t,cycle:Number(t.cycle)||1,macroMode:Number(t.macroMode)||2,actions:Array.isArray(t.actions)?t.actions:[]
      },y(a),d(a),w(a,n),a
    }function _(e){
      if(!Number.isFinite(e)||e<0||e>=s)return{
        actions:[],source:"invalid-slot"
      };
      const t=(0,a.tV)(),n=b(null!=t?.uuid?String(t.uuid):void 0);
      return{
        actions:Array.isArray(n[e]?.actions)?n[e].actions:[],source:"merged"
      }
    }function D(e,t){
      const n=function(e,t){
        const n=f(e);
        for(const e of t){
          const t=Array.isArray(e)?e:e?.value;
          if(!Array.isArray(t)||t.length<2)continue;
          const a=Number(t[0]);
          if(6!==a&&160!==a)continue;
          const r=Number(t[1])||0,i=Number(t[2])||1,o=Number.isFinite(Number(t[3]))?Number(t[3]):15&r;
          if(o<0||o>=s)continue;
          const c=r>>4&15;
          [1,2,4].includes(c)&&(n[o]={
            ...n[o],macroMode:c,cycle:2===c?Math.max(1,Math.min(255,i||1)):1
          })
        }return n
      }(b(t),e);
      return y(n),w(n,t),n
    }function I(e,t){
      return 2!==t?1:Math.min(255,Math.max(1,Number(e?.cycle)||1))
    }async function M(e,t=[]){
      const n=(0,r.getZhanliDeviceComm)();
      if(!n)throw new Error("未连接设备");
      const a=(0,i.ensureZhanliKeys)(await n.getMouseKeys()),s=new Set;
      for(const e of t)Number.isFinite(e)&&e>=0&&e<o.ZHANLI_MACRO_DEVICE_SLOTS&&s.add(e);
      for(let t=0;
      t<o.ZHANLI_MACRO_DEVICE_SLOTS;
      t++)(e[t]?.actions?.length??0)>0&&s.add(t);
      for(const e of a)160==(255&Number(e.type))&&s.add(Math.min(o.ZHANLI_MACRO_DEVICE_SLOTS-1,Math.max(0,15&Number(e.code1))));
      for(const t of s){
        const a=Array.isArray(e[t]?.actions)?e[t].actions:[];
        await n.setMouseMacro((0,o.encodeZhanliMacroSlot)(t,a))
      }const c=a.map(t=>{
        if(160!==t.type)return t;
        const n=15&Number(t.code1),a=255&Number(t.code3),r=Math.min(o.ZHANLI_MACRO_DEVICE_SLOTS-1,Math.max(0,a||n)),i=function(e,t){
          const n=Number(e?.macroMode);
          if([1,2,4].includes(n))return n;
          const a=t>>4&15;
          return[1,2,4].includes(a)?a:2
        }(e[r],t.code1);
        return{
          ...t,code1:r|i<<4,code2:I(e[r],i),code3:r
        }
      });
      c.some(e=>160===e.type)&&await n.setMouseKeys(c)
    }const C={
      getMacroList:async()=>{
        try{
          const e=(0,a.tV)(),t=null!=e?.uuid?String(e.uuid):void 0;
          return{
            ...(0,a.mI)("ok"),data:b(t)
          }
        }catch{
          return{
            ...(0,a.bK)("getMacroList 失败"),data:null
          }
        }
      },setMacro:async e=>{
        if(!(0,r.getZhanliDeviceComm)())return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const t=Number.isFinite(Number(e?.macroIdx))?Number(e.macroIdx):Number(e?.index);
        if(!Number.isFinite(t)||t<0||t>=s)return{
          ...(0,a.bK)("macroIdx 无效（展立仅支持 0~3）"),data:null
        };
        try{
          const n=(0,a.tV)(),r=null!=n?.uuid?String(n.uuid):void 0,i=b(r);
          return i[t]={
            ...e.macro,cycle:Number(e.macro?.cycle)||1,macroMode:Number(e.macro?.macroMode)||2,actions:Array.isArray(e.macro?.actions)?e.macro.actions:[]
          },y(i),d(i),w(i,r),await M(i,[t]),{
            ...(0,a.mI)("success"),data:{
              macroIdx:t,provider:"zhanli"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMacro 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },deleteMacro:async e=>{
        if(!(0,r.getZhanliDeviceComm)())return{
          ...(0,a.bK)("未连接设备"),data:null
        };
        const t=Number(e?.index);
        if(!Number.isFinite(t)||t<0||t>=s)return{
          ...(0,a.bK)("index 无效"),data:null
        };
        try{
          const e=(0,a.tV)(),n=null!=e?.uuid?String(e.uuid):void 0,r=b(n);
          return r[t]=l(t),y(r),d(r),w(r,n),await M(r,[t]),{
            ...(0,a.mI)("success"),data:{
              index:t,provider:"zhanli"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"deleteMacro 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },startRecordMacro:()=>c("startRecordMacro"),stopRecordMacro:()=>c("stopRecordMacro")
    }
  },54357:(e,t,n)=>{
    n.d(t,{
      Z:()=>c
    });
    var a=n(46133),r=n(22313);
    function i(e){
      return Promise.resolve({
        code:501,message:`${e} 暂未实现（展立）`,data:null
      })
    }function o(){
      const e=(0,r.getZhanliDeviceComm)();
      if(!e)throw new Error("未连接设备");
      return e
    }async function s(e){
      const t=o(),n=void 0!==e.lod_value||void 0!==e.direction_fixed||void 0!==e.sensor_ripple||void 0!==e.sensor_motionsync||void 0!==e.sensor_angle,r=void 0!==e.sleep_light||void 0!==e.move_wakeup||void 0!==e.move_closelight||void 0!==e.key_respond;
      if(n){
        const n=t.sensorFuncInfo??await t.getSensorData(),r={
          lod_value:e.lod_value??n.lod_value,direction_fixed:e.direction_fixed??n.direction_fixed,sensor_ripple:e.sensor_ripple??n.sensor_ripple,sensor_motionsync:e.sensor_motionsync??n.sensor_motionsync,sensor_angle:e.sensor_angle??n.sensor_angle
        };
        await t.setSensorData(r),t.sensorFuncInfo=r,(0,a.GM)({
          sensor:{
            lod:r.lod_value,motionSync:1===r.sensor_motionsync,angle:1===r.direction_fixed,ripple:1===r.sensor_ripple,angleTune:r.sensor_angle,...void 0!==e.sensorMode?{
              sensorMode:e.sensorMode
            }:{

            }
          }
        })
      }if(r){
        const n=await t.getSleepData();
        await t.setSleepData({
          sleep_light:e.sleep_light??n.sleep_light,move_wakeup:e.move_wakeup??n.move_wakeup,move_closelight:e.move_closelight??n.move_closelight,key_respond:e.key_respond??n.button_respondtime
        }),(0,a.GM)({
          mouseCfg:{
            ...void 0!==e.sleep_light?{
              sleepTime:e.sleep_light
            }:{

            },...void 0!==e.key_respond?{
              debounceTime:e.key_respond
            }:{

            },...void 0!==e.move_wakeup?{
              moveWakeup:1===e.move_wakeup
            }:{

            }
          }
        })
      }void 0!==e.sensorMode&&(await t.setSensorMode(e.sensorMode),n||(0,a.GM)({
        sensor:{
          sensorMode:e.sensorMode
        }
      }))
    }const c={
      getLOD:async()=>{
        try{
          const e=o(),t=await e.getSensorData();
          return e.sensorFuncInfo=t,{
            ...(0,a.mI)("ok"),data:t.lod_value??2
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取 LOD 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setLOD:async e=>{
        const t=Number(e?.value);
        if(!Number.isFinite(t))return{
          ...(0,a.bK)("缺少 value"),data:null
        };
        try{
          return await s({
            lod_value:Math.trunc(t)
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置 LOD 失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getDebounceTime:async()=>{
        try{
          const e=await o().getSleepData();
          return{
            ...(0,a.mI)("ok"),data:e.button_respondtime??8
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取防抖失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setDebounceTime:async e=>{
        const t=Number(e?.value);
        if(!Number.isFinite(t))return{
          ...(0,a.bK)("缺少 value"),data:null
        };
        try{
          return await s({
            key_respond:Math.max(0,Math.min(255,Math.trunc(t)))
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置防抖失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getMotionSync:async()=>{
        try{
          const e=await o().getSensorData();
          return{
            ...(0,a.mI)("ok"),data:1===e.sensor_motionsync
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取移动同步失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setMotionSync:async e=>{
        const t=e?.value,n=!0===t||1===Number(t);
        try{
          return await s({
            sensor_motionsync:n?1:0
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置移动同步失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getAngleSnapping:async()=>{
        try{
          const e=await o().getSensorData();
          return{
            ...(0,a.mI)("ok"),data:1===e.direction_fixed
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取直线修正失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setAngleSnapping:async e=>{
        const t=e?.value,n=!0===t||1===Number(t);
        try{
          return await s({
            direction_fixed:n?1:0
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置直线修正失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getRippleControl:async()=>{
        try{
          const e=await o().getSensorData();
          return{
            ...(0,a.mI)("ok"),data:1===e.sensor_ripple
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取波纹控制失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setRippleControl:async e=>{
        const t=e?.value,n=!0===t||1===Number(t);
        try{
          return await s({
            sensor_ripple:n?1:0
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置波纹控制失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getSensorMode:async()=>{
        try{
          const e=await o().getSensorMode();
          return{
            ...(0,a.mI)("ok"),data:e
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取传感器模式失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setSensorMode:async e=>{
        const t=Number(e?.value);
        if(!Number.isFinite(t))return{
          ...(0,a.bK)("缺少 value"),data:null
        };
        try{
          const e=Math.trunc(t);
          return await s({
            sensorMode:e
          }),await o().getSensorMode()!==e?{
            ...(0,a.bK)("传感器模式写入后回读不一致"),data:null
          }:{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置传感器模式失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getAngleTune:async()=>{
        try{
          const e=await o().getSensorData();
          return{
            ...(0,a.mI)("ok"),data:e.sensor_angle??0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取角度调整失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setAngleTune:async e=>{
        const t=Number(e?.value);
        if(!Number.isFinite(t))return{
          ...(0,a.bK)("缺少 value"),data:null
        };
        try{
          return await s({
            sensor_angle:Math.max(-128,Math.min(127,Math.trunc(t)))
          }),{
            ...(0,a.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置角度调整失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },getVirtualOffset:async()=>{
        try{
          const e=await o().getVirtualOffset();
          return{
            ...(0,a.mI)("ok"),data:{
              enable:1===e.enable,ui:e.ui
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取虚拟漂移失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setVirtualOffset:async e=>{
        const t=!0===e?.enable||1===Number(e?.enable)?1:0,n=Math.max(-100,Math.min(100,Math.trunc(Number(e?.ui)||0)));
        try{
          return await o().setVirtualOffset({
            enable:t,ui:n
          }),(0,a.GM)({
            sensor:{
              virtualOffsetEnable:1===t,virtualOffsetUi:n
            }
          }),{
            ...(0,a.mI)("success"),data:{
              enable:1===t,ui:n
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置虚拟漂移失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setSleepLevel:async e=>{
        const t=Math.max(0,Math.min(30,Math.trunc(Number(e)||0)));
        try{
          return await s({
            sleep_light:t
          }),{
            ...(0,a.mI)("success"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置休眠等级失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setMoveWakeup:async e=>{
        const t=e?.value,n=!0===t||1===Number(t);
        try{
          return await s({
            move_wakeup:n?1:0
          }),{
            ...(0,a.mI)("success"),data:n
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置移动唤醒失败";
          return{
            ...(0,a.bK)(t),data:null
          }
        }
      },setPerformanceState:e=>i("setPerformanceState"),setPerformanceTime:e=>i("setPerformanceTime"),getSensorFPS20k:()=>i("getSensorFPS20k"),setSensorFPS20k:e=>i("setSensorFPS20k")
    }
  },5912:(e,t,n)=>{
    n.d(t,{
      $b:()=>o,IO:()=>c,NT:()=>r,dr:()=>s,ds:()=>i,iP:()=>u,wm:()=>a
    });
    const a={
      HZ_1K:1,HZ_2K:16,HZ_4K:32,HZ_8K:64
    },r={
      LOW_PERFORMANCE:1,HIGH_PERFORMANCE_1K:2,CORDED_13KHZ:3,CORDED_20KHZ:4,HIGH_PERFORMANCE_2KHZ:5,HIGH_PERFORMANCE_4KHZ:6
    },i=85;
    function o(e){
      return"number"==typeof e&&(255&e)===i
    }function s(e){
      return e>=8e3?a.HZ_8K:e>=4e3?a.HZ_4K:e>=2e3?a.HZ_2K:a.HZ_1K
    }function c(e,t,n){
      if(t===r.CORDED_20KHZ)return t;
      if(e>=a.HZ_2K){
        if(o(n)){
          if(e===a.HZ_2K)return r.HIGH_PERFORMANCE_2KHZ;
          if(e===a.HZ_4K)return r.HIGH_PERFORMANCE_4KHZ
        }return r.CORDED_13KHZ
      }return e>0?t===r.LOW_PERFORMANCE?r.LOW_PERFORMANCE:r.HIGH_PERFORMANCE_1K:t>=r.LOW_PERFORMANCE&&t<=r.HIGH_PERFORMANCE_4KHZ?t:r.HIGH_PERFORMANCE_1K
    }function u(e,t,n){
      return c(s(e),t,n)
    }
  },42514:(e,t,n)=>{
    n.d(t,{
      loadScenedDpiLight:()=>s,loadScenedMouseKeyValues:()=>u,mergeScenedMacroIdentity:()=>d,saveScenedDpiLight:()=>c,saveScenedMouseKeyValues:()=>l
    });
    var a=n(1810);
    function r(e){
      return Math.max(0,Math.min(3,Math.trunc(Number(e)||0)))
    }function i(e){
      return`zhanli_scened_dpilight_${(e||"3955").toLowerCase()}`
    }function o(e){
      return`zhanli_scened_keys_${(e||"3955").toLowerCase()}`
    }function s(e,t){
      try{
        const n=localStorage.getItem(i(e));
        if(!n)return null;
        const a=JSON.parse(n)[String(r(t))];
        return a&&"number"==typeof a.mode?a:null
      }catch{
        return null
      }
    }function c(e,t,n){
      try{
        const a=i(e),o=localStorage.getItem(a),s=o?JSON.parse(o):{

        };
        s[String(r(t))]={
          mode:Number(n.mode)||0,brightness:Math.max(0,Math.min(4,Number(n.brightness)||0)),speed:Math.max(1,Math.min(4,Number(n.speed)||1))
        },localStorage.setItem(a,JSON.stringify(s))
      }catch{

      }
    }function u(e,t){
      try{
        const n=localStorage.getItem(o(e));
        if(!n)return null;
        const a=JSON.parse(n)[String(r(t))];
        return Array.isArray(a)&&a.length>0?a:null
      }catch{
        return null
      }
    }function l(e,t,n){
      try{
        const i=n.map(e=>{
          const t=Array.isArray(e)?e:e?.value??[];
          return(0,a.finalizeZhanliKeyStoreValue)(t)
        }),s=o(e),c=localStorage.getItem(s),u=c?JSON.parse(c):{

        };
        u[String(r(t))]=i,localStorage.setItem(s,JSON.stringify(u))
      }catch{

      }
    }function d(e,t){
      const n=Boolean(t?.length);
      return e.map((e,r)=>{
        const i=(0,a.rQ)(e.value??[]);
        if(!(0,a.uX)(i))return{
          value:i
        };
        const o=(0,a.jF)(i)??0,s=n?t?.[r]:void 0,c=s?(0,a.rQ)(s):null;
        if(c&&n&&(0,a.uX)(c)){
          const e=(0,a.lZ)(c),t=(0,a.jF)(c);
          if(null!=e&&(null==t||t===o)&&e)return{
            value:[i[0],e]
          }
        }return{
          value:(0,a.zw)(i,`M${o}`)
        }
      })
    }
  },12394:(e,t,n)=>{
    n.r(t),n.d(t,{
      default:()=>l
    });
    var a=n(97073),r=n(40548),i=n(32827);
    function o(e){
      const t=(0,r.lsv)(e);
      if(t)try{
        localStorage.setItem("currentKeyboardIdentifier",t)
      }catch{

      }
    }async function s(e){
      const t=(0,r.lsv)(e.identifier),n=e.displayname??e.displayName;
      try{
        const i=await((0,a.getHfdServiceKeyboard)().instance.getDeviceInfo?.());
        if(!i)return;
        const s=(0,r.M52)(e,i,{
          preserveIdentifier:t||void 0
        }),c=(0,r.WHo)(s);
        if(t&&(c.identifier=t),null!=n&&String(n).trim()){
          c.displayname=n;
          const e=(0,r.n2l)(c);
          e&&(c.keyboardType=e)
        }localStorage.setItem("equipmentData",JSON.stringify(c)),o(t||(0,r.lsv)(c.identifier))
      }catch(e){
        console.warn("[HFD-init] 同步 getDeviceInfo 失败:",e)
      }
    }async function c(e){
      if(function(e){
        const t=function(){
          try{
            const e=localStorage.getItem("equipmentData");
            if(!e)return null;
            const t=JSON.parse(e);
            return t&&"object"==typeof t?t:null
          }catch{
            return null
          }
        }(),n={
          ...t??{

          },solutionRovider:"huafenda",productId:e?.productId??t?.productId,workMode:e?.workMode??t?.workMode,identifier:e?.identifier??t?.identifier
        };
        if(!(0,r.Ba0)(n))return!1;
        const a=e?.productId;
        if(34818===a)return!0;
        if(null!=a&&(0,r.Bi$)(a))return!0;
        if((0,r.$oX)(n))return!0;
        const i=n.workMode;
        if(0===i||"0"===i)return!0;
        if(2===i||"2"===i)return!0;
        const o=String(n.identifier??"");
        return!(!o.includes("34818")||!/x75gc/i.test(o))||!(!o.includes("65273")||!/x75gc/i.test(o))||34818===Number(n.productId)
      }(e))try{
        await new Promise(e=>setTimeout(e,250));
        const e=new Date,t=e.getFullYear(),n=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0"),i=String(e.getHours()).padStart(2,"0"),o=`${t}-${n}-${r} ${i}:${String(e.getMinutes()).padStart(2,"0")}:${String(e.getSeconds()).padStart(2,"0")}`,s=e.getDay(),c=0===s?7:s;
        await((0,a.getHfdServiceKeyboard)().instance.setTftDateTime?.(o,c))||console.warn("[HFD-init] X75GC TFT 时间同步失败")
      }catch(e){
        console.warn("[HFD-init] X75GC TFT 时间同步异常:",e)
      }
    }async function u(e,t,n){
      try{
        await(0,a.NC)(e),await async function(){
          try{
            await(0,a.getHfdServiceKeyboard)().instance.connect()
          }catch(e){
            console.warn("[HFD-init] instance.connect() 失败:",e)
          }
        }();
        const i=(0,r.lsv)(n?.identifier??t?.identifier);
        if(i)try{
          const e=await((0,a.getHfdServiceKeyboard)().instance.getDeviceInfo?.()),t=void 0!==e?.identifier?(0,r.lsv)(e.identifier):"";
          t&&t!==i&&!(0,r.tJi)(i,t)&&console.warn("[HFD-init] 绑定 HID 后 SDK identifier 与锚点不一致",{
            anchorId:i,sdkId:t
          })
        }catch{

        }return t&&await s(t),!0
      }catch(e){
        const t=e?.name;
        return"InvalidStateError"!==t&&console.error("连接华奋达设备失败:",e,n),!1
      }
    }const l=async(e,t)=>(0,r.PBI)(async()=>{
      await(async(e,t)=>{
        (0,r.eCY)(),(0,i.iv)();
        try{
          localStorage.removeItem("HFD_SHADOW_BUFFER_READY_KEY")
        }catch{

        }const n="object"==typeof e&&null!==e?e:{
          vendorId:e,productId:t
        };
        let l=null;
        try{
          const e=localStorage.getItem("equipmentData");
          if(e){
            const t=JSON.parse(e);
            t&&"object"==typeof t&&(l=t)
          }
        }catch{

        }const d=function(e,t){
          const n=t??{

          };
          return{
            ...n,vendorId:e.vendorId??n.vendorId,productId:e.productId??n.productId,identifier:e.identifier??n.identifier,solutionRovider:n.solutionRovider??"huafenda"
          }
        }(n,l),f={
          vendorId:Number.isFinite(Number(d.vendorId))?Number(d.vendorId):void 0,productId:Number.isFinite(Number(d.productId))?Number(d.productId):void 0,identifier:void 0!==d.identifier?String(d.identifier):void 0,workMode:d.workMode
        };
        o(f.identifier);
        let m=n.hidDevice;
        if(Array.isArray(m)&&(m=(0,r.uDe)(d,m)[0]),m&&(l||null==f.vendorId||null==f.productId||(l={
          vendorId:f.vendorId,productId:f.productId,identifier:f.identifier,solutionRovider:"huafenda"
        }),await u(m,l??d,f)))return(0,r.yQO)(),void await c(f);
        if(!f.vendorId||!f.productId)return void console.warn("[HFD-init] setDevicesHuafenda 缺少有效 vendorId/productId");
        const g=(0,r.lsv)(n.identifier)||(0,r.lsv)(localStorage.getItem("currentKeyboardIdentifier"))||(0,r.lsv)(l?.identifier)||"";
        if(!n.hidDevice&&!n.forceReconnect&&g&&await async function(e){
          if(!e)return!1;
          try{
            const t=(0,a.getHfdServiceKeyboard)().instance;
            await(t.connect?.());
            const n=await(t.getDeviceInfo?.()),r=void 0!==n?.identifier?String(n.identifier):"";
            return r.length>0&&r===e
          }catch{
            return!1
          }
        }(g)){
          o(g);
          const e=l??d;
          return e&&"object"==typeof e&&await s(e),(0,r.yQO)(),void await c(f)
        }let h=[];
        try{
          const e=await(0,a.getHfdServiceKeyboard)().instance.getAuthorizedDevices();
          e?.length>0?h=e:"hid"in navigator&&(h=await navigator.hid.getDevices());
          const t=(0,r.uDe)(d,h);
          if(0===t.length)return void console.warn("[HFD-init] 未找到华奋达 HID 候选:",f.vendorId,f.productId,g);
          const n=await async function(e,t){
            if(!t||0===e.length)return e[0];
            for(const n of e)try{
              const e=await(0,a.A0)(n),i=void 0!==e?.identifier?(0,r.lsv)(e.identifier):"";
              if(i&&i===t)return n
            }catch{
              continue
            }return e[0]
          }(t,g);
          await u(n,l??d,f)&&((0,r.yQO)(),await c(f))
        }catch(e){
          console.error("获取设备列表失败:",e)
        }
      })(e,t)
    })
  }
}]);
 //# sourceMappingURL=main.sdk-api.15ecf346c129bdcac6ad.js.map