const timelineData = [

    {
        date: "1970s",
        headline: "The Arcade Era Begins",
        image: "image1.jpg",
        text: "Arcade gaming became popular during the 1970s and introduced millions of people to video games for the first time."
    },

    {
        date: "1980s - 1990s",
        headline: "Home Consoles Become Popular",
        image: "image2.jpg",
        text: "Gaming consoles and controllers became common in homes around the world and changed entertainment forever."
    },

    {
        date: "2000s",
        headline: "The Rise of PC Gaming",
        image: "image3.jpg",
        text: "Powerful gaming PCs and online multiplayer experiences transformed gaming into a global online activity."
    },

    {
        date: "Modern Day",
        headline: "Virtual Reality and Esports",
        image: "image4.jpg",
        text: "Modern gaming now includes virtual reality technology, esports tournaments, and highly realistic graphics."
    }

];

const slider = document.getElementById("timelineSlider");

const date = document.getElementById("date");
const headline = document.getElementById("headline");
const image = document.getElementById("sceneImage");
const text = document.getElementById("sceneText");

function updateScene(index) {

    date.textContent = timelineData[index].date;
    headline.textContent = timelineData[index].headline;
    image.src = timelineData[index].image;
    text.textContent = timelineData[index].text;

}

updateScene(0);

slider.addEventListener("input", function () {

    updateScene(slider.value);

});
