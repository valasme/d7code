const t0=Number(process.env.T0);const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const ready=Date.now()-t0;const w=new BrowserWindow({width:1400,height:900,show:true,webPreferences:{backgroundThrottling:false}});let shown;
w.webContents.on('console-message',e=>process.env.V&&console.log('C',e.message));
w.once('ready-to-show',()=>{shown=Date.now()-t0;if(process.env.ONLY){console.log(JSON.stringify({appReady:ready,firstPicture:shown}));app.exit()}});
w.on('page-title-updated',(e,t)=>{if(t[0]=='R'){console.log(JSON.stringify({appReady:ready,firstPicture:shown,...JSON.parse(t.slice(1))}));app.exit()}});w.loadFile('index.html')});
