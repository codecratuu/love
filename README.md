# Love

![A petal heart turns into a tree, a museum door opens, a gold picture is scratched, a letter and a bouquet arrive](preview.gif)

A small love website you can make your own and send to someone. They tap a petal heart, watch a tree grow, open a tiny museum, scratch a gold picture, read your notes, tick their gifts, get a bouquet, and answer one last question.

[Watch the reel on Instagram](https://www.instagram.com/reel/DhnjBcdA2M7/)

It works on phones and computers. Everything is drawn by the code.

## Make it yours

1. On this page press **Code**, then **Download ZIP**, and unzip it.
2. Open `words.js` in any text editor. Change the notes, the gifts and the last question. Bangla works too.
3. To use your own pictures, put them in the same folder and add their names under `photos`.
4. Double-click `index.html` to see it.

## Send it

1. Go to [Netlify Drop](https://app.netlify.com/drop) and drag the whole folder onto the page.
2. It gives you a link. Open it on your own phone first, then send it.

Anyone who has the link can read your words and see your pictures, so do not put anything secret in it.

## Make the video

The `video` folder films the laptop version you saw in the reel. You need [Python](https://www.python.org/downloads/), [ffmpeg](https://ffmpeg.org/download.html) and Google Chrome.

```
pip install playwright numpy pillow
cd video
python film.py part silent.mp4 0 2280
python sounds.py ../music.mp3 0 sound.wav
ffmpeg -i silent.mp4 -i sound.wav -c:v copy -c:a aac -shortest love.mp4
```

The words in the video are inside `video/love.js` and `video/film.html`. The easier way: open your own page and record your screen.

## How it is made

1. `petals()` moves 760 petals. Each one knows its place in the heart, the frame and the tree, and glides between them.
2. `tree()` grows branches that split again and again, and stops where the heart shape ends.
3. `pic()` lays gold over the picture and rubs it away where a finger moves.
4. `hoop()` sews one short stitch after another. `notes()` shows your cards. `bouquet()` opens the roses.
5. `ask()` opens the ring box and waits for the answer.
6. `index.html` keeps the time and stops at every step until there is a tap.

The music box tune in `music.mp3` was made with code too, so you can use it freely with the page.

More reels: [@codecratu on Instagram](https://www.instagram.com/codecratu/)

© 2026 codecratu. Free to use for your own gift. Please do not sell or repost it.
