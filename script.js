const video_player = document.querySelector('#veieo-player'),
mainveido=video_player.querySelector('#main-veido'),
progressAreaTime=video_player.querySelector('.progressAreaTime'),
controls=video_player.querySelector('.controls'),
progress_area=video_player.querySelector('.progress-area'),
progress_bar=video_player.querySelector('.progress-bar'),
fast_rewind=video_player.querySelector('.fast-rewind'),
Play_pause=video_player.querySelector('.Play_pause'),
fast_forward=video_player.querySelector('.fast-forward'),
volume=video_player.querySelector('.volume'),
volume_range=video_player.querySelector('.volume_range'),
current=video_player.querySelector('.current'),
totalDuration=video_player.querySelector('.duration'),
auto_play=video_player.querySelector('.auto-play'),
settingsBtn=video_player.querySelector('.settingsBtn'),
picture_in_picture=video_player.querySelector('.picture_in_picture'),
fullscreen=video_player.querySelector('.fullscreen'),
settings=video_player.querySelector('#settings'),
playback=video_player.querySelectorAll('.playback li');

//Play veido function
function playVideo(){
    Play_pause.innerHTML="pause";
    Play_pause.title="pause";
    video_player.classList.remove('paused'); // corrected
    mainveido.play();
}
//Pause veido function
function pauseVideo(){
    Play_pause.innerHTML="play_arrow";
    Play_pause.title="play";
    video_player.classList.add('paused'); // corrected
    mainveido.pause();
}
Play_pause.addEventListener('click',()=>{
    const isveidoPaused=video_player.classList.contains('paused');

    isveidoPaused ?playVideo():pauseVideo();
})

mainveido.addEventListener('play',()=>{
    playVideo();
})
mainveido.addEventListener('pause',()=>{
    pauseVideo();
})

//fast_rewind  veido function
fast_rewind.addEventListener('click',()=>{
    mainveido.currentTime -= 10;
})
//fast_forward  veido function
fast_forward.addEventListener('click',()=>{
    mainveido.currentTime += 10;
})

//Load video duration
mainveido.addEventListener("loadeddata",(e)=>{
    let veidoDuration=e.target.duration;
    let totalMin=Math.floor(veidoDuration/60);
    let totalSec=Math.floor(veidoDuration%60);

    // if  seconda are less than 10 then add 0 at the begging
    totalSec<10? totalSec="0"+totalSec : totalSec;
    totalDuration.innerHTML=`${totalMin} : ${totalSec}`;
})

//current veido duration
mainveido.addEventListener('timeupdate',(e)=>{
    let currentVeidoTime=e.target.currentTime;
    let currentMin=Math.floor(currentVeidoTime/60);
    let currentSec=Math.floor(currentVeidoTime%60);

    // if  seconda are less than 10 then add 0 at the begging
    currentSec<10? currentSec="0"+currentSec : currentSec;
    current.innerHTML=`${currentMin}:${currentSec}`;

    let veidoDuration=e.target.duration
    //progressBar widthh change
    let progressWidth=(currentVeidoTime/veidoDuration)*100;
    progress_bar.style.width=`${progressWidth}%`;
})

//let's update playing veido current time on according to the progress bar width
progress_area.addEventListener('click',(e)=>{
    let veidoDuration=mainveido.duration;
    let progressWidthVal=progress_area.clientWidth;
    let ClickoffsetX=e.offsetX;

    mainveido.currentTime=(ClickoffsetX/progressWidthVal)*veidoDuration;
})

//change volume
function changeVolume(){
    mainveido.volume=volume_range.value / 100;
    if(volume_range.value == 0){
        volume.innerHTML="volume_off";
    }else if(volume_range.value < 40){
        volume.innerHTML="volume_down";
    }else{
        volume.innerHTML="volume_up";
    }
}
function mutevolume(){
    if(volume_range.value == 0){
        volume_range.value=80;
        mainveido.volume=0.8;
        volume.innerHTML="volume_up";
    }else{
        volume_range.value=0;
        mainveido.volume=0;
        volume.innerHTML="volume_off";
    }
}
volume_range.addEventListener('change',()=>{
    changeVolume();
})

