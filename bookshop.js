const cards=[...document.querySelectorAll('#catalog .book-card')];
const query=document.getElementById('query'),format=document.getElementById('format'),store=document.getElementById('store');
let genre='';
function filterBooks(){const q=query.value.normalize('NFKC').toLocaleLowerCase().trim();let count=0;for(const card of cards){const match=(!q||card.querySelector('.card-copy').textContent.normalize('NFKC').toLocaleLowerCase().includes(q))&&(!genre||card.dataset.category===genre)&&(!format.value||card.dataset[format.value]==='true')&&(!store.value||card.dataset[store.value]==='true');card.hidden=!match;if(match)count++;}document.getElementById('count').textContent=count;document.getElementById('empty').hidden=count!==0;}
query.addEventListener('input',filterBooks);format.addEventListener('change',filterBooks);store.addEventListener('change',filterBooks);
document.querySelectorAll('[data-genre]').forEach(button=>button.addEventListener('click',()=>{genre=button.dataset.genre;document.querySelectorAll('[data-genre]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));filterBooks();}));


