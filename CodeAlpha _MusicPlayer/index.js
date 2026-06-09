const songs = [
    {
        title: "Believer",
        artist: "Imagine Dragons",
        spotify: "https://open.spotify.com/track/0pqnGHJpmpxLKifKRmU6WP"
    },
    {
        title: "Perfect",
        artist: "Ed Sheeran",
        spotify: "https://open.spotify.com/track/0tgVpDi06FyKpA1z0VMD4v"
    },
    {
        title: "Shape of You",
        artist: "Ed Sheeran",
        spotify: "https://open.spotify.com/track/7qiZfU4dY1lWllzX7mPBI3"
    },
    {
        title: "Blinding Lights",
        artist: "The Weeknd",
        spotify: "https://open.spotify.com/track/0VjIjW4GlUZAMYd2vXMi3b"
    },
    {
        title: "Levitating",
        artist: "Dua Lipa",
        spotify: "https://open.spotify.com/track/463CkQjx2Zk1yXoBuierM9"
    },
    {
        title: "Stay",
        artist: "The Kid LAROI",
        spotify: "https://open.spotify.com/track/5HCyWlXZPP0y6Gqq8TgA20"
    },
    {
        title: "Closer",
        artist: "The Chainsmokers",
        spotify: "https://open.spotify.com/track/7BKLCZ1jbUBVqRi2FVlTVw"
    },
    {
        title: "Someone You Loved",
        artist: "Lewis Capaldi",
        spotify: "https://open.spotify.com/track/7qEHsqek33rTcFNT9PFqLf"
    },
    {
        title: "Bad Guy",
        artist: "Billie Eilish",
        spotify: "https://open.spotify.com/track/2Fxmhks0bxGSBdJ92vM42m"
    },
    {
        title: "Senorita",
        artist: "Shawn Mendes",
        spotify: "https://open.spotify.com/track/6v3KW9xbzN5yKLt9YKDYA2"
    }
];

let index = 0;

const title = document.getElementById("title");
const artist = document.getElementById("artist");

function loadSong() {
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
}

function openSpotify() {
    window.open(songs[index].spotify, "_blank");
}

function nextSong() {
    index = (index + 1) % songs.length;
    loadSong();
}

function prevSong() {
    index = (index - 1 + songs.length) % songs.length;
    loadSong();
}

loadSong();