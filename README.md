# Anime Video Maker — Turn Text and Illustrations into Anime Videos with Sound

[Try Anime Video Maker](https://animevideomaker.ai/) · [Watch sample clips](https://animevideomaker.ai/#ideas) · [See plans and credits](https://animevideomaker.ai/pricing)

An orange tabby is asleep in an old shoebox by the front door. Somewhere down the hall, a set of keys jingles. One ear swivels toward the sound. A moment later, the cat lifts its head and looks up at the doorknob.

Five seconds in, the door is still closed, and you already know someone the cat loves is home.

[Anime Video Maker](https://animevideomaker.ai/) is an online AI video generator for creating short anime scenes with sound. Start with a written description or use your own illustration as the first frame. Choose an art style, decide how the camera should move, and describe what your character hears. You can play the result in your browser, download a favorite take, or bring the scene back into the editor to try another version.

A shot like the one above might be the opening of a short film, a teaser for the next chapter of a webcomic, or a way to introduce an original character. Here’s how to build it, starting with either a blank page or a finished drawing.

## Start with a scene

### If you have an idea, choose Text to video

**Text to video** gives you a place to work out what a scene looks and sounds like before you draw it. Pick the moment you most want the audience to see. For the cat in the shoebox, that moment is the split second between hearing the keys and recognizing them.

Try this prompt in the editor.

> Warm evening light fills the entryway of a small apartment. An orange tabby sleeps curled up in a worn shoebox beside the front door. Keys jingle softly in the hallway outside. One ear turns toward the sound. After a brief pause, the cat raises its head and looks at the doorknob. The door stays closed throughout the shot.

The last sentence does a surprising amount of work. As soon as the door opens, viewers will look for the person coming through it. Keeping that person just out of sight gives the cat the whole scene.

For a first take, try **Cinematic**, **Still camera**, **5 seconds**, and **480p**. Watch once with the sound on. Did you hear the keys before the cat moved? Then mute the clip and watch again. Can you spot the ear turning? Those two checks give you something specific to adjust on the next take.

### If you have a drawing, choose Image to video

Maybe you’ve already drawn this cat dozens of times. You know exactly where the stripes meet above its eyes, and you’ve put tiny tooth marks along the edge of the box. Choose **Image to video** and upload that illustration as your first frame.

The drawing already establishes the room, the lighting, and the character’s appearance. Use the prompt to describe what happens next.

> Keys jingle softly outside the door. The ear closest to the door turns first. The cat pauses, then slowly lifts its head. Its paws stay tucked under its chest inside the box.

Pause the video as the cat raises its head and drag the **Compare** slider across the frame. Look at the shape of the eyes and the stripes on the forehead. If the face changes too much during the turn, try a smaller gesture. Opening one eye and lifting an ear might tell the whole story.

You can also try this workflow with the [Star Cat demo](https://animevideomaker.ai/#prompt-tips). Three clips begin with the same drawing of a kitten by the sea. A train bell, a seagull’s cry, and a burst of fireworks each give the kitten a different reason to move. Watch the fireworks version closely and notice when the light reaches the kitten’s face and when you hear the boom.

## Choose what the audience sees first

Anime Video Maker offers **12 art styles** and **6 camera movements**. To get a feel for the camera controls, keep your prompt and art style the same for a few takes. Change only the camera movement and see where your eye goes.

| What you want viewers to notice | Camera setting | How to frame the shot |
| --- | --- | --- |
| The instant the cat recognizes the sound | Still camera | Hold the frame steady so the twitch of an ear catches the eye. |
| The cat’s sleepy expression | Slow push in | Start with the whole box in view and move closer as the cat opens its eyes. |
| The empty apartment around the cat | Pull back | Start close to the cat, then reveal a pair of slippers by the door and a dark window beyond. |

For a more energetic scene, try **Tracking**. The [Midnight run example](https://animevideomaker.ai/#ideas) follows a motorcycle through a turn on a wet street. Play it at half speed and watch the spray coming off the rear tire. If you’re looking for a place to cut to the next shot, try the instant the water reaches the top of its arc.

Art direction changes the mood, too. **Watercolor** is a good place to start for soft evening light spilling across the floor. With **Pixel art**, the same apartment could feel like a room in a retro adventure game. For a quick look at both styles, put on headphones and [watch the two rain scenes](https://animevideomaker.ai/#anime-styles). Listen for the difference between rain hitting an umbrella and rain drumming on a tin roof.

## Put the clip to work

### Give an illustration a quiet surprise

In your video editor, hold the original drawing on screen for a second before cutting to the generated clip. Give viewers time to settle into the still image. The first flick of the cat’s ear can feel like a little discovery, especially if the rest of the frame stays quiet.

### Frame a vertical short

For YouTube Shorts, Instagram Reels, or TikTok, choose **9:16** in Text to video. Keep the cat’s face near the center and leave space for captions. In Image to video, the uploaded picture determines the aspect ratio. Crop your illustration before uploading, and check that both the cat and the doorknob are still visible. The audience needs to see where the cat is looking.

**For developers**

If the cat sits off-center, a vertical crop can cut it out of the shot. Use [anime-video-maker on npm](https://www.npmjs.com/package/anime-video-maker) to plan a 9:16 crop around the cat’s face and check the first frame’s size and format before upload.

```sh
npm install anime-video-maker
```

See the [JavaScript and Canvas examples](./packages/anime-video-maker/README.md) for a working crop calculation.

### Cut a teaser for a story

Download the clip and cut to your title just as the cat looks up. Then try another take with one change to the prompt. Replace the familiar jingle of keys with three slow knocks. The same closed door now leaves the audience with a different question. Who’s on the other side?

Anime Video Maker generates sound for the scene. If you have your own soundtrack or want to time a cut to a particular beat, add the track in your video editor after downloading the clip.

## Revisit a take in My clips

Sometimes the first take has the best expression, but the second has the framing you want. Open **My clips** to replay the earlier video and review its saved prompt, style, camera movement, duration, and resolution. Select **Use prompt** to bring the scene back into the editor. You can then change the framing while keeping the wording that produced your favorite expression.

Each new generation costs credits. Check the amount shown in the editor before you submit. Uploaded first frames expire after 30 days, and reusing an image keeps its original expiration date. If you plan to return to a character for future episodes, keep a local copy of the artwork and download the takes you want to keep.

## Make your first anime video

You can browse examples, edit prompts, and explore styles without signing in. To generate a video, sign in with Google or create an account and verify your email address.

New accounts may receive **5 welcome credits**, enough for one five-second clip at 480p. Welcome credits are subject to a daily limit and expire after seven days. Check your balance in the studio or [view current plans and credit packs](https://animevideomaker.ai/pricing).

Ready to try a scene of your own? Start with one question.

**What sound would make your character look up?**

Open [Anime Video Maker](https://animevideomaker.ai/), write down that sound and the gesture that follows it, choose a camera movement, and click **Generate video**.
