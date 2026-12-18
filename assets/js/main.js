// Live date and time (footer)
function updateDateTime(){var el=document.getElementById('liveDateTime');if(!el)return;
 el.textContent=new Date().toLocaleString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit',second:'2-digit'});}
updateDateTime();setInterval(updateDateTime,1000);

// Simple form validation with success message
document.querySelectorAll('form[data-validate]').forEach(function(form){
 form.addEventListener('submit',function(e){e.preventDefault();
  var ok=true;
  form.querySelectorAll('[required]').forEach(function(f){
   var bad=!f.value.trim()||(f.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value));
   f.classList.toggle('is-invalid',bad);if(bad)ok=false;});
  var msg=form.querySelector('.form-message');
  if(!ok){if(msg){msg.className='form-message alert alert-danger mt-3';msg.textContent='Please fill in all required fields correctly.';}return;}
  if(form.id==='contactForm'&&document.getElementById('confirmDialog')){
   document.getElementById('confirmDialog').showModal();form.reset();return;}
  if(msg){msg.className='form-message alert alert-success mt-3';msg.textContent='Thank you. Your submission has been received.';}
  form.reset();});});


// Plant Matchmaker quiz
var quiz=document.getElementById('quizForm');
if(quiz){quiz.addEventListener('submit',function(e){e.preventDefault();
 var sun=quiz.querySelector('[name=sunlight]:checked');
 var care=quiz.querySelector('[name=care]:checked');
 var pets=quiz.querySelector('[name=pets]:checked');
 var out=document.getElementById('quizResult');
 if(!sun||!care||!pets){out.className='alert alert-danger mt-3';out.textContent='Please answer all three questions.';return;}
 var plants=[
  {name:'Monstera Deliciosa',sun:'bright',care:'medium',pet:false},
  {name:'Golden Pothos',sun:'low',care:'easy',pet:false},
  {name:'Boston Fern',sun:'low',care:'medium',pet:true},
  {name:'Spider Plant',sun:'bright',care:'easy',pet:true},
  {name:'Echeveria Succulent',sun:'bright',care:'easy',pet:true},
  {name:'Aloe Vera',sun:'bright',care:'easy',pet:false}];
 var best=null,bestScore=-1;
 plants.forEach(function(p){var s=0;
  if(p.sun===sun.value)s+=2;if(p.care===care.value)s+=2;
  if(pets.value==='yes'&&p.pet)s+=3;if(pets.value==='no')s+=1;
  if(s>bestScore){bestScore=s;best=p;}});
 out.className='alert alert-success mt-3';
 out.textContent='Your match: '+best.name+'. See the Product page for size and care details.';});}

// Simple cart
var cartCount=0,cartTotal=0;
function addToCart(name,price){cartCount++;cartTotal+=price;
 document.querySelectorAll('.cart-count').forEach(function(el){el.textContent=cartCount;});
 var msg=document.getElementById('cartMessage');
 if(msg){msg.className='alert alert-success mt-3';
  msg.textContent=name+' added to cart. Cart total: BDT '+cartTotal.toLocaleString()+' ('+cartCount+' item/s).';}}
document.querySelectorAll('[data-add-cart]').forEach(function(btn){
 btn.addEventListener('click',function(){addToCart(btn.dataset.addCart,Number(btn.dataset.price));});});

// Product options and total
var sizeSel=document.getElementById('plantSize');
function updateTotal(){if(!sizeSel)return;
 var total=Number(sizeSel.value);
 if(document.getElementById('potAddon').checked)total+=550;
 if(document.getElementById('standAddon').checked)total+=750;
 document.getElementById('productTotal').textContent='BDT '+total.toLocaleString();}
if(sizeSel){[sizeSel,document.getElementById('potAddon'),document.getElementById('standAddon')]
 .forEach(function(el){el.addEventListener('change',updateTotal);});updateTotal();
 document.getElementById('productAddCart').addEventListener('click',function(){
  var label=sizeSel.options[sizeSel.selectedIndex].text;
  var extras=[];if(document.getElementById('potAddon').checked)extras.push('ceramic pot');
  if(document.getElementById('standAddon').checked)extras.push('wooden stand');
  var total=Number(sizeSel.value)+(document.getElementById('potAddon').checked?550:0)
   +(document.getElementById('standAddon').checked?750:0);
  addToCart('Monstera Deliciosa ('+label+(extras.length?' with '+extras.join(' and '):'')+')',total);});}

// Plant Parent Tips: add a tip
var tipForm=document.getElementById('tipForm');
if(tipForm){tipForm.addEventListener('submit',function(e){e.preventDefault();
 var name=document.getElementById('tipName').value.trim();
 var text=document.getElementById('tipText').value.trim();
 if(!name||!text)return;
 var li=document.createElement('li');li.className='list-group-item';
 li.textContent=text+' - '+name;
 document.getElementById('tipList').prepend(li);tipForm.reset();});}

// Live chat demo
var chatForm=document.getElementById('chatForm');
if(chatForm){chatForm.addEventListener('submit',function(e){e.preventDefault();
 var input=document.getElementById('chatInput');var q=input.value.trim();if(!q)return;
 var box=document.getElementById('chatBox');
 box.innerHTML+='<p><strong>You:</strong> '+q+'</p>';
 var a='Thanks for asking. A Plant Specialist will reply here shortly. For urgent care, check the Plant Care Guides on the Home page.';
 var low=q.toLowerCase();
 if(low.includes('yellow'))a='Yellow leaves usually mean too much water or poor drainage. Let the top soil dry before watering again.';
 else if(low.includes('water'))a='Water when the top 2 to 3 cm of soil feels dry. Empty extra water from the saucer.';
 else if(low.includes('light')||low.includes('sun'))a='Most houseplants like bright, indirect light near a window.';
 else if(low.includes('cat')||low.includes('dog')||low.includes('pet'))a='Boston Fern, Spider Plant and Echeveria are pet friendly choices.';
 else if(low.includes('repot'))a='Repot in spring into a pot 2 to 5 cm wider, with fresh well-draining soil.';
 box.innerHTML+='<p><strong>Plant Specialist:</strong> '+a+'</p>';
 input.value='';box.scrollTop=box.scrollHeight;});}
