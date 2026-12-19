const view=document.getElementById('view')
const meals=[
 ['Rajma rice',99,'Jeera rice, rajma & salad','🍛'],
 ['Paneer roll',109,'Tawa paneer & mint chutney','🌯'],
 ['Lemon rice',89,'Peanuts, curry leaves & curd','🍚']
]
const slots=[['12:40','12:50','12:10',3],['1:20','1:30','12:50',2]]
let delayed,slot,meal,fallback,stage,solo,failed,missed
function reset(){slot=0;meal=0;fallback='refund';delayed=missed=solo=failed=false;render('home')}
const btn=(a,t,c='btn',attr='')=>`<button class="${c}" data-action="${a}" ${attr}>${t}</button>`
const pair=(a,b,c='')=>`<div class="between ${c}">${a}<b>${b}</b></div>`
const back=(a,t)=>btn(a,'← '+t,'back')
const options=(list,key,selected,cls)=>list.map((s,i)=>btn(key+i,s,cls,`aria-pressed="${selected===i}"`)).join('')
const meter=n=>`<div class="meter" aria-hidden="true">${[1,2,3,4].map(i=>`<i class="${i<=n?'full':''}"></i>`).join('')}</div>`
const art='<div class="center"><img src="mascot.svg" alt=""></div>'
const demo='<p class="note">Fictional campus, orders and prices. No real payments, messages or deliveries.</p>'
function render(next,focus){
 stage=next
 const [start,end,close,n]=slots[slot], [name,price]=meals[meal]
 const shared=price+10,max=shared+(fallback==='solo'?20:0),paid=solo?shared+20:shared
 const time=delayed?(slot?'1:35–1:45 pm':'12:55–1:05 pm'):start+'–'+end+' pm',gate='East Gate · Bay B'
 const recap=`<div class="box"><b>${name} · Tiffin Club</b><p>${gate}<br>Today, ${time}</p></div>`
 const screens={
 home:`<div class="hero"><img src="mascot.svg" alt=""><div class="label">NANDI CAMPUS</div><h2>BellBox</h2><p>Order separately, share the ride. Collect lunch at the gate after class.</p></div>
 <h3>When’s your break?</h3><div class="row">${options(slots.map(([s,e,c])=>s+' pm<span>Join by '+c+' pm</span>'),'time',slot,'slot')}</div>
 <div class="box">${pair('Tiffin Club','<span class="green">'+n+' of 4 joined</span>')}${meter(n)}<p>At 4 orders, delivery drops from ₹30 to ₹10 each. No invites or shared bills.</p></div>
 ${pair('<b>'+gate+'</b>','<span class="green">'+start+' pm</span>')}<p class="note">Collect by ${end} pm at the blue sign. One meal per person.</p>
 ${btn('menu','Meals from ₹99 shared')}
 <details><summary>What if fewer than four join?</summary>Choose a full refund or pay ₹20 more for individual delivery to the same spot. Decide before you pay.</details>${demo}`,
 menu:`${back('home','Break time')}<h2>Tiffin Club</h2><p>${time} · ${gate}</p><h3>Choose a veg lunch</h3>
 ${options(meals.map(([m,p,d,icon])=>`<img alt="" src="dish${p}.svg"><div>${m}<span>${d}</span></div><b>₹${p+10}</b>`),'meal',meal,'tile')}
 <p class="note">Prices include taxes, packaging and ₹10 shared delivery. Solo delivery adds ₹20.</p>${btn('review','Review lunch · ₹'+shared)}`,
 review:`${back('menu','Meals')}<h2>Before you join</h2>${recap}
 <div class="bill">${pair('Meal incl. tax & packing','₹'+price)}${pair('Shared delivery','₹10')}${pair('If four join','₹'+shared,'total')}</div>
 <h3>If fewer than 4 join by ${close} pm</h3>
 ${options(['<div>Cancel & refund<span>Full refund. No lunch delivery.</span></div>','<div>Deliver mine anyway<span>Same gate and time. ₹30 solo delivery.</span></div><b>₹'+(shared+20)+'</b>'],'plan',fallback==='solo'?1:0,'tile')}
 <p class="note">Pay the maximum now via simulated UPI. ${fallback==='solo'?'If four join, we refund ₹20.':'If the group falls short, we refund ₹'+shared+'.'}</p>
 ${btn('pay','Demo pay ₹'+max+' & join')}${btn('decline','Simulate payment failure','plain')}`,
 decline:`<div class="label">DEMO UPI</div><h2>Payment failed</h2><p>No money left your account. We haven’t reserved a place. Check the total and try again before ${close} pm.</p>${recap}${btn('review','Return to checkout')}${btn('home','Choose a different break','plain')}`,
 wait:`<div class="label">DEMO PAYMENT · ₹${max} PAID</div><h2>${n===3?'You’re fourth!':'One more to go'}</h2>${recap}${meter(n+1)}
 <p>${n+1} of 4 joined, including you. We lock the group at ${close} pm. Until then, anyone can leave for a full refund.</p>
 <div class="box"><b>Your backup</b><p>${fallback==='solo'?'Solo delivery for ₹'+max:'Full refund of ₹'+max}</p></div>
 <h3>Simulate the cutoff</h3>${btn('lock','Four at cutoff')}${btn('short','Only three at cutoff','plain')}${btn('cancel','Leave now & refund ₹'+max,'plain')}`,
 refund:`${art}<h2>${failed?'Only three joined':'You left the group'}</h2><p>We cancelled your order before cooking started. No pickup needed.</p><div class="box">${pair('Demo UPI refund','₹'+max)}${pair('Net paid','₹0','total')}</div>${btn('again','Choose another break')}`,
 track:`<div class="label">ORDER BB–04 · ${close} PM</div><h2>${solo?'Solo ride confirmed':'Four lunches, one ride'}</h2><p>${solo?'Only three joined. You chose individual delivery.':'Your group locked at ₹10 delivery each.'}</p>${recap}
 <div class="bill">${pair('Demo payment','₹'+max)}${max>paid?pair('UPI refund','−₹20'):''}${pair('Net paid','₹'+paid,'total')}</div>
 <ol class="steps"><li>Restaurant accepted your order</li><li>Preparing labelled packs</li><li>Meet at ${start} pm</li></ol>
 <p>Head to the blue sign when class ends. Your code appears on arrival.</p>${btn('pickup','Simulate arrival · '+start+' pm')}${btn('late','Simulate a rider delay','plain')}`,
 late:`<div class="label">TIMING ALERT</div><h2>Running late</h2><p>The new arrival is after ${end} pm. You can cancel for a full refund or wait for a fresh ten-minute window. Other orders stay active.</p>${recap}${btn('lateRefund','Cancel & refund ₹'+paid)}${btn('waitLate','Wait for the new window','plain')}`,
 lateRefund:`<h2>Delay refund</h2><p>Your pack is cancelled. The partner won’t wait for you.</p><div class="box">${pair('Net paid before delay','₹'+paid)}${pair('Demo UPI refund','₹'+paid)}${pair('Balance','₹0','total')}</div>${btn('homeReset','Restart demo')}`,
 pickup:`<h2>Lunch is here</h2><div class="ticket"><div class="label">PICKUP PASS · BB–04</div><h3>${gate}</h3><p><span class="blue">Blue sign</span> ${time}</p><div class="code" aria-label="Pickup code 4 8 2 6">4826</div><b>${name} · ₹${paid}</b></div>
 <p>Check the sealed pack says BB–04 and ${name}. Give the delivery partner your code only when you have the right pack.</p>
 ${btn('done','Simulate collection')}${btn('help','Wrong or missing pack','plain')}${btn('badCode','Simulate incorrect code','plain')}${btn('miss','I missed pickup','plain')}`,
 badCode:`<h2>Code didn’t match</h2><p>No handoff recorded. Confirm the label with your partner and show the code again only for the right meal.</p>${recap}${btn('pickup','Check my pass')}${btn('help','Report a pack problem','plain')}`,
 help:`${back('pickup','Pickup pass')}<h2>Keep your code private</h2><p>Ask the partner to check the label again. If the meal is still missing or incorrect, leave the pack sealed and flag the order.</p>${recap}${btn('issue','Simulate support request')}`,
 issue:`<h2>${missed?'Pickup window closed':'Pickup on hold'}</h2><p>Demo case BB–04 is open. ${missed?'The partner can leave. ':''}The code is disabled pending review. Support would check the handoff log before arranging a refund.</p>${btn('homeReset','Restart demo')}`,
 done:`${art}<h2>Enjoy your lunch!</h2><p>Code matched. Your pickup pass has expired.</p>${recap}${pair('Total paid','₹'+paid,'total')}<p class="green">${solo?'You kept your lunch slot with solo delivery.':'You saved ₹20 on delivery.'}</p>${btn('homeReset','Start over')}${demo}`
 }
 view.innerHTML=screens[next]
 if(focus){view.querySelector('[data-action="'+focus+'"]').focus({preventScroll:true});return}
 document.getElementById("announce").textContent="";document.querySelector('main').scrollTop=0;window.scrollTo(0,0)
 const h=view.querySelector('h2');h.tabIndex=-1;h.focus({preventScroll:true})
}
view.addEventListener('click',e=>{
 const a=e.target.closest('button')?.dataset.action;if(!a)return
 if(a.startsWith('time'))slot=+a[4]
 else if(/^meal/.test(a))meal=+a[4]
 else if(a.startsWith('plan'))fallback=a==='plan1'?'solo':'refund'
 else if(a==='homeReset')return reset()
 else if(a==='again'){slot=1-slot;return render('home')}
 else if(a==='miss'){missed=true;return render('issue')}
 else if(a==='waitLate'){delayed=true;return render('pickup')}
 else if(a==='pay')return render('wait')
 else if(['lock','short','cancel'].includes(a)){
 failed=a==='short';solo=failed&&fallback==='solo'
 return render(a==='cancel'||(failed&&!solo)?'refund':'track')
 }else return render(a)
 render(stage,a);document.getElementById("announce").textContent=stage==="home"?slots[slot][3]+" of four joined, collect by "+slots[slot][1]+" pm":stage==="menu"?meals[meal][0]+", ₹"+(meals[meal][1]+10)+" shared":"Maximum payment ₹"+(meals[meal][1]+(fallback==="solo"?30:10))
})
document.getElementById('reset').onclick=reset
reset()

// Keep the order in place while the local walkthrough is open.
const film=document.getElementById('film')
const player=film.querySelector('video')
const watch=document.getElementById('watch')
watch.onclick=()=>{
 film.showModal()
 film.scrollTop=0
 player.play().catch(()=>{ /* Native controls and the MP4 link remain available. */ })
}
document.getElementById('dismiss').onclick=()=>film.close()
film.addEventListener('close',()=>{
 player.pause()
 watch.focus({preventScroll:true})
})
