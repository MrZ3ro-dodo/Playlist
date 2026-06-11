const form = document.getElementById('song-form');
const input = document.getElementById('song-input');
const addBtn = document.getElementById('add-btn');
const playlistEl = document.getElementById('playlist');

let songs = JSON.parse(localStorage.getItem('songs') || '[]');

function save(){
  localStorage.setItem('songs', JSON.stringify(songs));
}

function render(){
  playlistEl.innerHTML = '';
  if(songs.length === 0){
    const em = document.createElement('div');
    em.className = 'empty';
    em.textContent = 'A playlist está vazia. Adicione uma música.';
    playlistEl.appendChild(em);
    return;
  }

  songs.forEach((song, idx)=>{
    const li = document.createElement('li');
    const span = document.createElement('span');
    span.className = 'song-text';
    span.textContent = song;

    const remove = document.createElement('button');
    remove.className = 'remove';
    remove.textContent = 'Remover';
    remove.addEventListener('click', ()=>{
      songs.splice(idx,1);
      save();
      render();
    });

    li.appendChild(span);
    li.appendChild(remove);
    playlistEl.appendChild(li);
  });
}

function addSong(text){
  const t = (text || '').trim();
  if(!t) return;
  songs.push(t);
  save();
  render();
  input.value = '';
  input.focus();
}

addBtn.addEventListener('click', ()=> addSong(input.value));

input.addEventListener('keydown', (e)=>{
  if(e.key === 'Enter'){
    e.preventDefault();
    addSong(input.value);
  }
});

render();
