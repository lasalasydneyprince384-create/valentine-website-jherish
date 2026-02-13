// ===============================
// CONFIG
// ===============================
const config = {
  valentineName: "Jherish Banana",

  questions: [
    {
      text: "Do you like me?",
      yes: "Yes 💕",
      no: "No 🙈"
    },
    {
      text: "How much do you love me?",
      yes: "This much 💫",
      no: "Next 💖"
    },
    {
      text: "Will you be my Valentine...?",
      yes: "Yes! 💘",
      no: "No 💔"
    }
  ],

  // ✅ Music URL
  musicUrl: "https://res.cloudinary.com/detlizxu3/video/upload/v1770987993/Ben_Ben_-_Make_It_With_You__mp3.pm_uqufps.mp3",

  finalLetter: `
They say love comes in unexpected ways,
and now I know how true that is.
I didn’t fall in love at first sight—
I hate to admit it, but it’s honest.
If it were that easy,
I’d have loved many before you.

I am the kind of person
who does things for a reason.
I know myself better than anyone else.
I think ahead.
I understand consequences.
I call myself a smart person—
and yet, this is the funny part:
I crossed lines I could have drawn,
set boundaries that could’ve pushed you away.
But I didn’t.
Somehow, you got through me,
and I still don’t know how.

So I spoke my feelings,
because I didn’t want to drown
in thoughts repeating themselves.
I let my heart speak before fear could silence it:

“I only wanted to let my heart speak,
before the feeling fades
or grows too loud.”

I expected rejection.
I truly did.
I told you I wasn’t there to take,
to claim,
or to ask for anything.
Even if a part of me hoped—
here I am, still standing.

Falling harder every day feels ironic,
because I wanted to ask you out,
to take you on a date.
But maybe not yet—
maybe when the time is right.
I don’t want to rush
like everyone else seems to do.
For now, I’m grateful
just to be by your side.

You once told me
to be certain of my feelings.
I am certain.
I will wait.
I dislike promises—
they’re too easy to break.
So instead of promises,
I offer my actions.

The world is full of uncertainty,
and nothing is guaranteed.
But one thing feels sure to me:
if I must face uncertainty,
I want to face it with you.
`
};

// ===============================
// LOGIC
// ===============================
let step = 0;

const title = document.getElementById("title");
const question = document.getElementById("question");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const letter = document.getElementById("letter");
const music = document.getElementById("music");

title.textContent = `Hey ${config.valentineName} 💖`;
question.textContent = config.questions[0].text;
yesBtn.textContent = config.questions[0].yes;
noBtn.textContent = config.questions[0].no;

yesBtn.onclick = () => next(true);
noBtn.onclick = () => next(false);

function next(isYes) {
  step++;

  if (step === 1) {
    music.src = config.musicUrl;
    music.volume = 0.5;
    music.play().catch(() => {});
  }

  if (step < config.questions.length) {
    question.textContent = config.questions[step].text;
    yesBtn.textContent = config.questions[step].yes;
    noBtn.textContent = config.questions[step].no;
  } else {
    document.getElementById("question-box").classList.add("hidden");
    letter.classList.remove("hidden");
    letter.textContent = config.finalLetter;
  }
}

// ===============================
// FLOATING EMOJIS
// ===============================
const emojis = ['✨','🌟','💫','🌸','🌷','🌺'];

setInterval(() => {
  const span = document.createElement("span");
  span.className = "floating";
  span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  span.style.left = Math.random() * 100 + "vw";
  span.style.fontSize = Math.random() * 24 + 16 + "px";
  document.body.appendChild(span);

  setTimeout(() => span.remove(), 18000);
}, 500);