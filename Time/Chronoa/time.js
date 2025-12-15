let timeset =60;
let interval = null
let istimerunning = false;

function formatTime(secconds){
    const mins=Math.floor(secconds/60);
    const secs=secconds%60;
    return `${mins.toString().padStart(2,'0')}:${secs.toString().padStart(2,'0')}`; 
}

function updatetimeDisplay(){
    document.getElementById('time').textContent=formatTime(timeset);
}

function startTimer(){
    const btn= document.getElementById('start');

    if(istimerunning){
        clearInterval(interval);
        istimerunning=false;
        btn.textContent='continue';
        btn.className='start'
    }
    else{
        if(timeset<=0){
            alert('Please input timer');
            return
        }

        istimerunning=true;
        btn.textContent='pause';
        btn.className='primary';

        interval=setInterval(function(){
            timeset--;
            updatetimeDisplay();
            if(timeset<=0){
                clearInterval(interval);
                istimerunning=false;
                btn.textContent='start';
                btn.className='start';
                istimerunning = false;
                showVideo();
            }
        },1000);    
    }
}

function resetTimer(){ 
    clearInterval(interval);
    istimerunning=false;
    timeset=60;
    updatetimeDisplay();

    const btn=document.getElementById('start');
    btn.textContent='start';
    btn.className='start';
}

function setTimer(secconds){
    if(istimerunning){
        clearInterval(interval);
        istimerunning=false;
    }
    timeset=secconds;
    updatetimeDisplay();

    const btn=document.getElementById('start');
    btn.textContent='start';
    btn.className='start';
}

function showVideo() {
    const videoWrapper = document.getElementById('videoWrapper');
const finishVideo = document.getElementById('finishVideo');
    videoWrapper.style.display = 'block';
    finishVideo.play().catch(() => {
        console.log('Autoplay blocked (browser policy)');
    });
}