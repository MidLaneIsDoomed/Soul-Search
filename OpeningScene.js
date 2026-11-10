/* Opening Scene */

const beginBtn = document.getElementById("begin-btn");
const startingRoom = document.getElementById("starting-room")
const openingScene = document.getElementById("opening-scene")

const johnsFriendIMG = document.getElementById("johns-friend-img")
const johnsFriend2IMG = document.getElementById("johns-friend2-img")

const staticSound = document.getElementById("static-sound");

const whiteFlash = document.getElementById("white-flash");

function startGame() {

    // fetch("openingScene.html")
    // .then(response => response.text())
    // .then(html => {
    //     openingScene.innerHTML = html;
    // });

    

    startingRoom.style.transition = "3s";
    startingRoom.style.opacity = "0";

    rooms[0].style.display = "block";

    


    staticSound.play();
    staticSound.volume = "0"

    let volume = 0;

    setTimeout(() => {

        const fadeIn2 = setInterval(() => {
            volume += 0.01;
            staticSound.volume = volume;
           

            if(volume >= 0.7) {
                clearInterval(fadeIn2);
            } 
        }, 50);

    }, 3000);

    console.log("started!");

    setTimeout(() => {
        startingRoom.style.display = "none";
        openingScene.style.display = "flex"

        rotateOpeningScene();

    },3000)

    setTimeout(() => {
        johnsFriendIMG.style.display = "block"

        johnsFriendsImgGlitches();
        
            setTimeout(() => {
                    johnsFriend2IMG.style.display = "block"
                    openingSceneChangeText()
            },1000)

            setTimeout(() => {
                noContainer.style.display = "flex"
                NOGlitchEffect()
            }, 7000)

    },3500)


    setTimeout(() => {

        whiteFlash.style.opacity = "1";
        whiteFlash.style.zIndex = "1001";

    }, 14000)

    setTimeout(() => {

        openingScene.style.display = "none";

        noContainer.style.display = "none"

        clearInterval(NOColorTimer);
        clearInterval(NoTimer);

        clearInterval(johnsFriendsImgGlitchesTimer);
        clearInterval(rotateInterval);

        staticSound.pause();

        setTimeout(() => {
            whiteFlash.style.opacity = "0";
            johnSpeakingBubble.style.display = "none";

            setTimeout(() => {

                showJohnsSpeakingBubble();
                johnText.innerText = "...";
                clearJohnSpeakingBubble();

                setTimeout(() => {

                    showJohnsSpeakingBubble();
                    johnText.innerText = "That dream again...";
                    clearJohnSpeakingBubble();

                    setTimeout(() => {

                        showJohnsSpeakingBubble()
                        johnText.innerText = "Where am I? why is it so dark?"
                        clearJohnSpeakingBubble()

                        setTimeout(() => {

                            showJohnsSpeakingBubble()
                            johnText.innerText = "Did I...   die?";
                            clearJohnSpeakingBubble()

                            setTimeout(() => {

                                johnsSoulIMG.style.display = "flex";

                                setTimeout(() => {

                                    showJohnsSpeakingBubble()
                                    johnText.innerText = "Is that   My soul?"
                                    clearJohnSpeakingBubble()

                                    setTimeout(() => {

                                        showDevilsSpeakingBubble()
                                        devilText.innerText = "Unlock the doors to save your soul"
                                        
                                        setTimeout(() => {

                                            devilSpeakingBubble.style.opacity = "0";
                                            
                                            setTimeout(() => {

                                                johnsSoulIMG.style.display = "none";

                                            }, 1690)

                                        }, 2500)

                                    }, 4000) /* Unlock the doors to save your soul -devil */    

                                }, 2000) /* is that   My soul? */

                            }, 4000) /* Soul shows */

                        }, 6500) /* "Did I...  die?" */

                    }, 4500) /* "Where am I why is it so dark?" */

                }, 3500) /* "That dream again..." */

            }, 2500) /* "..." */

        }, 1000)

    }, 15000)


    if(johnsSoulIMG.style.top === "40vh") {
        johnsSoulIMG.style.display = "none"
    }


    setTimeout(() => {

        setTimeout(() => {
            roomNumber.style.display = "block";
            roomNumber.innerHTML = "1";
        },2900) 

        setTimeout(() => {
            roomNumber.style.opacity = "1";
        },3000)

        setTimeout(() => {
            roomNumber.style.opacity = "0";
        },4500)

        setTimeout(() => {
            roomNumber.innerHTML = "";
        }, 6000);

        setTimeout(() => {
            roomNumber.style.display = "none";
        },6000)

        setTimeout(() => {
            rooms[0].style.opacity = "1";
        }, 5000);

    }, 45000)

}

/* Rotates and scales openingScene */
let rotateInterval;
let rotation = 0;
let scaling = 1;

function rotateOpeningScene() { 

    rotateInterval = setInterval(() =>{

        rotation += 0.05;
        scaling += 0.002

        openingScene.style.transform = `rotate(${rotation}deg)`;
        openingScene.style.scale = scaling;

        console.log(rotation)

    }, 20)

}



const openingSceneTextsContainer = document.getElementById("your-fault-container");
const openingSceneTexts = openingSceneTextsContainer.querySelectorAll("p")

function openingSceneChangeText() {

    openingSceneTexts.forEach(texts => {
        texts.style.color = "red"
        texts.innerText = ""
        texts.innerHTML = "YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT YOU DID IT"
    })

}


/* Glitch effect on NO */
const noContainer = document.getElementById("no-container")
const NOText = noContainer.querySelector("p");
let NoTimer;
let NOColorTimer;
let NOScaling = 1;

function NOGlitchEffect() {

    NOColorTimer =  setInterval(() => {

        NOText.style.opacity = Math.random() + 0.4;
        NOText.style.color = "red"; 

        NOScaling += 0.02;

        NOText.style.scale = NOScaling;

    }, 100)

    NoTimer = setInterval(() => {

        NOText.style.left = Math.random() + "vw";
        NOText.style.top = Math.random() - 50 + "vh";
        NOText.style.color = "white";

    }, 20)

}



/* Johns freind IMG's glitch effect */
let johnsFriendsImgGlitchesTimer;

function johnsFriendsImgGlitches() {

    johnsFriendsImgGlitchesTimer = setInterval(() => {

        johnsFriendIMG.style.opacity = Math.random() + 0.2;
        johnsFriend2IMG.style.opacity = Math.random() + 0.2;

        johnsFriendIMG.style.scale = Math.random() * 0.3 + 0.9;
        johnsFriend2IMG.style.scale = Math.random() * 0.3 + 0.9;

    }, 60)

}





