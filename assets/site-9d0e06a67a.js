(function(){
var header=document.querySelector('.site-header');
var inner=header?header.querySelector('.header-inner'):null;
var menu=document.getElementById('site-menu');
var menuBtn=header?header.querySelector('.menu-button'):null;
var hasPopover=!!(typeof HTMLElement!=='undefined'&&Object.hasOwn(HTMLElement.prototype,'popover'));
if(header&&inner&&menu){
  var syncNav=function(){
    var narrow=window.innerWidth<=900;
    if(!narrow){
      menu.removeAttribute('popover');
      menu.classList.remove('is-open');
      if(menuBtn&&!hasPopover){menuBtn.setAttribute('aria-expanded','false');}
    }else{
      if(hasPopover){menu.setAttribute('popover','auto');}
    }
  };
  if(menuBtn&&!hasPopover){
    menuBtn.setAttribute('aria-expanded','false');
    menuBtn.addEventListener('click',function(){
      var open=menu.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded',open?'true':'false');
    });
    document.addEventListener('keydown',function(e){
      if(e.key==='Escape'&&menu.classList.contains('is-open')){
        menu.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded','false');
      }
    });
  }
  window.addEventListener('resize',syncNav);
  syncNav();
}
document.addEventListener('click',function(e){
  var pBtn=e.target&&e.target.closest?e.target.closest('[data-print-btn]'):null;
  if(pBtn){
    e.preventDefault();
    if(typeof window.gtag==='function'){
      window.gtag('event','print_board_pdf',{event_category:'engagement',page_path:location.pathname});
    }
    window.print();
    return;
  }
  var a=e.target&&e.target.closest?e.target.closest('a[href^="mailto:"]'):null;
  if(a&&typeof window.gtag==='function'){
    window.gtag('event','quote_cta_click',{event_category:'lead',page_path:location.pathname,link_label:(a.textContent||'').trim().slice(0,60)});
  }
});
document.querySelectorAll('[data-grid-filter]').forEach(function(inp){
  var gridSel=inp.getAttribute('data-grid-filter');
  var sortSel=inp.getAttribute('data-grid-sort');
  var statusSel=inp.getAttribute('data-filter-status');
  var grid=gridSel?document.querySelector(gridSel):null;
  var sortEl=sortSel?document.querySelector(sortSel):null;
  var out=statusSel?document.querySelector(statusSel):null;
  var noun=inp.getAttribute('data-filter-noun')||'states';
  if(!grid)return;
  var items=Array.prototype.slice.call(grid.querySelectorAll('.state-pill'));
  items.forEach(function(el){
    var sp=el.querySelector('span');
    if(sp&&!el.hasAttribute('data-sub-default'))el.setAttribute('data-sub-default',sp.textContent||'');
  });
  var total=items.length;
  var run=function(){
    var q=(inp.value||'').trim().toLowerCase();
    var mode=sortEl?(sortEl.value||'name'):'name';
    items.sort(function(a,b){
      if(mode==='name')return String(a.getAttribute('data-name')||'').localeCompare(String(b.getAttribute('data-name')||''));
      var av=Number(a.getAttribute('data-'+mode)||0);
      var bv=Number(b.getAttribute('data-'+mode)||0);
      return (bv-av)||String(a.getAttribute('data-name')||'').localeCompare(String(b.getAttribute('data-name')||''));
    });
    var shown=0;
    items.forEach(function(el){
      var sp=el.querySelector('span');
      if(sp){
        var altSub=el.getAttribute('data-sub-'+mode)||el.getAttribute('data-sub-default')||'';
        if(altSub)sp.textContent=altSub;
      }
      var abbr=(el.getAttribute('data-abbr')||'').toLowerCase();
      var txt=(el.textContent||'').toLowerCase()+' '+abbr;
      var ok=(!q)||txt.indexOf(q)!==-1;
      el.hidden=!ok;
      grid.appendChild(el);
      if(ok)shown++;
    });
    if(out){
      var sortLbl=(sortEl&&mode!=='name'&&sortEl.selectedOptions&&sortEl.selectedOptions[0])?(' ('+sortEl.selectedOptions[0].textContent.replace(/^Sort:\s*/i,'').toLowerCase()+')'):'';
      out.textContent=(q?('Showing '+shown+' of '+total+' '+noun):('Showing all '+total+' '+noun))+sortLbl;
    }
  };
  inp.addEventListener('input',run);
  inp.addEventListener('search',run);
  if(sortEl){sortEl.addEventListener('change',run);}
});
document.querySelectorAll('[data-table-filter]').forEach(function(inp){
  var sel=inp.getAttribute('data-table-filter');
  var tb=document.querySelector(sel);
  var out=document.querySelector(inp.getAttribute('data-filter-status'));
  var noun=inp.getAttribute('data-filter-noun')||'rows';
  var flagSel=inp.getAttribute('data-filter-flag');
  var flagEl=flagSel?document.querySelector(flagSel):null;
  if(!tb)return;
  var rows=Array.prototype.slice.call(tb.querySelectorAll('tr'));
  var total=rows.length;
  var run=function(){
    var q=(inp.value||'').trim().toLowerCase();
    var onlyFlag=!!(flagEl&&flagEl.checked);
    var shown=0;
    rows.forEach(function(tr){
      var txt=(tr.textContent||'').toLowerCase();
      var ok=((!q)||txt.indexOf(q)!==-1)&&((!onlyFlag)||tr.getAttribute('data-funded')==='1');
      tr.hidden=!ok;
      if(ok)shown++;
    });
    if(out){out.textContent=(q||onlyFlag)?('Showing '+shown+' of '+total+' '+noun):('Showing all '+total+' '+noun);}
  };
  inp.addEventListener('input',run);
  inp.addEventListener('search',run);
  if(flagEl){flagEl.addEventListener('change',run);}
});
document.querySelectorAll('table[data-sortable-table]').forEach(function(tbl){
  var tb=tbl.querySelector('tbody');
  var ths=Array.prototype.slice.call(tbl.querySelectorAll('thead th'));
  if(!tb||!ths.length)return;
  var parseNum=function(raw){
    var s=String(raw||'').trim();
    if(!s||s==='-'||s==='N/A'||s.toLowerCase()==='none')return NaN;
    var mul=1;
    if(/[bB]$/.test(s)){mul=1e9;s=s.slice(0,-1);}
    else if(/[mM]$/.test(s)){mul=1e6;s=s.slice(0,-1);}
    else if(/[kK]$/.test(s)){mul=1e3;s=s.slice(0,-1);}
    var m=s.replace(/[$,%\s,]/g,'').match(/^-?\d+(?:\.\d+)?/);
    return m?Number(m[0])*mul:NaN;
  };
  ths.forEach(function(th,colIdx){
    var btn=th.querySelector('button.th-sort');
    if(!btn)return;
    var kind=th.getAttribute('data-sort-type')||'str';
    btn.addEventListener('click',function(){
      var cur=th.getAttribute('aria-sort')||'none';
      var next=(cur==='descending')?'ascending':(cur==='ascending'?'descending':(kind==='num'?'descending':'ascending'));
      ths.forEach(function(other){if(other.querySelector('button.th-sort'))other.setAttribute('aria-sort','none');});
      th.setAttribute('aria-sort',next);
      var rows=Array.prototype.slice.call(tb.querySelectorAll('tr'));
      rows.sort(function(a,b){
        var ca=a.children[colIdx],cb=b.children[colIdx];
        var va=ca?(ca.getAttribute('data-sort-val')||ca.textContent||''):'';
        var vb=cb?(cb.getAttribute('data-sort-val')||cb.textContent||''):'';
        if(kind==='num'){
          var na=parseNum(va),nb=parseNum(vb);
          var aNan=isNaN(na),bNan=isNaN(nb);
          if(aNan&&bNan)return 0;
          if(aNan)return 1;
          if(bNan)return -1;
          return next==='ascending'?(na-nb):(nb-na);
        }
        var sa=String(va).trim().toLowerCase(),sb=String(vb).trim().toLowerCase();
        return next==='ascending'?sa.localeCompare(sb):sb.localeCompare(sa);
      });
      rows.forEach(function(r){tb.appendChild(r);});
    });
  });
});
var forms=document.querySelectorAll('form[data-lead-form]');
if(!forms.length)return;
var linkErr=function(el,shown){
  var eid=el.getAttribute('data-error');
  if(!eid)return;
  var ids=(el.getAttribute('aria-describedby')||'').split(/\s+/).filter(function(x){return x&&x!==eid;});
  if(shown)ids.push(eid);
  if(ids.length)el.setAttribute('aria-describedby',ids.join(' '));
  else el.removeAttribute('aria-describedby');
};
var syncAria=function(el,force){
  if(!el||!el.matches||!el.matches('input,textarea,select'))return;
  var bad=false;
  if(force){bad=!el.validity.valid;}
  else{try{bad=el.matches(':user-invalid');}catch(e){bad=!el.validity.valid;}}
  el.setAttribute('aria-invalid',bad?'true':'false');
  linkErr(el,bad);
};
forms.forEach(function(form){
  form.addEventListener('blur',function(e){syncAria(e.target,false);},true);
  form.addEventListener('input',function(e){if(e.target.getAttribute('aria-invalid')==='true')syncAria(e.target,true);});
  form.addEventListener('invalid',function(e){syncAria(e.target,true);},true);
  form.addEventListener('submit',function(e){
    e.preventDefault();
    if(!form.checkValidity()){
      var invalidEls=form.querySelectorAll(':invalid');
      invalidEls.forEach(function(el){syncAria(el,true);});
      if(invalidEls[0]){invalidEls[0].focus();}
      return;
    }
    var btn=form.querySelector('button[type="submit"]');
    var out=form.querySelector('.lf-status');
    var origTxt=btn?btn.textContent:'';
    if(btn){btn.disabled=true;btn.textContent='Sending...';}
    if(out){out.classList.remove('is-err');out.textContent='Sending your request...';}
    var fd=new FormData(form);
    var payload={};
    fd.forEach(function(v,k){payload[k]=String(v);});
    fetch(form.action,{
      method:'POST',
      headers:{'Content-Type':'application/json','Accept':'application/json'},
      body:JSON.stringify(payload)
    }).then(function(r){return r.json().then(function(j){return {ok:r.ok,j:j};});}).then(function(res){
      if(res.ok&&res.j&&res.j.ok){
        if(out){out.classList.remove('is-err');out.textContent=res.j.message||'Request received. I will reply directly.';}
        if(typeof window.gtag==='function'){window.gtag('event','lead_form_submit',{event_category:'lead',page_path:location.pathname,form_type:payload.form_type||'lead'});}
        form.reset();
        form.querySelectorAll('input,textarea').forEach(function(el){el.setAttribute('aria-invalid','false');linkErr(el,false);});
      }else{
        if(out){out.classList.add('is-err');out.textContent=(res.j&&res.j.error)||'Could not send request. Please use the email link beside this button.';}
      }
    }).catch(function(){
      if(out){out.classList.add('is-err');out.textContent='Network error. Please use the direct email link beside this button.';}
    }).finally(function(){
      if(btn){btn.disabled=false;btn.textContent=origTxt;}
    });
  });
});
})();
