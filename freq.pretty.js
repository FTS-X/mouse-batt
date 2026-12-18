"use strict";
(self.webpackChunk_eweadn_qiankun_main_app=self.webpackChunk_eweadn_qiankun_main_app||[]).push([[9603,9828,9421,994,1407],{
  10994:(e,t,i)=>{
    i.d(t,{
      Ir:()=>H,ZP:()=>j,getFreqDeviceComm:()=>G,gq:()=>Z,openFreqSession:()=>U
    });
    var n=i(46133),a=i(87448),r=i(22559);
    function s(e){
      let t=0,i=64;
      const n=e?.collections;
      if(!Array.isArray(n))return{
        vendorOutputReportId:t,vendorOutputByteLength:i
      };
      for(const e of n){
        const n=e?.outputReports;
        if(Array.isArray(n)&&0!==n.length)for(const e of n){
          const n=Number(e?.reportId),a=e?.items;
          if(!Array.isArray(a))continue;
          let r=0;
          for(const e of a)r+=(Number(e?.reportCount)||1)*(Number(e?.reportSize)||8);
          const s=Math.max(1,Math.ceil(r/8));
          if(s>=8)return t=Number.isFinite(n)?255&n:0,i=s,{
            vendorOutputReportId:t,vendorOutputByteLength:i
          }
        }
      }return{
        vendorOutputReportId:t,vendorOutputByteLength:i
      }
    }var o=i(56987);
    const c=85;
    function l(e){
      const t=255&(e[0]??0),i=255&(e[1]??0);
      return 170===t||240===t?0:170===i||240===i?1:0
    }function u(e,t){
      const i=255&(e[0]??0),n=255&(e[1]??0);
      if((170===i||240===i)&&n===t)return{
        off:0
      };
      if((170===n||240===n)&&(255&(e[2]??0))===t)return{
        off:1
      };
      const a=d(e);
      if(null!=a&&250===t){
        const t=t=>255&(e[a+t]??0);
        if((170===t(0)||240===t(0))&&250===t(1))return{
          off:a
        }
      }return null
    }function d(e){
      const t=Math.min(e.length-11,62);
      for(let i=0;
      i<=t;
      i++){
        const t=255&(e[i]??0),n=255&(e[i+1]??0);
        if((170===t||240===t)&&250===n)return i
      }return null
    }const g={
      id:"a",hidWriteMode:"a",buildGetMouseConfigCommand:function(){
        return[c,14,1,11,48]
      },isGetConfigResponseFrame:function(e){
        const t=l(e),i=255&(e[t]??0),n=255&(e[t+1]??0);
        return(170===i||240===i)&&14===n
      },parseConfigResponse:function(e,t,i){
        const n=l(e);
        return(0,o.Hf)(e,n,9,t,i)
      },buildGetMouseKeysCommand:function(){
        return[c,8,1,11,44,0,0,0]
      },parseMouseKeysResponse:function(e){
        const t=l(e),i=i=>255&(e[i+t]??0),n=i(0),a=i(1);
        if(170!==n&&240!==n||8!==a)return[];
        const r=[];
        for(let e=0;
        e<6;
        e++){
          const t=8+4*e;
          r.push({
            index:e,keyValue:e,keyName:"",lang:"",type:i(t),code1:i(t+1),code2:i(t+2),code3:i(t+3)
          })
        }return r
      },buildBatteryPollCommand:function(){
        return[c,48,1,11,46,1,1,1,0,0]
      },buildVersionInfoCommand:function(){
        return[c,3]
      },buildDongleVersionCommand:function(){
        return[c,4]
      },encodeSetMouseConfigPayload:function(e){
        const t=new Array(64).fill(0);
        t[0]=c,t[1]=15,t[2]=174,t[3]=10,t[4]=47,t[5]=1,t[6]=1,t[7]=1,t[8]=0,t[9]=e.light_mode,t[10]=e.report_rate+1,t[11]=e.dpi_count,t[12]=e.dpi_index+1,t[13]=(0,o.YV)(e.dpi1_value),t[14]=(0,o.nj)(e.dpi1_value),t[15]=(0,o.YV)(e.dpi2_value),t[16]=(0,o.nj)(e.dpi2_value),t[17]=(0,o.YV)(e.dpi3_value),t[18]=(0,o.nj)(e.dpi3_value),t[19]=(0,o.YV)(e.dpi4_value),t[20]=(0,o.nj)(e.dpi4_value),t[21]=(0,o.YV)(e.dpi5_value),t[22]=(0,o.nj)(e.dpi5_value),t[23]=(0,o.YV)(e.dpi6_value),t[24]=(0,o.nj)(e.dpi6_value),t[48]=e.scroll_flag,t[49]=e.lod_value,t[50]=e.sensor_flag,t[51]=e.key_respond,t[52]=e.sleep_light,t[53]=e.highspeed_mode;
        const i=15&Number(e.wakeup_flag??0),n=15&Number(e.move_light_flag??0);
        return t[54]=i<<4|n,t
      },buildSetMouseKeysBuffer:function(e){
        const t=new Array(64).fill(0);
        t[0]=c,t[1]=9,t[2]=165,t[3]=34,t[4]=44,t[5]=0,t[6]=0,t[7]=0;
        const i=Math.min(6,Array.isArray(e)?e.length:0);
        for(let n=0;
        n<i;
        n++)t[4*n+0+8]=e[n].type,t[4*n+1+8]=e[n].code1,t[4*n+2+8]=e[n].code2,t[4*n+3+8]=e[n].code3;
        return t
      },buildSetLightModeBuffer:function(e){
        const t=Math.max(0,Math.min(6,Math.trunc(Number(e)||0))),i=new Array(64).fill(0);
        return i[0]=c,i[1]=33,i[2]=1,i[4]=3,i[10]=t,i
      },parseInputReport:function(e){
        const t=new Uint8Array(e.data.buffer),i=Array.from(t),n={

        },a=d(i);
        if(null!=a){
          const e=e=>255&(i[a+e]??0);
          170!==e(0)&&240!==e(0)||250!==e(1)||(16===e(8)?n.statu={
            dpi:e(9)-1,reportRate:e(10)-1
          }:17===e(8)&&(n.mouse_light={
            light:e(9)
          }))
        }const r=u(i,48);
        if(r){
          const e=r.off,t=t=>255&(i[e+t]??0);
          170!==t(0)&&240!==t(0)||48!==t(1)||(n.battery={
            battery:t(8),charge_flag:t(9)
          })
        }const s=u(i,237);
        if(s){
          const e=s.off,t=t=>255&(i[e+t]??0);
          170!==t(0)&&240!==t(0)||237!==t(1)||(n.mouse_status={
            mouse_status:t(8)
          })
        }return n
      },maxMouseKeys:6
    },h=240;
    function f(){
      return new Array(64).fill(0)
    }function m(){
      const e=f();
      return e[0]=h,e[1]=4,e
    }function p(e){
      return 14==(255&(e[0]??0))
    }const v={
      id:"c",hidWriteMode:"c",buildGetMouseConfigCommand:function(){
        const e=f();
        return e[0]=h,e[1]=14,e[2]=165,e[3]=11,e[4]=46,e[5]=1,e[6]=1,e[7]=1,e[8]=0,e[9]=0,e
      },isGetConfigResponseFrame:p,parseConfigResponse:function(e,t,i){
        if(!p(e))return(0,o.qB)();
        const n=t=>255&(e[t]??0);
        return 0===n(13)&&0===n(14)&&0===n(15)||255===n(13)&&255===n(14)&&255===n(15)?{
          ...(0,o.qB)(),dpi5_value:5e3,sensor_flag:53,wakeup_flag:1,move_light_flag:0
        }:{
          light_mode:n(8),report_rate:n(9)-1,dpi_flag:n(10),dpi_count:n(10),dpi_index:n(11)-1>0?n(11)-1:0,dpi1_value:t((0,o.iP)([n(12),n(13)])),dpi2_value:t((0,o.iP)([n(14),n(15)])),dpi3_value:t((0,o.iP)([n(16),n(17)])),dpi4_value:t((0,o.iP)([n(18),n(19)])),dpi5_value:t((0,o.iP)([n(20),n(21)])),dpi6_value:t((0,o.iP)([n(22),n(23)])),scroll_flag:n(47),lod_value:n(48),sensor_flag:n(49),key_respond:n(50),sleep_light:n(51),highspeed_mode:n(52),wakeup_flag:n(53)>>4&15,move_light_flag:15&n(53)
        }
      },buildGetMouseKeysCommand:function(){
        const e=f();
        return e[0]=h,e[1]=8,e[2]=165,e[3]=11,e[4]=44,e
      },parseMouseKeysResponse:function(e){
        if(8!=(255&(e[0]??0)))return[];
        const t=e.slice(7),i=[];
        for(let e=0;
        e<5;
        e++){
          const n=4*e;
          i.push({
            index:e,keyValue:e,keyName:"",lang:"",type:255&(t[n]??0),code1:255&(t[n+1]??0),code2:255&(t[n+2]??0),code3:255&(t[n+3]??0)
          })
        }return i
      },buildBatteryPollCommand:function(){
        const e=f();
        return e[0]=h,e[1]=48,e[2]=165,e[3]=11,e[4]=46,e[5]=1,e[6]=1,e[7]=1,e[8]=0,e[9]=0,e
      },buildVersionInfoCommand:m,buildDongleVersionCommand:m,buildGetTimeSerialCommand:function(){
        const e=f();
        return e[0]=h,e[1]=82,e
      },parseTimeSerialResponse:function(e){
        if(82!=(255&(e[0]??0)))return"";
        if(!(255&(e[8]??0)))return"";
        let t="";
        for(let i=8;
        i<32&&i<e.length;
        i++){
          const n=255&(e[i]??0);
          if(0===n)break;
          n<32||n>126||(t+=String.fromCharCode(n))
        }return t
      },encodeSetMouseConfigPayload:function(e){
        const t=f();
        t[0]=h,t[1]=15,t[2]=174,t[3]=10,t[4]=47,t[5]=1,t[6]=1,t[7]=1,t[8]=0,t[9]=e.light_mode,t[10]=e.report_rate+1,t[11]=e.dpi_count,t[12]=e.dpi_index+1,t[13]=(0,o.YV)(e.dpi1_value),t[14]=(0,o.nj)(e.dpi1_value),t[15]=(0,o.YV)(e.dpi2_value),t[16]=(0,o.nj)(e.dpi2_value),t[17]=(0,o.YV)(e.dpi3_value),t[18]=(0,o.nj)(e.dpi3_value),t[19]=(0,o.YV)(e.dpi4_value),t[20]=(0,o.nj)(e.dpi4_value),t[21]=(0,o.YV)(e.dpi5_value),t[22]=(0,o.nj)(e.dpi5_value),t[23]=(0,o.YV)(e.dpi6_value),t[24]=(0,o.nj)(e.dpi6_value),t[48]=e.scroll_flag,t[49]=e.lod_value,t[50]=e.sensor_flag,t[51]=e.key_respond,t[52]=e.sleep_light,t[53]=e.highspeed_mode;
        const i=15&Number(e.wakeup_flag??0),n=15&Number(e.move_light_flag??0);
        return t[54]=i<<4|n,t
      },buildSetMouseKeysBuffer:function(e){
        const t=f();
        t[0]=h,t[1]=9,t[2]=165,t[3]=34,t[4]=44,t[8]=32,t[9]=1,t[12]=32,t[13]=2,t[16]=32,t[17]=4,t[20]=32,t[21]=8,t[24]=32,t[25]=16,t[28]=33,t[29]=85,t[32]=33,t[33]=56,t[34]=1,t[36]=33,t[37]=56,t[38]=255;
        const i=Math.min(5,Array.isArray(e)?e.length:0);
        for(let n=0;
        n<i;
        n++)t[4*n+0+8]=e[n].type,t[4*n+1+8]=e[n].code1,t[4*n+2+8]=e[n].code2,t[4*n+3+8]=e[n].code3;
        return t
      },buildResetMouseKeysBuffer:function(){
        const e=f();
        return e[0]=h,e[1]=9,e[2]=165,e[3]=34,e[4]=44,e[8]=32,e[9]=1,e[12]=32,e[13]=2,e[16]=32,e[17]=4,e[20]=32,e[21]=8,e[24]=32,e[25]=16,e
      },buildSetLightModeBuffer:function(e){
        return[]
      },parseVersionResponse:function(e){
        return e.filter(e=>!!(255&e)).slice(-5).map(e=>String.fromCharCode(255&e)).join("").replace(/[^\d.]/g,"")||"0.0.0"
      },parseInputReport:function(e){
        const t=new Uint8Array(e.data.buffer),i=Array.from(t),n={

        },a=255&(i[0]??0);
        return 250===a?208!=(255&(i[8]??0))&&(n.statu={
          dpi:(255&(i[8]??0))-1,reportRate:(255&(i[9]??0))-1
        }):48===a?n.battery={
          battery:255&(i[7]??0),charge_flag:255&(i[8]??0)
        }:237===a&&(n.mouse_status={
          mouse_status:255&(i[7]??0)
        }),n
      },buildMacroChunkCommand:function(e,t){
        return[h,13,0,255&e,...t]
      },buildMacroCommitCommand:function(){
        return[h,16,165,34,0,0,0,5]
      },maxMouseKeys:5
    };
    var y=i(19264),_=i(68174);
    const D=e=>[255&e,e>>8];
    function b(e){
      return"c"===e?v:g
    }const S={

    },I={

    },C=e=>{
      const t=e._address||self.crypto&&self.crypto.randomUUID&&self.crypto.randomUUID()||`path:${Math.random()}`;
      e._address=t;
      const i={
        _device:e,interface:1,vendorId:e.vendorId??-1,productId:e.productId??-1,address:t,productName:(n=e.productName,(n?.includes("USB DONGLE")?"USB DONGLE":n)??e.productName??"Unknown")
      };
      var n;
      return w.hid_cache[t]=i
    },w={
      hid_cache:{

      }
    };
    class x{
      constructor(e){
        var t;
        if(this.interface=-1,this.vendorId=-1,this.productId=-1,this.productName="",this.address="",this.openPromise=Promise.resolve(),this.vendorOutputReportId=0,this.vendorOutputByteLength=64,this.freqHidWriteMode="a",this.readP=(t=e=>this.read(e),()=>Promise.race([new Promise((e,i)=>{
          t((t,n)=>{
            t?i(t):e(n)
          })
        }),new Promise((e,t)=>{
          setTimeout(()=>{
            e([])
          },500)
        })])),this._hidDevice=w.hid_cache[e],this._hidDevice){
          this.vendorId=this._hidDevice.vendorId,this.productId=this._hidDevice.productId,this.address=this._hidDevice.address,this.interface=this._hidDevice.interface,this.productName=this._hidDevice.productName;
          const e=s(this._hidDevice._device);
          this.vendorOutputReportId=e.vendorOutputReportId,this.vendorOutputByteLength=e.vendorOutputByteLength,S[this.address]=S[this.address]||[],I[this.address]=I[this.address]||[],this._hidDevice._device.opened||(this.openPromise=this.doOpenInternal())
        }
      }async doOpenInternal(){
        if(this._hidDevice&&!this._hidDevice._device.opened&&await(0,y.ah)(this._hidDevice._device)){
          this.setupListeners();
          try{
            const e=s(this._hidDevice._device);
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
          0!==I[this.address].length?I[this.address].shift()(t):S[this.address].push({
            currTime:Date.now(),message:t
          })
        })
      }read(e){
        I[this.address]=[],this.fastForwardGlobalBuffer(Date.now()),S[this.address].length>0?e(void 0,S[this.address].shift()?.message):I[this.address].push(t=>e(void 0,t))
      }flushReceiveBuffers(){
        S[this.address]=[],I[this.address]=[]
      }fastForwardGlobalBuffer(e){
        let t=S[this.address].length;
        for(;
        t&&(t--,S[this.address][0].currTime<e);
        )S[this.address].shift()
      }async hid_write(e){
        await this.openPromise;
        const t=new Uint8Array(e.slice(1));
        await(this._hidDevice?._device.sendReport(e[0],t))
      }async hid_send_feature_report(e,t){
        await this.openPromise;
        const i=new Uint8Array(t.slice(1));
        return await(this._hidDevice?._device.sendFeatureReport(e,i)),await(this._hidDevice?._device.receiveFeatureReport(e))
      }async hid_get_feature_report(e,t){
        return await this.openPromise,await(this._hidDevice?._device.receiveFeatureReport(e))
      }
    }const M={

    },P={

    },F=e=>new x(e);
    class T{
      constructor(e){
        if(this.test=!1,this.address=e,"demo"==e)this.test=!0,M[e]={
          hid:new x(e)
        };
        else if(!M[e]){
          const t=F(e);
          M[e]={
            hid:t
          }
        }
      }getVendorIdId(){
        return this.getHID().vendorId
      }getProductId(){
        return this.getHID().productId
      }refresh(e){
        this.address=e,M[e]={
          hid:F(e)
        }
      }get commandQueueWrapper(){
        return P[this.address]||(P[this.address]={
          isFlushing:!1,commandQueue:[]
        }),P[this.address]
      }async timeout(e){
        return new Promise((t,i)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:i,args:()=>new Promise(i=>setTimeout(()=>{
              i(),t(void 0)
            },e))
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async sendDeviceData(e=[]){
        return new Promise((t,i)=>{
          this.commandQueueWrapper.commandQueue.push({
            res:t,rej:i,args:["get",e]
          }),this.commandQueueWrapper.isFlushing||this.flushQueue()
        })
      }async flushQueue(){
        if(!0!==this.commandQueueWrapper.isFlushing){
          for(this.commandQueueWrapper.isFlushing=!0;
          0!==this.commandQueueWrapper.commandQueue.length;
          ){
            const{
              res:e,rej:t,args:i
            }=this.commandQueueWrapper.commandQueue.shift();
            if("function"==typeof i)await i(),e();
            else try{
              const t=i[1];
              e(await this.webhid_write_command(t))
            }catch(e){
              t(e)
            }
          }this.commandQueueWrapper.isFlushing=!1
        }
      }getHID(){
        return M[this.address].hid
      }async webhid_read_command(){
        return this.getHID().readP()
      }async webhid_write_command(e=[]){
        const t=this.getHID(),i=(n=t.freqHidWriteMode??"a",a=e,r=t.vendorOutputReportId??0,s=t.vendorOutputByteLength??64,"c"===n?function(e){
          const t=new Array(64).fill(0),i=Math.min(e.length,64);
          for(let n=0;
          n<i;
          n++)t[n]=255&e[n];
          return t
        }(a):function(e,t,i){
          const n=(a=e).length>0&&!(255&a[0])?a.slice(1):[...a];
          var a;
          const r=new Array(1+i).fill(0);
          r[0]=255&t;
          const s=Math.min(n.length,i);
          for(let e=0;
          e<s;
          e++)r[e+1]=255&n[e];
          return r
        }(a,r,s));
        var n,a,r,s;
        try{
          await t.hid_write(i)
        }catch{

        }return Array.from(await this.webhid_read_command())
      }
    }function R(e){
      const t={
        ControlLeft:224,ShiftLeft:225,AltLeft:226,MetaLeft:227,OSLeft:227,ControlRight:228,ShiftRight:229,AltRight:230,MetaRight:231,OSRight:231
      };
      if(void 0!==t[e])return t[e];
      const i=(0,r.WE)(e);
      return i&&1===i.type?i.value:0
    }class B{
      constructor(e,t){
        this.vendorId=0,this.productId=0,this.productName="Test Mouse",this.onListeners=[],this.mode="usb",this.lastMouseConfigInfo=null,this.lastWrittenDpiIndex=null,this.lastConfigWriteAt=0,this.api=e;
        const i=this.api.getHID();
        this.vendorId=i.vendorId,this.productId=i.productId,this.productName=i.productName,this.freqLinkScheme=t?.freqLinkHint??"a",this.applyHidWriteModeForScheme(this.freqLinkScheme),this.addListeners()
      }getCommScheme(){
        return b(this.freqLinkScheme)
      }applyHidWriteModeForScheme(e){
        const t=b(e);
        this.api.getHID().setFreqHidWriteMode(t.hidWriteMode)
      }async ensureFreqLinkScheme(){
        return this.applyHidWriteModeForScheme(this.freqLinkScheme),this.freqLinkScheme
      }addListeners(){
        this.api.getHID().addListeners(e=>{
          const t="c"===this.freqLinkScheme?v.parseInputReport(e):g.parseInputReport(e),i=(e,t)=>{
            const i=this.onListeners.find(t=>t.name===e);
            i&&i.fb(t)
          };
          t.statu&&i("statu",t.statu),"mouse_light"in t&&t.mouse_light&&i("mouse_light",t.mouse_light),t.battery&&i("battery",t.battery),t.mouse_status&&i("mouse_status",t.mouse_status);
          const n=new Uint8Array(e.data.buffer);
          if(19==n[0]&&226==n[1]){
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
        let i="";
        return t[32]>=48&&t[32]<=57?(i+=String.fromCharCode(t[32]),i+="."):i+="0.",t[34]>=48&&t[34]<=57?(i+=String.fromCharCode(t[34]),i+="."):i+="0.",t[36]>=48&&t[36]<=57?i+=String.fromCharCode(t[36]):i+="0",{
          version:i
        }
      }async getMouseInfo(){
        if(await this.ensureFreqLinkScheme(),"c"!==this.freqLinkScheme)return"";
        const e=await this.api.sendDeviceData(v.buildGetTimeSerialCommand());
        return v.parseTimeSerialResponse(e)
      }async probeTimeSerialForLinkScheme(){
        const e=this.api.getHID(),t=e.freqHidWriteMode??"a";
        try{
          e.setFreqHidWriteMode("c");
          const t=await this.api.sendDeviceData(v.buildGetTimeSerialCommand()),i=v.parseTimeSerialResponse(t);
          return{
            productInfo:i,schemeHint:i?"c":"a"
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
        let i="";
        if("c"===this.freqLinkScheme){
          const i="parseVersionResponse"in e?e.parseVersionResponse:null;
          return{
            version:i?i(t):"0.0.0"
          }
        }return t[23]>=48&&t[23]<=57?(i+=String.fromCharCode(t[23]),i+="."):i+="0.",t[24]>=48&&t[24]<=57?(i+=String.fromCharCode(t[24]),i+="."):i+="0.",t[25]>=48&&t[25]<=57?i+=String.fromCharCode(t[25]):i+="0",{
          version:i
        }
      }async getBatteryInfo(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme().buildBatteryPollCommand(),t=()=>new Promise(t=>{
          let i=!1;
          const n=e=>{
            i||(i=!0,clearTimeout(r),this.onListeners=this.onListeners.filter(e=>"battery"!==e.name),t(e))
          },a={
            name:"battery",fb:e=>{
              const t=e,i=Number(t?.battery);
              Number.isFinite(i)?n({
                battery_value:Math.max(0,Math.min(100,Math.trunc(i))),charge_flag:Number(t?.charge_flag)?1:0
              }):n(null)
            }
          },r=setTimeout(()=>n(null),800);
          this.onListeners.push(a),this.api.sendDeviceData(e).catch(()=>n(null))
        });
        for(let e=0;
        e<3;
        e++){
          const i=await t();
          if(i)return i;
          e<2&&await new Promise(e=>setTimeout(e,200))
        }return null
      }async getMouseKeys(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme(),t=await this.api.sendDeviceData(e.buildGetMouseKeysCommand());
        return e.parseMouseKeysResponse(t)
      }validateDpiValue(e){
        const t=(0,_.SY)();
        return isNaN(e)||e<50?50:e>t?t:e
      }async getMouseConfigInfo(){
        const e=await this.ensureFreqLinkScheme(),t=this.getCommScheme(),i=t.buildGetMouseConfigCommand();
        let n=[],a=!1;
        for(let e=0;
        e<2;
        e++)if(n=await this.api.sendDeviceData(i),t.isGetConfigResponseFrame(n)){
          a=!0;
          break
        }if(!a){
          if(this.lastMouseConfigInfo)return this.lastMouseConfigInfo;
          throw new Error(`读取配置失败：未收到方案 ${e.toUpperCase()} 配置应答`)
        }const r=this.lastMouseConfigInfo?.dpi_count;
        let s=t.parseConfigResponse(n,e=>this.validateDpiValue(e),r);
        return null!=this.lastWrittenDpiIndex&&Date.now()-this.lastConfigWriteAt<1500&&(s.dpi_index!==this.lastWrittenDpiIndex?s={
          ...s,dpi_index:this.lastWrittenDpiIndex
        }:this.lastWrittenDpiIndex=null),this.lastMouseConfigInfo=s,s
      }async setMouseKeys(e){
        await this.ensureFreqLinkScheme();
        const t=this.getCommScheme().buildSetMouseKeysBuffer(e);
        await this.api.sendDeviceData(t)
      }async resetAllMouseKeys(){
        await this.ensureFreqLinkScheme();
        const e=this.getCommScheme();
        if("c"===this.freqLinkScheme&&"buildResetMouseKeysBuffer"in e&&"function"==typeof e.buildResetMouseKeysBuffer)return void await this.api.sendDeviceData(e.buildResetMouseKeysBuffer());
        const t=e.maxMouseKeys,i=[{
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
        await this.setMouseKeys(i)
      }async setMouseConfigData(e){
        await this.ensureFreqLinkScheme();
        const t=this.getCommScheme().encodeSetMouseConfigPayload(e);
        await this.api.sendDeviceData(t),this.lastMouseConfigInfo={
          ...e
        };
        const i=Math.max(0,Math.min(7,Math.max(1,Math.min(8,Number(e.dpi_count)||6))-1));
        this.lastWrittenDpiIndex=Math.max(0,Math.min(i,Number(e.dpi_index)||0)),this.lastConfigWriteAt=Date.now()
      }async setLightMode(e){
        await this.ensureFreqLinkScheme();
        const t=Math.max(0,Math.min(6,Math.trunc(Number(e)||0))),i=this.getCommScheme().buildSetLightModeBuffer(t);
        i.length?(await this.api.sendDeviceData(i),this.lastMouseConfigInfo&&(this.lastMouseConfigInfo={
          ...this.lastMouseConfigInfo,light_mode:t
        })):this.lastMouseConfigInfo&&(this.lastMouseConfigInfo={
          ...this.lastMouseConfigInfo,light_mode:t
        })
      }async setMacro(e,t=0){
        await this.ensureFreqLinkScheme();
        const i=new Array(64).fill(0);
        let n=0;
        const a=[];
        e.map((e,t)=>{
          const r=[];
          for(let t=0;
          t<e.actions.length;
          t++){
            const i=e.actions[t];
            if("1"==i.type){
              const e=R(i.webCode||"");
              r.push({
                code:e,action:i.action,delay:i.delay||0
              })
            }if("3"==i.type){
              let e=1;
              "0"==i.webCode?e=1:"1"==i.webCode?e=4:"2"==i.webCode?e=2:"3"==i.webCode?e=8:"4"==i.webCode&&(e=16),r.push({
                code:e,action:i.action,delay:i.delay||0
              })
            }if("2"==i.type){
              const e=r.length-1;
              e>=0&&(r[e]={
                ...r[e],delay:r[e].delay+(i?.delay||10)
              })
            }
          }if(a.push({
            type:e.type,list:r
          }),r.length){
            const e=D(n+68);
            i[2*t]=e[0],i[2*t+1]=e[1],n+=4*r.length
          }
        });
        const r=[2,0,130,0],s=D(n+68);
        a.forEach((e,t)=>{
          e.list.length||(i[2*t]=s[0],i[2*t+1]=s[1])
        });
        const o=new Array(n+r.length).fill(0);
        let c=0;
        a.map(e=>{
          e.list.map((t,i)=>{
            const n=D(t.delay||2),a=i==e.list.length-1?1:0,r="keydown"==t.action||"mousedown"==t.action?1:0,s=(t.code>=224?1:"mousedown"==t.action||"mouseup"==t.action?3:2)|r<<6|a<<7;
            o[c]=n[0],o[c+1]=n[1],o[c+2]=s,o[c+3]=t.code>=224?1<<(15&t.code):t.code,c+=4
          })
        });
        for(let e=0;
        e<r.length;
        e++)o[c+e]=r[e];
        const l=function(e){
          const t=[];
          for(let i=0;
          i<e.length;
          i+=56)t.push(e.slice(i,i+56));
          return t
        }([...i,0,0,128,0,...o]);
        for(let e=0;
        e<l.length;
        e++){
          const i=D(2048*t+56*e),n=[l[e].length,i[0],i[1],0,...l[e]],a=255&n.reduce((e,t)=>e+t);
          "c"===this.freqLinkScheme&&"buildMacroChunkCommand"in this.getCommScheme()?await this.api.sendDeviceData(v.buildMacroChunkCommand(a,n)):await this.api.sendDeviceData([85,13,0,a,...n])
        }"c"===this.freqLinkScheme?await this.api.sendDeviceData(v.buildMacroCommitCommand()):await this.api.sendDeviceData([85,16,165,34,0,0,0,5])
      }
    }var A=i(51901),N=i(53317),L=i(25802),E=i(40548);
    const K=new Map;
    let k=null;
    const O=new WeakMap;
    function V(){
      if("undefined"==typeof window)return null;
      try{
        return localStorage.getItem("mouseCurrentStableId")
      }catch{
        return null
      }
    }function G(e){
      if(e)return K.get(e)??null;
      const t=V();
      if(t){
        const e=K.get(t)??null;
        if(e)return k=t,e
      }if(k){
        const e=K.get(k)??null;
        if(e)return e
      }return null
    }function H(e){
      if(e)return K.delete(e),void(k===e&&(k=null));
      K.clear(),k=null
    }function q(e,t){
      return"a"===t||"c"===t?t:(0,L.N)({
        productName:e.productName,vendorId:e.vendorId,productId:e.productId
      })
    }async function U(e,t,i){
      const r=K.get(t);
      if(r)return k=t,(0,a.clearStateCache)(),await r.api.getHID().open(),r;
      const s=function(e,t){
        const i=function(e){
          return C(e)
        }(e),n=new T(i.address);
        return new B(n,{
          freqLinkHint:q(e,t?.freqLinkHint)
        })
      }(e,{
        freqLinkHint:i?.freqLinkHint
      });
      return K.set(t,s),k=t,function(e,t){
        e.onListeners.push({
          name:"statu",fb:i=>{
            const a=V();
            if(null!=a&&a!==t)return;
            const r=i;
            "number"==typeof r?.dpi&&Number.isFinite(r.dpi)&&(0,n.PO)({
              dpi:r.dpi,reportRate:"number"==typeof r.reportRate&&Number.isFinite(r.reportRate)?r.reportRate:0
            }),J(e,i)
          }
        })
      }(s,t),(0,a.clearStateCache)(),await s.api.getHID().open(),s
    }function W(e,t){
      const i=e.mouseCfg||{

      },n=Number(i.maxDpiStage)||6,a="a"===i.freqLinkScheme||"c"===i.freqLinkScheme?(0,_.D$)()?(0,_.d0)():Math.max(6,n):n,r=Math.max(0,a-1),s=Math.max(0,Math.min(r,Math.floor(t.dpi))),o=[125,250,500,1e3];
      let c=Number(i.reportRate)||1e3;
      return"number"==typeof t.reportRate&&Number.isFinite(t.reportRate)&&(c=o[Math.max(0,Math.min(3,Math.floor(t.reportRate)))]??c),{
        ...e,mouseCfg:{
          ...i,currentDpi:s,reportRate:c
        }
      }
    }async function $(e,t){
      const i=t;
      if("number"!=typeof i?.dpi||!Number.isFinite(i.dpi))return;
      const r={
        dpi:i.dpi,reportRate:i.reportRate
      },s=e=>{
        (0,n.syncMouseDeviceInfoToSubApp)(e),(0,a.markWrite)(),(0,a.clearStateCache)()
      };
      try{
        const e=(0,n.fQ)(),t=e?.mouseCfg?.dpis,i=Array.isArray(t)&&t.length>0;
        if(e?.mouseCfg&&(i||(0,a.AM)()))return void s(W(e,r))
      }catch{

      }try{
        const t=await Q(e);
        if((0,a.AM)()){
          const e=(0,n.fQ)();
          if(e?.mouseCfg)return void s(W(e,r))
        }s(W(t,r))
      }catch(e){
        console.warn("[freq] DPI/回报率状态通知同步失败",e)
      }
    }function J(e,t){
      const i=O.get(e)??{
        running:!1,pending:null
      };
      i.pending=t,i.running?O.set(e,i):(i.running=!0,O.set(e,i),(async()=>{
        try{
          for(;
          null!=i.pending;
          ){
            const t=i.pending;
            i.pending=null,await $(e,t)
          }
        }finally{
          i.running=!1,null!=i.pending&&J(e,i.pending)
        }
      })())
    }async function Q(e){
      const t=await e.getMouseConfigInfo(),i=(await e.getMouseKeys()??[]).map(e=>({
        value:(0,A.Q2)(e)
      })),n=(0,_.m)(t.dpi_count||6),a=Math.max(0,Math.min(n-1,t.dpi_index??0)),r=[t.dpi1_value,t.dpi2_value,t.dpi3_value,t.dpi4_value,t.dpi5_value,t.dpi6_value].slice(0,n).map((e,t)=>({
        value:e,xValue:e,yValue:e,color:(0,N.Gj)(t)
      })),s=[125,250,500,1e3][t.report_rate??3]??1e3,c=!!(1&t.sensor_flag),l=Number(t.sleep_light),u=Number.isFinite(l)?Math.max(0,Math.min(100,l)):10;
      let d="";
      try{
        const t=e;
        d="function"==typeof t.getConnectMode?await t.getConnectMode():""
      }catch{
        d=""
      }const g=String(d||"").toLowerCase(),h="wired"===g||g.includes("wired")||g.includes("有线连接"),f=h?s>=8e3?3:2:s>=8e3?5:s>=4e3?1:s>=2e3?4:0;
      let m,p;
      if("c"!==e.freqLinkScheme)try{
        const t=await e.getBatteryInfo();
        if(t){
          const e=Number(t.battery_value);
          Number.isFinite(e)&&(m=e,p=Boolean(t.charge_flag))
        }
      }catch{

      }const v=(0,E.NzF)().mouse.find(t=>t.vendorId===e.vendorId&&t.productId===e.productId),y=!0===v?.reportRateSwitchable;
      return{
        uuid:`${e.vendorId}-${e.productId}-${e.productName}`,deviceOpen:!0,connectState:2,online:!0,profile:0,productName:e.productName,workMode:h?"0":"2",type:f,isWired:h,version:{
          device:(await e.getVersionInfo()).version,dongle:(await e.getDongleVersion()).version
        },...null!=m?{
          battery:{
            level:Math.max(0,Math.min(100,m)),charging:!!p
          },power:{
            level:Math.max(0,Math.min(100,m)),charging:!!p
          }
        }:{

        },mouseCfg:{
          freqLinkScheme:e.freqLinkScheme,keys:i,keysCount:i.length||6,maxDpiStage:n,currentDpi:a,dpis:r,reportRate:s,maxReportRateHz:1e3,reportRateSwitchable:y,sleepTime:u,freqSleepLight:u,freqScrollFlag:t.scroll_flag??0,...(0,N.yT)()?{
            freqWakeupFlag:(0,o.sc)(t.wakeup_flag??0)
          }:{

          },...(0,N.I3)()?{
            freqMoveLightFlag:(0,o.Sv)(t.move_light_flag??0)
          }:{

          },freqLightMode:255&Number(t.light_mode),sensor:{
            lod:t.lod_value??1,sensorMode:t.sensor_flag??0,motionSync:0,angle:c,ripple:0,angleTune:0
          },lightEffect:{
            mode:255&Number(t.light_mode),brightness:0,speed:0,color:"rgb(0,0,0)",state:!1,movingOffState:!1
          }
        },info:{
          cid:0,mid:0,type:f
        }
      }
    }async function Z(e){
      for(let t=0;
      t<6;
      t++){
        const i=G(e);
        if(i)try{
          await i.api.getHID().open()
        }catch{

        }const n=G(e);
        if(n)try{
          const e=await Q(n);
          if("number"==typeof e?.type&&Number.isFinite(e.type))return e
        }catch{

        }t<5&&await new Promise(e=>setTimeout(e,t<2?200:350))
      }return null
    }const j={
      getDevices:async()=>{
        const e=Array.from(K.keys());
        return e.length?{
          ...(0,n.mI)("获取设备成功"),data:[...e.map(e=>({
            stableId:e
          }))]
        }:{
          ...(0,n.bK)("未连接富芮坤设备"),data:[]
        }
      },init:async e=>{
        try{
          return await n.HW.init("freq"),{
            ...(0,n.mI)("初始化成功"),data:null
          }
        }catch{
          return{
            ...(0,n.bK)("初始化失败"),data:null
          }
        }
      },getDevicesInfo:async()=>{
        const e=G();
        if(!e)return{
          ...(0,n.bK)("未连接富芮坤设备"),data:null
        };
        try{
          const t=await Q(e);
          return{
            ...(0,n.mI)("获取设备信息成功"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取设备信息失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },getReportRate:async()=>{
        const e=G();
        if(!e)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        try{
          const t=[125,250,500,1e3][(await e.getMouseConfigInfo()).report_rate??3];
          return{
            ...(0,n.mI)("ok"),data:t
          }
        }catch{
          return{
            ...(0,n.bK)("获取回报率失败"),data:null
          }
        }
      },setReportRate:async e=>{
        const t=G();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number(e?.value);
        if(!Number.isFinite(i))return{
          ...(0,n.bK)("缺少有效回报率(Hz)"),data:null
        };
        const a=[125,250,500,1e3];
        let r=3,s=1/0;
        for(let e=0;
        e<a.length;
        e++){
          const t=Math.abs(a[e]-i);
          t<s&&(s=t,r=e)
        }try{
          const e=await t.getMouseConfigInfo();
          return e.report_rate=r,await t.setMouseConfigData(e),{
            ...(0,n.mI)("设置回报率成功"),data:a[r]
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置回报率失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },getState:async(e,t)=>{
        const i=t?.mouseCfg||{

        };
        return{
          code:200,message:"success",data:{
            ...t,profile:0,mouseCfg:{
              ...i,keys:e,keysCount:e.length||Number(i.keysCount)||(Array.isArray(i.keys)?i.keys.length:0)
            }
          }
        }
      },closeDevice:async()=>{
        try{
          H(localStorage.getItem("mouseCurrentStableId")??void 0)
        }catch{
          H()
        }return{
          ...(0,n.mI)("已关闭"),data:null
        }
      }
    }
  },61793:(e,t,i)=>{
    i.r(t),i.d(t,{
      FREQ_BOARD_BLOB_SIZE:()=>h,FREQ_BOARD_MAGIC_A:()=>u,FREQ_BOARD_MAGIC_B:()=>d,FREQ_BOARD_SNAPSHOT_FORMAT:()=>f,FREQ_BOARD_VERSION:()=>g,FREQ_MAX_CLOUD_CONFIGS:()=>p,FREQ_MAX_CUSTOM_CONFIGS:()=>m,freqApplyBoardBlob:()=>O,freqGetBoardBlob:()=>E,isFreqBoardSnapshot:()=>N,readFullBoardSnapshot:()=>K,resolveFreqBoardPayload:()=>L,writeFullBoardSnapshot:()=>k
    });
    var n=i(87448),a=i(10994),r=i(14826),s=i(53317),o=i(56987),c=i(94777),l=i(26509);
    const u=70,d=82,g=1,h=256,f="freq-board-v1",m=20,p=20,v=0,y=2,_=3,D=4,b=28,S=29,I=30,C=32,w=44,x=45,M=46,P=47,F=48,T=49,R=50,B=51;
    function A(e){
      return"c"===e?.freqLinkScheme?5:6
    }function N(e){
      return"object"==typeof e&&null!==e&&e.format===f&&Array.isArray(e.blob)&&e.blob.length>0
    }function L(e,t="a"){
      return N(e)?e:(i=e,!Array.isArray(i)||i.length<B+1||i[v]!==u||i[v+1]!==d?null:{
        format:f,linkScheme:t,blob:[...e],macros:[],dpiColors:(0,s.gr)()
      });
      var i
    }async function E(){
      return(await K()).blob
    }async function K(){
      const e=(0,a.getFreqDeviceComm)();
      if(!e)throw new Error("未连接设备");
      await e.ensureFreqLinkScheme();
      const t=e.freqLinkScheme,i=A(e),n=await e.getMouseKeys(),r=function(e,t,i){
        const n=new Array(h).fill(0);
        n[v]=u,n[v+1]=d,n[y]=g,n[_]=i;
        let a=D;
        for(let t=0;
        t<i;
        t++){
          const i=e[t];
          n[a++]=255&Number(i?.type??0),n[a++]=255&Number(i?.code1??0),n[a++]=255&Number(i?.code2??0),n[a++]=255&Number(i?.code3??0)
        }return function(e,t){
          t[b]=255&Number(e.report_rate),t[S]=255&Number(e.dpi_index),t[I]=255&Number(e.dpi_count);
          const i=[e.dpi1_value,e.dpi2_value,e.dpi3_value,e.dpi4_value,e.dpi5_value,e.dpi6_value];
          let n=C;
          for(const e of i){
            const i=Math.max(0,Math.min(65535,Number(e)||0));
            t[n++]=255&i,t[n++]=i>>8&255
          }t[w]=255&Number(e.scroll_flag),t[x]=255&Number(e.lod_value),t[M]=255&Number(e.sensor_flag),t[P]=Math.max(0,Math.min(100,Number(e.sleep_light)||0)),t[F]=(0,o.sc)(e.wakeup_flag??0)<<4|15&Number(e.move_light_flag??0),t[T]=255&Number(e.highspeed_mode),t[R]=255&Number(e.light_mode),t[B]=255&Number(e.key_respond)
        }(t,n),n
      }((0,c.KX)(n,e),await e.getMouseConfigInfo(),i),m=(p=await(0,l.rK)(),Array.isArray(p)?p.map((e,t)=>{
        const i=e;
        return{
          name:"string"==typeof i?.name?i.name:`M${t}`,macroMode:Number(i?.macroMode??1)||1,actions:Array.isArray(i?.actions)?[...i.actions]:[]
        }
      }):[]);
      var p;
      return{
        format:f,linkScheme:t,blob:r,macros:m,dpiColors:(0,s.gr)()
      }
    }async function k(e){
      const t=(0,a.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      if(await t.ensureFreqLinkScheme(),e.linkScheme&&e.linkScheme!==t.freqLinkScheme)throw new Error(`板载方案不匹配：快照为 ${e.linkScheme.toUpperCase()}，当前设备为 ${t.freqLinkScheme.toUpperCase()}`);
      const i=e.blob instanceof Uint8Array?Array.from(e.blob):[...e.blob];
      if(i.length<B+1)throw new Error("板载数据长度不足");
      if(i[v]!==u||i[v+1]!==d)throw new Error("非富芮坤板载数据");
      if(i[y]!==g)throw new Error(`不支持的板载版本: ${i[y]}`);
      await async function(e,t){
        const i=Math.max(1,Math.min(6,255&e[_])),n=(0,c.KX)(await t.getMouseKeys(),t);
        for(let t=0;
        t<i;
        t++){
          const i=D+4*t;
          n[t]={
            ...n[t],type:255&e[i],code1:255&e[i+1],code2:255&e[i+2],code3:255&e[i+3]
          }
        }await t.setMouseKeys(n.slice(0,A(t)));
        const a=await t.getMouseConfigInfo();
        a.report_rate=Math.max(0,Math.min(3,255&e[b])),a.dpi_count=Math.max(1,Math.min(8,255&e[I])),a.dpi_flag=a.dpi_count;
        const s=Math.max(0,a.dpi_count-1);
        a.dpi_index=Math.max(0,Math.min(s,255&e[S]));
        const l=["dpi1_value","dpi2_value","dpi3_value","dpi4_value","dpi5_value","dpi6_value"];
        let u=C;
        for(let i=0;
        i<6;
        i++){
          const n=255&e[u]|(255&e[u+1])<<8;
          u+=2,a[l[i]]=t.validateDpiValue(n)
        }return a.scroll_flag=255&e[w],a.lod_value=255&e[x],a.sensor_flag=255&e[M],a.sleep_light=Math.max(0,Math.min(100,255&e[P])),a.wakeup_flag=(0,o.sc)(e[F]>>4&15),a.move_light_flag=15&e[F],a.highspeed_mode=255&e[T],a.light_mode=255&e[R],a.key_respond=255&e[B],await(0,r.Np)(t,a,{
          stageIndex:a.dpi_index,applyCurrentStage:!0
        }),"a"===t.freqLinkScheme&&"function"==typeof t.setLightMode&&await t.setLightMode(a.light_mode),a
      }(i,t),Array.isArray(e.macros)&&await(0,l.sM)(e.macros),(0,n.clearStateCache)(),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))
    }async function O(e){
      const t=(0,a.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      await t.ensureFreqLinkScheme();
      const i=L(e instanceof Uint8Array?Array.from(e):[...e],t.freqLinkScheme);
      if(!i)throw new Error("板载数据无效");
      await k(i)
    }
  },14826:(e,t,i)=>{
    i.d(t,{
      LG:()=>d,Np:()=>h,ZP:()=>f
    });
    var n=i(46133),a=i(10994),r=i(68174),s=i(53317);
    const o=["dpi1_value","dpi2_value","dpi3_value","dpi4_value","dpi5_value","dpi6_value"];
    function c(e){
      return(0,r.m)(e.dpi_count||6)
    }function l(e,t){
      if((0,r.D$)()){
        const t=(0,r.d0)();
        return e.dpi_count=t,void(e.dpi_flag=t)
      }Number.isFinite(Number(t))&&(e.dpi_count=Math.max(1,Math.min(8,Number(t))),e.dpi_flag=e.dpi_count)
    }function u(e){
      try{
        const t=(0,n.tV)();
        if(!t)return;
        const i=c(e),a=[1,2,3,4,5,6].slice(0,i).map((t,i)=>{
          const n=o[i],a=e[n]??800;
          return{
            value:a,xValue:a,yValue:a,color:(0,s.Gj)(i)
          }
        });
        (0,n.syncMouseDeviceInfoToSubApp)({
          ...t,mouseCfg:{
            ...t.mouseCfg,dpis:a,maxDpiStage:i,currentDpi:Math.max(0,Math.min(i-1,Number(e.dpi_index)||0))
          }
        })
      }catch{

      }
    }function d(e){
      u(e)
    }async function g(e){
      e<=0||await new Promise(t=>setTimeout(t,e))
    }async function h(e,t,i){
      if(!e)return;
      if(await e.setMouseConfigData(t),!i.applyCurrentStage||"c"!==e.freqLinkScheme)return;
      const n=c(t),a=Math.max(0,Math.min(n-1,i.stageIndex));
      if(n<=1)return;
      const r=a>0?a-1:a+1;
      if(r<0||r>=n||r===a)return;
      const s="wireless"===await e.getConnectMode()?120:40;
      await g(s),t.dpi_index=r,await e.setMouseConfigData(t),await g(s),t.dpi_index=a,await e.setMouseConfigData(t)
    }const f={
      getDPI:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        try{
          const t=await e.getMouseConfigInfo(),i=c(t),a=Math.max(0,Math.min(i-1,t.dpi_index??0)),r=[t.dpi1_value,t.dpi2_value,t.dpi3_value,t.dpi4_value,t.dpi5_value,t.dpi6_value].slice(0,i).map(e=>({
            dpi:e,value:e,dpiX:e,dpiY:e
          }));
          return{
            ...(0,n.mI)("ok"),data:{
              currentDpi:a,maxDpiStage:i,maxGear:i,list:r,dpis:r
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getDPI 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setDPI:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        try{
          const i=await t.getMouseConfigInfo(),a=Number(e?.gear),r=e?.dpiValue??e?.value;
          if(!Number.isFinite(a)||a<1)return{
            ...(0,n.bK)("缺少有效 gear"),data:null
          };
          if(!Number.isFinite(Number(r)))return{
            ...(0,n.bK)("缺少 dpiValue"),data:null
          };
          const s=a-1,d=c(i);
          if(s>=d)return{
            ...(0,n.bK)("档位越界"),data:null
          };
          const g=Math.max(0,Math.min(d-1,Number(i.dpi_index)||0)),f=t.validateDpiValue(Number(r));
          i[o[s]]=f,l(i,e?.maxGear);
          const m=!0===e?.applyNow||s===g;
          return m&&(i.dpi_index=Math.max(0,Math.min(c(i)-1,s))),await h(t,i,{
            stageIndex:s,applyCurrentStage:m
          }),u(i),{
            ...(0,n.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setDPI 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setAnotherDPI:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        try{
          const i=await t.getMouseConfigInfo(),a=Number(e?.gear),r=Number(e?.dpiXValue),s=Number.isFinite(Number(e?.dpiYValue))?Number(e?.dpiYValue):r;
          if(!Number.isFinite(a)||a<1)return{
            ...(0,n.bK)("缺少有效 gear"),data:null
          };
          if(!Number.isFinite(r))return{
            ...(0,n.bK)("缺少 dpiXValue"),data:null
          };
          const l=a-1,d=c(i);
          if(l>=d)return{
            ...(0,n.bK)("档位越界"),data:null
          };
          const g=Math.max(0,Math.min(d-1,Number(i.dpi_index)||0)),f=t.validateDpiValue(Math.max(r,s));
          i[o[l]]=f;
          const m=l===g;
          return m&&(i.dpi_index=l),await h(t,i,{
            stageIndex:l,applyCurrentStage:m
          }),u(i),{
            ...(0,n.mI)("设置 DPI 成功"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setAnotherDPI 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setCurrentDpiStage:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const i=await t.getMouseConfigInfo();
          l(i);
          const n=c(i);
          return i.dpi_index=Math.max(0,Math.min(n-1,Number(e.index))),await t.setMouseConfigData(i),u(i),{
            code:200,message:"设置当前 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      },setMaxDpiStage:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          code:204,message:"未连接设备",data:null
        };
        try{
          const i=await t.getMouseConfigInfo();
          return l(i,(0,r.D$)()?(0,r.d0)():Number(e.value)),i.dpi_index>=i.dpi_count&&(i.dpi_index=i.dpi_count-1),await t.setMouseConfigData(i),{
            code:200,message:"设置最大 DPI 档位成功",data:!0
          }
        }catch(e){
          return{
            code:204,message:e instanceof Error?e.message:"设置失败",data:null
          }
        }
      }
    }
  },53317:(e,t,i)=>{
    i.d(t,{
      Gj:()=>u,I3:()=>c,gr:()=>l,yT:()=>o
    });
    var n=i(68174);
    const a=[{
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
    }],r={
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
    function s(e){
      const t=(0,n.II)(e);
      return t&&r[t]?r[t]:a
    }function o(e){
      const t=(0,n.II)(e);
      return"g2sea"===t||"s7plus"===t
    }function c(e){
      const t=(0,n.II)(e);
      return"g2sea"===t||"s7plus"===t
    }function l(e){
      return s(e)
    }function u(e,t){
      const i=s(t);
      return i[e%i.length]
    }
  },25802:(e,t,i)=>{
    i.d(t,{
      N:()=>r
    });
    var n=i(40548);
    function a(e){
      return"c"===e?.freqLinkHint?"c":"a"
    }function r(e){
      const t=String(e.productName??"").trim().toLowerCase(),i=e.vendorId,r=e.productId;
      if(!t||"number"!=typeof i||"number"!=typeof r)return"a";
      const s=(0,n.NzF)().mouse.filter(e=>"freq"===e?.solutionRovider&&e.vendorId===i&&e.productId===r&&String(e.productName??"").trim().toLowerCase()===t);
      if(0===s.length)return"a";
      if(1===s.length)return a(s[0]);
      const o=String(e.deviceId??"").trim().toLowerCase();
      if(o){
        const e=s.find(e=>String(e.deviceId??"").trim().toLowerCase()===o);
        if(e)return a(e)
      }const c=new Set(s.map(e=>a(e)));
      return 1===c.size&&c.has("c")?"c":"a"
    }
  },56987:(e,t,i)=>{
    i.d(t,{
      Hf:()=>u,Sv:()=>c,YV:()=>r,iP:()=>a,nj:()=>s,qB:()=>l,sc:()=>o
    });
    var n=i(68174);
    const a=([e,t])=>t<<8|e,r=e=>255&e,s=e=>e>>8;
    function o(e){
      return 15&Number(e)?1:0
    }function c(e){
      return 15&Number(e)?1:0
    }function l(){
      let e;
      try{
        const t=window,i=t.mouseStoreApi?.getState?.()?.deviceInfo?.mouseCfg?.freqLinkScheme;
        "a"!==i&&"c"!==i||(e=i)
      }catch{

      }const t=(0,n.d0)(void 0,e),i=(0,n.S)(Number.MAX_SAFE_INTEGER,void 0,e),a=e=>i[e]??i[i.length-1]??800;
      return{
        light_mode:0,report_rate:3,dpi_index:Math.min(2,t-1),dpi_flag:t,dpi_count:t,dpi1_value:a(0),dpi2_value:a(1),dpi3_value:a(2),dpi4_value:a(3),dpi5_value:a(4),dpi6_value:a(5),scroll_flag:0,lod_value:1,sensor_flag:0,key_respond:8,sleep_light:10,highspeed_mode:0,wakeup_flag:0,move_light_flag:1
      }
    }function u(e,t,i,n,r){
      const s=i=>255&(e[i+t]??0),c=i;
      if(0===s(c+4)&&0===s(c+5)&&0===s(c+6)||255===s(c+4)&&255===s(c+5)&&255===s(c+6))return l();
      const u=s(c+2),d=s(c+3),g=u>=1&&u<=8?u:Math.max(1,Math.min(8,r??6));
      let h=0;
      d>=1&&d<=g?h=d-1:d>=0&&d<g&&(h=d),h=Math.max(0,Math.min(g-1,h));
      const f=s(c+4),m=s(c+5),p=s(c+6),v=s(c+7),y=s(c+8),_=s(c+9),D=s(c+10),b=s(c+11),S=s(c+12),I=s(c+13),C=s(c+14),w=s(c+15),x=s(c+45),M=x>>4&15,P=15&x;
      return{
        light_mode:s(c),report_rate:s(c+1)-1,dpi_index:h,dpi_flag:g,dpi_count:g,dpi1_value:n(a([f,m])),dpi2_value:n(a([p,v])),dpi3_value:n(a([y,_])),dpi4_value:n(a([D,b])),dpi5_value:n(a([S,I])),dpi6_value:n(a([C,w])),scroll_flag:s(c+39),lod_value:s(c+40),sensor_flag:s(c+41),key_respond:s(c+42),sleep_light:s(c+43),highspeed_mode:s(c+44),wakeup_flag:o(M),move_light_flag:P>8?1:P
      }
    }
  },45179:(e,t,i)=>{
    i.r(t),i.d(t,{
      FREQ_BOARD_BLOB_SIZE:()=>n.FREQ_BOARD_BLOB_SIZE,FREQ_BOARD_MAGIC_A:()=>n.FREQ_BOARD_MAGIC_A,FREQ_BOARD_MAGIC_B:()=>n.FREQ_BOARD_MAGIC_B,FREQ_BOARD_SNAPSHOT_FORMAT:()=>n.FREQ_BOARD_SNAPSHOT_FORMAT,FREQ_BOARD_VERSION:()=>n.FREQ_BOARD_VERSION,FREQ_MAX_CLOUD_CONFIGS:()=>n.FREQ_MAX_CLOUD_CONFIGS,FREQ_MAX_CUSTOM_CONFIGS:()=>n.FREQ_MAX_CUSTOM_CONFIGS,default:()=>_,freqApplyBoardBlob:()=>n.freqApplyBoardBlob,freqGetBoardBlob:()=>n.freqGetBoardBlob,isFreqBoardSnapshot:()=>n.isFreqBoardSnapshot,readFullBoardSnapshot:()=>n.readFullBoardSnapshot,resolveFreqBoardPayload:()=>n.resolveFreqBoardPayload,sdkApi:()=>y,writeFullBoardSnapshot:()=>n.writeFullBoardSnapshot
    });
    var n=i(61793),a=i(10994),r=i(14826),s=i(46133),o=i(53317),c=i(56987);
    function l(e){
      return Promise.resolve({
        code:501,message:`${e} 暂未实现（富芮坤）`,data:null
      })
    }const u={
      getLOD:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        try{
          const t=await e.getMouseConfigInfo();
          return{
            ...(0,s.mI)("ok"),data:t.lod_value??1
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取 LOD 失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setLOD:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Number(e?.value);
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少 value"),data:null
        };
        try{
          const e=await t.getMouseConfigInfo();
          return e.lod_value=Math.max(0,Math.min(255,Math.trunc(i))),await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置 LOD 失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },getAngleSnapping:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        try{
          const t=!!(1&(await e.getMouseConfigInfo()).sensor_flag);
          return{
            ...(0,s.mI)("ok"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"读取直线修正失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setAngleSnapping:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=e?.value,n=!0===i||1===Number(i);
        try{
          const e=await t.getMouseConfigInfo();
          return e.sensor_flag=n?1|e.sensor_flag:-2&e.sensor_flag,await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置直线修正失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setFreqSleepLight:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Math.trunc(Number(e?.value));
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少有效数值"),data:null
        };
        try{
          const e=await t.getMouseConfigInfo();
          return e.sleep_light=Math.max(0,Math.min(100,i)),await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:e.sleep_light
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置休眠参数失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setFreqLightMode:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Math.trunc(Number(e?.value));
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少有效数值"),data:null
        };
        try{
          const e=Math.max(0,Math.min(6,i));
          await t.setLightMode(e);
          const n=await t.getMouseConfigInfo();
          return n.light_mode=e,await t.setMouseConfigData(n),{
            ...(0,s.mI)("success"),data:e
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置灯光模式失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setFreqScrollFlag:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Math.trunc(Number(e?.value));
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少有效数值"),data:null
        };
        try{
          const e=await t.getMouseConfigInfo();
          return e.scroll_flag=0===i?0:1,await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:e.scroll_flag
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置滚轮方向失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setFreqWakeupFlag:async e=>{
        if(!(0,o.yT)())return l("setFreqWakeupFlag");
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Number(e?.value);
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少有效数值"),data:null
        };
        try{
          const e=await t.getMouseConfigInfo();
          return e.wakeup_flag=(0,c.sc)(i),await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:e.wakeup_flag
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置唤醒方式失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },setFreqMoveLightFlag:async e=>{
        if(!(0,o.I3)())return l("setFreqMoveLightFlag");
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        const i=Number(e?.value);
        if(!Number.isFinite(i))return{
          ...(0,s.bK)("缺少有效数值"),data:null
        };
        try{
          const e=await t.getMouseConfigInfo();
          return e.move_light_flag=(0,c.Sv)(i),await t.setMouseConfigData(e),{
            ...(0,s.mI)("success"),data:e.move_light_flag
          }
        }catch(e){
          const t=e instanceof Error?e.message:"设置灯光开启方式失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },getDebounceTime:()=>l("getDebounceTime"),setDebounceTime:e=>l("setDebounceTime"),getMotionSync:()=>l("getMotionSync"),setMotionSync:e=>l("setMotionSync"),getRippleControl:()=>l("getRippleControl"),setRippleControl:e=>l("setRippleControl"),getSensorMode:()=>l("getSensorMode"),setSensorMode:e=>l("setSensorMode"),getAngleTune:()=>l("getAngleTune"),setAngleTune:e=>l("setAngleTune"),setPerformanceState:e=>l("setPerformanceState"),setPerformanceTime:e=>l("setPerformanceTime"),getSensorFPS20k:()=>l("getSensorFPS20k"),setSensorFPS20k:e=>l("setSensorFPS20k")
    };
    var d=i(94777),g=i(26509),h=i(40548),f=i(68174);
    const m=["dpi1_value","dpi2_value","dpi3_value","dpi4_value","dpi5_value","dpi6_value"];
    function p(){
      try{
        return(0,f.SY)()
      }catch{
        return(0,h.Hcn)("3950")
      }
    }const v={
      reset:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        try{
          return await e.resetAllMouseKeys(),await e.setMouseConfigData(function(e){
            const t=p(),i="c"===e.freqLinkScheme?"c":"a",n=(0,f.d0)(void 0,i),a=(0,f.S)(t,void 0,i),r=t=>e.validateDpiValue(a[t]??a[a.length-1]??800);
            return{
              light_mode:0,report_rate:3,dpi_index:Math.min(2,n-1),dpi_flag:n,dpi_count:n,dpi1_value:r(0),dpi2_value:r(1),dpi3_value:r(2),dpi4_value:r(3),dpi5_value:r(4),dpi6_value:r(5),scroll_flag:0,lod_value:1,sensor_flag:0,key_respond:8,sleep_light:10,highspeed_mode:0,wakeup_flag:0,move_light_flag:1
            }
          }(e)),await e.setMacro([],0),{
            ...(0,s.mI)("已恢复出厂设置"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"恢复出厂设置失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },resetMouseKey:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        try{
          await e.resetAllMouseKeys();
          const t=(0,d.JI)(e).map(e=>({
            value:e
          }));
          return(0,s.fQ)()&&(0,s.GM)({
            mouseCfg:{
              keys:t,keysCount:t.length
            }
          }),{
            ...(0,s.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"重置按键失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      },resetDpi:async()=>{
        const e=(0,a.getFreqDeviceComm)();
        if(!e)return{
          ...(0,s.bK)("未连接设备"),data:null
        };
        try{
          const t=(0,f.II)(),i=await e.getMouseConfigInfo(),n=p(),a="c"===e.freqLinkScheme?"c":"a",o=(0,f.d0)(t,a),c=(0,f.S)(n,t,a);
          return i.dpi_count=o,i.dpi_flag=o,i.dpi_index=Math.max(0,Math.min(o-1,Number(i.dpi_index)||0)),m.forEach((t,n)=>{
            const a=c[n]??c[c.length-1]??800;
            i[t]=e.validateDpiValue(a)
          }),await e.setMouseConfigData(i),(0,r.LG)(i),{
            ...(0,s.mI)("DPI 已恢复默认"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"重置 DPI 失败";
          return{
            ...(0,s.bK)(t),data:null
          }
        }
      }
    },y={
      ...a.ZP,...r.ZP,...u,...d.ZP,...g.ZP,...v
    },_=y
  },94777:(e,t,i)=>{
    i.d(t,{
      DF:()=>g,JI:()=>u,KX:()=>d,ZP:()=>h
    });
    var n=i(46133),a=i(79538),r=i(10994),s=i(51901);
    const o=112,c=[{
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
    function l(e){
      return"c"===e?.freqLinkScheme?5:6
    }function u(e){
      return d(void 0,e??(0,r.getFreqDeviceComm)()).map(e=>(0,s.Q2)(e))
    }function d(e,t){
      const i=l(t),n=e?.length?e.slice(0,i):[],a=[];
      for(let e=0;
      e<i;
      e++)a.push({
        ...c[e],...n[e],index:e,keyValue:e
      });
      return a
    }async function g(e){
      const t=(0,r.getFreqDeviceComm)();
      if(!t)return!1;
      const i=d(await t.getMouseKeys(),t);
      let n=!1;
      for(let t=0;
      t<i.length;
      t++){
        if((255&Number(i[t].type))!==o)continue;
        const a=255&Number(i[t].code1),r=e[a]?.actions;
        Array.isArray(r)&&r.length>0||(i[t]={
          ...c[t],index:t,keyValue:t
        },n=!0)
      }return n&&await t.setMouseKeys(i),n
    }const h={
      getKeyConfig:async()=>{
        const e=(0,r.getFreqDeviceComm)();
        if(!e)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        try{
          const t=d(await e.getMouseKeys(),e).map(e=>({
            value:(0,s.Q2)(e)
          }));
          return{
            ...(0,n.mI)("ok"),data:t
          }
        }catch(e){
          const t=e instanceof Error?e.message:"getKeyConfig 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setKeyFunction:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number(e?.index),a=l(t)-1;
        if(!Number.isFinite(i)||i<0||i>a)return{
          ...(0,n.bK)("index 无效"),data:null
        };
        try{
          const a=d(await t.getMouseKeys(),t);
          return a[i]=(0,s.w9)(a[i],e.keyFunction),await t.setMouseKeys(a),{
            ...(0,n.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setKeyFunction 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setMultimedia:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number(e?.index),a=l(t)-1;
        if(!Number.isFinite(i)||i<0||i>a)return{
          ...(0,n.bK)("index 无效"),data:null
        };
        try{
          const a=d(await t.getMouseKeys(),t);
          return a[i]=(0,s.w9)(a[i],{
            type:1005,param:"number"==typeof e.multimedia?e.multimedia:(0,s.fW)(e.multimedia)
          }),await t.setMouseKeys(a),{
            ...(0,n.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMultimedia 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },setShortcutKey:async e=>{
        const t=(0,r.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number(e?.index),s=l(t)-1;
        if(!Number.isFinite(i)||i<0||i>s)return{
          ...(0,n.bK)("index 无效"),data:null
        };
        try{
          const r=Array.isArray(e.shortCut)?e.shortCut:[];
          if(0===r.length)return{
            ...(0,n.bK)("shortCut 无效"),data:null
          };
          const s=r.every(e=>"number"==typeof e?Number.isFinite(e):"string"==typeof e&&""!==e.trim()&&Number.isFinite(Number(e))),o=d(await t.getMouseKeys(),t);
          if(s){
            const e=Number(r[0]),t=Number(r[1]),n=Number(r[2]);
            o[i]={
              ...o[i],type:16,code1:Number.isFinite(e)?e:0,code2:Number.isFinite(t)?t:0,code3:Number.isFinite(n)?n:0
            }
          }else{
            const e=r.map(e=>String(e)),t=e.reduce((e,t)=>"LCtrl"===t?1|e:"LShift"===t?2|e:"LAlt"===t?4|e:"LWin"===t?8|e:e,0),s=e.filter(e=>"LCtrl"!==e&&"LShift"!==e&&"LAlt"!==e&&"LWin"!==e),c=String(s[0]??""),l={
              Delete:"Del",PgUp:"PageUp",PgDn:"PageDn"
            }[c]??c;
            if(!l)return{
              ...(0,n.bK)("快捷键主键缺失"),data:null
            };
            const u=a.Z.textToHID(l);
            if(!u||"number"!=typeof u.value)return{
              ...(0,n.bK)("无法识别快捷键"),data:null
            };
            const d=0!==t,g=d?u.value:0,h=d?0:u.value;
            o[i]={
              ...o[i],type:16,code1:t,code2:g,code3:h
            }
          }return await t.setMouseKeys(o),{
            ...(0,n.mI)("success"),data:!0
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setShortcutKey 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      }
    }
  },51901:(e,t,i)=>{
    i.d(t,{
      xd:()=>_,Q2:()=>p,fW:()=>m,w9:()=>v
    });
    var n=i(46133),a=i(61029);
    const r=32,s=33,o=48,c=16,l=240,u=112;
    function d(e){
      const t=255&e;
      return`0x${({1:256,2:512,4:1024,8:2048,16:4096}[t]??t<<8).toString(16).padStart(4,"0")}`
    }const g=32,h=48,f={
      256:1,512:2,1024:4,2048:8,4096:16
    };
    function m(e){
      if(null==e)return 0;
      if("number"==typeof e&&Number.isFinite(e))return e>>>0;
      const t=String(e).trim();
      if(/^0x/i.test(t))return parseInt(t,16)>>>0;
      const i=parseInt(t,10);
      return Number.isFinite(i)?i>>>0:0
    }function p(e){
      const t=255&Number(e.type),i=255&Number(e.code1),a=255&Number(e.code2),g=255&Number(e.code3);
      return t===n.H2.FireKey?[n.H2.FireKey,i,a]:t===r||32===t?0===i?[n.H2.Disable,"0x0000"]:["0x01",d(i)]:function(e){
        const t=255&e;
        return t===s||t===o
      }(t)?function(e,t,i){
        return["1005",`0x${(255&e|(255&t)<<8|(255&i)<<16).toString(16).padStart(4,"0")}`]
      }(i,a,g):t===l?["0x02",`0x${({1:512,2:768,3:256}[a]??256).toString(16).padStart(4,"0")}`]:t===n.H2.ShortcutKey||t===c||16===t?[n.H2.ShortcutKey,i,a,g]:t===u?[n.H2.Macro,i,a,g]:["freq",t,i,a,g]
    }function v(e,t){
      const i=Number(t.type);
      if(i===n.H2.DPISwitch){
        const i={
          512:1,768:2,256:3
        }[m(t.param)];
        if(null!=i)return{
          ...e,type:l,code1:1,code2:i,code3:0
        }
      }if(1005===i){
        const i=m(t.param),n=255&i,a=i>>8&255,r=i>>16&255,o=56===n?s:h;
        return{
          ...e,type:o,code1:n,code2:a,code3:r
        }
      }if(i===n.H2.ShortcutKey&&Array.isArray(t.param)){
        const i=t.param;
        return{
          ...e,type:c,code1:255&Number(i[0]??0),code2:255&Number(i[1]??0),code3:255&Number(i[2]??0)
        }
      }if(i===n.H2.FireKey){
        if(Array.isArray(t.param)&&t.param.length>=2)return{
          ...e,type:n.H2.FireKey,code1:255&Number(t.param[0]??0),code2:255&Number(t.param[1]??0),code3:255&Number(t.param[2]??0)
        };
        const i=m(t.param);
        return{
          ...e,type:n.H2.FireKey,code1:i>>8&255,code2:255&i,code3:0
        }
      }if(i===n.H2.MouseKey){
        const i=m(t.param),n=f[i];
        if(null!=n)return{
          ...e,type:g,code1:n,code2:0,code3:0
        }
      }if(i===n.H2.Macro&&Array.isArray(t.param)&&t.param.length>=2){
        const i=(0,a.qw)(t.param.length>=3?t.param[2]:t.param[1]);
        return{
          ...e,type:u,code1:255&Number(t.param[0]),code2:0,code3:255&i
        }
      }if(i===n.H2.Disable)return{
        ...e,type:g,code1:0,code2:0,code3:0
      };
      let r=0,o=0,d=0;
      return Array.isArray(t.param)?(r=Number(t.param[0]??0),o=Number(t.param[1]??0),d=Number(t.param[2]??0)):null!=t.param&&"object"!=typeof t.param&&(r=m(t.param)),{
        ...e,type:i,code1:r,code2:o,code3:d
      }
    }const y={
      index:0,keyValue:0,keyName:"",lang:"",type:0,code1:0,code2:0,code3:0
    };
    function _(e){
      return p(v(y,e))
    }
  },26509:(e,t,i)=>{
    i.d(t,{
      ZP:()=>D,rK:()=>y,sM:()=>_
    });
    var n=i(46133),a=i(10994),r=i(61029),s=i(79538),o=i(94777);
    function c(e){
      return Promise.resolve({
        code:501,message:`${e} 暂未实现（富芮坤）`,data:null
      })
    }const l={
      1:"0",2:"2",3:"1",4:"4",5:"3"
    },u={
      224:"ControlLeft",225:"ShiftLeft",226:"AltLeft",227:"MetaLeft",228:"ControlRight",229:"ShiftRight",230:"AltRight",231:"MetaRight"
    };
    function d(e){
      const t=Math.trunc(e);
      if(u[t])return u[t];
      return s.Z.hidUsageToEventCode(t)||void 0
    }function g(e){
      let t=[];
      const i=e?.actions??[];
      for(let e=0;
      e<i.length;
      e++){
        const n=i[e];
        if("mouse"===n.type){
          const i=l[Number(n.value)]??String(Number(n.value)-1);
          t.push({
            id:e,type:"3",action:0===n.status?"mousedown":"mouseup",webCode:i,delay:n.delay??0
          });
          continue
        }const a=d(Number(n.value));
        a&&t.push({
          id:e,type:"1",action:0===n.status?"keydown":"keyup",webCode:a,delay:n.delay??0
        })
      }const n=e,a=(0,r.qw)(n.listType??n.type);
      return 0===a&&(t=function(e,t){
        const i=Math.max(1,Math.min(255,Math.trunc(t)||1));
        if(i<=1||0===e.length)return e;
        const n=[];
        let a=0;
        for(let t=0;
        t<i;
        t++)for(const t of e)n.push({
          ...t,id:a++
        });
        return n
      }(t,(0,r.u8)(n))),{
        name:e?.name??"macro",type:a,actions:t
      }
    }function h(){
      try{
        const e=window,t=e?.mouseStoreApi?.getState?.()?.deviceInfo?.mouseCfg?.macros;
        return Array.isArray(t)?t:[]
      }catch{
        return[]
      }
    }function f(e){
      try{
        const t=window,i=t?.mouseStoreApi,n=i?.getState?.()?.deviceInfo;
        if(!i||!n)return;
        const a=n.mouseCfg||{

        };
        i.getState().setDeviceInfo({
          ...n,mouseCfg:{
            ...a,macros:e
          }
        })
      }catch{

      }
    }function m(e,t){
      const i=[];
      for(let n=0;
      n<t;
      n++){
        const t=e?.[n];
        t&&"object"==typeof t?i.push(t):i.push({
          name:`M${n}`,macroMode:1,actions:[]
        })
      }return i
    }let p=null;
    const v=32;
    async function y(){
      const e=h();
      return e.length>0?m(e,v):m(p?.length?p:[],v)
    }async function _(e){
      const t=(0,a.getFreqDeviceComm)();
      if(!t)throw new Error("未连接设备");
      const i=m(e,v);
      p=i,f(i);
      const n=i.map(e=>g(e));
      await t.setMacro(n,0),await(0,o.DF)(n)
    }const D={
      getMacroList:async()=>{
        try{
          const e=window.mouseStoreApi,t=e?.getState?.()?.deviceInfo?.mouseCfg?.macros;
          return Array.isArray(t)?{
            ...(0,n.mI)("ok"),data:t
          }:{
            ...(0,n.mI)("ok"),data:[]
          }
        }catch{
          return{
            ...(0,n.bK)("getMacroList 失败"),data:null
          }
        }
      },setMacro:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number.isFinite(Number(e?.macroIdx))?Number(e.macroIdx):Number(e?.index);
        if(!Number.isFinite(i)||i<0)return{
          ...(0,n.bK)("macroIdx 无效"),data:null
        };
        try{
          const a=32,r=h(),s=r.length>0?m(r,a):m(p||[],a);
          s[i]=e.macro,p=s,f(s);
          const c=s.map(e=>g(e));
          return await t.setMacro(c,0),await(0,o.DF)(c),{
            ...(0,n.mI)("success"),data:{
              macroIdx:i,provider:"freq"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"setMacro 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },deleteMacro:async e=>{
        const t=(0,a.getFreqDeviceComm)();
        if(!t)return{
          ...(0,n.bK)("未连接设备"),data:null
        };
        const i=Number(e?.index);
        if(!Number.isFinite(i)||i<0)return{
          ...(0,n.bK)("index 无效"),data:null
        };
        try{
          const e=32,a=h(),r=a.length>0?m(a,e):m(p||[],e);
          r[i]={
            name:`M${i}`,macroMode:1,actions:[]
          },p=r,f(r);
          const s=r.map(e=>g(e));
          return await t.setMacro(s,0),await(0,o.DF)(s),{
            ...(0,n.mI)("success"),data:{
              index:i,provider:"freq"
            }
          }
        }catch(e){
          const t=e instanceof Error?e.message:"deleteMacro 失败";
          return{
            ...(0,n.bK)(t),data:null
          }
        }
      },startRecordMacro:()=>c("startRecordMacro"),stopRecordMacro:()=>c("stopRecordMacro")
    }
  },61029:(e,t,i)=>{
    function n(e){
      const t=Number(e);
      return 0===t||2===t||3===t||4===t?t:0
    }function a(e){
      return 0!==n(e.listType??e.type)?1:Math.max(1,Math.min(255,Number(e.cycle??e.macroMode)||1))
    }i.d(t,{
      qw:()=>n,u8:()=>a
    })
  },66221:(e,t,i)=>{
    i.r(t),i.d(t,{
      default:()=>s
    });
    var n=i(46133),a=i(87448),r=i(8099);
    const s=new class{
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
        const t=n.HW.getAllDevices(),i=(0,r.BP)(e,t)??e;
        this.currentDeviceId=i;
        const s=this.getCurrentDevice();
        s&&(this._legacyDeviceInfo=s.getDeviceInfo(),this._legacyDeviceInfo?.deviceOpen&&((0,a.clearStateCache)(),(0,n.syncMouseDeviceInfoToSubApp)(this._legacyDeviceInfo),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))))
      }getCurrentDevice(){
        if(!this.currentDeviceId){
          const e=n.HW.getAllDevices();
          if(0===e.length)return null;
          if("undefined"!=typeof localStorage){
            const t=localStorage.getItem("mouseCurrentStableId");
            if(t){
              const i=(0,r.BP)(t,e);
              if(i)return this.currentDeviceId=i,n.HW.getDeviceInstance(this.currentDeviceId)
            }
          }this.currentDeviceId=e[0]
        }return n.HW.getDeviceInstance(this.currentDeviceId)
      }get deviceInfo(){
        const e=this.getCurrentDevice();
        return e?e.getDeviceInfo():this._legacyDeviceInfo
      }get flashData(){
        const e=this.getCurrentDevice();
        return e?e.flashData:new Uint8Array(8192)
      }async Request_Device(e,t){
        if(await n.HW.init(),!t)return!1;
        const i=await n.HW.connectDevice(t);
        return!!i&&(this.setCurrentDevice(i),!0)
      }async Device_Connect(){
        const e=this.getCurrentDevice();
        return!!e&&await e.connect()
      }async Device_Reconnect(){
        const e=this.getCurrentDevice();
        return!!e&&(await e.close(),await e.connect())
      }async Device_Close(){
        this.currentDeviceId&&(await n.HW.disconnectDevice(this.currentDeviceId),this.currentDeviceId=null,this._legacyDeviceInfo=this._createDefaultDeviceInfo())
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
        const i=this.getCurrentDevice();
        return!!i&&await i.setKeyFunction(e,t)
      }async Set_MS_Multimedia(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setMultimedia(e,t)
      }async Set_MS_ShortcutKey(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setShortcutKey(e,t)
      }async Set_MS_MacroName(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setMacroName(e,t)
      }async Set_MS_MacroContext(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setMacroContext(e,t)
      }async Set_MS_Macro(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setMacro(e,t)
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
        const i=this.getCurrentDevice();
        return!!i&&await i.setDPIValue(e,t)
      }async Set_MS_DPIValue_XYAxis(e,t,i){
        const n=this.getCurrentDevice();
        return!!n&&await n.setDPIValue_XYAxis(e,t,i)
      }async Set_MS_DPIValue_XAxis(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setDPIValue_XAxis(e,t)
      }async Set_MS_DPIValue_YAxis(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setDPIValue_YAxis(e,t)
      }async Set_MS_DPIColor(e,t){
        const i=this.getCurrentDevice();
        return!!i&&await i.setDPIColor(e,t)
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
        const t=this.getCurrentDevice(),i=!!t&&await t.setDeviceProfile(e);
        return i&&"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync")),i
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
        const i=this.getCurrentDevice();
        return!!i&&await i.setButtonTrigger(e,t)
      }async Set_MS_ButtonFastTrigger(e,t,i){
        const n=this.getCurrentDevice();
        return!!n&&await n.setButtonFastTrigger(e,t,i)
      }async Set_MS_ButtonTactileFeedback(e,t,i){
        const n=this.getCurrentDevice();
        return!!n&&await n.setButtonTactileFeedback(e,t,i)
      }async Set_Device_MagneticMicroswitchCal(e,t=0,i=3){
        const n=this.getCurrentDevice();
        return!!n&&(1!==e||n.isInductiveTriggerModule()||await n.ensureHallMagneticTriggerSession(),await n.setMagneticMicroswitchCal(e,t,i))
      }async Write_Mouse_Flash(e){
        const t=this.getCurrentDevice(),i=!!t&&await t.writeMouseFlash(e);
        return i&&"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync")),i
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
  },83374:(e,t,i)=>{
    i.d(t,{
      ZP:()=>r,y0:()=>a
    });
    const n=[3050,3420,3480,3540,3600,3660,3720,3760,3800,3840,3880,3920,3940,3960,3980,4e3,4020,4040,4060,4080,4110];
    function a(e,t){
      let i=0,a=0,r=-1;
      if(e>n[n.length-1])i=100;
      else{
        for(let t=0;
        t<n.length;
        t++)if(e<n[t]){
          r=t;
          break
        }-1!=r&&(0==r?i=0:(a=(n[r]-n[r-1])/5,i=(e-n[r-1])/a+5*(r-1)),0!=i&&15!=i||i++)
      }return i=Math.round(i),i
    }const r=function(){
      let e=!1,t=!1,i=!1,n=0,r=0,s=null,o=null,c=!1,l=!1,u=0,d=[];
      function g(){
        c&&(e?n>u&&n<100&&(n-10>u&&u++,u>=85&&(c=!1,l=!0)):n<u&&u>0&&u--)
      }function h(){
        l&&(u<99&&e&&u++,u>100&&(u=100))
      }return{
        batteryHandleInit:function(i,r){
          if(!i||!Array.isArray(i)||i.length<3)return void console.warn("[BatteryHandle] batteryHandleInit: Invalid addr",i);
          e=r.charging,t=r.voltage>0,n=t?a(r.voltage,r.charging):r.level,d=i;
          const f=d[0].toString(16).padStart(2,"0")+d[1].toString(16).padStart(2,"0")+d[2].toString(16).padStart(2,"0"),m=localStorage.getItem("bat_"+f);
          let p=0,v=0;
          const y=Math.floor((new Date).getTime()/1e3);
          let _=2e3;
          if(m){
            const e=JSON.parse(m);
            p=Number.parseInt(e.level),v=Number.parseInt(e.time),_=y-v
          }u=function(e,t,i){
            let n=0,a=0,r=0;
            return i>1800?n=t:i<60?n=e:(a=.028*i,a=a+e>100?100:a+e,r=.014*i,r=r>e||e-r<0?0:e-r,n=t>a?a:t<r?r:e),n
          }(p,n,_),null==o&&(o=setInterval(h,6e4)),null==s&&(s=setInterval(g,1e4)),u>95&&e?l=!1:c=!0
        },setDisplayLevel:function(s){
          t=s.voltage>0;
          const o=n=t?a(s.voltage,s.charging):s.level;
          if(e=s.charging,u>=85&&o>=95&&e?(c&&(c=!1),0==l&&(l=!0)):(0==c&&(c=!0),l&&(l=!1)),0==e?(r=0,0==s.level&&(u=0),u>=15&&s.level<=15&&0==i&&(i=!0,u=15)):(i=!1,100==s.level?(r<10&&r++,8==r&&(u=100)):r=0),!d||d.length<3)return void console.warn("[BatteryHandle] setDisplayLevel: mouseAdd not initialized",d);
          const g={
            level:u,time:Math.floor((new Date).getTime()/1e3)
          };
          localStorage.setItem("bat_"+d[0].toString(16).padStart(2,"0")+d[1].toString(16).padStart(2,"0")+d[2].toString(16).padStart(2,"0"),JSON.stringify(g))
        },batteryHandleExit:function(){
          s&&(clearInterval(s),s=null),o&&(clearInterval(o),o=null),c=!1,l=!1
        },getDisplayLevel:function(){
          return u
        },get displayLevel(){
          return u
        }
      }
    }()
  },49817:(e,t,i)=>{
    i.r(t),i.d(t,{
      Command:()=>m,DeviceConectState:()=>I,DevicePairResult:()=>S,MouseEepromAddr:()=>p,MouseKeyFunction:()=>b,ReportId:()=>f,default:()=>C
    });
    var n=i(40548),a=i(19264),r=i(79538),s=i(83374),o=i(91342),c=i(80883),l=i(8099),u=i(46133),d=i(66221),g=i(1404);
    const h=JSON.parse('{"3065":{"office":[800,1000,1300,1600]},"3104":{"range":[{"min":200,"max":4000,"step":100,"DPIex":0},{"min":4200,"max":8000,"step":200,"DPIex":17}],"values":[5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50,52,55,58,60,63,66,68,71,74,76,79,82,84,87,89,92,95,97,100,103,105]},"3205":{"office":[600,800,1000,1300,1600]},"3212":{"range":[{"min":200,"max":2400,"step":100,"DPIex":0},{"min":2600,"max":4800,"step":200,"DPIex":17}],"values":[5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50,52,55,58,60,63]},"3220":{"range":[{"min":50,"max":4000,"step":50,"DPIex":0},{"min":4100,"max":8000,"step":100,"DPIex":17}],"values":[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80]},"3311":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":12000,"step":100,"DPIex":34},{"min":12100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":24000,"step":200,"DPIex":51}],"values":[1,2,3,4,5,6,8,9,10,11,12,14,15,16,17,18,19,21,22,23,24,25,27,28,29,30,31,32,34,35,36,37,38,39,41,42,43,44,45,47,48,49,50,51,52,54,55,56,57,58,59,61,62,63,64,65,67,68,69,70,71,72,74,75,76,77,78,79,81,82,83,84,85,87,88,89,90,91,92,94,95,96,97,98,99,101,102,103,104,105,107,108,109,110,111,112,114,115,116,117,118,119,121,122,123,124,125,127,128,129,130,131,132,134,135,136,137,138,139,141,142,143,144,145,147,148,149,150,151,152,154,155,156,157,158,159,161,162,163,164,165,167,168,169,170,171,172,174,175,176,177,178,179,181,182,183,184,185,187,188,189,190,191,192,194,195,196,197,198,199,201,202,203,204,205,207,208,209,210,211,212,214,215,216,217,218,219,221,222,223,224,225,227,228,229,230,231,232,234,235]},"3315":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":16000,"step":100,"DPIex":34},{"min":16100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":32000,"step":200,"DPIex":51}],"values":[0,1,3,4,5,7,8,9,10,11,13,14,15,16,17,19,20,21,22,23,25,26,27,28,29,30,32,33,34,35,36,38,39,40,41,42,44,45,46,47,48,50,51,52,53,54,55,57,58,59,61,63,64,65,66,67,69,70,71,72,73,75,76,77,78,79,80,82,83,84,85,86,88,89,90,91,92,94,95,96,97,98,100,101,102,103,104,105,107,108,109,110,111,113,114,115,116,117,119,120,121,122,123,125,126,127,128,129,131,132,133,134,135,136,138,139,140,141,142,144,145,146,147,148,150,151,152,153,154,156,157,158,159,160,161,163,164,165,166,167,169,170,171,172,173,175,176,177,178,179,181,182,183,184,185,186,188,189,190,191,192,194,195,196,197,198,200,201,202,203,204,206,207,208,209,210,211,213,214,215,216,217,219,220,221,222,223,225,226,227,228,229,231,232,233,234,235,237,238]},"3325":{"range":[{"min":200,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[4,6,8,11,13,15,18,20,22,25,27,29,32,34,36,39,41,43,46,48,50,52,55,57,59,62,64,66,69,71,73,76,78,80,83,85,87,90,92,94,97,99,101,104,106,108,111,113,115]},"3335":{"range":[{"min":100,"max":16000,"step":100,"DPIex":0},{"min":16200,"max":32000,"step":200,"DPIex":17}],"values":[0,2,3,4,5,6,7,9,10,11,12,13,14,16,17,18,19,20,22,23,24,25,26,27,29,30,31,32,33,35,37,38,39,40,41,42,44,45,46,47,48,50,51,52,53,54,56,57,58,59,60,62,63,64,65,66,68,69,70,71,72,74,75,76,77,78,80,81,82,83,84,86,87,88,89,90,92,93,94,95,96,98,99,100,101,102,104,105,106,107,108,110,111,112,113,114,116,117,118,119,120,122,123,124,125,126,128,129,130,131,132,134,135,136,137,138,140,141,142,143,144,146,147,148,149,150,152,153,154,155,156,158,159,160,161,162,164,165,166,167,168,170,171,172,173,174,176,177,178,179,180,181,182,183,184,185,186,187,188,189]},"3370":{"range":[{"min":50,"max":10000,"step":50,"DPIex":0},{"min":10100,"max":19000,"step":100,"DPIex":34},{"min":19100,"max":20000,"step":100,"DPIex":17},{"min":20200,"max":38000,"step":200,"DPIex":51}]},"3395":{"range":[{"min":50,"max":26000,"step":50,"DPIex":0},{"min":26100,"max":52000,"step":100,"DPIex":17}]},"3950":{"range":[{"min":50,"max":30000,"step":50,"DPIex":0},{"min":30100,"max":60000,"step":100,"DPIex":17}]},"3955":{"range":[{"min":1,"max":42000,"step":1,"DPIex":0},{"min":42002,"max":84000,"step":2,"DPIex":17}]},"4090":{"range":[{"min":200,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[4,6,8,11,13,15,18,20,22,25,27,29,32,34,36,39,41,43,46,48,50,52,55,57,59,62,64,66,69,71,73,76,78,80,83,85,87,90,92,94,97,99,101,104,106,108,111,113,115]},"8920":{"range":[{"min":100,"max":5000,"step":100,"DPIex":0},{"min":5200,"max":10000,"step":200,"DPIex":17}],"values":[3,6,10,13,16,19,22,25,28,31,35,39,41,44,47,50,53,56,60,63,66,69,72,75,78,81,84,87,91,94,97,100,103,106,110,113,116,119,122,125,128,131,134,138,141,144,147,150,153,156]},"8980":{"range":[{"min":100,"max":26000,"step":100,"DPIex":0},{"min":26200,"max":52000,"step":200,"DPIex":17}],"values":[2,3,5,6,8,9,11,13,14,16,17,19,20,22,23,25,27,28,30,31,33,34,36,38,39,41,42,44,45,47,48,50,52,53,55,56,58,59,61,63,64,66,67,69,70,72,74,75,77,78,80,81,83,84,86,88,89,91,92,94,95,97,98,100,102,103,105,106,108,109,111,113,114,116,117,119,120,122,123,125,127,128,130,131,133,134,136,138,139,141,142,144,145,147,148,150,152,153,155,156,158,159,161,163,164,166,167,169,170,172,173,175,177,178,180,181,183,184,186,188,189,191,192,194,195,197,198,200,202,203,205,206,208,209,211,213,214,216,217,219,220,222,223,225,227,228,230,231,233,234,236,238,239,241,242,244,245,247,248,250,252,253,255,256,258,259,261,263,264,266,267,269,270,272,273,275,277,278,280,281,283,284,286,288,289,291,292,294,295,297,298,300,302,303,305,306,308,309,311,313,314,316,317,319,320,322,323,325,327,328,330,331,333,334,336,338,339,341,342,344,345,347,348,350,352,353,355,356,358,359,361,363,364,366,367,369,370,372,373,375,377,378,380,381,383,384,386,388,389,391,392,394,395,397,398,400,402,403,405,406]},"Setting":["3395","3311","3370","3335","3950","3955","8980"],"ModeSelect":["3395","3311","3370","3335","3950","3955","8980"],"LOD":["3395","3370","3335","3950","3955","8980"],"Ripple":["3395","3311","3370","3335","3950","3955","8980"],"Angle":["3395","3311","3370","3335","3950","3955","8980"],"MotionSync":["3395","3950","3955"],"OM76":{"range":[{"min":10,"max":10000,"step":10,"DPIex":0},{"min":10100,"max":30000,"step":100,"DPIex":34},{"min":30200,"max":45000,"step":200,"DPIex":51}]},"S312":{"range":[{"min":50,"max":20000,"step":50,"DPIex":0},{"min":20100,"max":40000,"step":100,"DPIex":17}]},"3220DB":{"range":[{"min":100,"max":4000,"step":100,"DPIex":0},{"min":4200,"max":8000,"step":200,"DPIex":17}],"values":[2,5,8,10,13,15,18,20,23,25,28,30,33,35,38,40,43,45,48,50,53,55,58,60,63,65,68,70,73,75,78,80,83,85,88,90,93,95,98,100]},"3220LU":{"range":[{"min":100,"max":1900,"step":100,"DPIex":0},{"min":2000,"max":3800,"step":200,"DPIex":17}],"values":[2,5,8,11,13,16,18,21,23,26,29,31,34,37,39,42,45,47,50]},"V108":{"office":[400,500,600,800,1000,1200,1600]}}'),f=8,m={
      EncryptionData:1,PCDriverStatus:2,DeviceOnLine:3,BatteryLevel:4,DongleEnterPair:5,GetPairState:6,WriteFlashData:7,ReadFlashData:8,ClearSetting:9,StatusChanged:10,SetDeviceVidPid:11,SetDeviceDescriptorString:12,EnterUsbUpdateMode:13,GetCurrentConfig:14,SetCurrentConfig:15,ReadCIDMID:16,EnterMTKMode:17,ReadVersionID:18,Set4KDongleRGB:20,Get4KDongleRGBValue:21,SetLongRangeMode:22,GetLongRangeMode:23,SetDongleRGB:24,GetDongleRGB:25,GetDongleVersion:29,GetKeyCalibrationParam:51,SetMagneticMicroswitchCal:46,MusicColorful:176,MusicSingleColor:177,WriteKBCIdMID:240,ReadKBCIdMID:241
    },p={
      ReportRate:0,maxDpiStage:2,CurrentDPI:4,LOD:10,DPIValue:12,DPIColor:44,DPIEffectMode:76,DPIEffectBrightness:78,DPIEffectSpeed:80,DPIEffectState:82,Light:160,DebounceTime:169,MotionSync:171,SleepTime:173,Angle:175,Ripple:177,MovingOffLight:179,MovingOffState:179,LongDistance:172,DongleRGB:288,PerformanceState:181,Performance:183,PerformanceTime:183,SensorMode:185,AngleTuneState:191,AngleTune:189,SensorFPS20K:225,KeyFunction:96,ShortcutKey:256,Profile:144,Macro:768,Sensor3955DPI:6912,LeftTrigger:239,LeftFastTrigger:241,LeftTactileFeedback:243,RightTrigger:245,RightFastTrigger:247,RightTactileFeedback:249
    },v=new Set;
    let y=!1;
    function _(){
      return"undefined"!=typeof document&&document.hidden
    }function D(e,t,i){
      const n=127&e;
      if(0===n)return 0;
      if(t)return n>10?n/10:n;
      const a=Number(i?.min)||0,r=Number(i?.max)||0;
      if(r>a&&r<=150){
        const e=r-a,t=Math.max(a,Math.min(r,n));
        return Math.min(10,Math.max(0,(t-a)/e*10))
      }return Math.min(10,n/10)
    }const b={
      Disable:0,MouseKey:1,LeftKey:256,DPISwitch:2,LeftRightRoll:3,FireKey:4,ShortcutKey:5,Macro:6,ReportRateSwitch:7,LightSwitch:8,ProfileSwitch:9,DPILock:10,UpDownRoll:11
    },S={
      Pairing:1,Fail:2,Success:3
    },I={
      Disconnected:0,Connecting:1,Connected:2,TimeOut:3
    },C=class{
      constructor(e,t={

      }){
        this._profileSeq=0,this.device=e,this.stableId=t.stableId||this._generateStableId(),this.visit=t.visit||!1,this.driverOnlineFlag=t.driverOnlineFlag||!1,this._deviceInitInFlight=!1,this.receivedData=new Uint8Array(64),this.sendingFlag=!1,this.flashData=new Uint8Array(8192).fill(0),this._hidMutex=Promise.resolve(),this._configMutex=Promise.resolve(),this.timers={
          getFlash:null,online:null,onlineCheck:null,battery:null,pair:null,sendHIDBuffer:null,keyCalibrationParam:null
        },this.getFlashTimerTickCount=0,this.getPairResultTimeCount=0,this.pairCID=0,this.getBatteryFlag=!1,this._pcDriverOnlineActive=!1,this._legacyMagneticTriggerSessionActive=!1,this._hallCalibratingActive=!1,this.pairResult={
          pairStatus:0,pairLeftTime:20
        },this.deviceInfo=this._createDefaultDeviceInfo(),this.deviceInfo.uuid=`${this.device.vendorId}-${this.device.productId}-${this.deviceInfo.info.cid}-${this.deviceInfo.info.mid}-${this.deviceInfo.info.type}`
      }_generateStableId(){
        const{
          vendorId:e,productId:t,serialNumber:i
        }=this.device;
        return`mouse-${e}-${t}-${i||"unknown"}`
      }_createDefaultDeviceInfo(){
        return{
          deviceOpen:!1,connectState:I.Disconnected,online:!1,sleeping:!0,addr:[],info:{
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
        return e+(this.receivedData[0]===f?1:0)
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
            const i=e[p.LeftFastTrigger];
            t.left.fastTriggerState=i>>7,t.left.fastTrigger=127&i
          }if(this._isEepromPairValid(e,p.LeftTactileFeedback)){
            const i=e[p.LeftTactileFeedback];
            t.left.buttonSound=i>>7,t.left.tactileFeedback=15&i
          }if(this._isEepromPairValid(e,p.RightTrigger)&&(t.right.triggerPoint=e[p.RightTrigger]),this._isEepromPairValid(e,p.RightFastTrigger)){
            const i=e[p.RightFastTrigger];
            t.right.fastTriggerState=i>>7,t.right.fastTrigger=127&i
          }if(this._isEepromPairValid(e,p.RightTactileFeedback)){
            const i=e[p.RightTactileFeedback];
            t.right.buttonSound=i>>7,t.right.tactileFeedback=15&i
          }
        }
      }_handleTriggerRouteFromStatusReport(){
        this._ensureTriggerCfg();
        const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal,t=this.deviceInfo.mouseCfg.trigger;
        if(!t)return;
        const i=this.receivedData[0]===f?1:0,n=127&(this.receivedData[13+i]??0),a=127&(this.receivedData[14+i]??0),r=Boolean(e?.state)||this._hallCalibratingActive&&!this.isInductiveTriggerModule(),s=!this.isInductiveTriggerModule()&&!r;
        this._ensureKeyCalibrationParam();
        const o=this.deviceInfo.mouseCfg.keyCalibrationParam,c=s&&o?{
          min:o.left.min,max:o.left.max
        }:void 0,l=s&&o?{
          min:o.right.min,max:o.right.max
        }:void 0,d=D(n,r,c),g=D(a,r,l);
        r&&e?(e.state||(e.state=1),e.left.currentRoute=d,e.right.currentRoute=g,100!==n||e.left.pressCalCompleted||(e.left.pressCalCompleted=!0),0===n&&e.left.pressCalCompleted&&!e.left.releaseCalCompleted&&(e.left.releaseCalCompleted=!0),100!==a||e.right.pressCalCompleted||(e.right.pressCalCompleted=!0),0===a&&e.right.pressCalCompleted&&!e.right.releaseCalCompleted&&(e.right.releaseCalCompleted=!0),e.left.pressCalCompleted&&e.left.releaseCalCompleted&&e.right.pressCalCompleted&&e.right.releaseCalCompleted&&(e.state=0)):(t.left.currentRoute=d,t.right.currentRoute=g),(0,u.eb)({
          left:d,right:g,calibrating:r,calLeft:r?d:void 0,calRight:r?g:void 0
        }),r&&e&&this._syncToStore()
      }_handleMagneticMicroswitchCalResponse(){
        this._ensureTriggerCfg();
        const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal;
        if(!e)return;
        const t=this.receivedData[this._reportPayloadIndex(5)]??0;
        e.state=t,1===t&&(e.type=this.receivedData[this._reportPayloadIndex(6)]??e.type??0,e.key=this.receivedData[this._reportPayloadIndex(7)]??e.key??3,e.left.pressCalCompleted=!1,e.left.releaseCalCompleted=!1,e.right.pressCalCompleted=!1,e.right.releaseCalCompleted=!1),this._syncToStore()
      }async _getKeyCalibrationParam(e=!1){
        if(this.visit||!this.device?.opened)return;
        if(_())return;
        if(!await this._getDeviceOnline())return;
        if(this._ensureKeyCalibrationParam(),this.isInductiveTriggerModule())return void await this._sendCommandWithValue(m.GetKeyCalibrationParam,[0,e?0:3,e?0:3]);
        const t=this.deviceInfo.mouseCfg.keyCalibrationParam,i="number"==typeof t.type?t.type:0;
        await this._sendCommandWithValue(m.GetKeyCalibrationParam,[i,3,3])
      }_handleKeyCalibrationParamResponse(){
        this._ensureKeyCalibrationParam();
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam,t=e=>this.receivedData[this._reportPayloadIndex(e)]??0;
        e.type=t(5),e.left.max=(t(6)<<8)+t(7),e.left.min=(t(8)<<8)+t(9),e.right.max=(t(10)<<8)+t(11),e.right.min=(t(12)<<8)+t(13),e.init||2!==e.type||(e.init=!0),this._syncKeyCalibrationParamPolling()
      }_registerKeyCalibrationBackgroundPolling(){
        v.add(this),y||"undefined"==typeof document||(y=!0,document.addEventListener("visibilitychange",()=>{
          for(const e of v)e._handleKeyCalibrationPageVisibilityChange()
        }))
      }_unregisterKeyCalibrationBackgroundPolling(){
        v.delete(this)
      }_handleKeyCalibrationPageVisibilityChange(){
        this._ensureKeyCalibrationParam();
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam;
        if(_())this._clearTimer("keyCalibrationParam");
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
        const e=this.deviceInfo.mouseCfg.keyCalibrationParam,t=this.isInductiveTriggerModule()&&e.init,i=this._legacyMagneticTriggerSessionActive;
        if(t||i){
          if(this._registerKeyCalibrationBackgroundPolling(),_())return void this._clearTimer("keyCalibrationParam");
          this.timers.keyCalibrationParam||(this.timers.keyCalibrationParam=setInterval(()=>{
            this._getKeyCalibrationParam(!1)
          },1e3))
        }else this._unregisterKeyCalibrationBackgroundPolling(),this._clearTimer("keyCalibrationParam")
      }async _setPCDriverStatus(e){
        !this.visit&&this.device?.opened&&(await this._sendCommandWithValue(m.PCDriverStatus,[e]),this._pcDriverOnlineActive=1===e)
      }_applyDriverOnlineFlagFromModelCfg(){
        const e=Number(this.deviceInfo.info.cid),t=Number(this.deviceInfo.info.mid);
        if(!Number.isFinite(e)||!Number.isFinite(t))return;
        const i=(0,c.Ox)(e,t);
        i?.driverOnline&&(this.driverOnlineFlag=!0)
      }_maybeEnableDriverOnlineForMagneticTrigger(){
        (this._isEepromPairValid(this.flashData,p.LeftTrigger)||this._isEepromPairValid(this.flashData,p.RightTrigger))&&(this.driverOnlineFlag=!0)
      }async _syncPCDriverOnlineIfNeeded(){
        this.driverOnlineFlag&&await this._setPCDriverStatus(1)
      }async _clearPCDriverOnlineIfNeeded(){
        this._pcDriverOnlineActive&&await this._setPCDriverStatus(0)
      }async connect(){
        try{
          return!(!this.device.opened&&this.device.open&&!await(0,a.ah)(this.device))&&(this.deviceInfo.deviceOpen=!0,this._setupInputReportListener(),this._setupDisconnectListener(),await this._getDeviceInfo(),await this._getOnlineInterval()||(this.timers.online=setInterval(()=>this._getOnlineInterval(),1e3)),!0)
        }catch(e){
          return console.error(`[JiangmengHIDDevice] 连接失败: ${this.stableId}`,e),!1
        }
      }_setupInputReportListener(){
        this.device.oninputreport=async e=>{
          e.reportId===f&&(this.receivedData=new Uint8Array(e.data.buffer),await this._handleInputReport())
        }
      }_setupDisconnectListener(){

      }async _handleInputReport(){
        const e=this.receivedData[0]===f,t=e?this.receivedData[1]:this.receivedData[0],i=e?2:1;
        if(0===this.receivedData[i])switch(t){
          case m.DongleEnterPair:this.pairResult.pairStatus=S.Pairing,this.pairResult.pairLeftTime=20;
          break;
          case m.GetPairState:2===this.receivedData[5]?(this.pairResult.pairStatus=this.receivedData[6]??0,this.pairResult.pairLeftTime=this.receivedData[7]??0):(this.pairResult.pairStatus=this.receivedData[5]??0,this.pairResult.pairLeftTime=this.receivedData[6]??0);
          break;
          case m.StatusChanged:this._handleTriggerRouteFromStatusReport(),await this._handleStatusChanged(this.receivedData[e?6:5]??0);
          break;
          case m.SetMagneticMicroswitchCal:this._handleMagneticMicroswitchCalResponse();
          break;
          case m.DeviceOnLine:await this._handleDeviceOnLine();
          break;
          case m.BatteryLevel:await this._handleBatteryLevel();
          break;
          case m.EncryptionData:this._handleEncryptionData();
          break;
          case m.GetCurrentConfig:this.deviceInfo.supportChangeProfile=!0,this.deviceInfo.profile=this.receivedData[5];
          break;
          case m.ReadVersionID:this.deviceInfo.version.device=`v${this.receivedData[5]}.${this.receivedData[6].toString(16).padStart(2,"0")}`;
          break;
          case m.GetDongleVersion:this.deviceInfo.version.dongle=`v${this.receivedData[5]}.${this.receivedData[6].toString(16).padStart(2,"0")}`;
          break;
          case m.GetDongleRGB:this.deviceInfo.mouseCfg.dongleRGBBar.mode=this.receivedData[5],this.deviceInfo.mouseCfg.dongleRGBBar.color=o.Z.Buffer_To_Color(this.receivedData,6),this.deviceInfo.mouseCfg.dongleRGBBar.speed=this.receivedData[9],this.deviceInfo.mouseCfg.dongleRGBBar.brightness=this.receivedData[10];
          break;
          case m.GetLongRangeMode:this.deviceInfo.mouseCfg.supportLongDistance=!0,this.deviceInfo.mouseCfg.longDistance=1===this.receivedData[5];
          break;
          case m.GetKeyCalibrationParam:this._handleKeyCalibrationParamResponse()
        }else if(1===this.receivedData[i])switch(t){
          case m.GetLongRangeMode:this.deviceInfo.mouseCfg.supportLongDistance=!1;
          break;
          case m.GetCurrentConfig:this.deviceInfo.supportChangeProfile=!1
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
        const e=this.receivedData[5],t=1===this.receivedData[6],i=(this.receivedData[7]<<8)+this.receivedData[8];
        this.deviceInfo.battery.charging=t,this.deviceInfo.battery.voltage=i,this.deviceInfo.battery.level=i>0?Math.round((0,s.y0)(i,t)):Math.min(100,Math.max(0,e)),this._dispatchEvent("mouseBatteryChanged",{
          level:this.deviceInfo.battery.level,charging:this.deviceInfo.battery.charging,voltage:this.deviceInfo.battery.voltage,stableId:this.stableId,vendorId:this.device.vendorId,productId:this.device.productId,productName:this.device.productName,serialNumber:this.device.serialNumber,cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        })
      }async _handleStatusChanged(e){
        if(64&e&&(this.getBatteryFlag=!0,await this._sendCommand(m.BatteryLevel)),47&e){
          if(this.deviceInfo.sleeping&&!this.deviceInfo.isWired)return;
          const t=this.deviceInfo.profile;
          try{
            if(!await this._readMouseFlash())return;
            4&e&&await this._getCurrentConfig();
            const i=this.deviceInfo.profile;
            4&e&&"number"==typeof i&&!Number.isNaN(i)&&"number"==typeof t&&!Number.isNaN(t)&&i!==t&&(0,u.Dq)(i,{
              source:"device"
            }),this._syncToStore()
          }catch(e){
            console.warn("[JiangmengHIDDevice] StatusChanged 拉取失败",e)
          }
        }
      }_handleEncryptionData(){
        this.deviceInfo.info.cid=this.receivedData[9],this.deviceInfo.info.mid=this.receivedData[10],this.deviceInfo.info.type=this.receivedData[11];
        const e=Number(this.deviceInfo.info.cid),t=Number(this.deviceInfo.info.mid),i=Number(this.deviceInfo.info.type),a=Number(this.device.vendorId),r=Number(this.device.productId),s=(0,n.NzF)().mouse.filter(n=>"jiangmeng"===n?.solutionRovider&&Number(n?.customerId)===e&&Number(n?.moudleId)===t&&Number(n?.type)===i),o=s.find(e=>Number(e?.vendorId)===a&&Number(e?.productId)===r)??null??s[0],c=String(o?.sensor??"").trim();
        if(c){
          this.deviceInfo.mouseCfg.sensor.type=c;
          const e=h?.[c];
          this.deviceInfo.mouseCfg.sensor.cfg=e??{

          }
        }const l=this.deviceInfo.info.type;
        this.deviceInfo.maxReportRate={
          0:1e3,1:4e3,2:1e3,3:8e3,4:2e3,5:8e3
        }[l]||1e3,2===l||3===l?(this.deviceInfo.isWired=!0,this.deviceInfo.online=!0,this.deviceInfo.sleeping=!1,this._syncOnlineToWindow(!0),this._syncSleepToWindow(!1)):this.deviceInfo.isWired=!1
      }async _checkDeviceOnlineFast(){
        this.device&&this.device.opened&&await this._sendCommand(m.DeviceOnLine)
      }async _getOnlineInterval(){
        if(await this._getDeviceOnline()){
          if(this._deviceInitInFlight)return!0;
          this._deviceInitInFlight=!0,this._clearTimer("online");
          try{
            this.deviceInfo.connectState=I.Connecting,await this._readMouseFlash(),await this._getCurrentConfig(),await this._getDeviceVersion(),await this._getDongleVersion(),await this._getDongleRGB(),this.deviceInfo.isWired||await this._getLongDistance(),this._applyDriverOnlineFlagFromModelCfg(),this._maybeEnableDriverOnlineForMagneticTrigger(),await this._syncPCDriverOnlineIfNeeded(),_()?this._registerKeyCalibrationBackgroundPolling():this.isInductiveTriggerModule()&&await this._getKeyCalibrationParam(!0),this.getBatteryFlag=!0,await this._sendCommand(m.BatteryLevel),this.deviceInfo.connectState=I.Connected,this._syncToStore(),this._clearTimer("getFlash"),this.timers.battery||(this.getBatteryFlag=!0,this.timers.battery=setInterval(()=>this._getDeviceBattery(),6e4))
          }catch(e){
            return console.error(`[JiangmengHIDDevice] 设备初始化失败: ${this.stableId}`,e),this.close(),!1
          }finally{
            this._deviceInitInFlight=!1
          }return!0
        }return!1
      }async _getDeviceOnline(){
        return!!this.deviceInfo.isWired||(await this._sendCommand(m.DeviceOnLine),await this._sleep(50),this.deviceInfo.online)
      }async _getDeviceInfo(){
        const e=Array(8).fill(0).map((e,t)=>t<4?Math.floor(256*Math.random()):0);
        return await this._sendCommandWithValue(m.EncryptionData,e)?{
          cid:this.deviceInfo.info.cid,mid:this.deviceInfo.info.mid,type:this.deviceInfo.info.type
        }:null
      }async _getDeviceBattery(){
        this.getBatteryFlag&&(await this._getDeviceOnline()?await this._sendCommand(m.BatteryLevel):(this.getBatteryFlag=!1,this._clearTimer("keyCalibrationParam"),this._clearTimer("onlineCheck"),this._clearTimer("online"),this.timers.online=setInterval(()=>this._getOnlineInterval(),1e3)))
      }async _sendCommand(e){
        const t=new Uint8Array(16);
        t[0]=e,t[15]=239;
        const i=this._getCrc(t);
        return t[15]=i-f,await this._sendHIDBuffer(t)
      }async _sendCommandWithValue(e,t){
        const i=new Uint8Array(16);
        i[0]=e,i[4]=t.length;
        for(let e=0;
        e<t.length;
        e++)i[5+e]=t[e];
        i[15]=239;
        const n=this._getCrc(i);
        return i[15]=n-f,await this._sendHIDBuffer(i)
      }async _sendHIDBufferInternal(e){
        if(this.visit||!this.device||!this.device.opened)return!1;
        for(let t=0;
        t<5;
        t++){
          this.sendingFlag=!0,this.receivedData.fill(0);
          try{
            if(!this.device.sendReport)return console.error("[JiangmengHIDDevice] sendReport 方法不存在"),!1;
            await this.device.sendReport(f,e)
          }catch(e){
            return console.error(`[JiangmengHIDDevice] 发送失败: ${this.stableId}`,e),!1
          }let t=0;
          for(;
          this.sendingFlag&&t<40;
          )await this._sleep(5),t++;
          if(this.sendingFlag){
            this.sendingFlag=!1;
            continue
          }const i=8===e[0]?5:3;
          let n=!0;
          if(this.receivedData.length<i)n=!1;
          else for(let t=0;
          t<i;
          t++){
            if(1===this.receivedData[1])return!0;
            if(e[t]!==this.receivedData[t]){
              n=!1;
              break
            }
          }if(n)return!0;
          await this._sleep(20)
        }return!1
      }async _sendHIDBuffer(e){
        let t;
        const i=this._hidMutex;
        this._hidMutex=new Promise(e=>{
          t=e
        }),await i;
        try{
          return await this._sendHIDBufferInternal(e)
        }finally{
          t()
        }
      }async _getEepromBuffer(e,t){
        const i=new Uint8Array(16);
        i[0]=m.ReadFlashData,i[2]=e>>8&255,i[3]=255&e,i[4]=255&t,i[15]=239;
        const n=this._getCrc(i);
        if(i[15]=n-f,!await this._sendHIDBuffer(i))return!1;
        const a=Math.min(t,Math.max(0,this.receivedData.length-5));
        for(let t=0;
        t<a;
        t++)this.flashData[e+t]=this.receivedData[5+t];
        return!0
      }async _loadDeviceConfig(){
        this._syncToStore()
      }_parseKeyConfig(){
        const e=this.deviceInfo.mouseCfg.keysCount||6,t=[];
        for(let i=0;
        i<e;
        i++){
          const e=p.KeyFunction+4*i,n=this.flashData[e],a=this.flashData[e+1]<<8|this.flashData[e+2];
          t[i]={
            value:[n.toString(),`0x${a.toString(16).padStart(4,"0")}`]
          }
        }this.deviceInfo.mouseCfg.keys=t
      }async _readMouseFlash(){
        let e;
        const t=this._configMutex;
        this._configMutex=new Promise(t=>{
          e=t
        }),await t;
        let i=!1;
        try{
          this.deviceInfo.connectState=I.Connecting;
          const e=new Uint8Array(this.flashData);
          if(this.flashData.fill(255),i=await this._readDeviceFlash(0,256),"3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim()){
            const e=await this._readDeviceFlash(p.Sensor3955DPI,p.Sensor3955DPI+48);
            i=i&&e
          }return i?(await this._updateMouseInfo(),await this._getMouseFunctionKeys(),!0):(this.flashData.set(e),!1)
        }finally{
          e()
        }
      }async _readDeviceFlash(e,t){
        const i=new Uint8Array(16);
        i[0]=m.ReadFlashData,i[15]=239;
        let n=e,a=!0;
        for(;
        n<t;
        ){
          const e=t-n>10?10:t-n;
          i[2]=n>>8&255,i[3]=255&n,i[4]=e;
          const r=this._getCrc(i);
          i[15]=r-f;
          let s=0,o=!1;
          for(;
          s<3&&!o;
          ){
            if(await this._sendHIDBuffer(i)){
              let t=!0;
              if(this.receivedData.length<5+e)t=!1;
              else for(let e=0;
              e<5;
              e++)if(i[e]!==this.receivedData[e]){
                t=!1;
                break
              }if(t){
                for(let t=0;
                t<e;
                t++)this.flashData[n+t]=this.receivedData[t+5];
                o=!0
              }
            }o||(s++,await this._sleep(20))
          }o||(console.warn(`[JiangmengHIDDevice] Flash读取失败: addr=0x${n.toString(16)}`),a=!1),n+=10
        }return a
      }async _updateMouseInfo(){
        const{
          flashData:e,deviceInfo:t
        }=this,{
          mouseCfg:i
        }=t,n=o.Z.reportRateHzFromFlashByte(e[0]);
        void 0!==n&&(i.reportRate=n>t.maxReportRate?t.maxReportRate:n),i.maxReportRateHz=t.maxReportRate,i.sensor.lod=e[p.LOD],this._updateMouseDpi(),i.maxDpiStage=e[p.maxDpiStage],i.currentDpi=e[p.CurrentDPI],i.dpiEffect.mode=e[p.DPIEffectMode],i.dpiEffect.brightness=this._dpiLightBrightnessToIndex(e[p.DPIEffectBrightness]),i.dpiEffect.speed=e[p.DPIEffectSpeed],i.dpiEffect.state=1===e[p.DPIEffectState],i.lightEffect.mode=e[p.Light],i.lightEffect.color=o.Z.Buffer_To_Color(e,161),i.lightEffect.speed=Math.min(e[164],9),i.lightEffect.brightness=Math.min(e[165],9),i.lightEffect.state=1===e[167],i.lightEffect.movingOffState=1===e[p.MovingOffLight],i.sleepTime=e[p.SleepTime],i.debounceTime=e[p.DebounceTime],i.sensor.motionSync=1===e[p.MotionSync],i.sensor.performance=e[p.Performance],i.sensor.angle=1===e[p.Angle],i.sensor.ripple=1===e[p.Ripple],i.sensor.performanceState=1===e[p.PerformanceState];
        const a=e[p.SensorMode];
        i.sensor.sensorMode=2===a?256:a,this.deviceInfo.isWired&&(i.sensor.sensorMode=256);
        const r=e[p.AngleTune],s=r>127?r-256:r;
        i.sensor.angleTune=s;
        const c=p.SensorFPS20K;
        85==(e[c]+e[c+1]&255)?i.sensor.fps20k=e[c]?1:0:i.sensor.fps20k=0,this._parseTriggerFromFlash(e),this._parseDongleRGBFromFlash(),this._parseLongDistanceFromFlash()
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
        const e=p.DongleRGB,t=this.deviceInfo.mouseCfg.dongleRGBBar,i=this._colorToBuffer(t.color),n=new Uint8Array([255&t.mode,i[0],i[1],i[2],255&t.speed,255&t.brightness,1,0]),a=await this._setEepromArray(e,n);
        return a&&this.flashData.set(n,e),a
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
          const i=e?6*t+p.Sensor3955DPI:4*t+p.DPIValue,n=e?4:2,a=3&this.flashData[i+n],r=(48&this.flashData[i+n])>>4,s=(12&this.flashData[i+n])>>2,c=(192&this.flashData[i+n])>>6,l=e?this.flashData[i]+(this.flashData[i+1]<<8)+(s<<16):this.flashData[i]+(s<<8),u=e?this.flashData[i+2]+(this.flashData[i+3]<<8)+(c<<16):this.flashData[i+1]+(c<<8),d=this._convertDpiValue(l,!(1&~a),!(2&~a)),g=this._convertDpiValue(u,!(1&~r),!(2&~r));
          this.deviceInfo.mouseCfg.dpis[t].value=d,this.deviceInfo.mouseCfg.dpis[t].xValue=d,this.deviceInfo.mouseCfg.dpis[t].yValue=g;
          const h=p.DPIColor+4*t;
          this.deviceInfo.mouseCfg.dpis[t].color=o.Z.Buffer_To_Color(this.flashData,h)
        }
      }_syncDpiFromFlashAfterWrite(e){
        if(!e)return;
        const t=this.deviceInfo.mouseCfg;
        this._updateMouseDpi(),t.maxDpiStage=this.flashData[p.maxDpiStage],t.currentDpi=this.flashData[p.CurrentDPI],this._syncToStore()
      }_convertDpiValue(e,t,i){
        const n=this.deviceInfo.mouseCfg.sensor.cfg;
        let a=e;
        if(void 0!==n.values&&null!==n.values){
          let t=0;
          for(t=0;
          t<n.values.length&&n.values[t]!==e;
          t++);
          a=t*(n.range?.[0]?.step||50)+(n.range?.[0]?.min||0)
        }else a=(e+1)*(n.range?.[0]?.step||50);
        return t&&(a*=2),i&&(a*=2),a
      }_dpiLightBrightnessToIndex(e){
        if(e%30==0)return e/30+1;
        switch(e){
          case 16:return 1;
          case 128:default:return 5;
          case 230:return 9;
          case 255:return 10
        }
      }async _getMouseFunctionKeys(){
        if(this.deviceInfo.connectState===I.Connecting){
          this.deviceInfo.mouseCfg.shortCutKey=[],this.deviceInfo.mouseCfg.macros=[];
          for(let e=0;
          e<this.deviceInfo.mouseCfg.keysCount;
          e++){
            const t=4*e+96,i=(this.flashData[t+1]<<8)+this.flashData[t+2],n=this.flashData[t],a=[n.toString(16),"0x"+i.toString(16).padStart(4,"0")];
            if(this.deviceInfo.mouseCfg.keys[e]={
              value:a
            },n===b.ShortcutKey){
              const t=await this._getShortcutKeyData(e);
              this.deviceInfo.mouseCfg.shortCutKey[e]=t?this._parseShortcutKey(e):{
                isMedia:!1,contexts:[]
              }
            }else this.deviceInfo.mouseCfg.shortCutKey[e]={
              isMedia:!1,contexts:[]
            };
            const r=this.flashData[t+2];
            if(n===b.Macro){
              const t=await this._getMacroData(e)?this._parseMacro(e):null;
              this.deviceInfo.mouseCfg.macros[e]={
                name:t?.name||"",contexts:t?.contexts||[],cycleTimes:r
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
        const t=p.ShortcutKey+32*e,i=this.flashData[t];
        if(255===i||0===i)return{
          isMedia:!1,contexts:[]
        };
        const n=Math.min(i,32),a=[];
        for(let e=0;
        e<Math.floor(n/2)&&!(t+3*e+3>=t+32);
        e++){
          const i=15&this.flashData[t+3*e+1],n=(this.flashData[t+3*e+3]<<8)+this.flashData[t+3*e+2];
          a.push({
            type:i,value:n
          })
        }return 1===a.length&&2===a[0].type?{
          isMedia:!0,contexts:[{
            type:a[0].type,value:"0x"+a[0].value.toString(16).padStart(4,"0").toUpperCase()
          }]
        }:{
          isMedia:!1,contexts:a
        }
      }_updateMouseShortcutKey(e){
        return this._parseShortcutKey(e)
      }async _getMacroName(e){
        const t=p.Macro+384*e;
        if(!await this._getEepromBuffer(t,10))return!1;
        const i=this.flashData[t]+1;
        if(i>10&&i<=31){
          const e=i-10;
          await this._getEepromBuffer(t+10,e)
        }return!0
      }async _getMacroContext(e){
        const t=p.Macro+384*e+31;
        if(!await this._getEepromBuffer(t,10))return!1;
        const i=this.flashData[t];
        if(i>2&&i<=70){
          const e=5*i+2;
          if(e>10){
            const i=e-10;
            await this._getEepromBuffer(t+10,i)
          }
        }return!0
      }async _getMacroData(e){
        return await this._getMacroName(e),await this._getMacroContext(e),!0
      }_parseMacro(e){
        const t=p.Macro+384*e,i=this.flashData[t],n=this.flashData[t+31];
        if(!(i<=30&&i>0&&n<=70))return null;
        const a=new Uint8Array(i);
        for(let e=0;
        e<i;
        e++)a[e]=this.flashData[t+1+e];
        const r=this._utf8ToString(a),s=[];
        for(let e=0;
        e<n;
        e++){
          const i=this.flashData[t+32+5*e];
          let n=i>>6;
          n=2===n?0:1;
          const a=15&i,r=(this.flashData[t+32+5*e+2]<<8)+this.flashData[t+32+5*e+1],o=(this.flashData[t+32+5*e+3]<<8)+this.flashData[t+32+5*e+4];
          s.push({
            status:n,type:a,value:r,delay:o
          })
        }return{
          name:r,contexts:s
        }
      }async _getCurrentConfig(){
        await this._sendCommand(m.GetCurrentConfig)
      }async _getDeviceVersion(){
        await this._sendCommand(m.ReadVersionID)
      }async _getDongleVersion(){
        await this._sendCommand(m.GetDongleVersion)
      }async _getDongleRGB(){
        await this._sendCommand(m.GetDongleRGB)
      }async _getLongDistance(){
        await this._sendCommand(m.GetLongRangeMode)
      }_getCrc(e){
        let t=0;
        for(let i=0;
        i<e.length-1;
        i++)t+=e[i];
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
                const t=u.HW.getAllDevices();
                return(0,l.BP)(e,t)??e
              }
            }
          }catch{

          }try{
            const e=d.default.getCurrentDevice();
            if(e&&"object"==typeof e&&"getStableId"in e&&"function"==typeof e.getStableId)return e.getStableId()
          }catch{

          }return null
        }();
        (null==e||(0,n.zdH)(e,this.stableId)||(0,n.u16)(e,this.stableId))&&(0,u.syncMouseDeviceInfoToSubApp)({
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
        const i=new Uint8Array(16);
        i[0]=m.WriteFlashData,i[2]=e>>8&255,i[3]=255&e,i[4]=2,i[5]=t,i[6]=85-t,i[15]=239;
        const n=this._getCrc(i);
        i[15]=n-f;
        const a=await this._sendHIDBuffer(i);
        return a&&(this.flashData[e]=t,this.flashData[e+1]=i[6]),a
      }async _setEepromArray(e,t){
        let i=e,n=0;
        for(;
        n<t.length;
        ){
          const e=Math.min(10,t.length-n),a=new Uint8Array(16);
          a[0]=m.WriteFlashData,a[2]=i>>8&255,a[3]=255&i,a[4]=e;
          for(let i=0;
          i<e;
          i++)a[5+i]=t[n+i];
          a[15]=239;
          const r=this._getCrc(a);
          if(a[15]=r-f,!await this._sendHIDBuffer(a))return console.error("[_setEepromArray] 分包发送失败",{
            addr:"0x"+i.toString(16),offset:n,chunkLength:e
          }),!1;
          for(let a=0;
          a<e;
          a++)this.flashData[i+a]=t[n+a];
          i+=e,n+=e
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
        const t=e?1:0,i=await this._setEepromValue(p.SensorFPS20K,t);
        return i&&(this.deviceInfo.mouseCfg.sensor.fps20k=t,this._syncToStore()),i
      }async _setReportRateOnly(e){
        if(!await this._getDeviceOnline())return!1;
        let t=1;
        t=e<=1e3?1e3/e:e/2e3*16;
        const i=await this._setEepromValue(p.ReportRate,t);
        return i&&(this.deviceInfo.mouseCfg.reportRate=e,this._syncToStore()),i
      }async _setSensorModeEepromOnly(e){
        if(this.deviceInfo.isWired)return!1;
        if(!await this._getDeviceOnline())return!1;
        const t=256===e?2:255&e,i=await this._setEepromValue(p.SensorMode,t);
        return i&&(this.deviceInfo.mouseCfg.sensor.sensorMode=e,this._syncToStore()),i
      }async setSensorMode(e){
        if(this.deviceInfo.isWired)return!1;
        if(!await this._getDeviceOnline())return!1;
        const t=(0,g.$R)(e,this.deviceInfo.mouseCfg.reportRate,this.deviceInfo.maxReportRate);
        if(void 0!==t&&!await this._setReportRateOnly(t))return!1;
        const i=await this._setSensorModeEepromOnly(e);
        return(0,g.yv)(),i
      }async setAngleTune(e){
        if(await this._getDeviceOnline()){
          const t=Math.round(e),i=t<0?t+256:t;
          0!==t?1!==this.flashData[p.AngleTuneState]&&await this._setEepromValue(p.AngleTuneState,1):0!==this.flashData[p.AngleTuneState]&&await this._setEepromValue(p.AngleTuneState,0);
          const n=await this._setEepromValue(p.AngleTune,255&i);
          return n&&(this.deviceInfo.mouseCfg.sensor.angleTune=t,this._syncToStore()),n
        }return!1
      }_dpiValueToEepromValue(e){
        let t=0,i=0,n=1,a=-1;
        const r=this.deviceInfo.mouseCfg.sensor.cfg||{

        },s=Array.isArray(r.range)?r.range:[],o=Number(s?.[0]?.step)||50,c=Number(s?.[0]?.min)||0;
        for(a=s.length-1;
        a>=0&&!(e>=(s?.[a]?.min||0));
        a--);
        if(s.length>0&&a>=0&&(i=Number(s[a]?.DPIex)||0,3===a?n=4:1!==a&&2!==a||(n=2)),t=e/n,Array.isArray(r.values)&&r.values.length>0){
          const e=Math.round((t-c)/o),i=Math.max(0,Math.min(r.values.length-1,e));
          t=Number(r.values[i])||0
        }else t=Math.round(t/o)-1,t="3955"===String(this.deviceInfo.mouseCfg.sensor?.type).trim()?Math.max(0,Math.min(262143,t)):Math.max(0,Math.min(1023,t));
        return{
          val:t,dpiEx:i,div:n
        }
      }_pack3955DpiControlByteLinked(e,t){
        const i=255&e,n=255&t;
        let a=i<<2|i<<6|n|n<<4;
        return a|=n,255&a
      }_pack3955DpiControlByteXY(e,t,i,n){
        return 255&((255&e)<<2|(255&t)<<6|255&i|(255&n)<<4)
      }_decode3955SlotHumanDpi(e){
        const t=e[4],i=3&t,n=(48&t)>>4,a=(12&t)>>2,r=(192&t)>>6,s=e[0]+(e[1]<<8)+(a<<16),o=e[2]+(e[3]<<8)+(r<<16);
        return{
          x:this._convertDpiValue(s,!(1&~i),!(2&~i)),y:this._convertDpiValue(o,!(1&~n),!(2&~n))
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
        const i=await this._getDeviceOnline(),n="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(i){
          const i=this._dpiValueToEepromValue(t),a=n?p.Sensor3955DPI+6*e:p.DPIValue+4*e,r=n?new Uint8Array(6):new Uint8Array(4);
          if(n){
            const e=i.val>>16&255;
            r[0]=255&i.val,r[1]=i.val>>8&255,r[2]=255&i.val,r[3]=i.val>>8&255,r[4]=this._pack3955DpiControlByteLinked(e,i.dpiEx),r[5]=this._getCrc(r)
          }else r[0]=255&i.val,r[1]=255&i.val,r[2]=(i.val>>8&3)<<6|(i.val>>8&3)<<2|51&i.dpiEx,r[3]=this._getCrc(r);
          const s=await this._setEepromArray(a,r);
          return this._syncDpiFromFlashAfterWrite(s),s
        }return!1
      }async setDPIValue_XAxis(e,t){
        const i=await this._getDeviceOnline(),n="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(i){
          const i=this._dpiValueToEepromValue(t),a=n?p.Sensor3955DPI+6*e:p.DPIValue+4*e,r=n?new Uint8Array([this.flashData[a],this.flashData[a+1],this.flashData[a+2],this.flashData[a+3],this.flashData[a+4],this.flashData[a+5]]):new Uint8Array([this.flashData[a],this.flashData[a+1],this.flashData[a+2],this.flashData[a+3]]);
          if(n){
            const e=this._decode3955SlotHumanDpi(r),t=this._dpiValueToEepromValue(e.y),n=i.val>>16&255,a=t.val>>16&255;
            r[0]=255&i.val,r[1]=i.val>>8&255,r[4]=this._pack3955DpiControlByteXY(n,a,i.dpiEx,t.dpiEx),r[5]=this._getCrc(r)
          }else{
            const e=i,t=r[2]>>6&3,n=48&r[2];
            r[0]=255&e.val;
            const a=e.val>>8&3;
            r[2]=t<<6|a<<2|n|3&e.dpiEx,r[3]=this._getCrc(r)
          }const s=await this._setEepromArray(a,r);
          return this._syncDpiFromFlashAfterWrite(s),s
        }return!1
      }async setDPIValue_YAxis(e,t){
        const i=await this._getDeviceOnline(),n="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(i){
          const i=this._dpiValueToEepromValue(t),a=n?p.Sensor3955DPI+6*e:p.DPIValue+4*e,r=n?new Uint8Array([this.flashData[a],this.flashData[a+1],this.flashData[a+2],this.flashData[a+3],this.flashData[a+4],this.flashData[a+5]]):new Uint8Array([this.flashData[a],this.flashData[a+1],this.flashData[a+2],this.flashData[a+3]]);
          if(n){
            const e=this._decode3955SlotHumanDpi(r),t=this._dpiValueToEepromValue(e.x),n=t.val>>16&255,a=i.val>>16&255;
            r[2]=255&i.val,r[3]=i.val>>8&255,r[4]=this._pack3955DpiControlByteXY(n,a,t.dpiEx,i.dpiEx),r[5]=this._getCrc(r)
          }else{
            const e=i,t=r[2]>>2&3,n=3&r[2];
            r[1]=255&e.val;
            const a=e.val>>8&3;
            r[2]=a<<6|t<<2|48&e.dpiEx|n,r[3]=this._getCrc(r)
          }const s=await this._setEepromArray(a,r);
          return this._syncDpiFromFlashAfterWrite(s),s
        }return!1
      }async setDPIValue_XYAxis(e,t,i){
        const n=await this._getDeviceOnline(),a="3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim();
        if(n){
          const n=this._dpiValueToEepromValue(t),r=this._dpiValueToEepromValue(i),s=a?p.Sensor3955DPI+6*e:p.DPIValue+4*e,o=a?new Uint8Array(6):new Uint8Array(4);
          a?(o[0]=255&n.val,o[1]=n.val>>8&255,o[2]=255&r.val,o[3]=r.val>>8&255,o[4]=this._pack3955DpiControlByteXY(n.val>>16&255,r.val>>16&255,n.dpiEx,r.dpiEx),o[5]=this._getCrc(o)):(o[0]=255&n.val,o[1]=255&r.val,o[2]=(r.val>>8&3)<<6|(n.val>>8&3)<<2|48&r.dpiEx|3&n.dpiEx,o[3]=this._getCrc(o));
          const c=await this._setEepromArray(s,o);
          return this._syncDpiFromFlashAfterWrite(c),c
        }return!1
      }async setDPIColor(e,t){
        if(await this._getDeviceOnline()){
          const i=p.DPIColor+4*e,n=this._colorToBuffer(t),a=new Uint8Array([n[0],n[1],n[2],0]);
          a[3]=0,a[3]=this._getCrc(a);
          const r=await this._setEepromArray(i,a);
          return r&&this.deviceInfo.mouseCfg.dpis[e]&&(this.deviceInfo.mouseCfg.dpis[e].color=o.Z.Buffer_To_Color(this.flashData,i)),r
        }return!1
      }async setDPILightMode(e){
        if(await this._getDeviceOnline()){
          const t=await this._setEepromValue(p.DPIEffectMode,e);
          return t&&(this.deviceInfo.mouseCfg.dpiEffect.mode=e),t
        }return!1
      }async setDPILightBrightness(e){
        if(await this._getDeviceOnline()){
          const t=this._indexToDPILightBrightness(e),i=await this._setEepromValue(p.DPIEffectBrightness,t);
          return i&&(this.deviceInfo.mouseCfg.dpiEffect.brightness=e),i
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
          const t=(0,g.o4)(e,(0,g.pJ)(this.deviceInfo.mouseCfg?.sensor?.sensorMode));
          void 0!==t&&await this._setSensorModeEepromOnly(t)
        }catch{

        }return(0,g.yv)(),!0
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
          const i=p.KeyFunction+4*e,n=new Uint8Array(4);
          n[0]=t.type,n[1]=t.param>>8,n[2]=255&t.param,n[3]=0,n[3]=this._getCrc(n);
          const a=await this._setEepromArray(i,n);
          if(a){
            const i=[t.type.toString(16),"0x"+t.param.toString(16).padStart(4,"0")];
            this.deviceInfo.mouseCfg.keys[e]={
              value:i
            }
          }return a
        }return!1
      }async setMultimedia(e,t){
        if(console.log("[setMultimedia] 开始",{
          index:e,multimedia:t
        }),await this._getDeviceOnline()){
          const i=p.KeyFunction+4*e,n=new Uint8Array(4);
          n[0]=b.ShortcutKey,n[1]=e>>8,n[2]=255&e,n[3]=0,n[3]=this._getCrc(n),console.log("[setMultimedia] 写入 KeyFunction",{
            addr:i.toString(16),data:Array.from(n).map(e=>"0x"+e.toString(16).padStart(2,"0")).join(" ")
          });
          const a=await this._setEepromArray(i,n);
          if(console.log("[setMultimedia] KeyFunction 结果",a),!a)return console.error("[setMultimedia] KeyFunction 写入失败"),!1;
          await new Promise(e=>setTimeout(e,50));
          const r=p.ShortcutKey+32*e,s="string"==typeof t?parseInt(t.replace(/^0x/i,""),16):t,o=new Uint8Array(8);
          o[0]=2,o[1]=130,o[2]=255&s,o[3]=s>>8,o[4]=66,o[5]=255&s,o[6]=s>>8,o[7]=0,o[7]=this._getCrc(o);
          const c=await this._setEepromArray(r,o);
          if(c){
            for(let e=0;
            e<o.length;
            e++)this.flashData[r+e]=o[e];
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
        const i=t.slice(0,5),n=p.KeyFunction+4*e,a=new Uint8Array(4);
        if(a[0]=b.ShortcutKey,a[1]=e>>8,a[2]=255&e,a[3]=0,a[3]=this._getCrc(a),!await this._setEepromArray(n,a))return!1;
        await this._sleep(50);
        const s=p.ShortcutKey+32*e,o=[];
        o.push(2*i.length);
        for(let e=0;
        e<i.length;
        e++){
          const t=r.Z.textToHID(i[e]);
          if(!t){
            console.warn("[setShortcutKey] 未找到 HID 映射:",i[e]);
            continue
          }const n="string"==typeof t.type?parseInt(t.type,10):t.type;
          o.push(15&n|128),o.push(255&t.value),o.push(t.value>>8&255)
        }for(let e=0;
        e<i.length;
        e++){
          const t=r.Z.textToHID(i[i.length-1-e]);
          if(!t)continue;
          const n="string"==typeof t.type?parseInt(t.type,10):t.type;
          o.push(15&n|64),o.push(255&t.value),o.push(t.value>>8&255)
        }o.push(0);
        const c=Uint8Array.from(o);
        c[c.length-1]=this._getCrc(c);
        const l=await this._setEepromArray(s,c);
        if(l){
          for(let e=0;
          e<c.length;
          e++)this.flashData[s+e]=c[e];
          this.deviceInfo.mouseCfg.keys[e]={
            value:[b.ShortcutKey.toString(16),"0x"+e.toString(16).padStart(4,"0")]
          };
          const t=this._updateMouseShortcutKey(e);
          this.deviceInfo.mouseCfg.shortCutKey||(this.deviceInfo.mouseCfg.shortCutKey=[]),this.deviceInfo.mouseCfg.shortCutKey[e]=t,this._syncToStore()
        }return l
      }async setMacroName(e,t){
        if(await this._getDeviceOnline()){
          const i=this._stringToUTF8(t),n=new Uint8Array(31);
          n.fill(255),n[0]=i.length;
          for(let e=0;
          e<i.length&&e<30;
          e++)n[e+1]=i[e];
          const a=p.Macro+384*e,r=await this._setEepromArray(a,n);
          return r&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].name=t,this._syncToStore()),r
        }return!1
      }async setMacroContext(e,t){
        if(await this._getDeviceOnline()){
          const i=[];
          i[0]=t.length;
          for(let e=0;
          e<t.length;
          e++){
            const n=((0===t[e].status?2:1)<<6)+t[e].type;
            i.push(n),i.push(255&t[e].value),i.push(t[e].value>>8),i.push(t[e].delay>>8),i.push(255&t[e].delay)
          }i.push(0);
          const n=Uint8Array.from(i);
          n[n.length-1]=this._getCrc(n);
          const a=p.Macro+384*e+31,r=await this._setEepromArray(a,n);
          return r&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].contexts=t,this._syncToStore()),r
        }return!1
      }async setMacro(e,t){
        if(await this._getDeviceOnline()){
          const i=t.name,n=t.contexts,a=this._stringToUTF8(i),r=new Uint8Array(33+5*n.length);
          r.fill(255),r[0]=a.length;
          for(let e=0;
          e<a.length&&e<30;
          e++)r[e+1]=a[e];
          r[31]=n.length;
          const s=[];
          for(let e=0;
          e<n.length;
          e++){
            const t=((0===n[e].status?2:1)<<6)+n[e].type;
            s.push(t),s.push(255&n[e].value),s.push(n[e].value>>8),s.push(n[e].delay>>8),s.push(255&n[e].delay)
          }s.push(0);
          const o=Uint8Array.from(s);
          o[o.length-1]=this._getCrc(o)-n.length;
          for(let e=0;
          e<o.length;
          e++)r[32+e]=o[e];
          const c=p.Macro+384*e,l=await this._setEepromArray(c,r);
          return l&&(this.deviceInfo.mouseCfg.macros[e]||(this.deviceInfo.mouseCfg.macros[e]={
            name:"",contexts:[],cycleTimes:1
          }),this.deviceInfo.mouseCfg.macros[e].name=i,this.deviceInfo.mouseCfg.macros[e].contexts=n,this._syncToStore()),l
        }return!1
      }async restoreMacro(e){
        if(await this._getDeviceOnline()){
          const t=new Uint8Array(384);
          t.fill(255);
          const i={
            name:"",contexts:[],cycleTimes:1
          };
          this.deviceInfo.mouseCfg.macros[e]=i;
          const n=p.Macro+384*e,a=await this._setEepromArray(n,t);
          return a&&this._syncToStore(),a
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
          const i=await this._sendCommandWithValue(m.SetDongleRGB,Array.from(e));
          return i&&await this._persistDongleRGBToEeprom(),i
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
          const i=await this._setMouseLight();
          return i&&this._syncToStore(),i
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
        const e=await this._sendCommand(m.ClearSetting);
        await this._sleep(1500);
        try{
          this.deviceInfo.connectState=I.Connecting,await this._readMouseFlash(),await this._getCurrentConfig(),await this._getDeviceVersion(),await this._getDongleVersion(),await this._getDongleRGB(),this.deviceInfo.isWired||await this._getLongDistance(),this.deviceInfo.connectState=I.Connected,this._syncToStore()
        }catch(e){
          console.warn("[JiangmengHIDDevice] deviceRestore 后重读参数失败",e)
        }return e
      }async setDeviceProfile(e){
        const t=Math.max(0,Math.min(3,e));
        if(!await this._getDeviceOnline())return!1;
        if(!await this._sendCommandWithValue(m.SetCurrentConfig,[t]))return!1;
        this.deviceInfo.profile=t,this.deviceInfo.connectState=I.Connected,this._syncToStore();
        const i=++this._profileSeq;
        return(async()=>{
          try{
            if(await this._sleep(200),this._profileSeq!==i)return;
            if(await this._readMouseFlash(),await this._getDongleRGB(),this._profileSeq!==i)return;
            this.deviceInfo.connectState=I.Connected,this._syncToStore(),(0,g.yv)()
          }catch{

          }
        })(),!0
      }async setLongDistance(e){
        if(!await this._getDeviceOnline())return!1;
        const t=[1===e?1:0,0,0,0,0,0,0,0,0,0];
        await this._sendCommandWithValue(m.SetLongRangeMode,t),await this._sleep(20);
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
        e.fill(0),e[0]=m.DongleEnterPair,e[4]=2,e[5]=0,e[6]=0,e[7]=255&this.pairCID,e[15]=239;
        const t=this._getCrc(e);
        return e[15]=t-f,await this._sendHIDBuffer(e)
      }async getPairResult(){
        return await this._sendCommand(m.GetPairState),await new Promise(e=>setTimeout(e,60)),this.pairResult
      }async getDeviceVersion(){
        const e=new Uint8Array(64);
        return e.fill(0),e[0]=f,e[1]=m.ReadVersionID,await this._sendHIDBuffer(e),await new Promise(e=>setTimeout(e,100)),this.deviceInfo.version?.device||""
      }async getDongleVersion(){
        const e=new Uint8Array(64);
        return e.fill(0),e[0]=f,e[1]=m.GetDongleVersion,await this._sendHIDBuffer(e),await new Promise(e=>setTimeout(e,100)),this.deviceInfo.version?.dongle||""
      }async writeMouseFlash(e){
        if(!await this._getDeviceOnline())return!1;
        const t=Math.min(e.length,512);
        if(t<=0)return!1;
        let i=!0;
        for(let n=0;
        n<t;
        n+=10){
          const a=Math.min(10,t-n),r=e.subarray(n,n+a),s=await this._setEepromArray(n,r);
          if(i=i&&s,!s)break;
          await this._sleep(20)
        }return!!i&&(this.flashData.set(e.subarray(0,t)),await this.readBoardFlash({
          applyPeripheralSync:!0
        }),this.deviceInfo.connectState=I.Connected,this._syncToStore(),!0)
      }async readBoardFlash(e){
        let t;
        const i=this._configMutex;
        this._configMutex=new Promise(e=>{
          t=e
        }),await i;
        try{
          this.deviceInfo.connectState=I.Connecting,this.flashData.fill(255),await this._readDeviceFlash(0,512),"3955"===String(this.deviceInfo.mouseCfg?.sensor?.type).trim()&&await this._readDeviceFlash(p.Sensor3955DPI,p.Sensor3955DPI+48),await this._updateMouseInfo(),await this._getMouseFunctionKeys(),(e?.applyPeripheralSync??e?.applyDongleRGB??!1)&&(await this._applyDongleRGBAfterBoardWrite(),await this._applyLongDistanceAfterBoardWrite()),this.deviceInfo.connectState=I.Connected
        }finally{
          t()
        }
      }async readMouseFlash(){
        await this.readBoardFlash()
      }async setButtonTrigger(e,t){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const i=0===e?p.LeftTrigger:p.RightTrigger,n=0===e?"left":"right",a=await this._setEepromValue(i,t);
        return a&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[n].triggerPoint=t,this._syncToStore()),a
      }async setButtonFastTrigger(e,t,i){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const n=((1&t)<<7)+(127&i),a=0===e?p.LeftFastTrigger:p.RightFastTrigger,r=0===e?"left":"right",s=await this._setEepromValue(a,n);
        return s&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[r].fastTriggerState=1&t,this.deviceInfo.mouseCfg.trigger[r].fastTrigger=127&i,this._syncToStore()),s
      }async setButtonTactileFeedback(e,t,i){
        if(!await this._getDeviceOnline())return!1;
        this._ensureTriggerCfg();
        const n=((1&t)<<7)+(15&i),a=0===e?p.LeftTactileFeedback:p.RightTactileFeedback,r=0===e?"left":"right",s=await this._setEepromValue(a,n);
        return s&&this.deviceInfo.mouseCfg.trigger&&(this.deviceInfo.mouseCfg.trigger[r].buttonSound=1&t,this.deviceInfo.mouseCfg.trigger[r].tactileFeedback=15&i,this._syncToStore()),s
      }async setMagneticMicroswitchCal(e,t=0,i=3){
        if(!await this._getDeviceOnline())return!1;
        1===e&&(this.driverOnlineFlag=!0,await this._setPCDriverStatus(1));
        const n=Array.from({
          length:8
        },()=>0);
        n[0]=e?1:0,n[1]=t,n[2]=i;
        const a=await this._sendCommandWithValue(m.SetMagneticMicroswitchCal,n);
        if(!this.isInductiveTriggerModule())if(a&&1===e){
          this._hallCalibratingActive=!0,this._ensureTriggerCfg();
          const e=this.deviceInfo.mouseCfg.magneticMicroswitchCal;
          e&&(e.state=1,e.type=t,e.key=i,e.left.pressCalCompleted=!1,e.left.releaseCalCompleted=!1,e.right.pressCalCompleted=!1,e.right.releaseCalCompleted=!1,this._syncToStore())
        }else a&&0===e&&(this._hallCalibratingActive=!1);
        return a
      }
    }
  },79538:(e,t,i)=>{
    i.d(t,{
      Z:()=>r
    });
    const n={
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
    let a=null;
    const r={
      keyToHID:function(e){
        return n[e]||null
      },HIDToKey:function(e){
        for(const t in n)if(n[t].type==e.type&&n[t].value==e.value)return n[t];
        return null
      },textToHID:function(e){
        for(const t in n)if(n[t].text==e)return n[t];
        return null
      },hidUsageToEventCode:function(e){
        return function(){
          if(a)return a;
          const e=new Map;
          for(const t of Object.keys(n)){
            const i=n[t];
            "number"==typeof i.type&&1===i.type&&(e.has(i.value)||e.set(i.value,t))
          }return a=e,e
        }().get(Math.trunc(e))
      }
    }
  },91342:(e,t,i)=>{
    i.d(t,{
      Z:()=>s
    });
    const n=new Set([8,4,2,1,16,32,64]);
    function a(e){
      const t=255&e;
      if(function(e){
        return n.has(255&e)
      }(t))return t>=16?t/16*2e3:1e3/t
    }function r(e){
      const t=Array.isArray(e)?[]:{

      };
      for(const i in e)Object.prototype.hasOwnProperty.call(e,i)&&("object"==typeof e[i]&&null!==e[i]?t[i]=r(e[i]):t[i]=e[i]);
      return t
    }const s={
      String_To_Hex:function(e){
        return parseInt(e,16)
      },reportRateHzFromFlashByte:a,ReportRate_To_FlashData:function(e){
        let t=1;
        return t=e>1e3?e/1e3*16:1e3/e,t
      },FlashData_To_ReportRate:function(e){
        return a(e)??1e3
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
        return t.map(t=>Array.isArray(t)?e(t):"object"==typeof t&&null!==t?r(t):t)
      }
    }
  },85689:(e,t,i)=>{
    i.r(t),i.d(t,{
      JIANGMENG_BOARD_BLOB_SIZE:()=>c,JIANGMENG_BOARD_MAIN_SIZE:()=>s,JIANGMENG_BOARD_SHORTCUT_SIZE:()=>o,JIANGMENG_BOARD_SNAPSHOT_FORMAT:()=>r,JIANGMENG_MAX_CLOUD_CONFIGS:()=>d,JIANGMENG_MAX_CUSTOM_CONFIGS:()=>u,JIANGMENG_PROFILE_COUNT:()=>l,applyBoardBlobToBuffer:()=>Y,buildBoardBlobFromCloudConfig:()=>J,buildBoardBlobFromModelCfg:()=>z,buildDefaultBoardBlob:()=>ce,createJiangmengBoardSnapshot:()=>$,extractBoardBlob:()=>Z,humanizeJiangmengDpiValue:()=>V,isJiangmengBoardConfigEnabled:()=>le,isJiangmengBoardSnapshot:()=>U,normalizeBoardBlob:()=>j,parseBoardBlobToConfig:()=>W,parseJiangmengTriggerFromBoardBlob:()=>oe,resolveJiangmengBoardBlobFromPayload:()=>Q,validateBoardBlob:()=>X
    });
    var n=i(91342),a=i(80883);
    const r="jiangmeng-board-v1",s=256,o=256,c=a._3.boardConfig?.blobSize??s+o,l=a._3.boardConfig?.profileCount??4,u=a._3.boardConfig?.maxCustomConfigs??20,d=a._3.boardConfig?.maxCloudConfigs??20,g=0,h=2,f=4,m=10,p=12,v=44,y=76,_=78,D=80,b=82,S=96,I=288,C=160,w=169,x=171,M=172,P=173,F=175,T=177,R=181,B=183,A=185,N=189,L=191,E=225;
    function K(e){
      return!(E+1>=e.length)&&85==(e[E]+e[E+1]&255)&&0!==e[E]
    }function k(e){
      if(!Array.isArray(e)||e.length<2)return{
        type:1,param:256
      };
      const t=Number.parseInt(String(e[0]),16)||Number(e[0])||1,i=String(e[1]);
      return{
        type:t,param:Number.parseInt(i.replace(/^0x/i,""),16)||0
      }
    }function O(e,t){
      return[255&e,t>>8&255,255&t]
    }function V(e){
      const t=Number(e);
      return!Number.isFinite(t)||t<=0?800:t>=50&&t%50==0?t:50*(Math.floor(t)+1)
    }function G(e){
      let t=Math.max(50,Math.round(Number(e)||800));
      t=50*Math.round(t/50);
      let i=0,n=t;
      Math.round(t/50)-1>1023&&(Math.round(t/4/50)-1<=1023?(i=3,n=50*Math.round(t/4/50)):(i=1,n=50*Math.round(t/2/50)));
      let a=Math.round(n/50)-1;
      a=Math.max(0,Math.min(1023,a));
      const r=a>>8&3,s=255&a;
      return[s,s,r<<6|r<<2|(3&i)<<4|3&i,0]
    }function H(e,t){
      const i=e[t]??0,n=e[t+2]??0;
      return function(e,t){
        let i=50*(Math.max(0,Math.floor(e))+1);
        return 1&~t||(i*=2),2&~t||(i*=2),i
      }(i+((12&n)>>2<<8),3&n)
    }function q(e,t){
      const i=S+4*t;
      if(i+2>=e.length)return["1","0x0100"];
      const n=e[i]??1,a=(e[i+1]??0)<<8|(e[i+2]??0);
      return[String(n),`0x${a.toString(16).padStart(4,"0")}`]
    }function U(e){
      return"object"==typeof e&&null!==e&&e.format===r&&"object"==typeof e.config&&null!==e.config
    }function W(e){
      const t=j(e instanceof Uint8Array?Array.from(e):e)??new Array(c).fill(255),i=Math.max(1,Math.min(8,t[h]??6)),a=[];
      for(let e=0;
      e<i;
      e++){
        const i=p+4*e,r=v+4*e;
        a.push({
          index:e,value:H(t,i),color:n.Z.Buffer_To_Color(t,r)
        })
      }const r=[];
      for(let e=0;
      e<6;
      e++)r.push({
        index:e,value:q(t,e)
      });
      const s={
        mode:t[y]??0,brightness:t[_]??5,speed:t[D]??3,show:0!==(t[b]??1)
      };
      let o;
      return I+5<t.length&&(o={
        mode:t[I]??1,color:n.Z.Buffer_To_Color(t,I+1),speed:t[I+4]??9,brightness:t[I+5]??9,time:1
      }),{
        keys:r,defaultDpi:Math.max(0,Math.min(i-1,t[f]??0)),dpis:a,reportRate:n.Z.FlashData_To_ReportRate(t[g]??1),sensorMode:t[A]??0,lod:t[m]??1,performance:t[w]??8,performanceState:0!==(t[R]??0),ripple:0!==(t[T]??0),angle:0!==(t[F]??0),motionSync:0!==(t[x]??1),sleepTime:t[P]??6,dpiEffect:s,dongleRGBBar:o,longDistance:0!==(t[M]??0),fps20k:K(t),angleTune:(l=t[N]??0,l>127?l-256:l)
      };
      var l
    }function $(e){
      const t=j(e instanceof Uint8Array?Array.from(e):e);
      return{
        format:r,config:W(t??[])
      }
    }function J(e){
      return z({
        ...e,defaultDebounce:e.performance??8
      })
    }function Q(e){
      return U(e)?J(e.config):"object"==typeof e&&null!==e&&!Array.isArray(e)&&"keys"in e&&"dpis"in e?J(e):j(e)
    }function Z(e){
      const t=e instanceof Uint8Array?e:new Uint8Array(e),i=new Array(c).fill(255),n=Math.min(c,t.length);
      for(let e=0;
      e<n;
      e++)i[e]=255&t[e];
      return i
    }function j(e){
      if(!Array.isArray(e)||0===e.length)return null;
      const t=new Array(c).fill(255),i=Math.min(c,e.length);
      for(let n=0;
      n<i;
      n++){
        const i=Number(e[n]);
        t[n]=Number.isFinite(i)?Math.max(0,Math.min(255,Math.floor(i))):255
      }return t
    }function X(e){
      return Uint8Array,e.length>=s
    }function Y(e,t){
      const i=t instanceof Uint8Array?t:new Uint8Array(t),n=Math.min(c,i.length,e.length);
      e.set(i.subarray(0,n))
    }function z(e){
      const t=new Array(c).fill(255);
      t[g]=n.Z.ReportRate_To_FlashData(e.reportRate??1e3);
      const i=Array.isArray(e.dpis)?e.dpis:[],a=Math.max(1,Math.min(8,i.length||6));
      if(t[h]=a,t[f]=Math.max(0,Math.min(a-1,Number(e.defaultDpi??0))),t[m]=255&Number(e.lod??1),t[w]=255&Number(e.defaultDebounce??8),t[x]=e.motionSync?1:0,t[M]=e.longDistance?1:0,t[P]=255&Number(e.sleepTime??6),t[F]=e.angle?1:0,t[T]=e.ripple?1:0,t[R]=e.performanceState?1:0,t[B]=255&Number(e.performance??6),t[A]=255&Number(e.sensorMode??0),void 0!==e.angleTune){
        const i=function(e){
          const t=Math.max(-128,Math.min(127,Math.round(e)));
          return t<0?t+256:t
        }(e.angleTune);
        t[N]=i,t[L]=0!==e.angleTune?1:0
      }!function(e,t){
        E+1>=e.length||(t?(e[E]=1,e[E+1]=84):(e[E]=0,e[E+1]=85))
      }(t,Boolean(e.fps20k));
      for(let e=0;
      e<Math.min(8,i.length);
      e++){
        const a=i[e],r=p+4*e,s=G(Number(a?.value??800));
        t[r]=s[0],t[r+1]=s[1],t[r+2]=s[2];
        const o=n.Z.Color_To_Buffer(String(a?.color??"rgb(255,255,255)")),c=v+4*e;
        t[c]=o[0],t[c+1]=o[1],t[c+2]=o[2]
      }const r=e.dpiEffect??{
        mode:0,brightness:5,speed:3,show:!0
      };
      t[y]=255&Number(r.mode??0),t[_]=255&Number(r.brightness??5),t[D]=255&Number(r.speed??3),t[b]=!1===r.show?0:1;
      const s=e.dongleRGBBar;
      if(s&&I+6<c){
        t[I]=255&Number(s.mode??1);
        const e=n.Z.Color_To_Buffer(String(s.color??"rgb(255,0,0)"));
        t[I+1]=e[0],t[I+2]=e[1],t[I+3]=e[2],t[I+4]=255&Number(s.speed??9),t[I+5]=255&Number(s.brightness??9)
      }const o=Array.isArray(e.keys)?e.keys:[];
      for(let e=0;
      e<o.length;
      e++){
        const i=o[e],{
          type:n,param:a
        }=k(i?.value),r=S+4*Number(i?.index??e);
        if(r+3>=c)continue;
        const s=O(n,a);
        t[r]=s[0],t[r+1]=s[1],t[r+2]=s[2]
      }return t[C]=0,t
    }const ee=239,te=241,ie=243,ne=245,ae=247,re=249;
    function se(e,t){
      return!(t+1>=e.length)&&85==(e[t]+e[t+1]&255)
    }function oe(e){
      const t=e instanceof Uint8Array?Array.from(e):e,i={
        triggerPoint:4,fastTriggerState:1,fastTrigger:0,tactileFeedback:0,buttonSound:0
      },n={
        triggerPoint:4,fastTriggerState:1,fastTrigger:0,tactileFeedback:0,buttonSound:0
      };
      if(se(t,ee)&&(i.triggerPoint=t[ee]??i.triggerPoint),se(t,te)){
        const e=t[te]??0;
        i.fastTriggerState=e>>7,i.fastTrigger=127&e
      }if(se(t,ie)){
        const e=t[ie]??0;
        i.buttonSound=e>>7,i.tactileFeedback=15&e
      }if(se(t,ne)&&(n.triggerPoint=t[ne]??n.triggerPoint),se(t,ae)){
        const e=t[ae]??0;
        n.fastTriggerState=e>>7,n.fastTrigger=127&e
      }if(se(t,re)){
        const e=t[re]??0;
        n.buttonSound=e>>7,n.tactileFeedback=15&e
      }return{
        left:i,right:n
      }
    }function ce(e,t){
      const i=(0,a.Ox)(e,t);
      return i?z(i):new Array(c).fill(255)
    }function le(){
      return!1!==a._3.boardConfig?.supportCustom&&!1!==a._3.boardConfig?.supportCloud
    }
  },6403:(e,t,i)=>{
    i.d(t,{
      $n:()=>n.$n,CX:()=>o,H2:()=>n.H2,PR:()=>c,Uh:()=>r,Z3:()=>s,ZK:()=>n.ZK,_A:()=>d,cQ:()=>n.cQ,cg:()=>n.cg,j:()=>l,vV:()=>u,z_:()=>n.z_
    });
    var n=i(46133);
    const a=e=>`0x${e.toString(16).padStart(2,"0")}`,r={
      Disabled:`${a(n.H2.Disable)},0x0000`,Left:`${a(n.H2.MouseKey)},0x0100`,Right:`${a(n.H2.MouseKey)},0x0200`,Middle:`${a(n.H2.MouseKey)},0x0400`,Forward:`${a(n.H2.MouseKey)},0x1000`,Backward:`${a(n.H2.MouseKey)},0x0800`
    },s={
      Profile1:`${a(n.H2.ProfileSwitch)},0x0100`,Profile2:`${a(n.H2.ProfileSwitch)},0x0200`,Profile3:`${a(n.H2.ProfileSwitch)},0x0300`,Profile4:`${a(n.H2.ProfileSwitch)},0x0400`,Cycle:`${a(n.H2.ProfileSwitch)},0x0500`
    },o={
      Increase:`${a(n.H2.DPISwitch)},0x0200`,Decrease:`${a(n.H2.DPISwitch)},0x0300`,Cycle:`${a(n.H2.DPISwitch)},0x0100`
    },c={
      TiltLeft:`${a(n.H2.LeftRightRoll)},0x0100`,TiltRight:`${a(n.H2.LeftRightRoll)},0x0200`,ScrollUp:`${a(n.H2.UpDownRoll)},0x0100`,ScrollDown:`${a(n.H2.UpDownRoll)},0x0200`
    },l={
      BrightnessUp:"1005,0x006F",BrightnessDown:"1005,0x0070",MediaPlayer:"1005,0x0183",Stop:"1005,0x00B7",PlayPause:"1005,0x00CD",MyComputer:"1005,0x0194",PrevTrack:"1005,0x00B6",NextTrack:"1005,0x00B5",Mute:"1005,0x00E2",VolumeUp:"1005,0x00E9",VolumeDown:"1005,0x00EA",Email:"1005,0x018A",HomePage:"1005,0x0223",Search:"1005,0x0221",Refresh:"1005,0x0227",Calculator:"1005,0x0192",WebForward:"1005,0x0225",WebBack:"1005,0x0224",WebStop:"1005,0x0226"
    },u=[{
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
  },80883:(e,t,i)=>{
    i.d(t,{
      Ox:()=>a,dq:()=>r,_3:()=>n
    });
    const n=JSON.parse('{"vid":"0x3554","pid":{"mouse":{"wireless":["0xF59F","0xFB35","0xFB45","0xFB48","0xF5B2","0xF5B5","0xF5D5","0xF517","0xF510"],"wired":["0xF5A0","0xFB47","0xF5B3","0xF511","0xF515","0xFB36"]}},"showBatteryValue":true,"boardConfig":{"profileCount":4,"blobSize":512,"supportCustom":true,"supportCloud":true,"maxCustomConfigs":20,"maxCloudConfigs":20},"mouse":[{"cid":41,"cfg":[{"mid":2,"sensor":"3395","maxDpi":26000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[178,340],"index":0,"value":["1","0x0100"]},{"location":[64,256],"index":1,"value":["1","0x0200"]},{"location":[150,220],"index":2,"value":["1","0x0400"]},{"location":[378,318],"index":4,"value":["1","0x1000"]},{"location":[480,238],"index":3,"value":["1","0x0800"]},{"location":[328,100],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":12000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":3,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,350],"index":0,"value":["1","0x0100"]},{"location":[108,265],"index":1,"value":["1","0x0200"]},{"location":[192,232],"index":2,"value":["1","0x0400"]},{"location":[412,280],"index":4,"value":["1","0x1000"]},{"location":[485,240],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":42000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":4,"sensor":"3395","maxDpi":32000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]}],"defaultDpi":1,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,0,255)"},{"index":2,"value":1600,"color":"rgb(96, 252, 46)"},{"index":3,"value":2400,"color":"rgb(255,255,0)"},{"index":4,"value":3200,"color":"rgb(0,255,255)"},{"index":5,"value":6400,"color":"rgb(242, 46, 253)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":5,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,326],"index":0,"value":["1","0x0100"]},{"location":[120,265],"index":1,"value":["1","0x0200"]},{"location":[200,232],"index":2,"value":["1","0x0400"]},{"location":[385,268],"index":4,"value":["1","0x1000"]},{"location":[442,222],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":6,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[222,340],"index":0,"value":["1","0x0100"]},{"location":[100,274],"index":1,"value":["1","0x0200"]},{"location":[190,230],"index":2,"value":["1","0x0400"]},{"location":[408,290],"index":4,"value":["1","0x1000"]},{"location":[472,230],"index":3,"value":["1","0x0800"]},{"location":[310,120],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":7,"sensor":"3395","maxDpi":32000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[218,326],"index":0,"value":["1","0x0100"]},{"location":[120,265],"index":1,"value":["1","0x0200"]},{"location":[200,232],"index":2,"value":["1","0x0400"]},{"location":[404,270],"index":4,"value":["1","0x1000"]},{"location":[460,242],"index":3,"value":["1","0x0800"]},{"location":[310,140],"index":5,"value":["2","0x0100"]}],"defaultDpi":1,"dpis":[{"index":0,"value":800,"color":"rgb(255,0,0)"},{"index":1,"value":1600,"color":"rgb(0,255,0)"},{"index":2,"value":2400,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,255,0)"},{"index":4,"value":6400,"color":"rgb(0,255,255)"},{"index":5,"value":26000,"color":"rgb(255,0,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"sleepTime":3,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"longDistance":false},{"mid":8,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[260,126],"index":0,"value":["1","0x0100"]},{"location":[380,126],"index":1,"value":["1","0x0200"]},{"location":[321,140],"index":2,"value":["1","0x0400"]},{"location":[200,210],"index":4,"value":["1","0x1000"]},{"location":[203,279],"index":3,"value":["1","0x0800"]},{"location":[260,230],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":9,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[178,340],"index":0,"value":["1","0x0100"]},{"location":[64,256],"index":1,"value":["1","0x0200"]},{"location":[150,220],"index":2,"value":["1","0x0400"]},{"location":[378,318],"index":4,"value":["1","0x1000"]},{"location":[480,238],"index":3,"value":["1","0x0800"]},{"location":[328,100],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"lightEffect":{"mode":0,"brightness":3,"speed":8,"movingOffState":false,"show":false},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":10,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]},{"location":[420,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(0,255,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(255,0,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":11,"sensor":"3395","maxDpi":30000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[246,100],"index":0,"value":["1","0x0100"]},{"location":[396,100],"index":1,"value":["1","0x0200"]},{"location":[320,100],"index":2,"value":["1","0x0400"]},{"location":[194,188],"index":4,"value":["1","0x1000"]},{"location":[198,270],"index":3,"value":["1","0x0800"]},{"location":[420,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":12,"sensor":"3950","maxDpi":42000,"driverOnline":false,"minDebounce":0,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[222,340],"index":0,"value":["1","0x0100"]},{"location":[100,274],"index":1,"value":["1","0x0200"]},{"location":[190,230],"index":2,"value":["1","0x0400"]},{"location":[408,290],"index":4,"value":["1","0x1000"]},{"location":[472,230],"index":3,"value":["1","0x0800"]},{"location":[310,120],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":[13,14,15],"sensor":"3395","maxDpi":26000,"driverOnline":false,"minDebounce":8,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[265,134],"index":0,"value":["1","0x0100"]},{"location":[372,134],"index":1,"value":["1","0x0200"]},{"location":[322,148],"index":2,"value":["1","0x0400"]},{"location":[200,206],"index":4,"value":["1","0x1000"]},{"location":[202,272],"index":3,"value":["1","0x0800"]},{"location":[386,296],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":26000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":false,"FpsScanShow":false,"supportAngleTune":false,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":16,"sensor":"3955","maxDpi":50000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[216,330],"index":0,"value":["1","0x0100"]},{"location":[114,290],"index":1,"value":["1","0x0200"]},{"location":[168,272],"index":2,"value":["1","0x0400"]},{"location":[354,288],"index":4,"value":["1","0x1000"]},{"location":[418,242],"index":3,"value":["1","0x0800"]},{"location":[440,300],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false},{"mid":17,"sensor":"3955","maxDpi":50000,"driverOnline":false,"minDebounce":1,"defaultDebounce":8,"maxDebounce":15,"keys":[{"location":[216,330],"index":0,"value":["1","0x0100"]},{"location":[114,290],"index":1,"value":["1","0x0200"]},{"location":[200,228],"index":2,"value":["1","0x0400"]},{"location":[390,288],"index":4,"value":["1","0x1000"]},{"location":[452,242],"index":3,"value":["1","0x0800"]},{"location":[440,330],"index":5,"value":["2","0x0100"]}],"defaultDpi":2,"dpis":[{"index":0,"value":400,"color":"rgb(255,0,0)"},{"index":1,"value":800,"color":"rgb(0,255,0)"},{"index":2,"value":1600,"color":"rgb(0,0,255)"},{"index":3,"value":3200,"color":"rgb(255,0,255)"},{"index":4,"value":6400,"color":"rgb(255,255,0)"},{"index":5,"value":30000,"color":"rgb(0,255,255)"}],"reportRate":1000,"sensorMode":0,"lod":1,"performanceState":false,"performance":6,"ripple":false,"angle":false,"fps20k":false,"motionSync":true,"receiverLightShow":true,"FpsScanShow":true,"supportAngleTune":true,"sleepTime":6,"dpiEffect":{"mode":0,"brightness":5,"speed":3,"show":true},"dongleRGBBar":{"mode":1,"color":"rgb(255,0,0)","speed":9,"brightness":9,"time":1},"longDistance":false}]}]}');
    function a(e,t){
      const i=n.mouse?.find(t=>t.cid===e);
      if(i)return i.cfg.find(e=>function(e,t){
        return Array.isArray(e)?e.includes(t):e===t
      }(e.mid,t))
    }const r=n.boardConfig??{
      profileCount:4,blobSize:512,supportCustom:!0,supportCloud:!0,maxCustomConfigs:20,maxCloudConfigs:20
    }
  },63548:(e,t,i)=>{
    i.r(t),i.d(t,{
      DPIKey:()=>o.CX,DPI_EFFECT_OPTIONS:()=>o.vV,DeviceConnectState:()=>o.$n,DevicePairResult:()=>o.ZK,GlobalDeviceManager:()=>n.default,JIANGMENG_BOARD_BLOB_SIZE:()=>l.JIANGMENG_BOARD_BLOB_SIZE,JIANGMENG_BOARD_MAIN_SIZE:()=>l.JIANGMENG_BOARD_MAIN_SIZE,JIANGMENG_BOARD_SHORTCUT_SIZE:()=>l.JIANGMENG_BOARD_SHORTCUT_SIZE,JIANGMENG_BOARD_SNAPSHOT_FORMAT:()=>l.JIANGMENG_BOARD_SNAPSHOT_FORMAT,JIANGMENG_MAX_CLOUD_CONFIGS:()=>l.JIANGMENG_MAX_CLOUD_CONFIGS,JIANGMENG_MAX_CUSTOM_CONFIGS:()=>l.JIANGMENG_MAX_CUSTOM_CONFIGS,JIANGMENG_PROFILE_COUNT:()=>l.JIANGMENG_PROFILE_COUNT,JiangmengBatteryHandle:()=>s.ZP,JiangmengHIDDevice:()=>a.default,JiangmengHIDHandle:()=>n.default,JiangmengHIDKey:()=>r.Z,LIGHT_MODE_OPTIONS:()=>o._A,MouseKey:()=>o.Uh,MouseKeyFunction:()=>o.H2,MultimediaKey:()=>o.j,PERFORMANCE_OPTIONS:()=>o.cg,ProfileKey:()=>o.Z3,REPORT_RATES:()=>o.cQ,SENSOR_MODE_OPTIONS:()=>o.z_,WheelKey:()=>o.PR,applyBoardBlobToBuffer:()=>l.applyBoardBlobToBuffer,buildBoardBlobFromCloudConfig:()=>l.buildBoardBlobFromCloudConfig,buildBoardBlobFromModelCfg:()=>l.buildBoardBlobFromModelCfg,buildDefaultBoardBlob:()=>l.buildDefaultBoardBlob,createJiangmengBoardSnapshot:()=>l.createJiangmengBoardSnapshot,extractBoardBlob:()=>l.extractBoardBlob,findMouseModelCfg:()=>c.Ox,humanizeJiangmengDpiValue:()=>l.humanizeJiangmengDpiValue,isJiangmengBoardConfigEnabled:()=>l.isJiangmengBoardConfigEnabled,isJiangmengBoardSnapshot:()=>l.isJiangmengBoardSnapshot,jiangmengBoardConfig:()=>c.dq,jiangmengKeyRemapApi:()=>p,jiangmengLightingApi:()=>m,jiangmengMacroApi:()=>C,jiangmengMouseBasicApi:()=>h,jiangmengPerformanceApi:()=>f.ZP,jiangmengTriggerApi:()=>w,mouseDeviceCfg:()=>c._3,normalizeBoardBlob:()=>l.normalizeBoardBlob,parseBoardBlobToConfig:()=>l.parseBoardBlobToConfig,parseJiangmengTriggerFromBoardBlob:()=>l.parseJiangmengTriggerFromBoardBlob,resolveJiangmengBoardBlobFromPayload:()=>l.resolveJiangmengBoardBlobFromPayload,sdkApi:()=>T,validateBoardBlob:()=>l.validateBoardBlob
    });
    var n=i(66221),a=i(49817),r=i(79538),s=i(83374),o=i(6403),c=i(80883),l=i(85689),u=i(46133);
    const d=e=>{
      if("string"==typeof e)return e;
      if(e&&"object"==typeof e){
        const t=e,i=Number(t.r??t.red??t.R??255),n=Number(t.g??t.green??t.G??255),a=Number(t.b??t.blue??t.B??255);
        return`rgb(${Math.max(0,Math.min(255,i))},${Math.max(0,Math.min(255,n))},${Math.max(0,Math.min(255,a))})`
      }return"rgb(255,255,255)"
    },g={
      getDevices:async()=>{
        const e=u.HW.getAllDevices();
        return e.length>0?{
          ...(0,u.mI)("获取设备成功"),data:e.map(e=>({
            stableId:e
          }))
        }:{
          ...(0,u.bK)("没有设备连接"),data:[]
        }
      },init:async e=>{
        try{
          return await u.HW.init("jiangmeng"),{
            ...(0,u.mI)("初始化成功"),data:null
          }
        }catch(e){
          return{
            ...(0,u.bK)("初始化失败"),data:null
          }
        }
      },getDevicesInfo:async()=>{
        try{
          await u.HW.init("jiangmeng");
          const e=u.HW.getAllDevices();
          if(!e||0===e.length)return{
            ...(0,u.bK)("获取设备信息失败"),data:null
          };
          const t=n.default.deviceInfo;
          return t?.deviceOpen?{
            ...(0,u.mI)("获取设备信息成功"),data:t
          }:{
            ...(0,u.bK)("获取设备信息失败"),data:null
          }
        }catch(e){
          return{
            ...(0,u.bK)("获取设备信息异常"),data:null
          }
        }
      },getDPI:async()=>{
        const e=n.default.deviceInfo;
        return e&&e.mouseCfg?{
          ...(0,u.mI)("获取 DPI 成功"),data:{
            currentDpi:e.mouseCfg.currentDpi,maxDpiStage:e.mouseCfg.maxDpiStage,dpis:e.mouseCfg.dpis
          }
        }:{
          ...(0,u.bK)("获取 DPI 失败"),data:null
        }
      },setDPI:async e=>{
        const t=Number(e?.gear),i=Number(e?.dpiValue??e?.value),a=Number(e?.maxGear),r=e?.color;
        if(!0===e?.colorOnly){
          if(!Number.isFinite(t)||null==r)return{
            ...(0,u.bK)("缺少 DPI 颜色参数"),data:null
          };
          const e=Math.max(0,t-1),i=d(r);
          return await n.default.Set_MS_DPIColor(e,i)?{
            ...(0,u.mI)("设置 DPI 颜色成功"),data:!0
          }:{
            ...(0,u.bK)("设置 DPI 颜色失败"),data:null
          }
        }let s=!0;
        if(Number.isFinite(t)&&Number.isFinite(i)){
          const e=Math.max(0,t-1);
          s=await n.default.Set_MS_DPIValue(e,i)&&s
        }else{
          if(!Number.isFinite(i))return{
            ...(0,u.bK)("缺少 DPI 参数"),data:null
          };
          s=await n.default.Set_MS_CurrentDPI(i)&&s
        }if(Number.isFinite(a)&&(s=await n.default.Set_MS_MaxDPI(a)&&s),Number.isFinite(t)&&null!=r){
          const e=Math.max(0,t-1),i=d(r);
          s=await n.default.Set_MS_DPIColor(e,i)&&s
        }return s?{
          ...(0,u.mI)("设置 DPI 成功"),data:!0
        }:{
          ...(0,u.bK)("设置 DPI 失败"),data:null
        }
      },setAnotherDPI:async e=>{
        const t=Number(e?.gear),i=Number(e?.dpiXValue),a=Number(e?.dpiYValue);
        if(!Number.isFinite(t)||!Number.isFinite(i))return{
          ...(0,u.bK)("缺少 DPI 参数"),data:null
        };
        const r=Math.max(0,t-1),s=Number.isFinite(a)?a:i;
        let o=await n.default.Set_MS_DPIValue_XYAxis(r,i,s);
        if(null!=e?.color){
          const t=d(e.color);
          o=await n.default.Set_MS_DPIColor(r,t)&&o
        }return o?{
          ...(0,u.mI)("设置 DPI 成功"),data:!0
        }:{
          ...(0,u.bK)("设置 DPI 失败"),data:null
        }
      },getReportRate:async()=>{
        const e=n.default.deviceInfo;
        return e&&e.mouseCfg?{
          ...(0,u.mI)("获取回报率成功"),data:e.mouseCfg.reportRate
        }:{
          ...(0,u.bK)("获取回报率失败"),data:null
        }
      },setReportRate:async e=>{
        const t=await n.default.Set_MS_ReportRate(e.value);
        return t?{
          ...(0,u.mI)("设置回报率成功"),data:t
        }:{
          ...(0,u.bK)("设置回报率失败"),data:null
        }
      },getState:async(e,t)=>{
        try{
          const t=n.default.deviceInfo;
          if(!t)return null;
          const i=Array.isArray(t?.mouseCfg?.keys)&&t.mouseCfg.keys.length>0?t.mouseCfg.keys:e,a=Number(t?.mouseCfg?.keysCount)||(Array.isArray(i)?i.length:0),r=(t.mouseCfg?.dpis||[]).map(e=>({
            ...e,color:(0,u.l7)(e?.color)
          })),s=t.mouseCfg||{

          },o=s.trigger,c=s.magneticMicroswitchCal;
          return{
            code:200,message:"success",data:{
              ...t,mouseCfg:{
                ...s,keys:i,keysCount:a,dpis:r.length>0?r:s.dpis,trigger:o?{
                  left:{
                    ...o.left
                  },right:{
                    ...o.right
                  }
                }:o,magneticMicroswitchCal:c?{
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
          return await n.default.Device_Close(),{
            ...(0,u.mI)("关闭设备成功"),data:null
          }
        }catch(e){
          return{
            ...(0,u.bK)("关闭设备失败"),data:null
          }
        }
      }
    },h=g;
    var f=i(1404);
    const m={
      getMouseLight:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.lightEffect?{
          ...(0,u.mI)("success"),data:e.mouseCfg.lightEffect
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseLightMode:async e=>{
        const t=await n.default.Set_MS_LightMode(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseLightColor:async e=>{
        const t=await n.default.Set_MS_LightColor(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseLightBrightness:async e=>{
        const t=await n.default.Set_MS_LightBrightness(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseLightSpeed:async e=>{
        const t=await n.default.Set_MS_LightSpeed(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseLightOffTime:async e=>{
        const t=await n.default.Set_MS_LightOffTime(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMouseMovingOffState:async e=>{
        const t=await n.default.Set_MS_MovingOffState(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },getDPILight:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.dpiEffect?{
          ...(0,u.mI)("success"),data:e.mouseCfg.dpiEffect
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDPILightMode:async e=>{
        const t=await n.default.Set_MS_DPILightMode(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDPILightBrightness:async e=>{
        const t=await n.default.Set_MS_DPILightBrightness(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDPILightSpeed:async e=>{
        const t=await n.default.Set_MS_DPILightSpeed(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDPILightState:async e=>{
        const t="object"==typeof e&&e?e.value??e.enabled:e,i="boolean"==typeof t?t:1===Number(t),a=await n.default.Set_MS_DPILightState(i);
        return a?{
          ...(0,u.mI)("success"),data:a
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDPILightEffect:async e=>{
        let t=!0;
        return void 0!==e.state&&(t=await n.default.Set_MS_DPILightState(e.state)&&t),void 0!==e.mode&&(t=await n.default.Set_MS_DPILightMode(e.mode)&&t),t?{
          ...(0,u.mI)("success"),data:!0
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },getDongleLight:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.dongleRGBBar?{
          ...(0,u.mI)("success"),data:e.mouseCfg.dongleRGBBar
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDongleLightMode:async e=>{
        const t=await n.default.Set_Device_LightMode(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDongleLightColor:async e=>{
        const t=await n.default.Set_Device_LightColor(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDongleLightBrightness:async e=>{
        const t=await n.default.Set_Device_LightBrightness(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setDongleLightSpeed:async e=>{
        const t=await n.default.Set_Device_LightSpeed(e.value);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      }
    },p={
      getKeyConfig:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.keys?{
          ...(0,u.mI)("success"),data:e.mouseCfg.keys
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setKeyFunction:async e=>{
        const t=await n.default.Set_MS_KeyFunction(e.index,e.keyFunction);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMultimedia:async e=>{
        const t=await n.default.Set_MS_Multimedia(e.index,e.multimedia);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setShortcutKey:async e=>{
        const t=await n.default.Set_MS_ShortcutKey(e.index,e.shortCut);
        return t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      }
    };
    var v=i(22559);
    const y=(e,t,i)=>Math.max(t,Math.min(i,Math.trunc(e))),_=(e,t=0)=>{
      const i="number"==typeof e?e:Number(e);
      return Number.isFinite(i)?Math.trunc(i):t
    },D=e=>{
      const t=_(e,0);
      switch(t){
        case 1:return 1;
        case 2:return 2;
        case 3:return 4;
        case 4:return 16;
        case 5:return 8;
        default:return t
      }
    },b=e=>{
      const t=_(e,0);
      switch(t){
        case 1:return 1;
        case 2:return 2;
        case 4:return 3;
        case 16:return 4;
        case 8:return 5;
        default:return t
      }
    },S=e=>Array.isArray(e)?e.map(e=>{
      const t=e||{

      },i=1===t.status?1:0,n=_(t.value,0),a="string"==typeof t.nativeKey?t.nativeKey:"",r=((e,t,i)=>{
        const n=i?(0,v.WE)(i):null;
        return 0===n?.type||0===(a=e)?0:"keyboard"===a||1===a?1:"mouse"===a||4===a?4:1;
        var a
      })(t.type,0,a),s=_(e?.nativeEventCode,NaN);
      return{
        status:i,type:r,value:4===r?Number.isFinite(s)?D(0===s?1:2===s?2:1===s?3:3===s?5:4===s?4:n):D(n):n,delay:y(_(t.delay,50),0,6e4)
      }
    }):[],I={
      getMacroList:async()=>{
        const e=n.default.deviceInfo;
        if(e?.mouseCfg?.macros){
          const t=e.mouseCfg.macros.map((e,t)=>((e,t)=>{
            const i=e||{

            };
            return{
              name:"string"==typeof i.name&&i.name?i.name:`M${t}`,macroMode:Math.max(1,_(i.macroMode??i.cycleTimes,1)),actions:Array.isArray(i.actions)?i.actions:(n=i.contexts,Array.isArray(n)?n.map(e=>{
                const t=e||{

                },i=(e=>4===Number(e)?"mouse":"keyboard")(t.type),n=_(t.value,0);
                return{
                  status:1===t.status?1:0,type:i,value:"mouse"===i?b(n):n,delay:y(_(t.delay,50),0,6e4)
                }
              }):[])
            };
            var n
          })(e,t));
          return{
            ...(0,u.mI)("success"),data:t
          }
        }return{
          ...(0,u.bK)("fail"),data:null
        }
      },setMacro:async e=>{
        const t=_(e?.index,-1);
        if(t<0)return{
          ...(0,u.bK)("index 无效"),data:null
        };
        const i=(e=>{
          const t=e||{

          },i=Array.isArray(t.actions)?S(t.actions):S(t.contexts);
          return{
            name:"string"==typeof t.name?t.name:"",contexts:i,cycleTimes:Math.max(1,_(t.macroMode??t.cycleTimes,1))
          }
        })(e?.macro);
        return await n.default.Set_MS_Macro(t,i)?{
          ...(0,u.mI)("success"),data:{
            index:t,provider:"jiangmeng"
          }
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },deleteMacro:async e=>{
        const t=_(e?.index,-1);
        if(t<0)return{
          ...(0,u.bK)("index 无效"),data:null
        };
        const i=await n.default.Restore_MS_Macro(t);
        return i?{
          ...(0,u.mI)("success"),data:i
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },startRecordMacro:async()=>({
        ...(0,u.bK)("startRecordMacro not implemented in SDK layer"),data:null
      }),stopRecordMacro:async()=>({
        ...(0,u.bK)("stopRecordMacro not implemented in SDK layer"),data:null
      })
    },C=I,w={
      getTriggerSettings:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.trigger?{
          ...(0,u.mI)("success"),data:{
            trigger:e.mouseCfg.trigger,magneticMicroswitchCal:e.mouseCfg.magneticMicroswitchCal
          }
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setButtonTrigger:async e=>{
        const t=await n.default.Set_MS_ButtonTrigger(e.button,e.value);
        return t&&(0,f.yv)(),t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setButtonFastTrigger:async e=>{
        const t=await n.default.Set_MS_ButtonFastTrigger(e.button,e.state,e.power);
        return t&&(0,f.yv)(),t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setButtonTactileFeedback:async e=>{
        const t=await n.default.Set_MS_ButtonTactileFeedback(e.button,e.sound,e.power);
        return t&&(0,f.yv)(),t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },setMagneticMicroswitchCal:async e=>{
        const t=await n.default.Set_Device_MagneticMicroswitchCal(e.state,e.type??0,e.key??3);
        return t&&(0,f.yv)(),t?{
          ...(0,u.mI)("success"),data:t
        }:{
          ...(0,u.bK)("fail"),data:null
        }
      },ensureLiveTriggerRouteSession:async()=>(await n.default.Ensure_LiveTriggerRouteSession(),{
        ...(0,u.mI)("success"),data:null
      }),endLiveTriggerRouteSession:async()=>(await n.default.End_LiveTriggerRouteSession(),{
        ...(0,u.mI)("success"),data:null
      })
    };
    var x=i(87448);
    function M(){
      (0,x.clearStateCache)(),(0,u.syncMouseDeviceInfoToSubApp)(n.default.deviceInfo),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync",{
        detail:{
          force:!0
        }
      }))
    }const P=[{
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
    }],F={
      reset:async()=>{
        try{
          const e=await n.default.Device_Restore();
          return e&&M(),e?{
            ...(0,u.mI)("已恢复出厂设置"),data:null
          }:{
            ...(0,u.bK)("恢复出厂设置失败"),data:null
          }
        }catch(e){
          return console.error("[Jiangmeng] reset 异常:",e),{
            ...(0,u.bK)("恢复出厂设置失败"),data:null
          }
        }
      },resetMouseKey:async()=>{
        try{
          const e=n.default.deviceInfo?.mouseCfg?.keysCount??6,t=P.slice(0,e);
          for(let e=0;
          e<t.length;
          e++)if(!await n.default.Set_MS_KeyFunction(e,t[e]))return{
            ...(0,u.bK)("恢复按键失败"),data:null
          };
          return M(),{
            ...(0,u.mI)("按键已恢复默认"),data:null
          }
        }catch(e){
          return console.error("[Jiangmeng] resetMouseKey 异常:",e),{
            ...(0,u.bK)("恢复按键失败"),data:null
          }
        }
      },resetDpi:async()=>({
        ...(0,u.bK)("匠盟方案暂不支持单独 resetDpi，请使用恢复出厂设置"),data:null
      })
    },T={
      ...h,...f.ZP,...m,...p,...C,...F,...w
    }
  },1404:(e,t,i)=>{
    i.d(t,{
      $R:()=>u,ZP:()=>d,o4:()=>c,pJ:()=>o,yv:()=>s
    });
    var n=i(66221),a=i(46133),r=i(87448);
    function s(){
      (0,r.clearStateCache)(),"undefined"!=typeof window&&window.dispatchEvent(new CustomEvent("mouseDeviceNeedSync"))
    }function o(e){
      const t=Number(e);
      return 256===t||2===t?256:1===t?1:0
    }function c(e,t){
      return e>1e3&&256!==t?256:e<=1e3&&256===t?0:void 0
    }const l=2e3;
    function u(e,t,i){
      return 0===e||1===e?t>1e3?1e3:void 0:256===e&&t<=1e3?"number"==typeof i&&i>1e3?i:l:void 0
    }const d={
      getLOD:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.lod
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setLOD:async e=>{
        const t=await n.default.Set_MS_LOD(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getDebounceTime:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?{
          ...(0,a.mI)("success"),data:e.mouseCfg.debounceTime
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setDebounceTime:async e=>{
        const t=await n.default.Set_MS_DebounceTime(e.value);
        return t?(s(),{
          ...(0,a.mI)("success"),data:t
        }):{
          ...(0,a.bK)("fail"),data:null
        }
      },getMotionSync:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.motionSync
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setMotionSync:async e=>{
        const t=await n.default.Set_MS_MotionSync(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getAngleSnapping:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.angle
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setAngleSnapping:async e=>{
        const t=await n.default.Set_MS_Angle(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getRippleControl:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.ripple
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setRippleControl:async e=>{
        const t=await n.default.Set_MS_Ripple(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getSensorMode:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.sensorMode
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setSensorMode:async e=>{
        const t=await n.default.Set_MS_SensorMode(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getSensorFPS20k:async()=>{
        const e=n.default.deviceInfo,t=e?.mouseCfg?.sensor?.fps20k;
        return null==t?{
          ...(0,a.bK)("fail"),data:null
        }:{
          ...(0,a.mI)("success"),data:1===Number(t)?1:0
        }
      },setSensorFPS20k:async e=>{
        const t=1===Number(e?.value??e)?1:0;
        return await n.default.Set_MS_SensorFPS20K(t)?{
          ...(0,a.mI)("success"),data:!0
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },getAngleTune:async()=>{
        const e=n.default.deviceInfo;
        return e?.mouseCfg?.sensor?{
          ...(0,a.mI)("success"),data:e.mouseCfg.sensor.angleTune
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setAngleTune:async e=>{
        const t=await n.default.Set_MS_AngleTune(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setPerformanceState:async e=>{
        const t=await n.default.Set_MS_PerformanceState(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      },setPerformanceTime:async e=>{
        const t=await n.default.Set_MS_PerformanceTime(e.value);
        return t?{
          ...(0,a.mI)("success"),data:t
        }:{
          ...(0,a.bK)("fail"),data:null
        }
      }
    }
  },22559:(e,t,i)=>{
    i.d(t,{
      Qg:()=>r,WE:()=>s
    });
    var n=i(91342),a=i(63548);
    function r(e){
      return n.Z.LightMode_To_Disable(e)
    }function s(e){
      const t=a.JiangmengHIDKey.keyToHID(e);
      return t?{
        type:Number(t.type),value:t.value
      }:null
    }
  }
}]);
 //# sourceMappingURL=main.sdk-mouse-freq.0ab61cd44d6c77c8378c.js.map