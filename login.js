(()=>{
const app=document.querySelector('.app'),box=document.createElement('section');
box.id='login';box.setAttribute('aria-label','Deadline Buddy account access');
box.innerHTML=`<div class="auth-shell">
  <section class="auth-art" aria-label="A little motivation">
    <div class="auth-brand"><span class="auth-logo">✓</span><span>Deadline<br>Buddy</span></div>
    <div class="art-copy"><p class="eyebrow">YOUR LITTLE PRODUCTIVITY SPACE</p><h2>Make today a little more meaningful.</h2><p>Keep your tasks close, celebrate every small win, and make room for what matters.</p></div>
    <div class="planner-art" aria-hidden="true"><div class="planner-glow"></div><div class="planner-card"><div class="planner-rings"><i></i><i></i><i></i></div><div class="planner-month">A fresh start ✦</div><div class="planner-grid"><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span><span>7</span><span>8</span><span>9</span><span>10</span><span>11</span><span>12</span><span>13</span><span>14</span><span>15</span><span>16</span><span>17</span><span>18</span><span>19</span><span>20</span><span>21</span></div></div></div>
    <p class="art-foot">Small steps. Lovely progress. ♡</p>
  </section>
  <section class="auth-panel"><form novalidate>
    <p class="form-kicker">WELCOME TO DEADLINE BUDDY</p><h1>Welcome back!</h1><p class="form-intro">Log in and pick up where you left off.</p>
    <label class="field-label" for="auth-user">Username</label><input id="auth-user" name="user" placeholder="Enter your username" autocomplete="username" required maxlength="30">
    <label class="field-label" for="auth-pass">Password</label><input id="auth-pass" name="pass" type="password" placeholder="At least 6 characters" autocomplete="current-password" required minlength="6">
    <p role="alert" aria-live="polite"></p><button type="submit" value="in">Log in <span aria-hidden="true">→</span></button>
    <p class="auth-switch">New to Deadline Buddy? <button type="button" data-mode="up">Create an account</button></p>
    <p class="secure-note">✦ Your personal task space, saved in this browser.</p>
  </form></section>
</div>`;
document.body.prepend(box);
const form=box.querySelector('form'),msg=box.querySelector('[role=alert]');
const get=(s,k)=>{try{return s.getItem(k)}catch(e){return null}};
const put=(s,k,v)=>{try{s.setItem(k,v)}catch(e){}};
let users={};try{users=JSON.parse(get(localStorage,'db-users'))||{}}catch(e){}
let mode='in';
function setMode(next){mode=next;form.reset();msg.textContent='';const register=mode==='up';form.querySelector('.form-kicker').textContent=register?'YOUR NEW LITTLE START':'WELCOME TO DEADLINE BUDDY';form.querySelector('h1').textContent=register?'Create your account':'Welcome back!';form.querySelector('.form-intro').textContent=register?'A cozy little space for all your to-dos.':'Log in and pick up where you left off.';form.querySelector('button[type=submit]').value=mode;form.querySelector('button[type=submit]').innerHTML=register?'Create account <span aria-hidden="true">→</span>':'Log in <span aria-hidden="true">→</span>';form.querySelector('.auth-switch').innerHTML=register?'Already have an account? <button type="button" data-mode="in">Log in</button>':'New to Deadline Buddy? <button type="button" data-mode="up">Create an account</button>';form.elements.pass.autocomplete=register?'new-password':'current-password';}
box.addEventListener('click',e=>{const b=e.target.closest('[data-mode]');if(b)setMode(b.dataset.mode)});
function enter(u){put(sessionStorage,'db-user',u);box.hidden=true;app.hidden=false;form.reset();msg.textContent='';const a=document.querySelector('.avatar');if(a)a.textContent=u[0].toUpperCase();start(u)}
async function hash(t){if(!crypto.subtle)throw new Error('Please open the app using localhost or a secure browser connection.');const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,'0')).join('')}
form.onsubmit=async e=>{e.preventDefault();const u=form.elements.user.value.trim().toLowerCase(),p=form.elements.pass.value,has=Object.hasOwn(users,u);if(!u){msg.textContent='Please enter a username.';return}if(p.length<6){msg.textContent='Your password must be at least 6 characters.';return}try{const h=await hash(u+':'+p);if(mode==='up'){if(has){msg.textContent='That username is already taken. Try another.';return}users[u]=h;put(localStorage,'db-users',JSON.stringify(users));enter(u)}else if(!has||users[u]!==h){msg.textContent='We couldn’t find that account. Check your details or create an account.';return}else enter(u)}catch(err){msg.textContent=err.message||'Something went wrong. Please try again.'}};
const out=document.createElement('button');out.type='button';out.textContent='↪ Log out';out.onclick=()=>{const menu=document.querySelector('.profile-menu');if(menu)menu.hidden=true;try{sessionStorage.removeItem('db-user')}catch(e){}KEY=null;tasks=[];draw();app.hidden=true;box.hidden=false;setMode('in')};
const av=document.querySelector('.avatar'),wrap=document.createElement('div'),menu=document.createElement('div'),who=document.createElement('strong');wrap.className='profile';menu.className='profile-menu';menu.hidden=true;av.replaceWith(wrap);av.setAttribute('role','button');av.setAttribute('aria-label','Open profile menu');av.tabIndex=0;menu.append(who,out);wrap.append(av,menu);const toggle=()=>{const current=get(sessionStorage,'db-user');who.textContent='Hi, '+(current||'there')+'!';menu.hidden=!menu.hidden};av.onclick=toggle;av.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle()}};document.addEventListener('click',e=>{if(!wrap.contains(e.target))menu.hidden=true});
const cur=get(sessionStorage,'db-user');if(cur&&Object.hasOwn(users,cur))enter(cur);else app.hidden=true;
})();
