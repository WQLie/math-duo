const entries=[{"id":"escape","kind":"article","title":"迭代 100 次，就能判定有界吗？","en":"Can 100 iterations settle Mandelbrot membership?","desc":"两个参数只差万分之一，一条轨道永远有界，另一条却在第 312 步逃逸。","author":"A","date":"27","time":"6","pic":"mandel.jpg","summary":"Why an orbit that seems to settle down can still escape."},{"id":"julia","kind":"article","title":"Julia 集为什么像一只兔子？","en":"What gives the Douady rabbit its shape?","desc":"从临界点的三周期轨道出发，认识复平面上著名的 Douady 兔子。","author":"A","date":"26","time":"4","pic":"julia.jpg","summary":"A three-cycle connects the lobes of a remarkable filled Julia set."},{"id":"newton","kind":"video","title":"牛顿分形里，每个像素代表什么？","en":"What does a pixel mean in a Newton fractal?","desc":"用两幅分形图看清初值与参数的区别。附 3Blue1Brown 原片与双语观看入口。","author":"AB","date":"25","time":"3","pic":"newton.jpg","summary":"Our viewing notes on a film by 3Blue1Brown, with links to both editions."},{"id":"lab","kind":"resource","title":"第 312 步是怎么算出来的？","en":"Reproducing the first escape with integer arithmetic","desc":"用整数给每一步画出上下界。内含可下载的复算代码和两道练习。","author":"B","date":"24","time":"4","pic":"spiral.jpg","summary":"A short script, rigorous bounds and two exercises to try yourself."}];
const el=id=>document.getElementById(id)
const menu=el('menu'), find=el('find'), query=el('query'), results=el('results')
menu.onclick=()=>menu.setAttribute('aria-expanded',el('nav').classList.toggle('on'))
function show(){
 const words=query.value.toLowerCase().trim().split(/\s+/)
 const english=document.documentElement.lang==='en'
 const matches=entries.filter(p=>words.every(w=>[p.title,p.en,p.desc,p.kind,p.summary,'复动力系统',({'article':'文章','video':'视频','resource':'资料'})[p.kind],p.author.includes('A')?'作者甲':'',p.author.includes('B')?'作者乙':'',p.id==='escape'?'曼德勃罗集 Mandelbrot 逃逸 有界':p.id==='julia'?'兔子 Julia 集':''].join(' ').toLowerCase().includes(w)))
 results.replaceChildren()
 for(const p of matches){
   const a=document.createElement('a'),t=document.createElement('strong'),s=document.createElement('small')
   a.href=p.id+'.html'+(english?'#summary':'')
   t.textContent=english?p.en:p.title;s.textContent=english?p.summary:p.desc;a.append(t,s);results.append(a)
 }
 if(!matches.length)results.textContent=english?'No results. Try another search.':'没有找到相关内容，试试“分形”或“迭代”。'
}
function openSearch(){query.value='';show();find.showModal();query.focus()}
el('search').onclick=openSearch;el('close').onclick=()=>find.close()
find.addEventListener('click',e=>{if(e.target===find&&e.target.getBoundingClientRect().top>e.clientY)find.close();else if(e.target===find&&e.clientY>e.target.getBoundingClientRect().bottom)find.close();else if(e.target===find&&(e.clientX<find.getBoundingClientRect().left||e.clientX>find.getBoundingClientRect().right))find.close()})
query.oninput=show
document.addEventListener('keydown',e=>{if((e.key==='/'||((e.metaKey||e.ctrlKey)&&e.key==='k'))&&!find.open){e.preventDefault();openSearch()}if(e.key==='Escape'){el('nav').classList.remove('on');menu.setAttribute('aria-expanded','false')}})
query.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)results.querySelector('a')?.click()}
for(const button of document.querySelectorAll('.filters button'))button.onclick=()=>{
 for(const tab of document.querySelectorAll('.filters button'))tab.setAttribute('aria-pressed',String(tab===button))
 for(const card of document.querySelectorAll('.card'))card.hidden=button.dataset.filter!=='all'&&card.dataset.kind!==button.dataset.filter
}
if(location.hash==='#summary'&&el('summary'))el('summary').open=true
