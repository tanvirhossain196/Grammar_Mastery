const Design=(()=>{
 const paths=[
 'M3 10 12 3 21 10V21H15V14H9V21H3Z',
 'M12 6Q8 3 2 5V20Q8 18 12 21Q16 18 22 20V5Q16 3 12 6V21',
 'M12 2 22 8 12 14 2 8Z M2 13 12 19 22 13 M2 17 12 23 22 17',
 'M12 6Q8 3 2 5V20Q8 18 12 21Q16 3 22 5V20Q16 18 12 21V6',
 'M3 3H8V21H3Z M11 3V21 M14 5 18 4 22 20 18 21Z',
 'M4 20 5 15 17 3 21 7 9 19Z M14 6 18 10',
 'M9 5H5V22H19V5H15 M9 3H15V7H9Z M8 14 11 17 16 11',
 'M8 3H16 M10 3V10L3 21H21L14 10V3 M7 15H17',
 'M3 6H21V21H3Z M7 3V8 M17 3V8 M3 11H21 M7 15H10 M14 15H17',
 'M4 19V6Q12 1 20 6V19Q12 15 4 19Z M12 8V11 M12 14V14.1',
 'M3 11A9 9 0 1 1 6 19M3 5V11H9M12 7V12L16 14',
 'M3 21H22 M6 17V11 M12 17V4 M18 17V8',
 'M12 21A9 9 0 1 0 12 3A9 9 0 1 0 12 21 M12 11V16 M12 7V7.2',
 'M3 11A9 9 0 1 1 6 19 M3 5V11H9 M12 7V12L16 14',
 'M3 5H21 M6 5V19 M3 19H10 M12 10H21 M12 15H21 M12 20H21',
 'M12 21A9 9 0 1 0 12 3A9 9 0 1 0 12 21 M12 16A4 4 0 1 0 12 8A4 4 0 1 0 12 16',
 'M12 12A5 5 0 1 0 12 2A5 5 0 1 0 12 12 M3 22Q3 15 12 15T21 22'
 ]
 paths.push('M2 9L12 4L22 9L12 14Z M6 11V17Q12 22 18 17V11','M3 3H10V10H3Z M14 3H21V10H14Z M3 14H10V21H3Z M14 14H21V21H14Z')
 paths.splice(5,0,'M9 5a3 3 0 016 0v7a3 3 0 01-6 0z M5 10v2a7 7 0 0014 0v-2 M12 19v3 M8 22h8','M8 12V5a2 2 0 014 0v6l2-1 6 3v5l-3 4H9L3 14l2-2 3 3 M4 6a6 6 0 0112 0')
 const icon=i=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[i]}"/></svg>`
 function nav(){
  const links=[...document.querySelectorAll('#side a')]
  links.forEach((a,i)=>a.querySelector('.ic').innerHTML=icon(i))
  document.querySelectorAll('#bottom a').forEach(a=>a.querySelector('span').innerHTML=icon(links.findIndex(b=>b.hash===a.hash)))
 }
 const art=`<svg viewBox="0 0 300 210" aria-hidden="true" class="night-art">
 <circle cx="155" cy="105" r="90" fill="#60d6bf" opacity=".17"/>
 <circle cx="155" cy="105" r="88" fill="none" stroke="#60d6bf" stroke-dasharray="2 9"/>
 <path d="M86 22a24 24 0 1 0 24 31Q78 58 86 22" fill="#ffdc8c"/>
 <g fill="#ffda78"><path id="shine" d="M239 28l3 11 11 3-11 3-3 11-3-11-11-3 11-3Z"/><path d="M48 97l3 9 8 2-8 2-3 9-2-9-8-2 8-2ZM261 117l2 6 7 2-7 2-2 6-2-6-7-2 7-2Z"/></g>
 <ellipse cx="153" cy="188" rx="99" ry="11" fill="#092f31" opacity=".4"/>
 <path d="M178 122Q216 119 230 87L254 82Q248 113 180 134" fill="#ff8a63"/>
 <path d="M102 130Q81 103 97 70Q117 29 167 41Q224 54 211 117L200 148H108Z" fill="#092f31" stroke="#60d6bf" stroke-width="3"/>
 <path d="M96 76Q140 54 211 77L212 94Q150 74 92 96Z" fill="#60d6bf"/>
 <rect x="106" y="85" width="94" height="34" rx="17" fill="#fff2d6"/>
 <g fill="#092f31"><ellipse cx="133" cy="103" rx="6" ry="9"/><ellipse cx="174" cy="103" rx="6" ry="9"/></g>
 <path d="M96 117Q154 142 209 116L204 134H99Z" fill="#ff916c"/>
 <path d="M53 131L151 148 250 131 234 178 153 192 69 178Z" fill="#ffb55a" stroke="#092f31" stroke-width="4"/>
 <path d="M62 122Q107 119 152 143Q195 118 242 122L228 166Q184 163 152 184Q114 162 76 166Z" fill="#fff6e4"/>
 <path d="M152 143V184 M78 134L135 148 M85 145L130 156 M225 134L169 148 M218 145L173 156" stroke="#60d6bf" fill="none" stroke-width="3"/>
 <g fill="#092f31"><ellipse cx="83" cy="151" rx="16" ry="11"/><ellipse cx="221" cy="151" rx="16" ry="11"/></g></svg>`
 function page(){
   const hero=document.querySelector('#main .hero')
   if(hero&&!hero.querySelector('.night-art'))hero.insertAdjacentHTML('beforeend',art)
   const head=document.querySelector('#main h1:not(.hero h1)')
   if(head&&!head.closest('.reader'))head.classList.add('page-title')
 }
 return {nav,page}
})()
