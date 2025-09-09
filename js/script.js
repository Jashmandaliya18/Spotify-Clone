console.log("Let's Write javascript Code");

let currentSong = new Audio;
let songs;
let currFolder;

//  Convert Second to minute in formate -> 00:00
function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }
    seconds = Math.floor(seconds); // remove decimal part
    let minutes = Math.floor(seconds / 60);
    let secs = seconds % 60;
    return String(minutes).padStart(2, '0') + ":" + String(secs).padStart(2, '0');
}

async function getSongs(folder) {
    currFolder = folder
    let a = await fetch(`${window.location.origin}/${folder}/`);
    // let a = await fetch(`/${folder}/`);
    let responce = await a.text();
    let div = document.createElement("div");
    div.innerHTML = responce;

    let as = div.getElementsByTagName("a");
    songs = [];

    for (let index = 0; index < as.length; index++) {
        const element = as[index];
        if (element.href.endsWith(".mp3")) {
            songs.push(element.href.split(`/${folder}/`)[1]);
        }
    }

    // Show all the songs in the playlist
    let songsUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songsUL.innerHTML = "";
    for (const song of songs) {
        songsUL.innerHTML = songsUL.innerHTML + `<li class="item-center">
                            <img class="invert" id="musicimage" src="img/music.svg" alt="MUSIC">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")} </div>
                                <div>JOSH</div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img src="img/play.svg" alt="PLAY">
                            </div>
                 </li>`;
    }

    // Attach  an evenet listner to every song
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            // console.log(e.querySelector(".info").firstElementChild.innerHTML)
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })
    return songs;
}

// play music 
const playMusic = (track, pause = false) => {
    // currentSong.src = "/songs/" + track + ".mp3";
    currentSong.src = `/${currFolder}/` + track;
    if (!pause) {

        currentSong.play();
        play.src = "img/pause.svg";
    }

    document.querySelector(".songinfo").innerHTML = decodeURI(track);
    document.querySelector(".songTime").innerHTML = "00:00 / 00:00";
}

// Diplaying all Albums in right side
async function displayAlbums() {
    // let a = await fetch(`http://127.0.0.1:5500/songs/`);
    let a = await fetch(`${window.location.origin}/songs/`);
    let responce = await a.text();
    let div = document.createElement("div");
    div.innerHTML = responce;
    let anchors = div.getElementsByTagName("a")
    let cardContainer = document.querySelector(".cardContainer");
    let array = Array.from(anchors)
    for (let index = 0; index < array.length; index++) {
        const e = array[index];
        if (e.href.includes("/songs/")) {
            let folder = e.href.split("/songs/").splice(-1)[0];
            
            // get the metadata of the folder
            let a = await fetch(`${window.location.origin}/songs/${folder}/info.json`);
            let responce = await a.json();
            cardContainer.innerHTML = cardContainer.innerHTML + `<div data-folder="${folder}" class="card">
                        <div class="play">
                            <svg xmlns="http://www.w3.org/2000/svg" shape-rendering="geometricPrecision"
                                text-rendering="geometricPrecision" image-rendering="optimizeQuality"
                                fill-rule="evenodd" clip-rule="evenodd" viewBox="0 0 512 512">
                                <circle fill="#1ed760" cx="256" cy="256" r="256" />
                                <path fill="#42C76E"
                                    d="M256 9.28c136.12 0 246.46 110.35 246.46 246.46 0 3.22-.08 6.42-.21 9.62C497.2 133.7 388.89 28.51 256 28.51S14.8 133.7 9.75 265.36c-.13-3.2-.21-6.4-.21-9.62C9.54 119.63 119.88 9.28 256 9.28z" />
                                <path fill="black"
                                    d="M351.74 275.46c17.09-11.03 17.04-23.32 0-33.09l-133.52-97.7c-13.92-8.73-28.44-3.6-28.05 14.57l.54 191.94c1.2 19.71 12.44 25.12 29.04 16l131.99-91.72z" />
                            </svg>
                        </div>
                        <img src=" /songs/${folder}/cover.jpeg" alt="">
                        <h3>${responce.heading}</h3>
                        <p>${responce.description}</p>
                    </div>`
        }
    }

    // Load the playlists whneveer card is clicked.
    Array.from(document.getElementsByClassName("card")).forEach(e => {
        e.addEventListener("click", async item => {
            songs = await getSongs(`songs/${item.currentTarget.dataset.folder}`);
            playMusic(songs[0]);
        })
    });
}

