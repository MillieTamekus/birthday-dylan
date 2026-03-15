// Floating hearts, cakes, lips, cherry blossoms
const floatingItems = ['💖','🎂','💋','🌸'];

function createFloating() {
  const elem = document.createElement('div');
  elem.innerHTML = floatingItems[Math.floor(Math.random() * floatingItems.length)];
  elem.style.position = 'absolute';
  elem.style.fontSize = Math.random() * 30 + 20 + 'px';
  elem.style.left = Math.random() * window.innerWidth + 'px';
  elem.style.top = '-50px';
  elem.style.opacity = Math.random();
  elem.style.animation = `fall ${5 + Math.random()*5}s linear forwards`;
  document.getElementById('floating').appendChild(elem);
  setTimeout(() => elem.remove(), 10000);
}

setInterval(createFloating, 300);

// Keyframes for falling animation
const style = document.createElement('style');
style.innerHTML = `
@keyframes fall {
  to {
    transform: translateY(${window.innerHeight + 50}px);
    opacity: 0;
  }
}`;
document.head.appendChild(style);

// Show scenes
function showScene(num) {
  document.querySelectorAll('.scene').forEach(s => s.style.display='none');
  document.getElementById('scene'+num).style.display='block';
}

// Full heartfelt message
const messageText = `Yayyyyyyyyy!!!!!🥺🥺Happy Birthday my love. 🎂You won't believe how long I have have waited to send you this lol😅 kept editing it day by day and here we are 🥺But thats another story time for another day ....😂

I waited until exactly 11:59 just so I could be the first person to wish you a happy birthday. I’ve been so excited to send this message aioooo osem tru birthday blomi na me over excited wellpppp😂😭 🥺

I love you so much and you truly mean the world to me. I wish I could give you a real birthday kiss right now, but since you’re so far away (lo narapla planet)😭, I’m sending you the biggest virtual hugs and kisses instead. 🥺🫂💋💋

Please always remember how loved and appreciated you are for the man that you are here🥺. I am so proud of you. I’m proud to have such a handsome, hardworking young man in my little rabis life. And the truth is, I genuinely want to spend the rest of my life with you.😞

I miss you so much too. Today I’m especially thankful for the woman who gave birth to you and raised you so well 🥺because you truly are a gentleman. And babyyyy please don’t believe what I said last time when I said you weren’t one 😭😭😭😭Aio welppp I was just upset. You really are an amazing man my Dylan.

I hope today treats you the same beautiful way you sa  treatim  me.�❤️ I’m so happy and grateful that I get to witness you turning another year older. 28!!!! Oufff… 😭🥺that’s a longggg wayyyy bby.. Thank God for bringing you this far in life. Before sending this message, I even said a prayer asking God to continue protecting you, guiding you, and walking with you through everything ahead bby. I pray that you are blessed with many, many more birthdays to come.

I’m really excited today, and I love you more than words can say.😭🥺I may not be a perfect girlfriend but istg I love you wholeheartedly❤️🥺

Xoxo,
your rabis girlfriend,
Millie ❤️

P.S. I might disappear for today baby😭😂. Sometimes I feel like I can be a bit of a problem ino bit aio bikpla 😞and I don’t want to ruin your nice special day. Just know that I love you heaps. I will be thinking of you the whole dayyyyy🥺....`;

// Reveal message slowly
function revealMessage() {
  const msgDiv = document.getElementById('message');
  msgDiv.innerHTML = '';
  let i=0;
  const interval = setInterval(()=>{
    msgDiv.innerHTML += messageText.charAt(i);
    i++;
    if(i>=messageText.length) clearInterval(interval);
  },50);
}
