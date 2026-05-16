console.log("Welcome to Spotify");

// Initialize Runtime Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songItems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName: "Warriyo - Mortals [NCS Release]", filePath: "songs/1.mp3", coverPath: "covers/1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "songs/2.mp3", coverPath: "covers/2.jpg"},
    {songName: "DEAF KEV - Invincible [NCS Release]-320k", filePath: "songs/3.mp3", coverPath: "covers/3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart [NCS Release]", filePath: "songs/4.mp3", coverPath: "covers/4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning-NCS-Release", filePath: "songs/5.mp3", coverPath: "covers/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "songs/6.mp3", coverPath: "covers/6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "songs/7.mp3", coverPath: "covers/7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "songs/8.mp3", coverPath: "covers/8.jpg"},
    {songName: "Tumhari Kasam - Salam-e-Ishq", filePath: "songs/9.mp3", coverPath: "covers/9.jpg"},
    {songName: "Na Jaana - Salam-e-Ishq", filePath: "songs/10.mp3", coverPath: "covers/10.jpg"}
];

// Map static metadata
songItems.forEach((element, i)=>{ 
    if(songs[i]) {
        element.getElementsByTagName("img")[0].src = songs[i].coverPath; 
        element.getElementsByClassName("songName")[0].innerText = songs[i].songName; 
    }
});

// Helper: Revert text buttons back to play symbols
const makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
        element.innerText = "▶";
    });
};

// Handle master control bar play action click
masterPlay.addEventListener('click', ()=>{
    let currentRowButton = document.getElementById(songIndex.toString());
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.innerText = "⏸";
        gif.style.opacity = 1;
        if(currentRowButton) {
            currentRowButton.innerText = "⏸";
        }
    }
    else{
        audioElement.pause();
        masterPlay.innerText = "▶";
        gif.style.opacity = 0;
        makeAllPlays();
    }
});

// Sync tracking slider values
audioElement.addEventListener('timeupdate', ()=>{ 
    if(!isNaN(audioElement.duration)) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100); 
        myProgressBar.value = progress;
    }
});

myProgressBar.addEventListener('change', ()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Individual playlist track row selectors
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element)=>{
    element.addEventListener('click', (e)=>{ 
        let clickedIndex = parseInt(e.target.id);
        
        if(songIndex === clickedIndex) {
            if(audioElement.paused) {
                audioElement.play();
                e.target.innerText = "⏸";
                masterPlay.innerText = "⏸";
                gif.style.opacity = 1;
            } else {
                audioElement.pause();
                e.target.innerText = "▶";
                masterPlay.innerText = "▶";
                gif.style.opacity = 0;
            }
        } else {
            makeAllPlays();
            songIndex = clickedIndex;
            e.target.innerText = "⏸";
            audioElement.src = songs[songIndex].filePath;
            masterSongName.innerText = songs[songIndex].songName;
            audioElement.currentTime = 0;
            audioElement.play();
            gif.style.opacity = 1;
            masterPlay.innerText = "⏸";
        }
    });
});

// Core track manager updates execution template
const changeTrack = (index) => {
    makeAllPlays();
    audioElement.src = songs[index].filePath;
    masterSongName.innerText = songs[index].songName;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.innerText = "⏸";
    gif.style.opacity = 1;
    
    let rowButton = document.getElementById(index.toString());
    if(rowButton) {
        rowButton.innerText = "⏸";
    }
};

document.getElementById('next').addEventListener('click', ()=>{
    songIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    changeTrack(songIndex);
});

document.getElementById('previous').addEventListener('click', ()=>{
    songIndex = (songIndex <= 0) ? songs.length - 1 : songIndex - 1;
    changeTrack(songIndex);
});

audioElement.addEventListener('ended', () => {
    songIndex = (songIndex >= songs.length - 1) ? 0 : songIndex + 1;
    changeTrack(songIndex);
});