volume.addEventListener('click',()=>{
    mutevolume();
})

//update progress area time and display block on mouse move
progress_area.addEventListener('mousemove', (e) => {
    let progressWidthVal = progress_area.clientWidth; // get width of the bar
    let x = e.offsetX; // mouse position
    progressAreaTime.style.setProperty('--x', `${x}px`);
    progressAreaTime.style.display = "block";
    let veidoDuration=mainveido.duration;
    let progressTime=Math.floor((x/progressWidthVal)*veidoDuration);
    let currentMin=Math.floor(progressTime/60);
    let currentSec=Math.floor(progressTime%60);

    // if  seconda are less than 10 then add 0 at the begging
    currentSec<10? currentSec="0"+currentSec : currentSec;
    progressAreaTime.innerHTML=`${currentMin}:${currentSec}`
});

progress_area.addEventListener('mouseleave', () => {
    progressAreaTime.style.display = "none";
});

// auto play
auto_play.addEventListener('click',()=>{
    auto_play.classList.toggle('active')
    if(auto_play.classList.contains('active')){
        auto_play.title="Autoplay is on";
    }else{
        auto_play.title="Autoplay is off";
    }
});

mainveido.addEventListener("ended",()=>{
    if(auto_play.classList.contains('active')){
        playVideo();
    }else{
        Play_pause.innerHTML="replay";
        Play_pause.title="Replay";
    }
})

//picture_in_picture
picture_in_picture.addEventListener('click',()=>{
    mainveido.requestPictureInPicture();
})

//full screen function
fullscreen.addEventListener('click',()=>{
    if(!video_player.classList.contains('openFullScreen')){
        video_player.classList.add('openFullScreen');
        fullscreen.innerHTML="fullscreen_exit";
        video_player.requestFullscreen();
    }else{
        video_player.classList.remove('openFullScreen');
        fullscreen.innerHTML="fullscreen";
        document.exitFullscreen();
    }    
})

//open settings
settingsBtn.addEventListener('click',()=>{
    settings.classList.toggle('active');
    settingsBtn.classList.toggle('active');
})

//playback rate
playback.forEach(item => {
    item.addEventListener('click', () => {
        removeActiveClasses();
        item.classList.add('active');
        let speed = item.getAttribute('data-speed');
        mainveido.playbackRate = parseFloat(speed);
    });
});

function removeActiveClasses() {
    playback.forEach(item => {
        item.classList.remove('active');
    });
}

//store veido  duratio   and veido path in local storage
window.addEventListener('beforeunload', () => {
    localStorage.setItem('duration', mainveido.currentTime);
    localStorage.setItem('src', mainveido.getAttribute('src'));
});

window.addEventListener('load', () => {
    const getDuration = localStorage.getItem('duration');
    const getSrc = localStorage.getItem('src');

    if (getSrc) {
        mainveido.src = getSrc;

        // wait until metadata is loaded before seeking
        mainveido.addEventListener('loadedmetadata', () => {
            if (getDuration) {
                mainveido.currentTime = parseFloat(getDuration);
            }
        });
    }
});

mainveido.addEventListener('contextmenu',(e)=>{
    e.preventDefault();
})
// Mouse move
video_player.addEventListener('mouseover',()=>{
    controls.classList.add('active');
})

video_player.addEventListener('mouseleave',()=>{
    if(!video_player.classList.contains('paused')){
        // video is playing → keep controls visible
        controls.classList.add('active');
    }else{
        // video is paused
        if(settingsBtn.classList.contains('active')){
            controls.classList.add('active');
        }else{
            controls.classList.remove('active');
        }
    }
})
mainveido.removeAttribute('controls');
