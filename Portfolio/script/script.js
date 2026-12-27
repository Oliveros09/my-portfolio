
// fullscreen clicked image with reset zoom

let zoomLevel = 1;

function openMedia(element) {
    const viewer = document.getElementById("mediaViewer");
    const content = document.getElementById("viewerContent");

    content.innerHTML = "";
    zoomLevel = 1;

    const clone = element.cloneNode(true);

    clone.removeAttribute("onclick");
    clone.controls = true;

    content.appendChild(clone);
    viewer.style.display = "flex";

    if (clone.tagName === "VIDEO") {
        clone.play();
    }
}

function zoomIn(event) {
    event.stopPropagation();

    zoomLevel += 0.2;
    applyZoom();
}


function zoomOut(event) {
    event.stopPropagation();

    zoomLevel = Math.max(0.4, zoomLevel - 0.2);
    applyZoom();
}


function resetZoom(event) {
    event.stopPropagation();

    zoomLevel = 1;
    applyZoom();
}


function applyZoom() {
    const image = document.querySelector("#viewerContent img");

    if (image) {
        image.style.transform = `scale(${zoomLevel})`;
    }
}


function closeMedia(event) {
    if (event && event.target.closest(".zoom-controls")) return;

    document.getElementById("mediaViewer").style.display = "none";
    document.getElementById("viewerContent").innerHTML = "";

    zoomLevel = 1;
}

// menu toggle button


const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const menuOverlay = document.getElementById("menu-overlay");

console.log(menuToggle);
console.log(navLinks);
console.log(menuOverlay);

if (menuToggle && navLinks && menuOverlay) {

    function toggleMenu() {

        menuToggle.classList.toggle("active");
        navLinks.classList.toggle("active");
        menuOverlay.classList.toggle("active");

        const isOpen = menuToggle.classList.contains("active");

        menuToggle.setAttribute("aria-expanded", isOpen);
    }

    function closeMenu() {

        menuToggle.classList.remove("active");
        navLinks.classList.remove("active");
        menuOverlay.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
    }

    menuToggle.addEventListener("click", toggleMenu);

    menuOverlay.addEventListener("click", closeMenu);

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

}


// video play button


// YouTube video player

const playOverlay = document.getElementById("playOverlay");

const prevBtn = document.getElementById("prevVideo");
const nextBtn = document.getElementById("nextVideo");

const videoTitle = document.getElementById("videoTitle");
const videoCount = document.getElementById("videoCount");

const videoPlayer = document.getElementById("videosksk");

if (
    videoPlayer &&
    playOverlay &&
    prevBtn &&
    nextBtn &&
    videoTitle &&
    videoCount
) {

    const videos = [
        {
            id: "Aykbab44pXE",
            title: "Pasithea Videos"
        },
        {
            id: "H0gY9o2qDNI",
            title: "Nature's Clinic"
        }
    ];

    let currentVideo = 0;
    let player;
    let hideControlsTimer;

    // Create YouTube player
    window.onYouTubeIframeAPIReady = function () {

        player = new YT.Player("videosksk", {

            videoId: videos[0].id,

            playerVars: {
                autoplay: 0,
                controls: 0,
                rel: 0,
                playsinline: 1,
                enablejsapi: 1,
                origin: window.location.origin
},

            events: {
                onReady: function () {
                    updateVideoInfo();
                },

                onStateChange: function (event) {
                    handleVideoState(event);
                }
            }

        });

    };

    function updateVideoInfo() {

        videoTitle.textContent = videos[currentVideo].title;

        videoCount.textContent =
            `${currentVideo + 1} / ${videos.length}`;

    }

    function loadVideo(index, autoplay = false) {

        currentVideo = index;

        clearTimeout(hideControlsTimer);

        if (!player) return;

        if (autoplay) {

            player.loadVideoById(videos[currentVideo].id);

        } else {

            player.cueVideoById(videos[currentVideo].id);

        }

        updateVideoInfo();

        playOverlay.innerHTML = "▶";
        playOverlay.classList.remove("hidden");

    }

    // Play and pause button
    playOverlay.addEventListener("click", () => {

        if (!player) return;

        const state = player.getPlayerState();

        if (state === YT.PlayerState.PLAYING) {

            player.pauseVideo();

        } else {

            player.playVideo();

        }

    });

    // Video state controls
    function handleVideoState(event) {

        clearTimeout(hideControlsTimer);

        if (event.data === YT.PlayerState.PLAYING) {

            playOverlay.innerHTML = "⏸";

            hideControlsTimer = setTimeout(() => {

                playOverlay.classList.add("hidden");

            }, 2000);

        }

        else if (event.data === YT.PlayerState.PAUSED) {

            playOverlay.innerHTML = "▶";
            playOverlay.classList.remove("hidden");

        }

        else if (event.data === YT.PlayerState.ENDED) {

            playOverlay.innerHTML = "▶";
            playOverlay.classList.remove("hidden");

            if (currentVideo < videos.length - 1) {

                loadVideo(currentVideo + 1, true);

            } else {

                loadVideo(0, false);

            }

        }

    }

    // Show controls when moving mouse
    videoPlayer.addEventListener("mousemove", () => {

        if (!player) return;

        playOverlay.classList.remove("hidden");

        clearTimeout(hideControlsTimer);

        if (player.getPlayerState() === YT.PlayerState.PLAYING) {

            hideControlsTimer = setTimeout(() => {

                playOverlay.classList.add("hidden");

            }, 2000);

        }

    });

    videoPlayer.addEventListener("mouseleave", () => {

        clearTimeout(hideControlsTimer);

        if (
            player &&
            player.getPlayerState() === YT.PlayerState.PLAYING
        ) {

            playOverlay.classList.add("hidden");

        }

    });

    // Next video
    nextBtn.addEventListener("click", () => {

        const nextIndex = (currentVideo + 1) % videos.length;

        loadVideo(nextIndex);

    });

    // Previous video
    prevBtn.addEventListener("click", () => {

        const prevIndex =
            (currentVideo - 1 + videos.length) % videos.length;

        loadVideo(prevIndex);

    });

}


