/* ===================================================================
   ZARA · app.js   (plain script, runs from file:// — no server)
=================================================================== */
(function () {
  "use strict";
  var D = window.ZARA;

  /* ---------- tiny helpers ---------- */
  function $(sel, root) { return (root || document).querySelector(sel); }
  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  var DOW = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  var MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  function parseDate(s){ var p=s.split("-"); return new Date(+p[0], +p[1]-1, +p[2]); }
  function fmtISO(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  function fmtShort(d){ return d.getDate()+" "+MON[d.getMonth()]; }
  function todayISO(){ return fmtISO(new Date()); }
  function nextMonday(){
    var d=new Date(); var add=(8-d.getDay())%7; if(add===0) add=7; d.setDate(d.getDate()+add); return d;
  }
  var JAIN_SET = {}; (D.jainDates||[]).forEach(function(j){ JAIN_SET[j.date]=j.tithi; });

  /* ---------- storage (best-effort; file:// may block it) ---------- */
  var mem = {};
  var store = {
    get: function(k){ try { var v=localStorage.getItem(k); return v==null?null:JSON.parse(v); } catch(e){ return (k in mem)?mem[k]:null; } },
    set: function(k,v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){ mem[k]=v; } }
  };

  /* ---------- toast ---------- */
  var toastEl;
  function toast(msg){
    if(!toastEl){ toastEl=el("div","toast"); document.body.appendChild(toastEl); }
    toastEl.textContent=msg; toastEl.classList.add("show");
    clearTimeout(toastEl._t); toastEl._t=setTimeout(function(){ toastEl.classList.remove("show"); },1900);
  }

  /* ---------- copy to clipboard (with file:// fallback) ---------- */
  function copyText(text){
    function fb(){
      var ta=el("textarea"); ta.value=text; ta.style.position="fixed"; ta.style.opacity="0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); toast("Copied to clipboard"); } catch(e){ toast("Press Ctrl/Cmd+C to copy"); }
      document.body.removeChild(ta);
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(text).then(function(){ toast("Copied to clipboard"); }, fb);
    } else fb();
  }

  /* =================================================================
     ROUTER — sidebar sections
  ================================================================== */
  var SECTIONS = {
    meals:         { render: renderMeals },
    brief:         { render: function(m){ comingSoon(m, "Daily Brief",
                       "Your Top 5 and the day's calendar, pulled together each morning.",
                       ["Today's Top 5 — overdue · urgent · money · meal · Vardaan",
                        "Tomorrow's calendar across work + personal",
                        "Email that needs a reply, Odoo first"]); } },
    accountability:{ render: function(m){ comingSoon(m, "Accountability & Week",
                       "Did the deep-work blocks happen? And is next week full enough?",
                       ["Evening check-in on today's committed blocks",
                        "Re-book anything that slipped",
                        "Sunday build of next week's deep-work time"]); } },
    finance:       { render: function(m){ comingSoon(m, "Finance Tracker",
                       "Who owes what, and gentle nudges drafted for you.",
                       ["Receivables / payables at a glance",
                        "Draft follow-up nudges",
                        "Odoo rollout open items"]); } }
  };

  function go(section){
    var items = document.querySelectorAll(".nav a[data-sec]");
    items.forEach(function(a){ a.classList.toggle("active", a.getAttribute("data-sec")===section); });
    var main = $("#main-content");
    main.innerHTML = "";
    (SECTIONS[section] || SECTIONS.meals).render(main);
    store.set("zara.section", section);
    window.scrollTo(0,0);
  }

  function comingSoon(main, title, lede, roadmap){
    var w = el("div","wrap");
    var head = el("div","page-head");
    head.appendChild(el("div",null,'<h1>'+esc(title)+'</h1><p class="lede">'+esc(lede)+'</p>'));
    w.appendChild(head);
    var box = el("div","soon-wrap");
    box.appendChild(el("div","big","Coming next"));
    box.appendChild(el("div",null,"This is where "+esc(title)+" will live once we wire it up."));
    var rm = el("div","roadmap");
    roadmap.forEach(function(r){ rm.appendChild(el("div",null,'<span class="ico">◆</span>'+esc(r))); });
    box.appendChild(rm);
    w.appendChild(box);
    main.appendChild(w);
  }

  /* =================================================================
     MEALS section
  ================================================================== */
  var mealTab = "week";          // week | plan | grocery | menu
  var generated = store.get("zara.generatedPlan"); // {label,start,days} or null

  function renderMeals(main){
    var w = el("div","wrap");

    var head = el("div","page-head");
    head.appendChild(el("div",null,'<h1>Meals</h1><p class="lede">The week at a glance, a one-tap planner, and your grocery draft.</p>'));
    head.appendChild(el("div","sync-pill",'Synced from <b>'+esc(D.meta.source)+'</b> · '+esc(fmtNice(D.meta.syncedOn))));
    w.appendChild(head);

    var sub = el("div","subnav");
    [["week","This Week"],["plan","Plan a Week"],["grocery","Grocery"],["menu","Menu"]].forEach(function(t){
      var b=el("button",mealTab===t[0]?"active":"",esc(t[1]));
      b.onclick=function(){ mealTab=t[0]; renderMeals(main); };
      sub.appendChild(b);
    });
    w.appendChild(sub);

    var body = el("div");
    if(mealTab==="week") body.appendChild(viewThisWeek());
    else if(mealTab==="plan") body.appendChild(viewPlan(main));
    else if(mealTab==="grocery") body.appendChild(viewGrocery());
    else body.appendChild(viewMenu());
    w.appendChild(body);

    main.innerHTML=""; main.appendChild(w);
  }
  function fmtNice(iso){ var d=parseDate(iso); return d.getDate()+" "+MON[d.getMonth()]; }

  /* ---------- This Week ---------- */
  function viewThisWeek(){
    var p = el("div","panel");
    p.appendChild(el("h2",null,"Week of "+esc(D.week.label)));
    var row = el("div",null);
    var actions = el("div","controls"); actions.style.marginBottom="16px";
    var copyBtn = el("button","btn sm","Copy week"); copyBtn.onclick=function(){ copyText(planToText(D.week)); };
    var legend = el("span","check"); legend.innerHTML='<span class="badge jain">Jain day</span> no onion · garlic · root veg';
    actions.appendChild(copyBtn); actions.appendChild(el("span","spacer")); actions.appendChild(legend);
    p.appendChild(actions);

    p.appendChild(weekGrid(D.week.days, { today: todayISO() }));
    if(D.week.plannerNote){ p.appendChild(el("div","planner-note", esc(D.week.plannerNote))); }
    return p;
  }

  function weekGrid(days, opts){
    opts = opts || {};
    var grid = el("div","week-grid");
    days.forEach(function(day, i){
      var isJain = day.jain || !!JAIN_SET[day.date] || /jain/i.test(day.note||"") || /jain/i.test(day.snacks||"");
      var isToday = opts.today && day.date===opts.today;
      var card = el("div","day"+(isToday?" today":"")+(isJain?" jain":"")+(opts.reroll?" has-reroll":""));

      var dh = el("div","dhead");
      var dd = parseDate(day.date);
      dh.appendChild(el("div",null,'<div class="dname">'+esc(day.dow)+'</div><div class="ddate">'+esc(fmtShort(dd))+'</div>'));
      if(isToday) dh.appendChild(el("span","today-dot","Today"));
      else if(isJain) dh.appendChild(el("span","badge jain","Jain"));
      card.appendChild(dh);

      card.appendChild(mealRow("🫓","Breakfast",day.breakfast));
      card.appendChild(mealRow("🍲","Lunch",day.lunch));
      card.appendChild(mealRow("🌙","Dinner",day.dinner));

      var footBits=[];
      if(day.prep) footBits.push('<span class="pk">⟳ '+esc(day.prep)+'</span>');
      if(day.snacks && !/jain/i.test(day.snacks)) footBits.push('<span>✎ '+esc(day.snacks)+'</span>');
      if(footBits.length){ var f=el("div","foot"); f.innerHTML=footBits.join(" · "); card.appendChild(f); }
      if(isJain){
        var tithi = JAIN_SET[day.date] ? (" · "+JAIN_SET[day.date]) : (day.note&&/jain/i.test(day.note)?(" · "+day.note.replace(/.*\((.*?)\).*/, "$1")):"");
        card.appendChild(el("div","note-jain","Jain"+esc(tithi)));
      }

      if(opts.reroll){
        var rb=el("button","reroll","⟳"); rb.title="Swap this day"; rb.onclick=function(){ opts.reroll(i); };
        card.appendChild(rb);
      }
      grid.appendChild(card);
    });
    return grid;
  }
  function mealRow(k,label,val){
    var r=el("div","meal-row");
    r.innerHTML='<span class="mk" title="'+esc(label)+'">'+k+'</span>';
    var empty = !val || val==="—" || /^out\b/i.test(val);
    r.appendChild(el("span","mv"+(empty?" empty":""), esc(val||"—")));
    return r;
  }

  /* ---------- Plan a Week (generator) ---------- */
  var planOpts = { start: fmtISO(nextMonday()), jainAware:true, avoidRepeat:true };

  function viewPlan(main){
    var p = el("div","panel");
    p.appendChild(el("h2",null,"Plan a week"));
    p.appendChild(el("p","hint","A quick draft from your Rotating Menu. Jain days are honoured automatically. Your official plan is still Sunday's 9:30pm run — this is for when you want to look ahead now."));

    var ctr = el("div","controls");
    var dl = el("label",null,"Week starting"); ctr.appendChild(dl);
    var di = el("input"); di.type="date"; di.value=planOpts.start; di.onchange=function(){ planOpts.start=di.value; };
    ctr.appendChild(di);

    var c1 = el("label","check"); c1.innerHTML='<input type="checkbox"'+(planOpts.jainAware?" checked":"")+'> Jain-aware';
    c1.querySelector("input").onchange=function(e){ planOpts.jainAware=e.target.checked; };
    var c2 = el("label","check"); c2.innerHTML='<input type="checkbox"'+(planOpts.avoidRepeat?" checked":"")+'> Avoid repeats';
    c2.querySelector("input").onchange=function(e){ planOpts.avoidRepeat=e.target.checked; };
    ctr.appendChild(c1); ctr.appendChild(c2);

    ctr.appendChild(el("span","spacer"));
    var gen=el("button","btn primary","⟳ Generate"); ctr.appendChild(gen);
    p.appendChild(ctr);

    var out = el("div"); out.style.marginTop="18px"; p.appendChild(out);

    function draw(){
      out.innerHTML="";
      if(!generated){ out.appendChild(el("p","hint","Pick a start date and hit Generate.")); return; }
      out.appendChild(el("h2",null,"Draft · "+esc(generated.label)));
      var bar=el("div","controls"); bar.style.margin="4px 0 14px";
      var copy=el("button","btn sm","Copy as text"); copy.onclick=function(){ copyText(planToText(generated)); };
      var again=el("button","btn sm ghost","⟳ Regenerate all"); again.onclick=function(){ generated=generate(); store.set("zara.generatedPlan",generated); draw(); };
      var send=el("button","btn sm","→ Build grocery from this"); send.onclick=function(){ grocerySource="generated"; mealTab="grocery"; renderMeals(main); toast("Grocery built from your draft"); };
      bar.appendChild(copy); bar.appendChild(again); bar.appendChild(send);
      out.appendChild(bar);
      out.appendChild(weekGrid(generated.days, { reroll: function(i){ rerollDay(i); draw(); } }));
      out.appendChild(el("div","planner-note","Looks good? Copy it into your Rotating Menu \u201cWeekly Plan\u201d tab, or ask Zara to write it there for you."));
    }
    gen.onclick=function(){ generated=generate(); store.set("zara.generatedPlan",generated); draw(); };
    draw();
    return p;
  }

  function pool(cat, jainOnly){
    return D.menu.filter(function(m){
      if(m.cat!==cat) return false;
      if(jainOnly) return m.jain==="Y" || m.jain==="P";
      return true;
    });
  }
  function pick(cat, jainOnly, used){
    var list = pool(cat, jainOnly);
    var fresh = planOpts.avoidRepeat ? list.filter(function(m){ return used.indexOf(m.name)<0; }) : list;
    if(!fresh.length) fresh = list;
    var m = fresh[Math.floor(Math.random()*fresh.length)];
    if(m) used.push(m.name);
    return m;
  }
  function generate(){
    var start = parseDate(planOpts.start);
    var used = { breakfast:[], lunch:[], dinner:[] };
    var days=[];
    for(var i=0;i<7;i++){
      var d=new Date(start); d.setDate(start.getDate()+i);
      var iso=fmtISO(d); var jain = planOpts.jainAware && !!JAIN_SET[iso];
      var b=pick("breakfast",jain,used.breakfast), l=pick("lunch",jain,used.lunch), dn=pick("dinner",jain,used.dinner);
      var preps=[b,l,dn].filter(function(x){return x&&x.prep;}).map(function(x){return x.prep+" ("+shortName(x.name)+")";});
      days.push({
        dow:DOW[d.getDay()], date:iso, jain:jain,
        breakfast:b?b.name:"—", lunch:l?l.name:"—", dinner:dn?dn.name:"—",
        snacks:"", prep:preps.join(", "),
        note: jain? ("Jain day ("+JAIN_SET[iso]+")") : ""
      });
    }
    var end=new Date(start); end.setDate(start.getDate()+6);
    return { label: fmtShort(start)+" – "+fmtShort(end)+" "+end.getFullYear(), start:planOpts.start, days:days };
  }
  function rerollDay(i){
    var day=generated.days[i]; var jain=planOpts.jainAware && day.jain;
    var used={breakfast:[],lunch:[],dinner:[]};
    var b=pick("breakfast",jain,used.breakfast),l=pick("lunch",jain,used.lunch),dn=pick("dinner",jain,used.dinner);
    day.breakfast=b?b.name:"—"; day.lunch=l?l.name:"—"; day.dinner=dn?dn.name:"—";
    var preps=[b,l,dn].filter(function(x){return x&&x.prep;}).map(function(x){return x.prep+" ("+shortName(x.name)+")";});
    day.prep=preps.join(", ");
    store.set("zara.generatedPlan",generated);
  }
  function shortName(n){ return n.split(/[\/+]/)[0].trim(); }

  function planToText(plan){
    var lines=["Meal plan · "+(plan.label||"")];
    plan.days.forEach(function(d){
      lines.push("");
      lines.push(d.dow+" ("+fmtShort(parseDate(d.date))+")"+(isJainDay(d)?"  — JAIN":""));
      lines.push("  Breakfast: "+(d.breakfast||"—"));
      lines.push("  Lunch: "+(d.lunch||"—"));
      lines.push("  Dinner: "+(d.dinner||"—"));
      if(d.prep) lines.push("  Pre-prep: "+d.prep);
    });
    return lines.join("\n");
  }
  function isJainDay(d){ return d.jain || !!JAIN_SET[d.date] || /jain/i.test(d.note||""); }

  /* ---------- Grocery ---------- */
  var grocerySource = "week"; // week | generated
  var CATS=[["veg","Vegetables & fruit"],["dairy","Dairy & fridge"],["dry","Dry & packaged"],["misc","Misc & spices"]];

  function activePlan(){ return grocerySource==="generated" && generated ? generated : D.week; }

  function buildBase(plan){
    var buckets={veg:[],dairy:[],dry:[],misc:[]}, needs=[], seen={};
    plan.days.forEach(function(d){
      [d.breakfast,d.lunch,d.dinner].forEach(function(dish){
        if(!dish) return;
        var key=dish.toLowerCase().trim();
        if(!dish || dish==="—" || /^out\b/i.test(dish) || /leftover|random|no dinner/i.test(dish)) return;
        var map=D.ingredientMap[key];
        if(map){
          CATS.forEach(function(c){ (map[c[0]]||[]).forEach(function(it){
            var id=c[0]+":"+it.toLowerCase();
            if(!seen[id]){ seen[id]=1; buckets[c[0]].push(it); }
          }); });
        } else {
          if(needs.indexOf(dish)<0) needs.push(dish);
        }
      });
    });
    return { buckets:buckets, needs:needs };
  }

  function gKey(){ return "zara.grocery."+(grocerySource==="generated"&&generated?("gen:"+generated.start):"week:"+D.week.start); }

  function viewGrocery(){
    var plan=activePlan();
    var base=buildBase(plan);
    var state=store.get(gKey()) || { added:{veg:[],dairy:[],dry:[],misc:[]}, removed:[], checked:[] };
    state.added=state.added||{veg:[],dairy:[],dry:[],misc:[]}; state.removed=state.removed||[]; state.checked=state.checked||[];
    function save(){ store.set(gKey(),state); }

    var p=el("div","panel");
    p.appendChild(el("h2",null,"Grocery draft"));

    var ctr=el("div","controls");
    var lab=el("label",null,"From"); ctr.appendChild(lab);
    var sel=el("select");
    sel.appendChild(new Option("This week ("+D.week.label+")","week"));
    if(generated) sel.appendChild(new Option("Draft week ("+generated.label+")","generated"));
    sel.value=grocerySource; sel.onchange=function(){ grocerySource=sel.value; rerenderGrocery(); };
    ctr.appendChild(sel);
    ctr.appendChild(el("span","spacer"));
    var copy=el("button","btn sm","Copy list"); copy.onclick=function(){ copyText(groceryToText(base,state)); };
    ctr.appendChild(copy);
    p.appendChild(ctr);

    p.appendChild(el("div","draft-banner",'<span>✎</span> Draft — fresh &amp; perishable items only. Review before ordering; staples aren\u2019t included. Edit anything; it saves on this device.'));

    var grid=el("div","grocery-grid");
    CATS.forEach(function(c){
      var cat=c[0];
      var col=el("div","gcat "+cat);
      col.appendChild(el("h3",null,'<span class="dot"></span>'+esc(c[1])));
      var ul=el("ul","glist");

      var items=(base.buckets[cat]||[]).slice();
      (state.added[cat]||[]).forEach(function(it){ if(items.indexOf(it)<0) items.push(it); });
      items=items.filter(function(it){ return state.removed.indexOf(cat+":"+it)<0; });

      items.forEach(function(it){ ul.appendChild(groceryLi(cat,it,state,save)); });

      // add box
      var add=el("div","gadd");
      var inp=el("input"); inp.placeholder="Add item…";
      var addBtn=el("button","btn sm","Add");
      function doAdd(){
        var v=inp.value.trim(); if(!v) return;
        state.added[cat]=state.added[cat]||[]; if(state.added[cat].indexOf(v)<0) state.added[cat].push(v);
        var rmIdx=state.removed.indexOf(cat+":"+v); if(rmIdx>=0) state.removed.splice(rmIdx,1);
        save(); ul.appendChild(groceryLi(cat,v,state,save)); inp.value="";
      }
      addBtn.onclick=doAdd; inp.onkeydown=function(e){ if(e.key==="Enter") doAdd(); };
      add.appendChild(inp); add.appendChild(addBtn);
      col.appendChild(ul); col.appendChild(add);
      grid.appendChild(col);
    });
    p.appendChild(grid);

    if(base.needs.length){
      var n=el("div","needs-ing");
      n.appendChild(el("h4",null,"Dishes without a saved ingredient list ("+base.needs.length+")"));
      n.appendChild(el("p","hint","Tell Zara the ingredients once and she\u2019ll remember them — the draft gets smarter each week."));
      var chips=el("div","chips");
      base.needs.forEach(function(d){ chips.appendChild(el("span","chip",esc(d))); });
      n.appendChild(chips);
      p.appendChild(n);
    }
    return p;
  }
  function groceryLi(cat,it,state,save){
    var li=el("li");
    var id=cat+":"+it;
    var checked=state.checked.indexOf(id)>=0;
    if(checked) li.className="checked";
    var cb=el("input"); cb.type="checkbox"; cb.checked=checked;
    cb.onchange=function(){
      if(cb.checked){ if(state.checked.indexOf(id)<0) state.checked.push(id); li.classList.add("checked"); }
      else { var i=state.checked.indexOf(id); if(i>=0) state.checked.splice(i,1); li.classList.remove("checked"); }
      save();
    };
    var tx=el("span","gi-text",esc(it));
    var rm=el("button","rm","✕"); rm.title="Remove";
    rm.onclick=function(){
      if(state.removed.indexOf(id)<0) state.removed.push(id);
      var ai=(state.added[cat]||[]).indexOf(it); if(ai>=0) state.added[cat].splice(ai,1);
      save(); li.remove();
    };
    li.appendChild(cb); li.appendChild(tx); li.appendChild(rm);
    return li;
  }
  function groceryToText(base,state){
    var lines=["Grocery draft · "+(activePlan().label||"")];
    CATS.forEach(function(c){
      var cat=c[0];
      var items=(base.buckets[cat]||[]).slice();
      (state.added[cat]||[]).forEach(function(it){ if(items.indexOf(it)<0) items.push(it); });
      items=items.filter(function(it){ return state.removed.indexOf(cat+":"+it)<0; });
      if(!items.length) return;
      lines.push(""); lines.push(c[1].toUpperCase());
      items.forEach(function(it){ lines.push("  - "+it); });
    });
    return lines.join("\n");
  }
  function rerenderGrocery(){ go("meals"); } // simplest refresh path keeps state in storage

  /* ---------- Menu browser ---------- */
  function viewMenu(){
    var p=el("div","panel");
    p.appendChild(el("h2",null,"Rotating Menu"));
    p.appendChild(el("p","hint",D.menu.length+" dishes. "+
      '<span class="jpip Y">Y</span> Jain-safe &nbsp; <span class="jpip P">P</span> can be made Jain &nbsp; <span class="jpip N">N</span> not Jain'));
    var cols=el("div","menu-cols");
    [["breakfast","Breakfast"],["lunch","Lunch"],["dinner","Dinner"]].forEach(function(c){
      var col=el("div","menu-col");
      col.appendChild(el("h3",null,esc(c[1])));
      var ul=el("ul");
      D.menu.filter(function(m){return m.cat===c[0];}).forEach(function(m){
        var li=el("li");
        li.innerHTML='<span class="jpip '+m.jain+'">'+m.jain+'</span> '+esc(m.name)+(m.prep?' <span style="color:var(--gold);font-size:11px">· '+esc(m.prep)+'</span>':'');
        ul.appendChild(li);
      });
      col.appendChild(ul); cols.appendChild(col);
    });
    p.appendChild(cols);
    return p;
  }

  /* =================================================================
     Boot
  ================================================================== */
  function boot(){
    document.querySelectorAll(".nav a[data-sec]").forEach(function(a){
      if(a.classList.contains("soon")) return;
      a.addEventListener("click", function(e){ e.preventDefault(); go(a.getAttribute("data-sec")); });
    });
    $("#synced-foot").textContent = fmtNice(D.meta.syncedOn);
    var last = store.get("zara.section") || "meals";
    if(!SECTIONS[last]) last="meals";
    go(last);
  }
  if(document.readyState!=="loading") boot(); else document.addEventListener("DOMContentLoaded",boot);
})();
