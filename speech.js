const inputField = document.getElementById('input');

function speak(){
    const text = inputField.value;
    console.log(text)
    const utterance = new SpeechSynthesisUtterance(text);
    speechSynthesis.speak(utterance);
}








