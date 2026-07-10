const songs=[

{
title:"El-Fatiha",
artist:"Mahir ElMaaikli",
src:"music/1.mp3",
cover:"images/1.jpg"
},

{
title:"El-Kawter",
artist:"Mahir El Maaikli",
src:"music/2.mp3",
cover:"images/1.jpg"
},

{
title:"El-Kafiroun",
artist:"Mahir El Maaikli",
src:"music/3.mp3",
cover:"images/1.jpg"
},

{
title:"El-Nasr",
artist:"Mahir El Maaikli",
src:"music/4.mp3",
cover:"images/1.jpg"
},

{
title:"El-Massad",
artist:"Mahir El Maaikli",
src:"music/5.mp3",
cover:"images/1.jpg"
},

{
title:"El-Ikhlass",
artist:"Mahir El Maaikli",
src:"music/6.mp3",
cover:"images/1.jpg"
},

{
title:"El-Falaq",
artist:"Mahir El Maaikli",
src:"music/7.mp3",
cover:"images/1.jpg"
},

{
title:"El-Nass",
artist:"Mahir El Maaikli",
src:"music/8.mp3",
cover:"images/1.jpg"
}


];

const audio=document.getElementById("audio");
const title=document.getElementById("title");
const artist=document.getElementById("artist");
const cover=document.getElementById("cover");
const progress=document.getElementById("progress");
const volume=document.getElementById("volume");
const playlist=document.getElementById("playlist");

let index=0;

function loadSong(){

audio.src=songs[index].src;
title.innerHTML=songs[index].title;
artist.innerHTML=songs[index].artist;
cover.src=songs[index].cover;
}
loadSong();

function playPause(){

if(audio.paused){
audio.play();

}

else{
audio.pause();

}

}

function nextSong(){

index++;
if(index>=songs.length){
index=0;

}

loadSong();
audio.play();

}

function previousSong(){

index--;
if(index<0){
index=songs.length-1;

}
loadSong();
audio.play();

}

audio.addEventListener("timeupdate",()=>{
progress.max=audio.duration;
progress.value=audio.currentTime;
document.getElementById("currentTime").innerHTML=format(audio.currentTime);
document.getElementById("duration").innerHTML=format(audio.duration);

});

progress.addEventListener("input",()=>{
audio.currentTime=progress.value;

});

volume.addEventListener("input",()=>{
audio.volume=volume.value;

});

audio.addEventListener("ended",()=>{
nextSong();

});

function format(time){

if(isNaN(time)) return "0:00";
let min=Math.floor(time/60);
let sec=Math.floor(time%60);
if(sec<10) sec="0"+sec;
return min+":"+sec;

}

songs.forEach((song,i)=>{
let li=document.createElement("li");
li.innerHTML=song.title+" - "+song.artist;
li.onclick=function(){
index=i;
loadSong();
audio.play();

}

playlist.appendChild(li);

});