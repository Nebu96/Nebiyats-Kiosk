const list=document.getElementById("list"),chips=document.getElementById("chips"),q=document.getElementById("q");
let cat=-1;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
function chip(label,i){const b=el("button","chip",label);b.setAttribute("aria-pressed",i===cat);b.onclick=()=>{cat=i;render()};return b}
function render(){
  chips.replaceChildren(chip("Hunda / ሁሉም",-1),...CATS.map((c,i)=>chip(c.o.split(" fi ")[0]+" / "+c.a.split(" እና ")[0],i)));
  const t=q.value.trim().toLowerCase();let shown=0;list.replaceChildren();
  CATS.forEach((c,i)=>{
    if(cat>=0&&cat!==i)return;
    const items=c.items.filter(([o,a])=>!t||(o+" "+a).toLowerCase().includes(t));
    if(!items.length)return;shown+=items.length;
    const h=el("h2",null,c.o);h.append(el("small",null,c.a));
    const ul=el("ul");
    items.forEach(([o,a,p,img])=>{
      const li=el("li"),n=el("div","n");
      const name=img?el("button","tog",o):el("span","nm",o);
      if(img){name.type="button";name.setAttribute("aria-expanded","false");
        let pic=null;
        name.onclick=()=>{
          if(!pic){pic=el("div","pic");const im=el("img");im.src="images/"+img;im.alt=o;im.loading="lazy";im.onerror=()=>pic.replaceChildren(el("p","miss","Foto hin jiru / ፎቶ የለም"));pic.append(im);li.append(pic)}
          const open=name.getAttribute("aria-expanded")!=="true";
          name.setAttribute("aria-expanded",open);pic.hidden=!open;
        }}
      n.append(name,el("span","am",a));
      const pr=el("div","p"+(p==null?" ask":""));
      if(p==null){pr.append("Gaafadhu",document.createElement("br"),"ጠይቁ")}
      else{pr.append(p);pr.append(el("small",null,"ብር"))}
      li.append(n,pr);ul.append(li);
    });
    list.append(h,ul);
  });
  if(!shown)list.append(el("p","empty","Wanti hin argamne / አልተገኘም"));
}
q.addEventListener("input",render);render();
