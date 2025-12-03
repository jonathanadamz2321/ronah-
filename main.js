(function(){
// Mobile nav toggles
document.querySelectorAll('.nav-toggle').forEach(function(btn){
btn.addEventListener('click',function(){
var nav = document.querySelector('.main-nav');
if(nav) nav.classList.toggle('open');
});
});


// Booking form submission with Formspree fallback to mailto
var bookingForm = document.getElementById('booking-form');
if(bookingForm){
bookingForm.addEventListener('submit', function(e){
e.preventDefault();


var formData = new FormData(bookingForm);
var data = {};
formData.forEach(function(value,key){ data[key]=value; });


if(window.APP_CONFIG && window.APP_CONFIG.FORMSPREE_ENDPOINT){
// send to Formspree
fetch(window.APP_CONFIG.FORMSPREE_ENDPOINT, { method: 'POST', headers: { 'Accept': 'application/json' }, body: formData })
.then(function(resp){
if(resp.ok){ alert('Booking request sent — thank you!'); bookingForm.reset(); }
else { return resp.json().then(function(err){ throw err; }); }
}).catch(function(err){ alert('There was an error sending your booking. Please try again or contact us on WhatsApp.'); console.error(err); });
} else {
// mailto fallback: open user's email client with prefilled body
var subject = encodeURIComponent('New booking request from ' + (data.name || 'Website'));
var body = encodeURIComponent(Object.keys(data).map(function(k){return k+': '+data[k];}).join('
'));
var mailto = 'mailto:'+encodeURIComponent(window.APP_CONFIG.CONTACT_EMAIL)+'?subject='+subject+'&body='+body;
window.location.href = mailto;
}
});
}


// Contact form (simple mailto fallback)
var contactForm = document.getElementById('contact-form');
if(contactForm){
contactForm.addEventListener('submit', function(e){
e.preventDefault();
var fd = new FormData(contactForm); var obj={}; fd.forEach(function(v,k){obj[k]=v});
var subject = encodeURIComponent('Contact from website: ' + (obj.name||'No name'));
var body = encodeURIComponent('Message from: '+(obj.name||'')+'
Email: '+(obj.email||'')+'


'+(obj.message||''));
window.location.href = 'mailto:'+encodeURIComponent(window.APP_CONFIG.CONTACT_EMAIL)+'?subject='+subject+'&body='+body;
});
}


})();

