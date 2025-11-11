const quote = document.querySelector("#quote");
const author = document.querySelector("#author");
const newBtn = document.querySelector(".new_btn");
const tweetBtn = document.querySelector(".tweet_btn");

const url = "https://dummyjson.com/quotes/random";

async function getQuote(url) {
    const reponse = await fetch(url);
    let data = await reponse.json();
    console.log(data);
    quote.innerHTML = data.quote;
    author.innerHTML = data.author;
}

function tweet() {
    window.open("https://twitter.com/intent/tweet?text=" + quote.innerHTML, "Tweet", "width=600", "height=300");
}

newBtn.addEventListener("click", () => {
    getQuote(url);
})

tweetBtn.addEventListener("click", () => {
    tweet();
})
