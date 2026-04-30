const botonPlay= document.querySelector('#audio-play');
botonPlay.addEventListener('mouseeenter', () => {
    botonPlay.components.sound.playSound();
    console.log('hola')
});