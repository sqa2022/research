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
