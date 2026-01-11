

async function main() {
    let audio = new Audio();
    let currentIndex = 0;
    let currentSongs = [];
    let currentFolder = "";

    async function loadSongsFromFolder(folder) {

        const SONG_BASE_URL = `http://127.0.0.1:5500/songs/${folder}/`;

        let res = await fetch(SONG_BASE_URL);
        let html = await res.text();

        let div = document.createElement("div");
        div.innerHTML = html;

        let links = div.getElementsByTagName("a");
        let songs = [];

        for (let link of links) {
            let href = link.getAttribute("href");
            if (href && href.endsWith(".mp3")) {
                songs.push(decodeURIComponent(href.split("/").pop()));
            }
        }

        currentSongs = songs;
        currentFolder = folder;

        let songUL = document.querySelector(".songlist ul");
        songUL.innerHTML = "";

        songs.forEach((song, index) => {
            let name = decodeURIComponent(song)
                .replace(".mp3", "")
                .replace(/128\s*Kbps/gi, "")
                .replace("/songs/", "")
                .replace("1", "")
                .replace("()", "")
                .replace("(KoshalWorld.Com)", "")
                .replace("-(Mr-Jat.in)", "")
                .replace("- K.K.", "")
                .replace("02", "")
                .replace("23", "")
                .replace("36", "")
                .replace("83", "")
                .replace("PritamKK-", "")
                .replace("(mp3.pm)", "")
                .replace("TaylorSwift-TaylorSwift-", "")
                .replace("The Dirty Picture", "")
                .replace("Male Vicky Donor", "")
                .replace("762421442", "")
                .replace("HoneySingh-", "")
                .replace("RemixDjYashFtHardySandhu", "")
                .replace("Jeevan Saathi", "")
                .replace("OneDirection-", "")
                .replace("Sachet Tandon", "")
                .replace(" (Tum Mile) ", "")
                .replace(" - ", "")
                .replace(" (Jannat) ", "")
                .replace("  (Bhool Bhulaiyaa) ", "")
                .replace("  FromJannat2 ", "")
                .replace("  (Bhool Bhulaiyaa) ", "")
                .replace(" - ", "")
                .replace(" (Jannat 2) ", "")
                .replace("(Bhool Bhulaiyaa)", "")
                .replace("FromJannat2", "")
                .replace("(Jannat)", "")
                .replace("Prince", "")
                .replace("Making Memories", "")
                .replace("FromJannat2", "")
                .replace("(Jannat)", "")
                .replace("Prince", "")
                .replace("Making Memories", "")
                .replace("(Aashiqui 2)", "")
                .replace("Aashiqui 2", "")
                .replace("AurTheharJa", "")
                .replace("Shivaay", "")
                .replace("Dystinct", "")
                .replace("Raabta", "")
                .replace("Crook", "")
                .replace("Chain Mere", "")
                .replace("Naa", "")




                .trim();

            songUL.insertAdjacentHTML(
                "beforeend",
                `<li class="song-item" data-index="${index}">
                ${index + 1}. ${getCleanSongName(song)}
            </li>`
            );
        });

        attachSongClickEvents();
    }


    

    function playSong(index) {
        if (!currentSongs || currentSongs.length === 0) return;

        if (index < 0) index = currentSongs.length - 1;
        if (index >= currentSongs.length) index = 0;

        currentIndex = index;

        audio.src = `http://127.0.0.1:5500/songs/${currentFolder}/${currentSongs[index]}`;
        audio.load();
        audio.play();

        playBtn.src = "logos/pause-stroke-rounded@2x.webp"

        document.querySelector(".songinfo").innerText =
            getCleanSongName(currentSongs[index]);

        console.log(audio.src);
    }



    function attachSongClickEvents() {
        document.querySelectorAll(".song-item").forEach((li) => {
            li.addEventListener("click", () => {
                playSong(Number(li.dataset.index));
            });
        });
    }

    document.querySelectorAll(".card").forEach(card => {
        card.addEventListener("click", () => {
            const folder = card.dataset.folder;
            loadSongsFromFolder(folder);
        });
    });

   





    const playBtn = document.getElementById("play");

    playBtn.addEventListener("click", () => {
        if (!audio.src) return; 

        if (audio.paused) {
            audio.play();
            playBtn.src = "logos/pause-stroke-rounded@2x.webp";
        } else {
            audio.pause();
            playBtn.src = "logos/play-stroke-rounded@2x.webp";
        }

    });



    const nextBtn = document.getElementById("next");
    const prevBtn = document.getElementById("previous");

    nextBtn.addEventListener("click", () => {
        playSong(currentIndex + 1);
    });

    prevBtn.addEventListener("click", () => {
        playSong(currentIndex - 1);
    });





    function formatTime(seconds) {
        if (isNaN(seconds)) return "00:00";

        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);

        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    audio.addEventListener("loadedmetadata", () => {
        document.querySelector(".songtime").innerHTML =
            `00:00 / ${formatTime(audio.duration)}`;
    });

    audio.addEventListener("timeupdate", () => {
        document.querySelector(".songtime").innerHTML =
            `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        document.querySelector(".circle").style.left = (audio.currentTime / audio.duration) * 100 + "%"
    });
    function getCleanSongName(filename) {
        return decodeURIComponent(filename)
            .replace(".mp3", "")
            .replace(/128\s*Kbps/gi, "")
            .replace(/_/g, "")
            .replace("1", "")
            .replace("()", "")
            .replace("(KoshalWorld.Com)", "")
            .replace("-(Mr-Jat.in)", "")
            .replace("- K.K.", "")
            .replace("PritamKK-", "")
            .replace("PritamKK-", "")
            .replace("(mp3.pm)", "")
            .replace("02", "")
            .replace("23", "")
            .replace("36", "")
            .replace("83", "")
            .replace("TaylorSwift-TaylorSwift-", "")
            .replace("The Dirty Picture", "")
            .replace("Male Vicky Donor", "")
            .replace("762421442", "")
            .replace("HoneySingh-", "")
            .replace("RemixDjYashFtHardySandhu", "")
            .replace("Jeevan Saathi", "")
            .replace("OneDirection-", "")
            .replace("Sachet Tandon", "")
            .replace(" (Tum Mile) ", "")
            .replace(" - ", "")
            .replace(" (Jannat 2) ", "")
            .replace("(Bhool Bhulaiyaa)", "")
            .replace("FromJannat2", "")
            .replace("(Jannat)", "")
            .replace("Prince", "")
            .replace("Making Memories", "")
            .replace("(Aashiqui 2)", "")
            .replace("Aashiqui 2", "")
            .replace("AurTheharJa", "")
            .replace("Shivaay", "")
            .replace("Dystinct", "")
            .replace("Raabta", "")
            .replace("Crook", "")
            .replace("Chain Mere", "")
            .replace("Naa", "")

            .trim();
    }

    document.querySelector(".seekbar").addEventListener("click", e => {
        let percent = e.offsetX / e.target.getBoundingClientRect().width * 100
        document.querySelector(".circle").style.left = (percent + "%");
        audio.currentTime = (audio.duration) * percent / 100
    })

    document.querySelector(".hamburger").addEventListener("click", () => {
        document.querySelector(".left").style.left = "0"
    })

    document.querySelector(".close").addEventListener("click", () => {
        document.querySelector(".left").style.left = "-100%"
    })

   
}
main();


