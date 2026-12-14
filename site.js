const field = document.querySelector('input[type="search"]');
if (field) {
  const year = document.querySelector('select');
  const articles = Array.from(document.querySelectorAll('article'));
  const normalize = text => text.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g, ' ').trim();
  const terms = articles.map(el => normalize(el.innerText + ' ' + el.dataset.source + ' ' + el.dataset.topic + ' Qian Sun'));
  function update(){
    const words=normalize(field.value).split(' ');
    let count=0;
    articles.forEach((el,i)=>{
      const match=(!year.value || el.dataset.year===year.value)&&words.every(w=>terms[i].includes(w));
      el.hidden=!match;
      if(match) count++;
    });
    document.querySelector('.count').textContent=count;
    document.querySelector('.empty').hidden=count>0;
  }
  field.addEventListener('input',update);
  year.addEventListener('change',update);
  document.querySelector('.empty button').addEventListener('click',()=>{field.value='';year.value='';update();field.focus()});
  window.addEventListener('pageshow',update);
  update();
}
const copy=document.querySelector('#copy');
if(copy && navigator.clipboard){
  copy.hidden=false;
  copy.addEventListener('click',async()=>{
    const text=document.querySelector('pre');
    try{
      await navigator.clipboard.writeText(text.textContent);
      copy.textContent='Copied';
      setTimeout(()=>{copy.textContent='Copy BibTeX'},2000);
    }catch{
      document.querySelector('details').open=true;
      const range=document.createRange();range.selectNodeContents(text);
      const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);
      copy.textContent='BibTeX selected';
    }
  });
}
