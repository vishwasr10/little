function playNote(note) {
    alert("🎵 Playing Note: " + note);

    // Simple sound simulation using browser beep
    const audio = new Audio(
        "https://www.soundjay.com/button/sounds/button-3.mp3"
    );
    audio.play();
}
