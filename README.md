# Love

![A petal heart turns into a tree, a museum door opens, a gold picture is scratched, a letter and a bouquet arrive](preview.gif)

A small love website you can make your own and send to someone. They tap a petal heart, watch a tree grow, open a tiny museum, scratch a gold picture, read your notes, tick their gifts, get a bouquet, and answer one last question.

[Watch the reel on Instagram](https://www.instagram.com/reel/DhnjBcdA2M7/)

It works on phones and computers. Everything is drawn by the code.

## Make it yours in 6 steps

You need only a free GitHub account and a browser. Nothing to install. On a phone, first turn on **Desktop site** in the browser menu (iPhone: **Request Desktop Website**).

1. **Copy it.** Press **Fork** at the top of this page, then **Create fork**. Now you have your own copy.
2. **Add your pictures.** Rename three pictures to `us1`, `us2` and `us3` (for example `us1.jpg`). In your copy press **Add file**, then **Upload files**, choose the pictures and press **Commit changes**. Fewer pictures are fine too.
3. **Change the words.** Open `words.js`, press the pencil, and change the words inside the quotes. Keep every quote and comma. Press **Commit changes** twice. Bangla works too.
4. **Turn it on.** Open **Settings**, then **Pages**. Under **Branch** choose `main` and press **Save**.
5. **Get your link.** Wait about two minutes and refresh that page. Your link is at the top: `https://yourname.github.io/love/`. Open it yourself first, then send it.
6. **Save the reel.** Add `reel.html` to the end of your link: `https://yourname.github.io/love/reel.html`. Press **Save video** and keep the page open for about a minute. The video goes to your downloads.

**Your copy is public.** Anyone can see the pictures and words in it, so use only what you are happy to show, and ask the other person first.

## If something does not work

- **You took the code before 1 January 2027:** it has no `reel.html`. In your fork press **Sync fork**, then **Update branch**. If it says there is a conflict, save your words somewhere, press **Discard commits**, and do steps 2 and 3 again. If you downloaded the ZIP, start again from step 1, it is easier now.
- **The page is blank or shows a message about `words.js`:** a quote or a comma is missing near the line it names. Put it back and commit again.
- **Your picture is not there:** check the name. It must be `us1`, not `Us1` or `us 1`. iPhone HEIC pictures do not work, save them as JPG first.
- **The link says 404:** wait two more minutes, then refresh. Check that **Pages** still says `main`.
- **Save video does not work:** use Chrome on a computer. Or press **Watch first** and record your screen.
- **You do not see a change:** wait two minutes after the commit, then refresh.

The `video` folder has the scripts that filmed the first reel. You do not need them.

## How it is made

1. `petals()` moves 760 petals. Each one knows its place in the heart, the frame and the tree, and glides between them.
2. `tree()` grows branches that split again and again, and stops where the heart shape ends.
3. `pic()` lays gold over the picture and rubs it away where a finger moves.
4. `hoop()` sews one short stitch after another. `notes()` shows your cards. `bouquet()` opens the roses.
5. `ask()` opens the ring box and waits for the answer.
6. `index.html` keeps the time and stops at every step until there is a tap.

The music box tune in `music.mp3` was made with code too, so you can use it freely with the page.

More reels: [@codecratu on Instagram](https://www.instagram.com/codecratu/)

© 2026-2027 codecratu. Free to use for your own gift. Please do not sell or repost it.
