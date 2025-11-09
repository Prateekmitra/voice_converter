const f = document.getElementById('new')

let speech = new SpeechSynthesisUtterance();

let voices=[]
let vs = document.querySelector('select')

function loadVoices() {
  voices = window.speechSynthesis.getVoices();
  vs.innerHTML = "";

  voices.forEach(v => {
    const opt = document.createElement('option');
    opt.value = v.name;
    opt.textContent = `${v.name} (${v.lang})`;
    vs.appendChild(opt);
  });

  if (voices.length > 0) {
    speech.voice = voices[0];
  }
}

 window.speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

vs.addEventListener('change', () => {
  const selected = vs.value;
  speech.voice = voices.find(v => v.name === selected);
});

function text(){
    speech.text=f.value;
    window.speechSynthesis.speak(speech)
}



  