async function main() {
    // Get list of all the songs
    await getSongs("songs/ncs");
    playMusic(songs[0], true);

    // diplay all albums on the page.
    displayAlbums();

    // Show all the songs in the playlist
    let songsUL = document.querySelector(".songList").getElementsByTagName("ul")[0];
    songsUL.innerHTML = "";
    for (const song of songs) {
        songsUL.innerHTML = songsUL.innerHTML + `<li class="item-center">
                            <img class="invert" id="musicimage" src="img/music.svg" alt="MUSIC">
                            <div class="info">
                                <div>${song.replaceAll("%20", " ")} </div>
                                <div>JOSH</div>
                            </div>
                            <div class="playnow">
                                <span>Play Now</span>
                                <img src="img/play.svg" alt="PLAY">
                            </div>
                 </li>`;
    }

    // Attach  an evenet listner to every song
    Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e => {
        e.addEventListener("click", element => {
            playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
        })
    })

    // Attach an event listner to play, next and previous buttons.
    play.addEventListener("click", () => {
        if (currentSong.paused) {
            currentSong.play();
            play.src = "img/pause.svg";
        } else {
            currentSong.pause();
            play.src = "img/play.svg";
        }
    })

    // Listen to time Upadate event
    currentSong.addEventListener("timeupdate", () => {
        document.querySelector(".songTime").innerHTML = `${formatTime(currentSong.currentTime)} / ${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = (currentSong.currentTime / currentSong.duration) * 100 + "%";

    })

    // Add event listener to seekbar 
    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = (e.offsetX / e.target.getBoundingClientRect().width) * 100;
        document.querySelector(".circle").style.left = percent + "%";
        currentSong.currentTime = (currentSong.duration * percent) / 100;
    })

    // Add event listner to hamberger
    document.querySelector(".hamberger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0";
    })

    // Add event listner to closebutton
    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-120%";
    })

    // Add an event listner to previous button
    previous.addEventListener("click", () => {
        let index = songs.indexOf(currentSong.src.split("/").slice(-1)[0]);
        index--;
        if (index >= 0) {
            playMusic(songs[index])
        }
        else {
            index = songs.length - 1;
            playMusic(songs[index])
        }
    })

    // Add an event listner to next button
    next.addEventListener("click", () => {
        let findsong = currentSong.src.split("/").slice(-1)[0];
        let index = songs.indexOf(findsong);
        playMusic(songs[(index + 1) % songs.length]);
    })

    // Add an event to volume
    document.querySelector(".range").getElementsByTagName("input")[0].addEventListener("change", (e) => {
        currentSong.volume = (parseInt(e.target.value)) / 100;
        if (currentSong.volume == 0) {
            let e = document.querySelector(".volume>img");
            e.src = e.src.replace("img/volume.svg", "img/mute.svg");
        }
        else {
            let e = document.querySelector(".volume>img");
            e.src = e.src.replace("img/mute.svg", "img/volume.svg");
        }
    })

    // Add venet listnmer to mute tha track.
    document.querySelector(".volume>img").addEventListener("click", e => {
        if (e.target.src.includes("img/volume.svg")) {
            e.target.src = e.target.src.replace("img/volume.svg", "img/mute.svg");
            currentSong.volume = 0;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 0;
        }
        else {
            e.target.src = e.target.src.replace("img/mute.svg", "img/volume.svg");
            currentSong.volume = 0.1;
            document.querySelector(".range").getElementsByTagName("input")[0].value = 10;
        }
    })
}

main();