let input_box = document.getElementById("input-filed")
let drop_down = document.getElementById("drop-down")
let btn = document.getElementById("btn")
let stop = document.getElementById("stop")

let speech =new SpeechSynthesisUtterance();

let voices = [];
window.speechSynthesis.onvoiceschanged = ()=>{
voices = window.speechSynthesis.getVoices();
speech.voice = voices[0];
drop_down.innerHTML =""; 
voices.forEach((voice,i)=>{
drop_down.add(new Option(voice.name , i));
})
}
 drop_down.addEventListener("change",()=>{
    speech.voice = voices[drop_down.value]
})



btn.addEventListener('click',()=>{
  speech.text = input_box.value
    window.speechSynthesis.speak(speech);
    console.log("click");
    })
stop.addEventListener("click", () => {
    window.speechSynthesis.cancel();
});
