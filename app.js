'use strict';

// The public reader only loads the two versioned files in this directory.
async function readData(file) {
  const response = await fetch('./data/' + file, {credentials:'omit', mode:'same-origin', redirect:'error'});
  if (!response.ok) throw Error('Could not load ' + file);
  return response.json();
}

async function init() {
  const [base, extra] = await Promise.all([readData('cases.json'),readData('extra.json')]);
  if (!base.length || !extra.watch || !extra.audits || !extra.deck || !extra.POINTS)
    throw Error('Incomplete dataset');
  start({base, ...extra});
}

function start({base,watch,audits,deck,POINTS}) {
const $=q=>document.querySelector(q),modal=$('#modal');
const paths={
 menu:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 expand:'M3 9V4a1 1 0 0 1 1-1h5m6 0h5a1 1 0 0 1 1 1v5M3 15v5a1 1 0 0 0 1 1h5m6 0h5a1 1 0 0 0 1-1v-5',
 shrink:'M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6',
 down:'m6 9 6 6 6-6',right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v14',
 compare:'M3 5h7v14H3zM14 5h7v14h-7z',
 paper:'M6 2h8l5 5v15H5V2h1m8 0v6h5M9 12h6m-6 4h4',
 layers:'m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5',
 cash:'M3 7h17m-4-4 4 4-4 4M21 17H4m4-4-4 4 4 4',
 clock:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0M12 6v6l4 2',
 target:'M21 12a9 9 0 1 1-9-9m5 9a5 5 0 1 1-5-5m0 5 6-6m0 0V3l2-2v3h3l-2 2h-3',
 close:'M5 5l14 14M19 5 5 19',search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
 ext:'M14 4h6v6m0-6L10 14m0-9H4v15h15v-6',
 edit:'M12 4H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-7M18 2l4 4L11 17l-5 1 1-5Z',
 check:'M9 4H5v17h14V4h-4M9 2h6v5H9zM8 14l3 3 5-6',
 watch:'M3 3v18h18M7 15l4-5 4 3 6-8m-5 0h5v5'
};
function ic(k,n=18){return '<svg width="'+n+'" height="'+n+'" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'}
const stages=['谈条件','办交割','管投后'],pad=n=>String(n).padStart(2,'0');
const btn=(act,label,cls='',attrs='')=>'<button data-act="'+act+'" class="'+cls+'" '+attrs+'>'+label+'</button>';
const numeric=s=>s.replace(/(\d[\d,]*(?:\.\d+)?(?:%| 万美元| 万元| 亿元| 个月| 万股| 股| 倍| 个百分点))/g,'<strong>$1</strong>');
let i=0,j=0,k=0,view=0,topic,item,ex;
function now(){topic=deck[i];item=topic.items[j];ex=item.examples[k]}
function flash(n){n.classList.remove('enter');void n.offsetWidth;n.classList.add('enter')}
const safe=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
function shares(){
 const other=k===1;
 const def='<defs>'+
 '<linearGradient id="light" x1="0%" y1="10%" x2="85%" y2="90%"><stop stop-color="#fcfeff"/><stop offset=".5" stop-color="#e5eeff"/><stop offset="1" stop-color="#b2d0ff"/></linearGradient>'+
 '<linearGradient id="edge"><stop stop-color="#94b7ed"/><stop offset=".07" stop-color="#c6ddff"/><stop offset=".32" stop-color="#abc9fb"/><stop offset=".83" stop-color="#83adf3"/><stop offset="1" stop-color="#6295e7"/></linearGradient>'+
 '<linearGradient id="hi" x1=".08" y1="0" x2=".93" y2="1"><stop stop-color="#7eb9ff"/><stop offset=".49" stop-color="#377bff"/><stop offset="1" stop-color="#174fe9"/></linearGradient>'+
 '<linearGradient id="side"><stop stop-color="#1149ce"/><stop offset=".37" stop-color="#174ee9"/><stop offset="1" stop-color="#092ab3"/></linearGradient>'+
 '<radialGradient id="ambient"><stop stop-color="#95b5fa" stop-opacity=".6"/><stop offset="1" stop-color="#a7c9ff" stop-opacity="0"/></radialGradient>'+
 '<pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#a9c4f6"/></pattern>'+
 '<radialGradient id="mask"><stop stop-color="#fff"/><stop offset=".69" stop-color="#eee"/><stop offset="1" stop-color="#000"/></radialGradient><mask id="m"><rect width="660" height="460" fill="url(#mask)"/></mask></defs>';
 const cx=212,rx=150,ry=72,H=33;
 const pt=(x,y,t,r=1)=>[x+rx*r*Math.cos(t),y+ry*r*Math.sin(t)];
 const arc=(y,from,to,x=cx)=>'M'+pt(x,y,from)+' A'+rx+' '+ry+' 0 0 1 '+pt(x,y,to);
 function disk(y,p,angle,top){
  const mid=angle*Math.PI/180,a=mid-Math.PI*p,b=mid+Math.PI*p;
  const dx=13*Math.cos(mid),dy=7*Math.sin(mid)-5,fx=cx+dx,fy=y+dy;
  const hiStart=pt(fx,fy,a),hiStop=pt(fx,fy,b),stopBelow=pt(fx,fy+H,b),a0=Math.max(a,0),b0=Math.min(Math.PI,b);
  const f2=pt(fx,fy+H,b0),f1=pt(fx,fy+H,a0);
  const wedge='M'+[fx,fy]+' L'+hiStart+' A150 72 0 '+(p>.5?1:0)+' 1 '+hiStop+' Z';
  const side=arc(fy,a0,b0,fx)+' L'+f2+' A150 72 0 0 0 '+f1+' Z';
  let ticks='';
  for(let n=0;n<96;n++){
   const angle=n*Math.PI/48;
   ticks+='<path d="M'+pt(cx,y,angle,1.155)+' L'+pt(cx,y,angle,n%8===0?1.208:1.18)+'" stroke="#9dbbea" stroke-width="'+(n%8===0?1.35:.9)+'"/>';
  }
  return '<g class="'+(top?'discup':'')+'"><ellipse cx="212" cy="'+(y+57)+'" rx="202" ry="97" fill="url(#ambient)" opacity=".68"/>'+
  '<ellipse cx="212" cy="'+y+'" rx="171" ry="82" fill="none" stroke="#b6ccf2" stroke-width=".9"/>'+ticks+
  '<ellipse cx="212" cy="'+(y+H)+'" rx="150" ry="72" fill="#8bacde"/><path d="M62 '+y+' v33a150 72 0 0 0 300 0v-33Z" fill="url(#edge)"/>'+
  '<path d="M62 '+(y+H-2)+' a150 72 0 0 0 300 0" stroke="white" stroke-opacity=".46" fill="none"/>'+
  '<ellipse cx="212" cy="'+y+'" rx="150" ry="72" stroke="#fff" stroke-width="1.8" fill="url(#light)"/>'+
  '<path d="M'+[cx,y]+' L'+pt(cx,y,a)+' A150 72 0 '+(p>.5?1:0)+' 1 '+pt(cx,y,b)+' Z" fill="#7fa7e4"/>'+
  '<path d="M'+[fx,fy]+' L'+hiStop+' L'+stopBelow+' L'+[fx,fy+H]+' Z" fill="#1645c6"/>'+
  '<path d="'+side+'" fill="url(#side)"/><path d="'+wedge+'" fill="url(#hi)" stroke="#f3f8ff" stroke-width="1.2" stroke-linejoin="round"/></g>'
 }
 function label(y,x1,y1,t,n,s){
  return '<g><path d="M'+x1+' '+y1+' H385 L416 '+(y+32)+' H441" stroke="#5186f7" stroke-width="1.4" fill="none"/><circle cx="'+x1+'" cy="'+y1+'" r="5" fill="#215cef" stroke="white" stroke-width="2"/><text x="456" y="'+y+'" class="unitname" font-size="21" fill="#162e55" font-weight="640">'+t+'</text><text x="454" y="'+(y+51)+'" font-weight="650" font-family="Arial,sans-serif" font-size="48" letter-spacing="-1.8" fill="#1e57ec">'+n+'<tspan font-size="30" dx="3">%</tspan></text><text x="456" y="'+(y+84)+'" class="unitnote" fill="#526a8b" font-size="18">'+s+'</text></g>'
 }
 const title=other?'黄华、毕伟国合计受让集友股份 10.1051%，集友股份取得慧聚药业 50.76%。':'蒋博原持有德祺顺 40%，另拟受让荣旗科技 5.001% 的股份。';
 return '<svg class="shares" viewBox="0 0 660 460" role="img" aria-label="'+title+'">'+def+'<g mask="url(#m)" opacity=".45"><rect width="660" height="460" fill="url(#dots)"/></g>'+
 '<g stroke="#91b2e3" fill="none" stroke-dasharray="4 5"><path d="M62 117v197M362 117v197M212 40v350M212 0v18"/><ellipse cx="212" cy="354" rx="178" ry="86" opacity=".6"/></g>'+
 disk(310,other ? .5076 : .4,46,false)+disk(114,other ? .101051 : .05001,25,true)+
 label(74,335,134,other?'集友股份':'荣旗科技',other?'10.1051':'5.001',other?'两名卖方合计受让':'蒋博拟受让 · 过户待核')+
 label(274,313,345,other?'慧聚药业':'德祺顺',other?'50.76':'40',other?'集友股份已取得':'蒋博保留 · 负责经营')+'</svg>'
}
const cap=(title,s)=>'<div class="viscap"><b>'+title+'</b><span>'+s+'</span></div>';
const note=s=>'<p class="note">'+s+'</p>';
const lane=(a,b,n,d,e,f,cl='')=>'<div class="flow '+cl+'"><div class="party">'+a+'<small>'+d+'</small></div><div><strong>'+n+'</strong><i></i><small>'+f+'</small></div><div class="party">'+b+'<small>'+e+'</small></div></div>';
const dates=(data,steps=false)=>'<ol class="time '+(steps?'flowchart':'')+'">'+data.map(([t,d,o,w])=>'<li class="'+(w?'wait':'')+'"><b>'+t+'</b><i></i><span>'+d+(o?'<small>'+o+'</small>':'')+'</span></li>').join('')+'</ol>';
function flowView(){
 return cap('两笔钱分别付给谁？','协议对价')+(k===0?
 lane('荣旗科技','吴晓兰','5.616 亿元','买方','卖方','收购德祺顺 60%')+
 lane('蒋博','两名实控人','约 1.90 亿元','自有资金','汪炉生、钱曙光','拟受让荣旗老股','sep')+
 note('收购款拟用 IPO 超募资金 48,604.59 万元，其余由荣旗自有或自筹。超募资金按转出日余额结算，老股款另计。'):
 lane('集友股份','五名卖方','9.6444 亿元','买方','含黄华等','收购慧聚药业 50.76%')+
 lane('黄华等二人','徐善水','5.1516 亿元','自有或自筹','原持股人','受让集友老股','sep')+
 note('两名卖方在收购款支付前已付清老股款。按 10 月 10 日公告，集友已付收购对价的 80%。'))
}
function timeline(){
 return cap('收购与协议转让','2026 年')+dates(k===0?[
 ['11.10','荣旗科技与吴晓兰等签署收购协议'],['11.26','股东会通过收购及超募资金使用议案'],['12.16','蒋博与两名实控人签署老股转让协议'],['12.17','荣旗公告德祺顺工商变更已完成'],['12.18','披露老股转让安排，尚需合规确认'],['待核实','老股过户后起算 18 个月锁定期','',true]
 ]:[['07.27','集友签署收购协议，徐善水等签署股份转让协议'],['09.01','两名卖方受让的老股过户，锁定 36 个月'],['09.15','收购价调整为 9.6444 亿元'],['10.09','截至当日，集友已支付 80% 收购款'],['10.10','集友公告慧聚药业股权过户已完成']])
}
const bar=(t,n,p,soft=false)=>'<div class="bar '+(soft?'soft':'')+'"><div><span>'+t+'</span><strong>'+n+'</strong></div><i><em style="--num:'+p+'%"></em></i></div>';
const boxes=(a,b,c,d,sep='+')=>'<div class="boxes"><div>'+a+'<b>'+b+'</b></div><i>'+sep+'</i><div>'+c+'<b>'+d+'</b></div></div>';
const sum=(t,n)=>'<div class="boldrow">'+t+'<strong>'+n+'</strong></div>';
const lines=data=>'<dl class="numeric">'+data.map(([n,t])=>'<div><dt>'+t+'</dt><dd>'+n+'</dd></div>').join('')+'</dl>';
const calcDefs={
 '过渡期损益':['过渡期累计损益','万美元',-15,15,1,-8,x=>[x>5?'买方付给卖方 '+(x-5)+' 万美元':x<-5?'卖方补给买方 '+(-5-x)+' 万美元':'双方无需另行结算','买方承担或享有 ±5 万美元以内的波动，超出部分再结算。']],
 '剩余股权':['三年业绩完成度','%',50,110,1,77,x=>[x<75?'触发现金补偿，选择权未开启':x<80?'触发现金补偿，也有选择权':'有选择权，未触发该项补偿','达到 75% 可选择后续股权安排。低于 80% 触发现金补偿。实际行权另受协议约束。']],
 '余股期权':['两年累计税后净利','万元',0,2000,10,1200,x=>['余股约定价 '+(x<900?'0':x<1400?'1,290':'2,580')+' 万元','900 万元、1,400 万元为两档分界。达到某个价格档位后，买方仍可决定是否行权。']],
 '增量定价':['2026 年约定口径利润','万元',3000,6000,50,4600,x=>['追加价款 '+(Math.min(1000,Math.max(0,x-4000))*5.1).toLocaleString('zh-CN',{maximumFractionDigits:1})+' 万元','超过 4,000 万元的利润，最多计入 1,000 万元。追加款按计入利润 × 10 倍 × 51% 计算。']]
};
function calcKey(){return calcDefs[item.title]?item.title:(j===0&&calcDefs[topic.name]?topic.name:'')}
function updateCalc(){
 const def=calcDefs[calcKey()],x=Number($('#range').value),[o,v]=def[6](x);
 $('#val').textContent=x.toLocaleString('zh-CN')+' '+def[1];
 $('#range').setAttribute('aria-valuetext',$('#val').textContent);
 $('#res').innerHTML='<output for="range">'+o+'</output>'+note(v);
}
function calc(){
 const [name,unit,min,max,step,v]=calcDefs[calcKey()];
 return cap('条款试算','假设情景 · 非实际结果')+'<label class="estimate" for="range">'+name+'<strong id="val"></strong></label><input type="range" id="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" class="range"><div class="ends"><span>'+min+' '+unit+'</span><span>'+max+' '+unit+'</span></div><div class="calc" id="res" aria-live="polite"></div>'
}
function diagram(){
 const h=(t)=>cap(t,ex.progress);
 if(calcKey())return calc();
 switch(ex.key){
 case 'M072':case '欧科亿':{
 if(i!==1)break;
 const a=ex.key==='M072';
 return h('老股折算整体估值')+bar('承担补偿责任',a?'3.20 亿元':'6.29 亿元',100)+bar('其他卖方',a?'1.60 亿元':'4.00 亿元',a?50:63.59,true)+sum('每 1% 股权价差',a?'约 160 万元':'229 万元')+note('仅比较老股。折算估值 = 各组转让价款 ÷ 转让比例。')
 }
 case 'M186':return h('两笔交易，一次结算')+boxes('应付股权转让款','6,250 万元','应收减资款','6,250 万元','−')+sum('抵销后净付','0 元')+note('七彩化学持股由 31.5% 增至 36.5%。股权有对价，双方互负的等额债务已抵销。');
 case 'M008':return h('持股与表决权')+bar('直接持股','40.8%',40.8,true)+bar('计入一致行动人','60.8%',60.8)+sum('一致行动人贡献','20 个百分点')+note('银宝山新能提名过半数董事，惠州科技继续并表。');
 case 'M374':return h('首个考核年度')+bar('发股条件之一','90%',90,true)+bar('业绩完成率','98.17%',98.17)+sum('首期登记','289.58 万股')+note('2025 年实现 5,104.90 万元，承诺 5,200 万元。后续两期仍需考核。');
 case 'M421':return h('印章和网银由谁保管？')+dates([['登记变更','中立机构接管','双方商定保管人，列明交接物品。'],['等待收款','印章、数字证书、银行动态口令设备','暂由第三方保管。'],['足额收款','约定保管期结束','以卖方确认收到全部交割款为准。']],true);
 case 'M320':return h('治理权与经营分工')+dates([['收购方','胜业电气保留治理权','持股 51.0189%，取得 3 席董事。'],['原有业务','将镀膜业务交给标的团队','资产、人员随业务转入。'],['承接方','华佳新材广东分公司','华佳统一管理同类业务。']],true);
 case 'M070':return h('收款权和补偿义务一起转移')+dates([['原卖方','慧聚基金拟注销','基金自身有 30% 对价尚未收到。'],['承接方','河南九日旭','收取尾款，同时承担业绩补偿义务。'],['连带责任','上海九郡','对业绩补偿承担无限连带责任。']],true);
 case 'M148':return h('考核口径如何变化？')+dates([['原方案','合并考核','看三家标的合计实现多少利润。'],['方案调整','剔除智联科技','另将三家标的的利润考核拆开。'],['新方案','三家分别计算补偿','一家少赚，其他两家不能替它补足。']],true);
 case 'M015':return h('直接与间接持股')+bar('无锡尚积直接持股','82.97%',82.97)+bar('两家平台间接持股','17.03%',17.03,true)+sum('合计','100%')+note('间接持股由上海泰纳微 11.54% 与无锡宽行 5.49% 构成。');
 case 'M327':return h('两部分互为条件')+boxes('资产置换取得','52.98%','另行购买','47.02%')+sum('取得南京工艺','100%')+note('一项交易不能实施时，另一项也受约束。');
 case 'M024':return h('股款扣减')+boxes('约定股款','1.20 亿元','扣减补偿','161.63 万元','−')+sum('扣减后应付','11,838.37 万元')+note('应付额是约定结算金额，实际支付时间另行确认。');
 case 'M376':return h('总表决权保持不变')+boxes('直接持股','36.5%','受托表决权','26.1343%')+sum('合计表决权','62.6343%')+note('增持一部分股份，同时减少相应受托表决权。');
 case 'M316':return h('两步取得股份')+boxes('协议受让','29.99%','要约增持','13.02%')+sum('最终持股','43.01%')+note('约定的临时弃权在要约完成时结束。')
 }
 return h('关键条款')+lines(ex.figures)+note(ex.value)
}
function showChart(){
 const pair=i===0&&j===0,show=pair?[shares,flowView,timeline][view]():diagram();
 $('#graphic').innerHTML='<div class="chart">'+(pair&&view===0?show:'<div class="vis">'+show+'</div>')+'</div>'+(pair?'<div class="tabs" role="group" aria-label="图解视角">'+['持股结构','资金流向','时间线'].map((s,a)=>btn('view:'+a,ic(['layers','cash','clock'][a],16)+s,'','aria-pressed="'+(view===a)+'"')).join('')+'</div>':'');
 if($('#range')){updateCalc();$('#range').oninput=updateCalc}
 flash($('.chart'));
}
function pop(title,body,wide=false){
 $('#sheet').innerHTML='<div class="dhead"><h2 id="dlgTitle">'+title+'</h2>'+btn('close',ic('close',20),'close','aria-label="关闭"')+'</div><div class="inner">'+body+'</div>';
 modal.classList.toggle('wide',wide);if(!modal.open)modal.showModal();modal.scrollTop=0;
}
const row=(act,h,p,active=false)=>btn(act,'<div><b>'+h+'</b><span>'+p+'</span></div>'+ic('right'),'item','aria-current="'+active+'"');
function fullUI(){
 const on=document.fullscreenElement||document.body.classList.contains('focus');
 $('#fullscreen').innerHTML=ic(on?'shrink':'expand',20);
 $('#fullscreen').setAttribute('aria-label',on?'退出全屏':'全屏演示');$('#fullscreen').title=(on?'退出全屏':'全屏演示')+' (F)'
}
async function full(){
 if(document.fullscreenElement){await document.exitFullscreen();return}
 if(document.body.classList.contains('focus')){document.body.classList.remove('focus');fullUI();return}
 try{await document.documentElement.requestFullscreen()}catch{
  document.body.classList.add('focus');fullUI();$('#notice').innerHTML=btn('screen','退出专注演示');}
}

Object.assign(paths,{
tag:'M3 4v8l9 9 9-9-9-9H4a1 1 0 0 0-1 1ZM8 8h.1',
jump:'M5 4v9a3 3 0 0 0 3 3h11m-5-5 5 5-5 5',
bulb:'M9 18v-1a4 4 0 0 0-1.4-3 6.6 6.6 0 1 1 8.8 0 4 4 0 0 0-1.4 3v1H9Zm1 3h4M12 18v-6m-2-2 2 2 2-2',
plot:'M4 20V4M4 20h17M8 15v-3m5 3V6m5 9V9',
shelf:'M3 5h12M3 11h12M3 17h6m5-2 7 4-7 4z',star:'m12 3 3 6 7 1-5 5 1.25 6.8L12 18.5l-6.25 3.3L7 15 2 10l7-1z',
add:'M12 5v14M5 12h14',yes:'m4 12 5 5L20 6',
bookmark:'M6 3h12v18l-6-4-6 4Z',user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2',
play:'M6 3v18l15-9Z',comment:'M4 4h16v13H9l-5 4zm4 5h8m-8 4h5',
download:'M4 16v4h16v-4M12 3v12m-5-5 5 5 5-5',filter:'M3 6h7m4 0h7M3 12h12m4 0h2M3 18h2m4 0h12M10 4v4m5 2v4M5 16v4',
info:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 11v6m0-10v1',
up:'m6 15 6-6 6 6',bank:'M3 9 12 3l9 6ZM5 12v6m7-6v6m7-6v6M3 21h18',
grid:'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',minus:'M5 12h14',
link:'M10 13a5 5 0 0 0 7 .5l3-3a5 5 0 0 0-7-7l-1.7 1.7 M14 11a5 5 0 0 0-7-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7'
});
let mode='research',studyId='M422',studyView=0,studySlide=0,fromAtlas=false,atlasY=0,tabName='',fromList=false,lecture=null;
const mainMap=new Map(base.map(r=>[r.id,r])),all=[...base,...watch],byKey=new Map(all.map(r=>[r.id,r])),auditMap=new Map(audits.map(r=>[r.id,r]));
const sourceCaption=v=>String(v??'').replace(/^(?:M\d{3}|C\d{2})\s*·\s*/,'');
const reviewText=v=>String(v??'');
const esc=v=>safe(String(v??'')).replaceAll("'",'&#39;'),cleanStr=x=>String(x??'').replace(/\s/g,'').toLowerCase();
const titlePair=r=>r.company+' · '+r.target;
const num=(n,d=6)=>Number(n).toLocaleString('zh-CN',{maximumFractionDigits:d});
const money=(r,full=false)=>r.money==null?r.moneyNote||'未收录':r.money===0?'0 元':r.money<1?num(r.money*10000,4)+' 元':!full&&r.money>=10000?num(r.money/10000,4)+' 亿元':num(r.money,full?6:3)+' 万元';
const ratio=r=>r.ratio==null?'—':num(r.ratio*100,4)+'%';
const ratioTitle=r=>r.type==='资产及股权出售'?'出售后保留':r.type==='上市公司控制权'?'买方持股':isWatch(r)?'披露持股':'交割持股';
const isWatch=r=>r.id.startsWith('C');
const binding=new Map();
deck.forEach((t,a)=>t.items.forEach((u,b)=>u.examples.forEach((e,c)=>{
const x=binding.get(e.key)||[];x.push({a,b,c,e,u,t});binding.set(e.key,x)
})));
const points=r=>POINTS[r.id]||[];
const clauseNames={'02':'监管与问询','03':'交易结构','04':'估值定价','05':'资金安排','06':'对赌与条款','07':'控制权','08':'交割实施','09':'交易时点财务','10':'剩余股权','11':'人员与整合','12':'履约跟踪'};
const lessons=r=>binding.get(r.id)||[],termName=r=>points(r)[0]?.[1]||lessons(r)[0]?.u.title||r.point||r.focus;
function refs(r){
const arr=[...(r.links||[]),...lessons(r).flatMap(x=>x.e.extra),...(auditMap.get(r.id)?.links||[])],seen=new Set();
return arr.filter(([l,u])=>{if(!/^https:\/\//i.test(u)||seen.has(u))return false;seen.add(u);return true})
}
const flt=t=>t.filter(Boolean);
function sourceLink(l,u,cls='src'){
l=sourceCaption(l);
if(!/^https:\/\//i.test(u||''))return esc(l);
let domain='';try{domain=new URL(u).hostname}catch{return esc(l)}
return '<a class="'+cls+'" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'">'+ic('paper',17)+'<span>'+esc(l)+(cls==='src'?'<small>'+esc(domain)+'</small>':'')+'</span>'+ic('ext',15)+'</a>'
}
const dataFields=(r,s)=>r.sections.filter(t=>t.sheet===s),cell=(s,l)=>s?.rows.find(x=>x[0]===l)?.[1]||'';
const idLabel=r=>'证券代码 '+esc(r.code);
const prettyTitle=r=>{const a=lessons(r)[0];return a&&a.e.company===r.company?a.e.target:({'M092':'慧聚药业','安德利':'甬强科技','M001':'深圳威湃','M005':'江苏金源'}[r.id]||r.name.replace(r.company+'—','').replace(/^收购方 · /,'').replace(/（[\d.]+%）$/,''))};
const searchable=new Map(all.map(r=>[r.id,cleanStr([r.company,r.code,r.name,r.target,r.focus,r.method,r.point,r.type,r.summary,r.innovation,r.status,r.id,...(r.tags||[]),...points(r).map(p=>[p[1],p[2],clauseNames[p[0]],p[4]].join(' ')),...lessons(r).map(x=>x.e.company+x.u.title+x.u.how+x.u.q+x.e.fact+x.e.limit),...r.sections.map(s=>s.rows.map(v=>v[1]).join(' '))].join(' '))]));
const match=(r,q)=>q.trim().toLowerCase().split(/\s+/).every(x=>searchable.get(r.id).includes(x));
const byId=id=>byKey.get(id);
// The only persistent data are public case IDs for this device.
const profileKey='ma-opensource:reading-list:v1';
const ids=x=>Array.isArray(x)?[...new Set(x.filter(y=>byKey.has(y)))]:[];
let persistent=true,fav=[],queue=[],picks=[];
try {
  const mem=JSON.parse(localStorage.getItem(profileKey)||'{}')||{};
  fav=ids(mem.fav);
  queue=ids(mem.queue);
} catch {persistent=false}
function keep(){
  try { localStorage.setItem(profileKey,JSON.stringify({fav,queue}));persistent=true }
  catch {persistent=false}
}
let toastTimer;
function toast(msg){const n=$('#notice');n.textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>n.textContent='',2400)}
const iconButton=(act,label,icon,cl='')=>btn(act,ic(icon,18),'iconBtn '+cl,'aria-label="'+esc(label)+'" title="'+esc(label)+'"');
const starBtn=r=>iconButton('fav:'+r.id,fav.includes(r.id)?'取消收藏':'收藏案例','star',fav.includes(r.id)?'starred':'');
const queueButton=(r,short=false)=>btn('queue:'+r.id,ic(queue.includes(r.id)?'yes':'add',17)+(queue.includes(r.id)?'已加入清单':short?'加入清单':'加入演示清单'),'outline tiny');
const stepTag=r=>r.highlight?'<span class="flag">创新</span>':'<span class="usual">常规</span>';
const field=(a,b)=>'<div><dt>'+esc(a)+'</dt><dd>'+b+'</dd></div>';
function navBar(){
document.body.dataset.mode=mode;
$('#mainnav').innerHTML=[['research','案例研究'],['atlas','创新图谱'],['db','案例数据库']].map(([p,title])=>btn('nav:'+p,title,'','aria-current="'+(mode===p)+'"')).join('');
$('#tools').innerHTML=iconButton('find','搜索全库 ⌘K','search')+btn('shelf',ic('shelf')+'<span>演示清单</span>'+(queue.length?'<b>'+queue.length+'</b>':''),'outline queueTop','aria-label="演示清单"')+
'<button aria-label="全屏演示" id="fullscreen" data-act="screen"></button>'+iconButton('about','公开版与数据说明','info');
fullUI()
}
function dismiss(){if(modal.open)modal.close()}
function route(p){
dismiss();
if(p==='atlas')return atlasShell();
if(p==='db')return showDB();
study(studyId,false)
}
function openStudy(id,n){
const atlas=mode==='atlas',db=mode==='db'||(mode==='research'&&fromList);
if(atlas)atlasY=window.scrollY;
fromAtlas=atlas;
study(id,true,db);
if(n!==undefined)goToClause(+n,false)
}
function docList(r){return refs(r).map(([l,u])=>sourceLink(l,u)).join('')||note('这笔对照记录未附可用链接，可按证券代码和公告日期查阅。')}
function docPop(r){
pop('公告与出处','<p class="state">'+esc(titlePair(r))+'</p>'+docList(r)+note('案例数据截至 2026 年 12 月 24 日，打开公告原文需要联网。'))
}
function showRows(rows){
return '<dl class="facts">'+rows.filter(([l])=>l!=='编号'&&l!=='记录编号').map(([l,v,u])=>field(l,u?sourceLink(v,u,'lineLink'):esc(reviewText(sourceCaption(v))).replace(/\n/g,'<br>'))).join('')+'</dl>'
}
function groupPanel(s,open=false){
const name=['02','08','09','12'].includes(s.sheet)?['原题号','节点','报告期','跟踪事项'].map(q=>cell(s,q)).find(Boolean):'';
return '<details class="term"'+(open?' open':'')+'><summary><span>'+esc(s.title)+(name?'　'+esc(name):'')+'</span>'+ic('down',17)+'</summary>'+showRows(s.rows)+'</details>'
}
function about(){
pop('数据说明','<p class="state">并购案例库公开版 · 数据截至 2026 年 12 月 24 日</p><h3>主库 424 笔</h3><p>其中 422 笔来自 2025 年 12 月 23 日至 2026 年 12 月 22 日的年度样本，88 笔有创新安排、334 笔为常规交易。另有欧科亿和安德利两笔专题。对照与待核的 38 笔单独统计。</p><h3>按什么时间和金额排列？</h3><p>年度样本中 174 笔有实际交易节点，248 笔按披露或确认日排列。金额沿用披露原币种和口径，人民币万元列缺失时不折算，缺失持股以横线显示。0 元与 0% 均为资料明确列示的数值。</p><h3>图谱如何计数？</h3><p>主库共有 90 笔创新案例。全部标签按每笔交易涉及的维度统计，同一维度内按案例去重。仅主标签按每笔的首个标签归类。两笔专题均将分组定价作为首个标签。所有比例按当前样本分别计算，单列记录不并入主库。</p><h3>常规做法是什么？</h3><p>左栏提供便于理解差异的参考情形，不代表市场占比、法规要求或首创认定。右栏来自公开披露和条款解读。常规交易保留原分类，补充条款不参与创新计数。原文链接需联网打开。</p><h3>公开版使用说明</h3><p>无需登录。收藏和演示清单只保存在当前浏览器。清除站点数据会移除这两份清单。</p><p>案例源自公开披露，解读仅供研究。交易进展以最新公告为准。</p>')
}
const atlasDims={
'02':['监管与问询','调整交易范围时，除总价变化，还需核对业绩承诺、配套融资和审议程序是否同步调整。'],
'03':['交易结构','先拆分受让、增资和资产置换，再看哪些步骤必须同时完成。涉及增发时，按变化后的总股本核对持股比例。'],
'04':['估值定价','同一标的的不同股东可以有不同成交价。比较单价前，先看谁承诺业绩、谁承接出资，以及是否另有浮动对价。'],
'05':['资金安排','分期付款的关键在于每笔款项的支付条件。把付款人与收款人、支付时间和抵扣条件放在一起看，才能判断交割后还剩多少履约保障。'],
'06':['对赌与条款','同样是业绩承诺，逐年结算和期末累计结算的后果可能不同。重点核对应补多少、何时补、后续超额完成能否抵回。'],
'07':['控制权','持股比例、可支配票数和董事任命权需要分开核对。若涉及表决权委托或弃权，再看期限届满后由谁控制公司。'],
'08':['交割实施','登记、收款和经营接管可能发生在不同日期。对照各节点的生效条件，检查期间由谁保管印章、账户与资产。'],
'09':['交易时点财务','核对购买日、损益归属日与原有股权重估，将一次性投资收益与持续经营表现分开。'],
'10':['剩余股权','余股可以为履约提供担保，也可以保留后续收购的选择。要分清约定的是购买义务、单方选择权，还是协商权。'],
'11':['人员与整合','把董事会改组、核心团队留任和业务交接放在同一条时间线上，看谁负责日常经营，谁决定资源分配。'],
'12':['履约跟踪','签约后责任主体、担保物和考核范围都可能变化。逐项跟进承诺由谁履行、用什么保障、按什么范围核算。']
};
const atlasState={scope:0,d:'05',topic:'',primary:0,p:1};
const atlasRate=(n,d)=>d?(100*n/d).toFixed(1)+'%':'—';
const atlasCount=arr=>new Set(arr.map(x=>x.r.id)).size;
function atlasStats(){
const s=atlasState,all=s.scope===2?watch:s.scope===1?base.filter(r=>/^M\d+$/.test(r.id)):base;
const A=all.filter(r=>r.highlight),P=A.flatMap(r=>(s.primary?points(r).slice(0,1):points(r)).map((p,i)=>({r,p,i})));
const rank=Object.entries(atlasDims).map(([d,[name]])=>({d,s:name,n:atlasCount(P.filter(x=>x.p[0]===d))})).sort((a,b)=>b.n-a.n||+a.d-+b.d);
if(!rank.find(x=>x.d===s.d)?.n){s.d=rank[0].d;s.topic=''}
const pts=P.filter(x=>x.p[0]===s.d),topics=[...new Set(pts.map(x=>x.p[2]))].map(t=>[t,atlasCount(pts.filter(x=>x.p[2]===t))]).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],'zh-CN'));
if(!topics.some(x=>x[0]===s.topic))s.topic='';
const list=pts.filter(x=>!s.topic||x.p[2]===s.topic).sort((a,b)=>Number(b.r.id==='M422')-Number(a.r.id==='M422')||String(b.r.date).localeCompare(String(a.r.date))||a.r.id.localeCompare(b.r.id)||a.i-b.i);
const pages=Math.max(1,Math.ceil(list.length/4));
s.p=Math.max(1,Math.min(pages,s.p));
return {all,A,P,rank,pts,topics,list,pages}
}
function atlasRelated(r,i){
const p=points(r)[i];if(!p)return;
Object.assign(atlasState,{scope:isWatch(r)?2:0,primary:0,d:p[0],topic:p[2],p:1})
}
function atlasControl(a,items,on){
return `<div class="atControl">${items.map((t,i)=>btn(a+':'+i,t,'','aria-pressed="'+(on===i)+'"')).join('')}</div>`
}
function atlasPager(n,p){
if(n<2)return '';
const keys=[...new Set([1,p-1,p,p+1,n].filter(v=>v>=1&&v<=n))];
return `<div class="atPages">${btn('atlasPage:'+(p-1),ic('left',15),'','aria-label="上一页" '+(p===1?'disabled':''))}${keys.map((v,i)=>(i&&v-keys[i-1]>1?'…':'')+btn('atlasPage:'+v,v,'','aria-current="'+(p===v)+'"')).join('')}${btn('atlasPage:'+(p+1),ic('right',15),'','aria-label="下一页" '+(p===n?'disabled':''))}</div>`
}
function atlasHTML(){
const s=atlasState,{all,A,P,rank,pts,topics,list,pages}=atlasStats(),n=atlasCount(pts),mx=rank[0].n||1;
const metrics=[[['主库案例','年度样本','单列记录'][s.scope],all.length,'笔'],['有创新安排',A.length,atlasRate(A.length,all.length)],['常规交易',all.length-A.length,'笔'],s.primary?['主标签维度',rank.filter(x=>x.n).length,'类']:['创新标签',P.length,'个']];
const summary=rank.slice(0,3).filter(x=>x.n).map(v=>`<b>${v.s}</b>涉及 ${v.n} 笔`).join('，');
const examples=list.slice(4*(s.p-1),4*s.p).map(({r,p,i})=>btn('jump:'+r.id+':'+i,`<span class="atHitTitle"><strong>${esc(r.company)} <em>×</em> ${esc(prettyTitle(r))}</strong><span>${esc(p[1])}${ic('right',15)}</span></span><span class="atDesc">${esc(p[4])}</span>`,'atHit')).join('');
return `<div class="atlas"><div class="atHead"><h1>创新图谱</h1>${atlasControl('atlasScope',['全部主库','年度样本','对照与待核'],s.scope)}</div>
<div class="atMetrics">${metrics.map(([label,v,u])=>`<div><span>${label}</span><strong>${v}<small>${u}</small></strong></div>`).join('')}</div>
<div class="atBrief">${ic('layers',18)}<span>${A.length} 笔创新案例中，${summary}。${s.primary?'每笔只按第一个标签归类。':'同一案例可涉及多个维度。'}</span></div>
<div class="atBoard"><section class="atBox" id="atlasRank"><div class="atLine"><h2>创新点分布</h2>${atlasControl('atlasMode',['全部标签','仅主标签'],s.primary)}</div>
<div class="atLine atSub"><span>点击维度查看具体做法</span><span>案例数 / 占比</span></div>
<div class="atBars">${rank.map(v=>btn('atlasDim:'+v.d,`<span>${v.s}</span><i><b style="width:${v.n/mx*100}%"></b></i><strong>${v.n}</strong><small>${atlasRate(v.n,A.length)}</small>`,'atBar',`aria-pressed="${v.d===s.d}" ${v.n?'':'disabled'}`)).join('')}</div>
<div class="atNote">比例分母为当前范围的 ${A.length} 笔创新案例。${s.primary?'每笔只计一次。':'各维度内按案例去重，跨维度不相加。'}${s.scope===2?'单列记录不纳入主库。':'主库不含对照与待核记录。'}</div>
<details class="atInfo"><summary>${ic('info',15)} 统计口径 ${ic('down',14)}</summary><p>数据截至 2026 年 12 月 24 日。主库含 422 笔年度样本和欧科亿、安德利两笔专题。38 笔对照与待核记录单列。样本尚未与全市场逐笔对账。</p><p>创新判断按样本分类，具体标签按条款归纳。同一交易可以有多个创新标签。年度样本与单列记录按原表一级维度确定主标签，两笔专题以分组定价为主标签。</p></details></section>
<section class="atBox" id="atlasDetail"><div class="atLine"><h2>${atlasDims[s.d][0]} <span>${n} 笔</span></h2><small>${topics.length} 个主题</small></div>
<p class="atTake">${atlasDims[s.d][1]}</p><div class="atLine"><h3>具体做法</h3>${btn('atlasTopic:','全部主题','atReset','aria-pressed="'+(!s.topic)+'"')}</div>
<div class="atTopics">${topics.map(([t,v])=>btn('atlasTopic:'+esc(t),`<span>${esc(t)}</span><i><b style="width:${100*v/(n||1)}%"></b></i><small>${v} 笔 ${ic('right',14)}</small>`,'atTopic','aria-pressed="'+(s.topic===t)+'"')).join('')}</div>
<div class="atNote">各主题内按案例去重，点击主题可筛选下方案例。</div>
<div id="atlasList"><div class="atLine atLabel"><h3>${esc(s.topic||'对应案例')} · ${atlasCount(list)} 笔${list.length>atlasCount(list)?' / '+list.length+' 个标签':''}</h3><small>点击查看条款对照</small></div>${examples}${atlasPager(pages,s.p)}</div></section></div></div>`
}
function atlasShell(){
dismiss();mode='atlas';clearSharedHash();navBar();document.title='创新图谱 | 并购案例库';$('#main').innerHTML=atlasHTML();window.scrollTo(0,0)
}
function atlasAction(a,v,k){
const s=atlasState;
if(a==='atlasScope')s.scope=+v;
else if(a==='atlasMode')s.primary=+v;
else if(a==='atlasDim')s.d=v;
else if(a==='atlasTopic')s.topic=v===s.topic?'':v;
else if(a==='atlasPage')s.p=+v;
else return;
if(a!=='atlasPage'){s.p=1;if(a!=='atlasTopic')s.topic=''}
$('#main').innerHTML=atlasHTML();
const small=window.innerWidth<=870;
if(a==='atlasDim'&&small)$('#atlasDetail')?.scrollIntoView?.({block:'start'});
if(a==='atlasPage'||(a==='atlasTopic'&&(small||($('#atlasList')?.getBoundingClientRect?.()?.top??0)>window.innerHeight*.75)))$('#atlasList')?.scrollIntoView?.({block:'start'})
}
const leadIds=['M422','M092','欧科亿','安德利','M421','M001','M005','M072','M186','M374','M008','M148','M413','M320','M070'];
const edition=[...new Set(leadIds.concat(Array.from(binding.keys())).concat(base.map(r=>r.id)))];
function prime(r,n=0){
const z=lessons(r)[n]||lessons(r)[0];
if(z){i=z.a;j=z.b;k=z.c;now()}else{ex=null;item=null;topic=null}
return z
}
function studyTitle(r){
const short=prettyTitle(r),name=esc(r.company);
const second=short.length>13?'':short;
return '<h1 class="studyName'+(second&&second.length+name.length>10?' smaller':'')+'">'+name+(second?' <span>×</span> '+esc(second):'')+'</h1>'+(second?'':'<p class="longTarget">'+esc(r.target)+'</p>')
}
const oneLiners={
'M422':'现金收购后，怎样让经营者也分享上市公司的增长？',
'M092':'卖方成为买方股东，两笔股权先后怎么过户？',
'欧科亿':'同一笔收购，为什么有三套价格？',
'安德利':'跨界收购，业绩补偿款如何提前留住？',
'M001':'机构和管理层，为什么分两套付款节奏？',
'M005':'分两轮收购，怎样避免重复发奖金？'
};
function evidence(r){
return ({
'M422':'卖股收款的是吴晓兰，拟买荣旗老股的是蒋博。只有老股完成过户，蒋博才同时持有两家公司的股权。',
'M092':'两名卖方先付清老股款，再由上市公司支付收购款。两笔钱分开结算，老股锁定 36 个月。',
'安德利':'创始人拿到首款后，其余部分老股款扣税后进入共管账户。业绩达标可以释放，出现补偿义务时优先抵付。',
'欧科亿':'不能把 7 亿元投前估值套到所有卖方。承担业绩承诺的老股、无需承诺的老股和新增资本分别定价。',
'M001':'后两笔管理层股款待审计后支付，当年发生补偿时先从股款扣减，差额再由管理层现金补足。'
})[r.id]||lessons(r)[0]?.e.value||(r.highlight?r.innovation:regularPrompt(r))
}
function headline(r,z){
const text=oneLiners[r.id]||z?.u.q||r.point||r.method;
return '<p class="question">'+esc(text)+'</p>'
}
function quickFacts(r){
return '<dl class="quick">'+field(isWatch(r)?'披露金额':'交易对价',esc(money(r)))+field(ratioTitle(r),ratio(r))+field(r.dateType==='实际交易节点'?'交易节点':'披露 / 确认',esc(r.date))+'</dl>'
}
function genericPic(r){
if(r.id==='安德利')return cap('老股款怎么分配？','创始人组')+dates([['先收首款','两名创始人各收 1,000 万元','其他卖方按各自协议收款。'],['资金共管','剩余老股款扣税后存入共管账户','预留资金用于履行业绩补偿。'],['审计之后','达标释放，补偿优先','共管款不足部分由承诺方补足。']],true);
if(r.id==='M001')return cap('两类卖方的收款进度','协议比例')+bar('机构首期 · 共两期','50% + 50%',50)+bar('管理层首期 · 共三期','50% + 30% + 20%',50,true)+note('首期比例相同。管理层后两笔约 4,997 万元，分别与 2027 年和 2028 年的审计结果挂钩。')
if(r.ratio!=null)return equity(r);
return progressPic(r);
}
function caseChart(r){
const z=prime(r,studySlide);view=studyView;
if(z){showChart();return}
$('#graphic').innerHTML='<div class="chart"><div class="vis">'+genericPic(r)+'</div></div>'
}
function innovationTags(r,interactive=true){
const list=points(r);
if(!r.highlight||!list.length)return '';
const chips=list.map(([d,t],n)=>interactive?
btn('point:'+n,esc(t),'in-chip','title="查看'+clauseNames[d]+'的常规做法与本案做法" aria-controls="point-'+n+'"'):
'<span class="in-chip">'+esc(t)+'</span>').join('');
return '<div class="in-tags" role="group" aria-label="交易创新点"><b>'+ic('tag',14)+'创新点</b>'+chips+'</div>'
}
function caseTag(r){
const from=fromAtlas?btn('returnAtlas',ic('left',14)+'返回图谱','metaBack'):fromList?btn('nav:db',ic('left',14)+'返回结果','metaBack'):'';
const identity='<div class="metaIdentity"><span class="stockLabel">证券代码 <b>'+esc(r.code)+'</b></span>'+btn('find','切换案例 '+ic('down',14),'chooseCase')+'</div>';
return '<div class="caseMeta">'+identity+innovationTags(r)+from+'</div>'
}
function graphicTabs(r){
const zz=lessons(r);
return zz.length<2?'':'<div class="graphicNav">'+zz.map((z,n)=>btn('slideChart:'+n,esc(z.u.title),'','aria-pressed="'+(n===studySlide)+'"')).join('')+'</div>'
}
function researchButtons(r,z){
const c=r.id;
return '<div class="acts">'+btn('archive',ic('book')+'查看条款','fill')+btn('versus:'+c,ic('compare')+'案例对照','outline')+btn('docs:'+c,ic('paper')+'公告依据','plain')+'</div>'
}
function researchFooter(r){
const group=isWatch(r)?watch.map(x=>x.id):edition,a=group.indexOf(r.id),nextR=byId(group[(a+1)%group.length]);
return '<footer class="researchFoot"><div class="ops">'+(fromList?btn('nav:db',ic('left',15)+'返回结果','plain'):'')+starBtn(r)+queueButton(r,true)+btn('copyLink',ic('link',16)+'复制链接','plain tiny')+'</div><div class="pager">'+btn('caseNext','下一案例 <strong>'+esc(nextR.company)+'</strong>','nxt')+btn('casePrev',ic('left',18),'ctrl','aria-label="上一案例"')+btn('caseNext',ic('right',18),'ctrl','aria-label="下一案例"')+'</div></footer>'
}
function study(id,reset=true,from=null){
const r=byId(id);if(!r)return;
dismiss();if(from!==null)fromList=from;
mode='research';studyId=id;if(reset){studySlide=0;studyView=0;tabName=''}
navBar();document.title=r.company+' · 案例研究 | 并购案例库';
if(location.hash && location.hash !== linkHash(r)) history.replaceState(null,'',location.pathname);
const z=prime(r,studySlide);
const fact=z?.e.fact||r.summary;
const flag=isWatch(r)?'对照与待核':z||r.highlight?'交易启示':'核对要点';
const body=caseTag(r)+studyTitle(r)+headline(r,z)+quickFacts(r)+'<p class="fact">'+numeric(esc(fact))+'</p>'+researchButtons(r,z);
$('#main').innerHTML='<div class="researchCover"><article id="story"><section class="copy">'+body+'</section><div class="chartWrap"><figure class="canvas" id="graphic" aria-label="交易图解"></figure>'+graphicTabs(r)+'</div></article><div id="take"><b>'+ic('target',24)+flag+'</b><i></i><p>'+esc(isWatch(r)?r.status+'。'+(r.highlight?r.innovation:r.dateBasis+'为 '+r.date+'。'):evidence(r))+'</p></div>'+researchFooter(r)+'</div><section class="archive" id="archive"></section>';
caseChart(r);archive(r);flash($('.copy'));window.scrollTo(0,0);
}
function shiftCase(step){
fromAtlas=false;const r=byId(studyId),arr=isWatch(r)?watch.map(a=>a.id):edition;
study(arr[(arr.indexOf(studyId)+step+arr.length)%arr.length])
}
function showFinance(r){
const a=dataFields(r,'09'),keys=[...new Set(a.flatMap(s=>s.rows.map(x=>x[0])))].filter(x=>!['财务主体','报告期','审计及报表口径','来源'].includes(x));
return '<div class="scroll"><table class="finance"><thead><tr><th>主体与期间</th>'+keys.map(l=>'<th>'+esc(l.replace('（万元）',''))+'</th>').join('')+'<th>来源</th></tr></thead><tbody>'+a.map(s=>'<tr><td>'+esc(cell(s,'财务主体'))+' · '+esc(cell(s,'报告期'))+'<small>'+esc(cell(s,'审计及报表口径'))+'</small></td>'+keys.map(l=>'<td>'+esc(cell(s,l)||'—')+'</td>').join('')+'<td>'+sourceLink('原文',s.rows.find(x=>x[0]==='来源')?.[2],'lineLink')+'</td></tr>').join('')+'</tbody></table></div>'+note('金额单位为人民币万元。各期间长度及审计口径见表内说明，未收录的数据以横线表示。')
}
function archive(r){
const tabs=[['summary','交易条款'],...['09','02','12'].filter(k=>dataFields(r,k).length).map(k=>[k,({'09':'交易财务','02':'监管问询','12':'履约跟踪'}[k])+' '+dataFields(r,k).length]),['files','公告依据 '+refs(r).length],['related','相似案例']];
if(!tabs.some(x=>x[0]===tabName))tabName='summary';
const panel=tabName==='summary'?summaryPanel(r):tabName==='files'?docList(r):tabName==='09'?showFinance(r):tabName==='related'?relatedPanel(r):dataFields(r,tabName).map((s,o)=>groupPanel(s,o===0)).join('');
$('#archive').innerHTML='<div class="archHead"><div><p>'+idLabel(r)+'　·　'+esc(r.status)+'</p><h2>'+esc(r.company)+' <span>／</span> '+esc(r.target)+'</h2></div>'+btn('up',ic('up',16)+'回到概览','plain tiny')+'</div><div class="subtabs">'+tabs.map(([k,l])=>btn('arch:'+k,l,'','aria-pressed="'+(k===tabName)+'"')).join('')+'</div><div class="panel" id="docPanel">'+panel+'</div><div class="bottomRow">'+btn('about',ic('info',15)+'统计口径 · 2026.12.24','plain tiny')+btn('nav:db',ic('grid',15)+'打开案例数据库','plain tiny')+'</div>';
}
function seeTab(t='summary'){
tabName=t;archive(byId(studyId));$('#archive').scrollIntoView({block:'start'})
}
function lookup(purpose='find'){
const q=purpose==='addSlot';
pop(q?'添加到演示清单':'搜索案例与创新点','<label class="search">'+ic('search',20)+'<input type="search" placeholder="输入公司、证券代码、标的或条款" id="look" autocomplete="off"></label><div id="lookupResult"></div>',true);
const input=$('#look');
function list(){
const v=input.value.trim();
const candidates=v?all.filter(r=>match(r,v)):edition.slice(0,12).map(byId);
const score=r=>[r.id,r.code,r.company].some(y=>cleanStr(y)===cleanStr(v))?5:cleanStr(r.name).includes(cleanStr(v))?3:1;
if(v)candidates.sort((a,b)=>score(b)-score(a));
const topicHits=[];
if(!q&&v)for(const r of candidates){
points(r).forEach((p,n)=>{if(topicHits.length<6&&cleanStr(p[1]+p[2]).includes(cleanStr(v)))topicHits.push(btn('jump:'+r.id+':'+n,esc(r.company+' · '+p[1])+ic('jump',13),'miniLink'))});
if(topicHits.length===6)break;
}
$('#lookupResult').innerHTML=(topicHits.length?'<div class="designlinks">'+topicHits.slice(0,6).join('')+'</div>':'')+'<div class="resultsTitle">'+(v?'找到 '+candidates.length+' 笔交易'+(candidates.length>40?'，先列前 40 笔':''):'精选案例')+'</div>'+candidates.slice(0,40).map(r=>row((q?'enqueue:':'study:')+r.id,esc(r.company+' · '+r.target),esc((isWatch(r)?'对照与待核 · ':'')+(r.code||r.company)+'　'+(points(r).map(p=>p[1]).join(' · ')||termName(r)))+(q&&queue.includes(r.id)?'　已加入':''))).join('')+
(!candidates.length?note('没有匹配项，试试“荣旗”“蒋博”或“分期”。'):'')+(!q?'<div class="dfoot">'+btn('searchAll','在数据库中查看','outline')+'</div>':'')
}
input.oninput=list;input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)$('#lookupResult .item')?.click()};list();if(innerWidth>740)input.focus()
}
function regularPrompt(r){
const d={
'股权收购及增资':'分清款项付给原股东还是留在标的公司，再核对本次取得比例和交割后总持股。',
'资产及股权出售':'同时核对出售比例、剩余股权和回款进度，过户与收齐款项可能发生在不同日期。',
'上市公司控制权':'把受让股份、可支配表决权及董事会提名权分开核对，不宜仅凭一个持股数字判断控制权。',
'发股及组合支付':'分别核对标的过户、对价股份登记和现金支付三个节点，配套融资与收购对价分开看。',
'资产收购':'对照资产清单核对权属、交接和付款，不将资产交易金额当作标的公司整体估值。',
'换股及资产置换':'将置出、置入及差额支付分别列明，逐项核对生效条件和过户结果。'
};
return d[r.type]||'对照协议和过户公告，分别核对价款口径、交易日期与实际取得权益。'
}
function equity(r){
const share=ratio(r),p=r.ratio;
let ticks='';
for(let n=0;n<80;n++){
const ang=Math.PI*n/40,a=n%10===0?167:160;
ticks+='<path d="M'+(155*Math.cos(ang)).toFixed(2)+' '+(155*Math.sin(ang)).toFixed(2)+' L'+(a*Math.cos(ang)).toFixed(2)+' '+(a*Math.sin(ang)).toFixed(2)+'" stroke="#a1bce9" stroke-width="'+(n%10===0?1.75:1)+'"/>'
}
const ring=(bg,dy,fg)=>'<g transform="translate(0,'+dy+') rotate(-90)"><circle r="120" stroke-width="44" stroke="'+bg+'" fill="none"/>'+(p>0?'<circle r="120" stroke-width="44" stroke="'+fg+'" fill="none" pathLength="100" stroke-dasharray="'+(p*100)+' 100" />':'')+'</g>';
const label=ratioTitle(r);
return '<div class="eqLayout"><svg viewBox="0 0 380 378" class="eq" role="img" aria-label="'+label+' '+share+'"><defs><linearGradient id="arcBlue" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#83baff"/><stop offset=".45" stop-color="#3c7bff"/><stop offset="1" stop-color="#1744db"/></linearGradient><radialGradient id="halo"><stop stop-color="#9bc0ff"/><stop offset="1" stop-color="#a6cbff" stop-opacity="0"/></radialGradient></defs><g transform="translate(190,185)"><ellipse cy="22" rx="184" ry="167" fill="url(#halo)" opacity=".42"/>'+ticks+'<circle r="149" fill="none" stroke="#c4d7f3"/><circle r="110" fill="#fbfdff"/>'+ring('#c3d6f8',6,'#163fbe')+ring('#e1ecfe',0,'url(#arcBlue)')+'<text y="10" text-anchor="middle" font-size="'+(share.length>6?36:48)+'" fill="#194ed8" font-family="Arial,sans-serif" font-weight="650" letter-spacing="-1.2">'+share+'</text><text y="45" text-anchor="middle" fill="#53698a" font-size="17">'+label+'</text></g></svg><div class="eqLabel"><b>'+esc(r.company)+'</b><span>'+esc(r.method)+'</span></div></div>'
}
function progressPic(r){
const a=dataFields(r,'08'),last=a.at(-1),title=r.dateType==='实际交易节点'?'交易节点':'披露日期';
const text=isWatch(r)?r.status:cell(last,'执行状态')||r.status;
const entries=[['交易方式',esc(r.method),esc(r.focus)], [title,esc(r.date),esc(r.dateBasis)],['交易状态',esc(text),r.disclosed&&r.disclosed!==r.date?'主披露日 '+esc(r.disclosed):'']];
return cap(isWatch(r)?'披露进展':'交易记录',esc(r.code))+dates(entries,true)
}
const casePoints=r=>r.id==='M413'&&lessons(r).length?[['10','反向回购权','余股选择权','买方取得控股权后，余股安排围绕收购剩余股份或维持原持股比例展开。',lessons(r)[0].e.fact,lessons(r)[0].e.limit]]:points(r);
const clauseLinks=(r,d)=>{
const mapped=r.id==='M422'?{'05':['资金来源','五期付款'],'06':['业绩承诺','分档补偿'],'07':['协转协议','治理分工','锁定承诺'],'10':['质押条款','出质登记']}[d]:null;
const links=(arr)=>arr.flatMap(s=>s.rows.filter(v=>v[2]).map(v=>[v[1],v[2]]));
const all=links(r.sections), match=mapped?mapped.map(q=>all.find(v=>v[0].endsWith('· '+q))).filter(Boolean):links(dataFields(r,d));
const used=new Set(),raw=r.id==='M413'?lessons(r)[0].e.extra:match.length?match:refs(r);
return raw.filter(([l,u])=>{if(used.has(u))return false;used.add(u);return true}).slice(0,3).map(([l,u])=>sourceLink(l.replace(/^[MC]\d+\s*·\s*/,''),u,'lineLink')).join('')
};
function paymentStrip(){
return '<div class="paymentStrip" role="img" aria-label="第一期30%，第二期40%，末三期各10%，合计1.6848亿元">'+[30,40,10,10,10].map((v,i)=>'<span class="'+(i>1?'pending':'')+'" style="flex:'+v+'">'+v+'%</span>').join('')+'</div><div class="paymentKey"><span>前两期合计 70%</span><span>末三期合计 1.6848 亿元</span></div>'
}
function clauseCard(r,p,n){
const [d,tag,theme,usual,actual,meaning]=p,flag=r.highlight,funds=r.id==='M422'&&d==='05';
const right=flag?'本案创新做法':'本案约定';
const payPath=funds?'<div class="payPath"><span>过户与交接</span>'+ic('right',15)+'<span>结清股款</span>'+ic('right',15)+'<span>另行追偿</span></div><div class="paymentKey">股款结算和业绩补偿分开处理</div>':'';
const amount=funds?'<div class="fundSource">收购款来自超募资金及自有或自筹资金。拟使用的超募资金截至 10 月 31 日为 48,604.59 万元，实际以转出日余额为准。</div>':'';
const explanation=meaning?'<div class="clauseDiff"><b>关键区别</b><span>'+esc(meaning)+'</span></div>':'';
const origin=clauseLinks(r,d);
return '<article class="clauseCard" tabindex="-1" id="point-'+n+'" aria-label="'+esc(clauseNames[d]+' · '+tag)+'">'+
'<div class="clauseTop"><h3>'+esc(tag)+'</h3>'+(flag?btn('insight:'+n,ic('plot',15)+'图谱 · '+esc(theme)+ic('right',13),'in-link'):'<span>补充解读 · 不计入创新统计</span>')+'</div>'+
'<div class="clausePair"><section class="ordinary"><h4>'+ic('book',17)+'常规做法</h4><p>'+esc(usual)+'</p>'+payPath+'</section><section class="changed"><h4>'+ic('bulb',19)+right+'</h4><p>'+numeric(esc(actual))+'</p>'+(funds?paymentStrip():'')+'</section></div>'+amount+
explanation+'<div class="clauseFoot">'+(origin?'<div><span>公告依据</span>'+origin+'</div>':'')+
'<div class="clauseReturn">'+(fromAtlas?btn('returnAtlas',ic('left',14)+'返回图谱','in-link'):'')+btn('up',ic('up',14)+'回到概览','in-link')+'</div></div></article>'
}
function recordBlock(s,i,more){
const f={'02':'原题号','03':'步骤或协议','04':'估值或定价类型','05':'资金类型','06':'条款类型','07':'控制机制','08':'节点','09':'报告期','10':'安排类别','11':'类型','12':'跟踪事项','13':'二级创新点'}[s.sheet],v=f&&cell(s,f);
const sub=more&&v;
const h=sub?'<h4><span>'+pad(i+1)+'</span>'+esc(v)+'</h4>':'';
return '<div class="record">'+h+showRows(sub?s.rows.filter(x=>x[0]!==f):s.rows)+'</div>'
}
function clauseSection(r,d){
const list=casePoints(r),nums=list.map((p,n)=>p[0]===d?n:-1).filter(n=>n>=0);
const raw=dataFields(r,d),N=raw.length,tagged=nums.length>0;
if(!N&&!tagged)return '';
if(['02','09','12'].includes(d)&&!tagged)return '';
const tags=!r.highlight?'':nums.map(n=>'<span>'+esc(list[n][1])+'</span>').join('');
const records=raw.map((s,n)=>recordBlock(s,n,N>1)).join('');
const count=N?'<small>'+N+' 条记录</small>':'';
const open=tagged||(!list.length&&d==='03');
return '<details class="term groupClause" id="clause-'+d+'"'+(open?' open':'')+'><summary><strong>'+clauseNames[d]+'</strong><span class="smallTags">'+tags+'</span>'+count+ic('down',17)+'</summary>'+
(tagged?nums.map(n=>clauseCard(r,list[n],n)).join(''):'')+
(tagged&&N?'<details class="rawClause"><summary>查看'+esc(clauseNames[d])+'明细 · '+N+' 条'+ic('down',15)+'</summary>'+records+'</details>':records)+'</details>'
}
function summaryPanel(r){
const n=auditMap.get(r.id),groups=Object.keys(clauseNames).sort().map(d=>clauseSection(r,d)).join('');
const archived=r.sections.filter(s=>['01','13','15','C'].includes(s.sheet));
const extra=archived.length?'<details class="term sourceRows"><summary><span>交易记录与分类</span>'+ic('down',17)+'</summary>'+archived.map((s,i)=>'<div class="record"><h4>'+esc(s.title)+(s.sheet==='13'?' · '+esc(cell(s,'一级维度')):'')+'</h4>'+showRows(s.rows)+'</div>').join('')+'</details>':'';
const audit=n?groupPanel({title:'公告核查 · '+n.date,rows:[['核查结论',n.progress],['后续核查',n.check],['金额口径',n.amount]]}):'';
const explanation=r.highlight?'左栏是便于比较的参考情形，右栏来自本案披露。常规做法不代表市场频率。':r.id==='M413'?'本案归为常规交易。余股安排为补充解读，不计入创新统计。':'本案归为常规交易，保留披露中的交易安排。';
const intro='<div class="clauseIntro"><span>'+explanation+'</span>'+(groups?btn('allClauses','展开全部维度'+ic('down',14),'in-link','id="allClauses"'):'')+'</div>';
const single=isWatch(r)?'<p class="watchBrief">'+esc(r.summary)+'</p>':'';
return single+intro+groups+audit+extra
}
function expandClauses(){
const groups=Array.from(document.querySelectorAll('#archive .groupClause')),open=groups.some(el=>!el.open);
groups.forEach(g=>g.open=open);
const link=$('#allClauses');
if(link)link.innerHTML=(open?'收起全部维度':'展开全部维度')+ic(open?'up':'down',14)
}
function goToClause(n,smooth=true){
const r=byId(studyId),p=casePoints(r)[n];if(!p)return;
if(tabName!=='summary'){tabName='summary';archive(r)}
const group=$('#clause-'+p[0]),el=$('#point-'+n);if(!el||!group)return;
group.open=true;
el.focus({preventScroll:true});
el.classList.remove('flashMark');void el.offsetWidth;el.classList.add('flashMark');
const reduce=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
el.scrollIntoView({block:el.offsetHeight>window.innerHeight*.82?'start':'center',behavior:smooth&&!reduce?'smooth':'auto'})
}
const facets=['type','focus','judge','method','kind','major','related','performance','dateType','size','when'];
const initFilter=()=>({scope:'all',q:'',type:'',focus:'',judge:'',kind:'',major:'',related:'',performance:'',method:'',dateType:'',size:'',when:'',custom:'',sort:'recent',page:0,more:false});
let f=initFilter(),dbScroll=0;
const dbTabs=[['all','主库',base.length],['watch','对照与待核',watch.length],['audit','公告核查',audits.length],['02','监管问询',base.flatMap(x=>dataFields(x,'02')).length],['12','履约跟踪',base.flatMap(x=>dataFields(x,'12')).length],['saved','收藏','']];
const support=()=>['02','12','audit'].includes(f.scope);
const PAGE=12;
const ep=(s)=>esc(s).replaceAll("'",'&#39;');
function option(key,name,opts,val=f[key]){
const rows=opts.map(z=>Array.isArray(z)?z:[z,z]);
return '<label class="drp"><select data-filter="'+key+'" aria-label="'+ep(name)+'">'+(key==='sort'?'':'<option value="">'+esc(name)+'</option>')+rows.map(([v,l])=>'<option value="'+ep(v)+'"'+(val===v?' selected':'')+'>'+esc(l)+'</option>').join('')+'</select>'+ic('down',15)+'</label>'
}
const series=(rows,get)=>[...new Set(rows.map(get).filter(Boolean))];
function candidates(){
if(f.scope==='watch')return watch;
if(f.scope==='saved')return fav.map(byId);
return base
}
function supportRows(){
if(f.scope==='audit')return audits.map(a=>({r:byId(a.id),subject:a.stage,title:a.point,detail:a.progress,second:reviewText(a.check),label:a.result,links:a.links,a}));
return base.flatMap(r=>dataFields(r,f.scope).map(s=>{
const query=f.scope==='02';return {r,s,subject:cell(s,query?'问题分类':'期间或节点'),title:cell(s,query?'原题号':'跟踪事项'),detail:cell(s,query?'问题要点':'已披露结果或待核项'),second:cell(s,query?'公司回复摘要':'实际额（万元）'),label:cell(s,query?'问题分类':'执行状态')}
}))
}
function dbControls(){
const pool=candidates(),help=support(),cur=f.scope,more=f.more;
const filter=help?option('custom',cur==='02'?'问题分类':cur==='12'?'执行状态':'核查结果',series(supportRows(),x=>x.label)):
option('focus','交易维度',series(pool,x=>x.focus))+option('type',cur==='watch'?'当前进展':'交易类别',series(pool,x=>x.type))+option('judge','创新判断',[['yes','有创新安排'],['no','常规交易'],['multi','多个创新点'],['deck','含专题图解']])+option('sort','排序方式',[['recent','日期从新到旧'],['old','日期从旧到新'],['expensive','金额从高到低'],['cheap','金额从低到高'],['stock','持股从高到低'],['index','按证券代码排列']]);
const controls=help?'':btn('advanced',ic('filter',16)+(more?'收起筛选':'更多筛选')+(facets.slice(3).filter(n=>f[n]).length?' · '+facets.slice(3).filter(n=>f[n]).length:''),'plain tiny');
const adv=more&&!help?'<div class="filters secondary">'+option('method','交易方式',series(pool,x=>x.method))+option('size','金额区间',[['lt','低于 1 亿元'],['mid','1 亿至不足 5 亿元'],['hi','5 亿元及以上'],['na','无人民币数值']])+option('dateType','日期口径',series(pool,x=>x.dateType))+option('when','年份',series(pool,x=>x.date.slice(0,4)).sort().reverse())+(cur==='all'?option('kind','收录范围',[['annual','年度样本'],['legacy','专题案例']])+['major','related','performance'].map((key,n)=>option(key,['重大重组','关联交易','业绩承诺'][n],series(pool,x=>x[key]).map(a=>[a,['重组','关联','承诺'][n]+' · '+a]))).join(''):'')+'</div>':'';
return '<div class="filters"><label class="search boxSearch">'+ic('search',19)+'<input type="search" value="'+ep(f.q)+'" id="filterText" placeholder="公司、证券代码、标的或条款" autocomplete="off" aria-label="筛选案例"></label>'+filter+controls+btn('reset','重置','plain tiny')+'</div>'+adv
}
function filtered(){
if(support())return supportRows().filter(t=>(!f.custom||f.custom===t.label)&&(!f.q||cleanStr([t.r.company,t.r.code,t.r.target,t.r.id,t.subject,t.title,t.detail,t.second,t.label,...(t.s?.rows||[]).map(x=>x[1]),t.a?.counterparty].join(' ')).includes(cleanStr(f.q))));
const list=candidates().filter(r=>{
if(!match(r,f.q))return false;
if(['type','focus','method','major','related','performance','dateType'].some(k=>f[k]&&r[k]!==f[k]))return false;
if(f.kind&&!!r.legacy!==(f.kind==='legacy'))return false;
if(f.when&&!r.date.startsWith(f.when))return false;
if(f.judge==='multi'&&points(r).length<2)return false;
if(f.judge==='deck'&&!lessons(r).length)return false;
if(['yes','no'].includes(f.judge)&&r.highlight!==(f.judge==='yes'))return false;
if(f.size&&(r.money==null?'na':r.money<1e4?'lt':r.money<5e4?'mid':'hi')!==f.size)return false;
return true
});
const byNum=(a,b,key,d)=>a[key]==null?(b[key]==null?0:1):b[key]==null?-1:(a[key]-b[key])*d;
return list.sort((a,b)=>f.sort==='recent'?b.date.localeCompare(a.date):f.sort==='old'?a.date.localeCompare(b.date):f.sort==='stock'?byNum(a,b,'ratio',-1):f.sort==='index'?a.code.localeCompare(b.code,'zh'):byNum(a,b,'money',f.sort==='expensive'?-1:1));
}
function dbHead(){
return '<div class="dbhead"><div><h1>案例数据库</h1>'+btn('about','数据截至 2026.12.24 '+ic('info',15),'note infoBtn')+'</div><div class="acts">'+btn('runCompare',ic('compare',17)+'案例对照'+(picks.length?' ('+picks.length+'/2)':''),'outline')+btn('csv',ic('download',16)+'导出结果','fill')+'</div></div>'
}
function dbOutline(){
return '<div class="dbtop">'+dbHead()+'</div><div class="subtabs dbtabs">'+dbTabs.map(([key,title,n])=>btn('scope:'+key,title+' <small>'+(key==='saved'?fav.length:n)+'</small>','','aria-pressed="'+(key===f.scope)+'"')).join('')+'</div><div id="dbControls">'+dbControls()+'</div><div id="dbResults"></div>';
}
function showDB(resetScroll=false){
dismiss();mode='db';clearSharedHash();navBar();document.title='案例数据库 | 并购案例库';
$('#main').innerHTML=dbOutline();
$('#filterText').oninput=e=>{f.q=e.target.value;f.page=0;results()};
results();window.scrollTo(0,resetScroll?0:dbScroll)
}
function dbSelect(r){
return '<label class="pick"><input aria-label="将'+ep(r.company)+'选入对照" type="checkbox" data-pick="'+r.id+'" '+(picks.includes(r.id)?'checked':'')+'></label>'
}
const showName=r=>'<b>'+esc(r.company)+'</b><small>'+idLabel(r)+'</small>';
function dbLine(r){
const key=termName(r),amt=r.money===null?esc(r.moneyNote||'未收录'):esc(money(r));
const first='<td>'+dbSelect(r)+'</td><td>'+btn('study:'+r.id,showName(r),'nameBtn')+'</td>';
return '<tr data-id="'+r.id+'">'+first+'<td class="subject"><span>'+esc(r.target)+'</span><small>'+esc(isWatch(r)?r.status:r.method)+'</small></td><td><b class="amount'+(r.money===null?' fx':'')+'" title="'+ep(r.moneyNote)+'">'+amt+'</b><small>'+(r.ratio!=null?ratioTitle(r)+' '+ratio(r):'持股未列明')+'</small></td><td class="idea"><div>'+stepTag(r)+'<span>'+esc(r.focus)+'</span></div>'+(points(r).length?points(r).slice(0,2).map((p,i)=>btn('jump:'+r.id+':'+i,esc(p[1])+ic('jump',12),'db-point')).join('')+(points(r).length>2?btn('study:'+r.id,'+'+(points(r).length-2),'db-point'):''):btn('study:'+r.id,esc(key),'cut'))+'</td><td class="date">'+esc(r.date)+'<small title="'+ep(r.dateBasis)+'">'+esc(r.dateType)+'</small></td><td><div class="rowOps">'+starBtn(r)+iconButton('queue:'+r.id,queue.includes(r.id)?'移出演示清单':'加入演示清单',queue.includes(r.id)?'yes':'add',queue.includes(r.id)?'enabled':'')+'</div></td></tr>'
}
function supportLine(t,n){
const a=f.scope==='audit',e=f.scope==='02',r=t.r;
return '<tr data-aux="'+n+'"><td>'+btn('study:'+r.id,showName(r),'nameBtn')+'</td><td><b>'+esc(t.title)+'</b><small>'+esc(a?t.subject:e?cell(t.s,'函号及收函日'):t.subject)+'</small></td><td>'+esc(t.detail)+'</td>'+(e||a?'<td>'+esc(t.second)+'</td>':'')+'<td><span class="plainTag">'+esc(t.label)+'</span></td><td>'+btn('aux:'+n,'详情','miniLink')+'</td></tr>'
}
function supportPopup(n){
const t=filtered()[n];if(!t)return;
const a=t.a,r=t.r;
const facts=a?showRows([['处理结果',a.result],['当前节点',a.stage],['清单进度',a.originalProgress],['复核进度',a.progress],['后续核查',a.check],['交易对方',a.counterparty],['金额口径',a.amount],['创新判断',a.innovation]].filter(([l,v])=>v))+(a.links||[]).map(x=>sourceLink(...x)).join(''):showRows(t.s.rows);
pop(r.company+' · '+t.title,facts+'<div class="dfoot">'+btn('study:'+r.id,'打开案例档案','fill')+btn('close','返回结果','outline')+'</div>',true)
}
function subtext(list){
const n=list.length;
if(f.scope==='02')return new Set(list.map(t=>t.r.id)).size+' 笔交易 · '+n+' 个问询子题';
if(f.scope==='12')return new Set(list.map(t=>t.r.id)).size+' 笔交易 · '+n+' 项履约记录';
if(f.scope==='audit')return '12 月 22 日清单 · '+n+' 条核查记录';
return n+' 笔'+(f.scope==='watch'?'对照记录，单列于主库之外':'交易')+'　 /　'+list.filter(r=>r.highlight).length+' 笔有创新安排'
}
function pager(n){
if(n<=1)return '';
const buttons=Array.from({length:n},(_,q)=>q).filter(a=>a===0||a===n-1||Math.abs(a-f.page)<2);
return '<div class="pageBtns">'+btn('pg:'+(f.page-1),ic('left',16),'','aria-label="上一页" '+(f.page?'':'disabled'))+buttons.map((b,n)=>(n&&b-buttons[n-1]>1?'<span>…</span>':'')+btn('pg:'+b,b+1,'','aria-current="'+(b===f.page)+'"')).join('')+btn('pg:'+(f.page+1),ic('right',16),'','aria-label="下一页" '+(f.page===n-1?'disabled':''))+'</div>'
}
function results(){
const data=filtered(),count=data.length,n=Math.ceil(count/PAGE);
f.page=Math.min(Math.max(0,n-1),Math.max(0,f.page));const start=f.page*PAGE,show=data.slice(start,start+PAGE);
const title= f.scope==='02'?['公司','题号与函件','问询要点','回复摘要','问题分类','']:f.scope==='12'?['公司','事项与期间','披露结果及待核项','执行状态','']:f.scope==='audit'?['公司','事项与节点','复核进度','后续核查','处理结果','']:['','上市公司','标的或收购方','金额与持股','交易要点','记录日期','操作'];
const pair=picks.length?'<div class="picked">已选 '+picks.map(id=>btn('pick:'+id,esc(byId(id).company)+ic('close',13),'miniLink')).join('')+btn('runCompare',picks.length===2?'开始对照':'选择另一笔','miniLink')+'</div>':'';
const table='<div class="scroll dbscroll"><table class="records '+(support()?'auxiliary':'')+'"><thead><tr>'+title.map(v=>'<th>'+v+'</th>').join('')+'</tr></thead><tbody>'+show.map((r,n)=>support()?supportLine(r,start+n):dbLine(r)).join('')+'</tbody></table></div>';
$('#dbResults').innerHTML='<div class="summaryLine"><span>'+subtext(data)+'</span>'+pair+'</div>'+(count?table:'<div class="empty"><b>'+(f.scope==='saved'&&!fav.length?'还没有收藏案例':'没有匹配的记录')+'</b>'+btn('resetAll','浏览全部案例','outline')+'</div>')+'<div class="bottomRow">'+(count?'<span>第 '+(start+1)+'–'+(start+show.length)+' 条，共 '+count+' 条</span>':'')+pager(n)+'</div>';
$('.dbtop').innerHTML=dbHead();
}
function comparePick(id){
if(picks.includes(id))picks=picks.filter(x=>x!==id);
else if(picks.length<2)picks.push(id);
else toast('已有两笔交易，请先取消其中一笔。');
results()
}
function exportCSV(){
const rows=filtered();if(!rows.length){toast('没有可导出的记录');return}
const grid=support()?[['上市公司','证券代码','事项','节点或类别','披露或问题','回复、金额或核查','状态或分类','公告链接'],...rows.map(t=>[t.r.company,t.r.code,t.title,t.subject,t.detail,t.second,t.label,t.links?.[0]?.[1]||t.s?.rows.find(x=>x[2])?.[2]||''])]:
[['证券代码','上市公司','标的或收购方','进度','交易类别','交易方式','维度','创新判断','要点','亮点','创新说明','日期','日期依据','日期类型','人民币万元','金额口径','持股比例','持股口径','公告依据'],...rows.map(r=>[r.code,r.company,r.target,r.status,r.type,r.method,r.focus,r.highlight?'有创新安排':'常规交易',r.point,r.summary,r.innovation,r.date,r.dateBasis,r.dateType,r.money??'',r.moneyNote,r.ratio==null?'':ratio(r),ratioTitle(r),refs(r).map(x=>x[1]).join(' ')])];
saveText('并购案例库_'+dbTabs.find(x=>x[0]===f.scope)[1]+'_20261224.csv','\uFEFF'+grid.map(r=>r.map(z=>{let s=String(z??'');if(typeof z==='string'&&/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n'),'text/csv;charset=utf-8')
}
function saveText(name,data,type){
const url=URL.createObjectURL(new Blob([data],{type})),link=document.createElement('a');link.href=url;link.download=name;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200)
}
let pairIds=[],pairTab='basic';
const mapSections={basic:'交易概要','03':'结构','04':'定价','05':'资金','06':'对赌','07':'控制权','08':'交割','09':'财务','10':'余股','11':'整合','12':'履约','02':'问询',source:'来源'};
function displayPair(a,b,key='basic'){
const x=byId(a),y=byId(b);if(!x||!y||a===b)return;
pairIds=[a,b];
if(mode==='db'&&(picks[0]!==a||picks[1]!==b)){picks=pairIds.slice();results()}
const both=[x,y],stockDetails=['M422','M092'].every(k=>pairIds.includes(k));
const tabs=['basic','03','04','05','06','07','08','09','10','11','12','02','source'].map(s=>[s,mapSections[s]]).filter(([s])=>s.length>2||both.some(r=>dataFields(r,s).length||points(r).some(p=>p[0]===s)));
if(!tabs.some(([t])=>t===key))key='basic';
pairTab=key;
const m=similarity(x,y);
const top='<div class="subtabs compareTabs">'+tabs.map(([k,l])=>btn('compareTab:'+k,l,'','aria-pressed="'+(k===key)+'"')).join('')+'</div>';
const info=fieldList=>'<table class="duo"><thead><tr><th>对照项</th>'+both.map(r=>'<th>'+btn('study:'+r.id,esc(r.company),'miniLink')+'</th>').join('')+'</tr></thead><tbody>'+fieldList.map(([t,get])=>'<tr><td>'+esc(t)+'</td>'+both.map(r=>'<td>'+esc(get(r)||'未收录')+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
let body='';
if(key==='basic'){
const list=[['标的或收购方',r=>r.target],['交易方式',r=>r.method],['披露金额',r=>money(r,true)+(r.money!==null&&r.moneyNote&&r.moneyNote!=='人民币万元'?'（'+r.moneyNote+'）':'')],['持股口径',r=>ratioTitle(r)+' '+ratio(r)],['交易进度',r=>r.status+' · '+r.date+' '+r.dateBasis]];
if(m?.items){
const lines=[];
for(const [i,j,label] of m.items){
const prior=lines.find(line=>line.left.includes(i)||line.right.includes(j));
if(prior){prior.left.push(i);prior.right.push(j);prior.label='支付安排'}
else lines.push({left:[i],right:[j],label})
}
list.splice(1,0,...lines.map(line=>[line.label,r=>[...new Set(r===x?line.left:line.right)].map(k=>points(r)[k][4]).join(' ')]))
}
if(stockDetails)list.push(['老股价款',r=>r.id==='M422'?'蒋博拟受让 5.001%，协议价约 1.90 亿元':'黄华、毕伟国共受让 10.1051%，协议价 5.1516 亿元'],['过户顺序',r=>r.id==='M422'?'12 月 17 日披露标的已过户，18 日公告老股转让，老股过户待核。':'9 月 1 日老股先过户，10 月 10 日披露标的已过户。'],['老股锁定',r=>r.id==='M422'?'过户起 18 个月，不得减持或质押':'过户起 36 个月']);
list.push(['创新点',r=>points(r).map(p=>p[1]).join('、')||'常规交易'],['主要安排',r=>r.summary],['创新说明',r=>r.innovation],['业绩承诺',r=>r.performance],['关联交易',r=>r.related],['重大重组',r=>r.major]);
body=info(list);
}else{
body='<div class="compareGrid">'+both.map(r=>'<section><h3>'+esc(r.company)+'</h3>'+ (key==='source'?docList(r):cmpClauses(r,key))+'</section>').join('')+'</div>';
}
pop('案例对照',cmpHeader(x,y,m)+top+body+'<div class="dfoot">'+btn('cmpReplace:left','更换左侧案例','outline')+btn('cmpSwap',ic('cash',16)+'左右互换','outline')+btn('cmpReplace:right','更换右侧案例','outline')+btn('close','关闭','plain')+'</div>',true);
const active=$('#sheet .compareTabs button[aria-pressed=true]');
if(active?.parentElement)active.parentElement.scrollLeft=Math.max(0,active.offsetLeft-active.parentElement.offsetLeft-70)
}
function runCompare(){
if(picks.length===2)return displayPair(...picks);
return openPicker(picks[0]||'')
}
function bump(arr,id){return arr.includes(id)?arr.filter(y=>y!==id):[...arr,id]}
const who=()=>studyId;
function refreshUI(){
navBar();
if(mode==='db'){
if(f.scope==='saved'){dbScroll=window.scrollY;showDB()}else{results();const s=$('.dbtabs button[data-act="scope:saved"] small');if(s)s.textContent=fav.length}
}else if(mode==='research')$('.researchFoot').innerHTML=researchFooter(byId(studyId)).split('<footer class="researchFoot">')[1].split('</footer>')[0];
}
function localEdit(which,id,notify=true){
if(!byId(id))return;
if(which==='fav')fav=bump(fav,id);else queue=bump(queue,id);
keep();refreshUI();
const added=(which==='fav'?fav:queue).includes(id);
if(notify)toast((which==='fav'?(added?'已收藏':'已取消收藏'):(added?'已加入演示清单':'已移出演示清单'))+(persistent?'':' · 仅本次有效'))
}
function shelf(){
const list=queue.map((id,n)=>{
const r=byId(id);
return '<div class="queueRow"><span>'+pad(n+1)+'</span>'+btn('study:'+id,'<b>'+esc(r.company)+' · '+esc(prettyTitle(r))+'</b><small>'+esc(termName(r))+'</small>','nameBtn')+
btn('raise:'+n,ic('up',16),'iconBtn','aria-label="上移" '+(n===0?'disabled':''))+btn('lower:'+n,ic('down',16),'iconBtn','aria-label="下移" '+(n===queue.length-1?'disabled':''))+iconButton('remove:'+id,'移出清单','close')+'</div>'
}).join('');
const intro=queue.length?'<p>按下列顺序连续讲解，使用左右方向键切换案例。</p>':'<p>在数据库中点击加号，把要讲的案例放在一起。也可直接试播以下组合。</p>'+row('demo','双层持股与差异化定价','荣旗科技 · 集友股份 · 中岩大地 · 欧科亿');
pop('演示清单'+(queue.length?' · '+queue.length:''),intro+list+'<div class="dfoot">'+(queue.length?btn('play',ic('play',16)+'开始演示','fill'):'')+btn('addSlot',ic('add',16)+'添加案例','outline')+(mode!=='db'?btn('scope:saved',ic('star',16)+'我的收藏','plain'):'')+'</div>'+note(persistent?'清单与收藏只保存在当前浏览器。':'本地存储不可用，清单仅在本次打开时有效。'))
}
function sortQueue(n,b){
const y=n+b;if(y<0||y>=queue.length)return;
[queue[n],queue[y]]=[queue[y],queue[n]];keep();shelf()
}
function play(arr){
dismiss();lecture={ids:arr.slice(),pos:0,prev:mode,original:studyId,origTab:tabName,origView:studyView,origSlide:studySlide,origScroll:window.scrollY};showSlide()
}
function showSlide(){
const {ids,pos}=lecture,r=byId(ids[pos]);mode='show';document.body.dataset.mode='show';const z=prime(r);studyView=0;view=0;studySlide=0;document.title=r.company+' · 演示';
const meta='<div class="showhead"><b>并购案例库 <span>/</span> 连续演示</b><div>'+btn('docs:'+r.id,ic('paper',16)+'公告依据','plain tiny')+btn('screen',ic('expand',16)+'全屏','plain tiny')+btn('stop',ic('close',16)+'退出','outline tiny')+'</div></div>';
const fact=z?.e.fact||r.summary;
const body=(innovationTags(r,false)||'<div class="kicker">'+idLabel(r)+'</div>')+studyTitle(r)+headline(r,z)+quickFacts(r)+'<p class="fact">'+numeric(esc(fact))+'</p>';
$('#main').innerHTML=meta+'<article id="story"><div class="copy">'+body+'</div><figure class="canvas" id="graphic"></figure></article><div id="take"><b>'+ic('target',22)+(r.highlight?'案例启示':'核对要点')+'</b><i></i><p>'+esc(evidence(r))+'</p></div><footer><span class="progress">'+pad(pos+1)+' / '+pad(ids.length)+'</span><div class="pager">'+btn('backSlide',ic('left'),'ctrl','aria-label="上一案例" '+(!pos?'disabled':''))+btn('nextSlide',pos===ids.length-1?'完成演示':'下一案例','fill')+'</div></footer>';
caseChart(r);window.scrollTo(0,0)
}
function stopSlide(){
const l=lecture;if(!l)return;lecture=null;
studyId=l.original;tabName=l.origTab;studyView=l.origView;studySlide=l.origSlide;route(l.prev);window.scrollTo(0,l.origScroll)
}
const cmpNotes=[
['M422','M092',3,'老股受让与五期付款','两案都分五期付款。荣旗将收购款付给吴晓兰，拟另购荣旗老股的是经营者蒋博。集友则由两名卖方另购上市公司老股。',[[0,0,'老股受让'],[1,1,'尾款安排']]],
['M422','M093',2,'五期付款','荣旗末三期合计占 30%，与审计及补偿挂钩。帅电交割时留款 48%，最后 15% 还要看减值审核。',[[1,1,'付款节奏'],[1,0,'尾款条件']]],
['M422','M180',2,'留股质押','两案都用保留的标的股权担保履约。荣旗约定质押 40% 股权，登记结果待核。利德曼付清对价后已确认质押登记。',[[3,0,'留股质押']]],
['M422','M206',2,'补偿能否返还','荣旗允许三年累计达标后返还前期补偿。民士达逐年结算，后期超额完成也不退还。',[[2,0,'补偿返还']]],
['M422','M001',2,'审计与付款挂钩','荣旗末三期分别看年度审计和补偿。思林杰只对管理层的后两笔价款设置审计和扣款条件。',[[1,0,'付款条件']]],
['M422','欧科亿',2,'尾款与业绩挂钩','荣旗把业绩条件写进股权转让款，欧科亿把业绩条件写进最后一笔增资款。',[[1,1,'附条件付款']]],
['M092','M001',2,'尾款抵补偿','集友最后三期可以扣减未付补偿。思林杰从管理层后两笔股款中扣补偿，差额再用现金补足。',[[1,0,'尾款抵扣']]],
['M092','M093',2,'五期付款','集友过户公告时已付 80%，帅电交割时已付 52%。可比较买方留多少尾款、何时放款。',[[1,1,'留款比例'],[1,0,'尾款条件']]],
['M092','安德利',2,'补偿款从哪里扣','集友从尚未支付的尾款中扣补偿，安德利优先使用创始人存入共管账户的款项。',[[1,2,'补偿来源']]],
['M092','M024',2,'补偿款抵扣','集友约定可从后三期扣减补偿款，圣达生物在收购余股时实际抵扣了补偿款。',[[1,0,'补偿抵扣']]],
['M072','欧科亿',3,'按业绩责任分价','两案都给承担业绩责任的卖方更高的价格，并配合增资取得股权。可对照老股价格与增资价格。',[[0,0,'分组定价']]],
['M037','M043',3,'定向可转债支付','两案都把定向可转债直接用于支付收购对价，可比较不同卖方拿到的股份、可转债和现金。',[[0,1,'支付工具'],[0,0,'对价分配']]],
['安德利','欧科亿',3,'分组定价与补偿','两案都对卖方分组定价。安德利优先用共管款补偿，欧科亿优先用标的股权补偿。',[[0,0,'分组定价'],[2,2,'补偿顺序']]],
['M153','M168',2,'预留价款担保','光洋股份从预留款中向不同对象赔付，杰克科技按风险类型分别扣留担保款。',[[0,0,'预留款']]],
['M024','M186',2,'价款抵扣','圣达生物用余股收购款抵补偿，七彩化学抵销两笔方向相反的股权转让款。',[[0,0,'抵扣对象']]],
['M085','M374',2,'分期发股','华天科技将后期发股与解锁分别设条件，奥浦迈将业绩完成率与发行时间和数量挂钩。',[[0,0,'发股条件']]],
['M094','M104',2,'转让与质押分开限制','两案都设置 60 个月和 36 个月两档限制，可比较锁定对象和质押限制。',[[0,0,'处置限制']]],
['M376','M403',2,'增持与表决权委托','博杰股份增持后降低委托比例，共进股份约定受让或认购协议生效可触发委托提前退出。',[[0,0,'委托退出']]],
['M001','安德利',2,'卖方分组与补偿','思林杰区分机构和管理层付款，安德利分组定价。可比较哪些卖方需要预留款项承担补偿。',[[0,1,'付款分组'],[1,2,'补偿考核']]]
];
const cmpLinks=new Map();
for(const [a,b,rank,title,why,items] of cmpNotes){
cmpLinks.set(a+':'+b,{rank,title,why,items});
cmpLinks.set(b+':'+a,{rank,title,why,items:items.map(([i,j,t])=>[j,i,t])});
}
function similarity(r,x,focus=-1){
const direct=cmpLinks.get(r.id+':'+x.id),allow=i=>focus<0||i===focus;
if(direct&&direct.items.some(([i])=>allow(i)))return direct;
const ps=points(r),qs=points(x),shared=[],exact=[];
ps.forEach((p,i)=>{if(allow(i))qs.forEach((q,j)=>{
if(p[1]===q[1])exact.push([i,j,p[1]]);
else if(p[2]===q[2])shared.push([i,j,p[2]]);
})});
if(exact.length)return {rank:2,title:exact[0][2],why:'两案都采用「'+exact[0][2]+'」，可对照各自的适用对象和触发条件。',items:exact};
if(shared.length){
const [i,j,t]=shared[0];
return {rank:1,title:t,why:'同属「'+t+'」主题，可对照'+r.company+'的「'+ps[i][1]+'」与'+x.company+'的「'+qs[j][1]+'」。',items:[shared[0]]}
}
if(focus>=0)return null;
const links=lessons(r).find(l=>lessons(x).some(k=>l.u===k.u));
if(links)return {rank:1,title:links.u.title,why:'两案都收录在「'+links.u.title+'」专题，可对照具体条款。'};
const same=[!isWatch(r)&&!isWatch(x)&&r.type===x.type&&r.type,r.method===x.method&&r.method,r.focus===x.focus&&r.focus].filter(Boolean);
if(same.length>=2)return {rank:0,title:'同类交易',why:'两案均涉及'+same.join('、')+'。',overlap:same.length};
if(isWatch(r)&&r.focus===x.focus&&points(x).some(p=>clauseNames[p[0]]===r.focus))
return {rank:0,title:'同一维度',why:'按「'+r.focus+'」查阅相关做法。'+x.company+'涉及「'+points(x).find(p=>clauseNames[p[0]]===r.focus)[1]+'」。',overlap:1};
return null
}
const cmpBadges=['同类交易','同一主题','条款可比','优先对照'];
const cmpOrder=[...new Set([...edition.map(byId),...all])];
const cmpPageSize=8;
function comparable(r,focus=-1){
const ranked=[];
for(const x of all){
if(r.id===x.id)continue;
const m=similarity(r,x,focus);
if(m)ranked.push({r:x,m})
}
ranked.sort((a,b)=>b.m.rank-a.m.rank||(b.m.overlap||0)-(a.m.overlap||0)||Number(isWatch(a.r))-Number(isWatch(b.r))||Number(!!b.m.items)-Number(!!a.m.items)||b.r.date.localeCompare(a.r.date));
return ranked
}
function suggestions(r,focus=-1){
const list=comparable(r,focus),themed=list.filter(e=>e.m.rank>0);
if(focus>=0)return themed;
if(!themed.length)return list.slice(0,6);
const selected=[],seen=new Set();
for(const rank of [3,2,1]){
const rest=[];
for(const e of themed.filter(v=>v.m.rank===rank)){
const hits=e.m.items?.map(([i])=>i)||[];
if(hits.length&&hits.every(i=>seen.has(i)))rest.push(e);
else{selected.push(e);hits.forEach(i=>seen.add(i))}
}
selected.push(...rest)
}
return selected.slice(0,6)
}
function relatives(r){return suggestions(r).map(e=>e.r)}
function cmpName(r){
return '<span class="cmpName"><b>'+esc(r.company)+'</b><span>'+esc(prettyTitle(r))+'</span><small>'+esc(r.code)+(isWatch(r)?' · 对照与待核':'')+'</small></span>'
}
function cmpBadge(m){return '<span class="cmpRank rank'+m.rank+'">'+(m.rank?cmpBadges[m.rank]:m.title)+'</span>'}
function cmpItem(e,act,verb){
const {r,m}=e;
const text=m?m.why+(m.overlap>1?(points(r).length?'可关注「'+points(r)[0][1]+'」。':r.summary):''):points(r).map(p=>p[1]).join(' · ')||[r.type,r.method,r.date].filter(Boolean).join(' · ');
return btn(act,'<span class="cmpBody"><span class="cmpLine">'+(m?cmpBadge(m):'')+cmpName(r)+'</span><span class="cmpDesc">'+(m&&m.rank>1?'<b>'+esc(m.title)+'</b>':'')+esc(text)+'</span></span><span class="cmpGo">'+verb+ic('right',15)+'</span>','cmpCandidate')
}
function relatedPanel(r){
const entries=suggestions(r);
if(!entries.length)return btn('versus:'+r.id,'选择对照案例','outline');
return '<div class="cmpRelated">'+entries.map(e=>'<div>'+cmpItem(e,'study:'+e.r.id,'查看')+btn('pair:'+r.id+':'+e.r.id,'直接对照','outline tiny')+'</div>').join('')+btn('versus:'+r.id,ic('search',16)+'从全部案例选择','outline tiny')+'</div>'
}
let chooser;
function openPicker(anchor='',side='right',back=false){
const r=byId(anchor);
const ranked=r?suggestions(r):[];
chooser={anchor:r?.id||'',side,back,q:'',scope:ranked.length?'rec':'all',page:0,focus:-1};
const current=r?'<div class="cmpAnchor"><span class="cmpLabel">'+(side==='left'?'右侧案例':back?'左侧案例':'当前案例')+'</span>'+cmpName(r)+(back?btn('cmpReturn',ic('left',15)+'返回对照','miniLink'):btn('cmpFirst',ic('cash',16)+'更换','miniLink'))+'</div>':'<div class="cmpInstruction">选择第一笔案例，再选择要与它对照的案例。</div>';
const label=!r?'选择第一笔案例':back?'更换'+(side==='left'?'左侧':'右侧')+'案例':'选择对照案例';
pop('案例对照',current+'<label class="search cmpSearch">'+ic('search',19)+'<input id="cmpSearch" type="search" autocomplete="off" aria-label="'+label+'" placeholder="搜全库 · 公司、代码、标的或创新点"></label><div id="cmpResults"></div>',true);
const input=$('#cmpSearch');
input.oninput=()=>{chooser.q=input.value.trim();chooser.page=0;drawCandidates()};
input.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing&&chooser.first){e.preventDefault();cmpAction('cmpSelect',chooser.first)}};
drawCandidates();
if(innerWidth>740)input.focus({preventScroll:true})
}
function drawCandidates(){
const c=chooser,r=byId(c.anchor),searching=!!c.q,rec=!!r&&!searching&&c.scope==='rec';
const pool=cmpOrder.filter(x=>x.id!==c.anchor);
let entries;
if(rec)entries=suggestions(r,c.focus);
else{
let list=pool;
if(searching){
const q=cleanStr(c.q),score=x=>[x.code,x.company,x.target,prettyTitle(x)].some(y=>cleanStr(y)===q)?3:cleanStr(x.company+x.target+prettyTitle(x)).includes(q)?2:points(x).some(p=>cleanStr(p[1]).includes(q))?1:0;
list=pool.filter(x=>match(x,c.q)||cleanStr(prettyTitle(x)).includes(q)).sort((a,b)=>score(b)-score(a))
}
entries=list.map(x=>({r:x,m:r?similarity(r,x):null}))
}
const count=entries.length,pages=Math.max(1,Math.ceil(count/cmpPageSize));
c.page=Math.max(0,Math.min(c.page,pages-1));
const start=c.page*cmpPageSize,view=entries.slice(start,start+cmpPageSize);
c.first=view[0]?.r.id;
const toggle=(action,text,yes)=>btn(action,text,'','aria-pressed="'+yes+'"');
const nav=searching?'<b>搜索结果 · '+count+'</b>'+btn('cmpClear','清除搜索','miniLink'):r?
'<div class="cmpScopes">'+toggle('cmpScope:rec','推荐案例',rec)+toggle('cmpScope:all','全部案例 · '+pool.length,!rec)+'</div><small>'+(c.back?'更换'+(c.side==='left'?'左':'右')+'侧案例':'选择一笔开始对照')+'</small>':'<b>全部案例 · '+pool.length+'</b><small>选择第一笔</small>';
const options=rec?points(r).map((p,i)=>suggestions(r,i).length?toggle('cmpFocus:'+i,esc(p[1]),c.focus===i):'').join(''):'';
const filters=options?'<div class="cmpFilters">'+toggle('cmpFocus:-1','综合推荐',c.focus===-1)+options+'</div>':'';
const empty='<div class="cmpEmpty">没有找到其他符合条件的案例。'+btn('cmpScope:all','浏览全部案例','miniLink')+'</div>';
const pager=pages>1?'<div class="cmpPager">'+btn('cmpPage:'+(c.page-1),ic('left',15)+'上一页','outline tiny',c.page?'':'disabled')+'<span>第 '+(c.page+1)+' / '+pages+' 页</span>'+btn('cmpPage:'+(c.page+1),'下一页'+ic('right',15),'outline tiny',c.page+1<pages?'':'disabled')+'</div>':'';
$('#cmpResults').innerHTML='<div class="cmpNav">'+nav+'</div>'+filters+'<div class="cmpList">'+(view.map(e=>cmpItem(e,'cmpSelect:'+e.r.id,r?'对照':'选择')).join('')||empty)+'</div>'+pager
}
function cmpAction(a,t){
const c=chooser;
if(a==='cmpSwap')return displayPair(pairIds[1],pairIds[0],pairTab);
if(a==='cmpReplace')return openPicker(pairIds[t==='left'?1:0],t,true);
if(a==='cmpReturn')return displayPair(...pairIds,pairTab);
if(a==='cmpFirst')return openPicker();
if(a==='cmpSelect'){
if(!byId(t)||c.anchor===t)return;
if(!c.anchor)return openPicker(t);
const pair=c.side==='left'?[t,c.anchor]:[c.anchor,t];
return displayPair(...pair,c.back?pairTab:'basic')
}
if(a==='cmpScope'||a==='cmpClear'){
if(a==='cmpScope'){c.scope=t;c.focus=-1}
$('#cmpSearch').value=c.q=''
}
if(a==='cmpFocus')c.focus=Number(t);
c.page=a==='cmpPage'?Number(t):0;
drawCandidates();modal.scrollTop=0
}
function cmpHeader(x,y,m){
const slot=(r,side)=>btn('cmpReplace:'+side,cmpName(r)+'<span class="cmpEdit">更换</span>','cmpSlot','aria-label="更换'+(side==='left'?'左':'右')+'侧案例，当前为'+esc(r.company)+'"');
return '<div class="cmpHeader">'+slot(x,'left')+iconButton('cmpSwap','左右互换','cash','cmpSwap')+slot(y,'right')+'</div>'+(m?'<div class="cmpReason">'+cmpBadge(m)+'<span>'+esc(m.why)+'</span></div>':'')
}
function cmpClauses(r,key){
const body=points(r).filter(p=>p[0]===key).map(p=>'<div class="cmpClause"><b>'+esc(p[1])+'</b>'+esc(p[4])+'</div>').join('');
return body+dataFields(r,key).map(s=>groupPanel(s,true)).join('')||note('该案没有收录这一维度的明细。')
}
function events(x){
const [a,t,u]=x.split(':'),n=Number(t);
if(mode==='db'&&!modal.open)dbScroll=window.scrollY;
if(a.startsWith('cmp'))return cmpAction(a,t);
if(a.startsWith('atlas'))return atlasAction(a,t,u);
switch(a){
case 'nav':return route(t);
case 'home':fromAtlas=fromList=false;return study('M422');
case 'find':return lookup();
case 'study':return openStudy(t);
case 'jump':return openStudy(t,u);
case 'point':return goToClause(n);
case 'insight':{
const r=byId(studyId);atlasRelated(r,n);return atlasShell()
}
case 'returnAtlas':atlasShell();window.scrollTo(0,atlasY);return;
case 'slideChart':studySlide=n;studyView=0;study(studyId,false);return;
case 'allClauses':return expandClauses();
case 'close':return dismiss();
case 'screen':return full();
case 'archive':return seeTab();
case 'arch':return seeTab(t);
case 'up':return window.scrollTo(0,0);
case 'casePrev':return shiftCase(-1);
case 'caseNext':return shiftCase(1);
case 'view':studyView=n;view=n;return showChart();
case 'docs':return docPop(byId(t));
case 'versus':return openPicker(t);
case 'pair':return displayPair(t,u);
case 'compareTab':return displayPair(...pairIds,t);
case 'pick':return comparePick(t);
case 'runCompare':return runCompare();
case 'searchAll':{
const q=$('#look').value.trim(),hit=all.filter(r=>match(r,q));const onlyWatch=hit.length&&hit.every(isWatch);
f={...initFilter(),scope:onlyWatch?'watch':'all',q};return showDB(true)
}
case 'scope':f={...initFilter(),scope:t};return showDB(true);
case 'resetAll':case 'reset':f={...initFilter(),scope:a==='resetAll'?'all':f.scope};return showDB(true);
case 'advanced':f.more=!f.more;return showDB(true);
case 'pg':f.page=n;results();window.scrollTo(0,0);return;
case 'csv':return exportCSV();
case 'aux':return supportPopup(n);
case 'fav':case 'queue':return localEdit(a,t);
case 'shelf':return shelf();
case 'remove':case 'enqueue':if(a==='remove'||!queue.includes(t))localEdit('queue',t,false);return shelf();
case 'raise':case 'lower':return sortQueue(n,a==='raise'?-1:1);
case 'addSlot':return lookup('addSlot');
case 'demo':return play(['M422','M092','M072','欧科亿']);
case 'play':if(queue.length)play(queue);return;
case 'backSlide':if(lecture.pos>0){lecture.pos--;showSlide()}return;
case 'nextSlide':if(lecture.pos===lecture.ids.length-1)return stopSlide();lecture.pos++;return showSlide();
case 'stop':return stopSlide();
case 'about':return about();
case 'copyLink':return copyCaseLink();
default:return
}
}
document.addEventListener('click',ev=>{
const b=ev.target.closest('[data-act]');
if(b&&!b.disabled){
const x=b.dataset.act;events(x);
if(!ev.detail&&!modal.open&&!b.isConnected)document.querySelector('button[data-act="'+x+'"]:not(.nxt)')?.focus({preventScroll:true});return
}
if(ev.target.closest('input,button,select,a,label,textarea,summary'))return;
const tr=ev.target.closest('[data-id],[data-aux]');
if(tr)events(tr.dataset.id?'study:'+tr.dataset.id:'aux:'+tr.dataset.aux)
});
document.addEventListener('change',e=>{
const target=e.target;
if(target.dataset.pick){comparePick(target.dataset.pick);return}
const field=target.dataset.filter;
if(field){f[field]=target.value;f.page=0;results()}
});
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
document.addEventListener('fullscreenchange',fullUI);
document.addEventListener('keydown',e=>{
if(modal.open||['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)||e.altKey)return;
const key=e.key;
if(e.metaKey||e.ctrlKey){if(key.toLowerCase()==='k'&&mode!=='show'){e.preventDefault();lookup()}return}
if(key==='Escape'&&document.body.classList.contains('focus')){events('screen');return}
if(key==='Escape'&&mode==='show'){stopSlide();return}
if(key==='f'||key==='F'){e.preventDefault();events('screen');return}
if(key==='/'&&mode!=='show'){e.preventDefault();events('find');return}
const delta=key==='ArrowLeft'||key==='PageUp'?-1:key==='ArrowRight'||key==='PageDown'?1:0;
if(mode==='atlas')return
if(!delta||mode==='db'&&key.startsWith('Page'))return;
if(mode==='research'&&key.startsWith('Page'))return;
e.preventDefault();
if(mode==='research')shiftCase(delta);
else if(mode==='show')events(delta===1?'nextSlide':'backSlide');
else{const q=f.page+delta;if(q>=0&&q<Math.ceil(filtered().length/PAGE))events('pg:'+q)}
});

// Use the public stock code and record date for shareable links.
function linkHash(r) {return '#case/'+r.code+'/'+r.date+(isWatch(r)?'/ref-'+r.id.slice(1):'')}
function clearSharedHash(){
  if(location.hash) history.replaceState(null,'',location.pathname);
}
async function copyCaseLink(){
  const url=location.origin+location.pathname+linkHash(byId(studyId));
  try {
    await navigator.clipboard.writeText(url);
    toast('已复制案例链接');
  } catch {
    pop('复制案例链接','<input id="caseURL" aria-label="案例链接" readonly value="'+esc(url)+'"><p>选中链接后即可复制。</p>');
    $('#caseURL').select();
  }
}
function openSharedCase(){
  const found=all.find(r=>linkHash(r)===location.hash);
  study(found?.id||'M422');
}
window.addEventListener('hashchange',openSharedCase);
openSharedCase();
}

init().catch(error=>{
  console.error(error);
  document.querySelector('#main').innerHTML='<section class="loadStatus" role="alert"><h1>案例数据加载失败</h1><p>请检查网络连接后重试。</p><a href="./">重新加载</a></section>';
});
