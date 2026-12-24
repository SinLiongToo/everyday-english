// 法文對照（Français）：朋友談話
// 格式見 fr-food.js。由 Claude 翻譯，未經法語母語者校對。
window.FRW = window.FRW || {};
window.FRP = window.FRP || {};
window.addFrench = window.addFrench || function (id, o) {
  const W = (window.FRW[id] = window.FRW[id] || {}), P = (window.FRP[id] = window.FRP[id] || {});
  const lines = (s) => (s || "").split("\n").map((l) => l.trim()).filter(Boolean).map((l) => l.split("|").map((x) => x.trim()));
  // French puts a space before ? ! : ; — make it non-breaking so the mark never wraps onto its own line.
  const nb = (s) => s.replace(/ ([?!:;»])/g, " $1").replace(/« /g, "« ");
  lines(o.words).forEach(([en, w, ex]) => { W[en] = [nb(w), nb(ex)]; });
  lines(o.phrases).forEach(([en, f]) => { P[en] = nb(f); });
};


// ---------- 基礎 Basic ----------
addFrench("friends", {
  words: `
friend | l'ami ; l'amie | C'est ma meilleure amie.
meet | rencontrer | Ravi de te rencontrer !
name | le prénom ; le nom | Comment tu t'appelles ?
free | libre | Tu es libre demain ?
call | appeler | Je t'appelle plus tard.
happy | content ; heureux | Je suis content de te voir.
hello | bonjour ; salut | Salut ! Moi, c'est Lisa.
goodbye | au revoir | Au revoir ! À demain.
thanks | merci | Merci pour ton aide !
sorry | désolé | Désolé, je suis en retard.
please | s'il te plaît ; s'il vous plaît | Asseyez-vous, s'il vous plaît.
welcome | bienvenue ; de rien | De rien !
nice | sympa ; gentil | Ton ami est vraiment sympa.
fine | bien | Ça va bien, merci.
same | même | Nous sommes dans la même classe.
talk | parler | On peut parler plus tard ?
chat | discuter ; papoter | Nous discutons en ligne tous les soirs.
laugh | rire | Il me fait toujours rire.
smile | le sourire | Elle a un beau sourire.
sad | triste | Pourquoi tu es triste ?
angry | fâché ; en colère | Tu es fâché contre moi ?
funny | drôle | Cette blague est trop drôle !
cool | cool ; génial | Ton nouveau téléphone est cool.
classmate | le camarade de classe | C'est ma camarade de classe.
message | le message | Je t'ai envoyé un message.
phone number | le numéro de téléphone | Je peux avoir ton numéro de téléphone ?
like | aimer bien | J'aime bien ton sac.
join | rejoindre | Je peux me joindre à vous ?
come | venir | Viens chez moi après l'école.
age | l'âge | Nous avons le même âge.
hometown | la ville natale | Ma ville natale, c'est Hualien.
joke | la blague | Raconte-moi une blague !
miss | manquer | Tu me manques !
bored | qui s'ennuie | Je m'ennuie. Sortons.
best friend | le meilleur ami ; la meilleure amie | Amy est ma meilleure amie.
yes | oui | Oui, avec plaisir !
no | non | Non, merci.
okay | d'accord ; OK | D'accord, à six heures.
maybe | peut-être | Peut-être la prochaine fois.
give | donner | Tu peux me donner ton numéro ?
take | prendre | Prends un biscuit !
bring | amener ; apporter | Amène tes amis !
borrow | emprunter | Je peux t'emprunter ton stylo ?
lend | prêter | Tu peux me prêter 100 dollars ?
surprised | surpris | Je suis tellement surpris de te voir !
scared | qui a peur | J'ai peur du noir.
good | bon ; bien | Bonjour !
bad | mauvais | J'ai passé une mauvaise journée.
great | génial ; super | C'est une super nouvelle !
wonderful | merveilleux | Nous avons passé un moment merveilleux.
card | la carte | Merci pour la carte d'anniversaire !
tell | raconter ; dire | Raconte-moi ta journée.
say | dire | Qu'est-ce que tu as dit ?
hear | entendre | Je ne t'entends pas.
see | voir | À demain !
look | regarder | Regarde ça !
hate | détester | Je déteste les jours de pluie.
hi | salut | Salut, Tom ! Ça va ?
bye | salut ; ciao | Salut ! Prends soin de toi !
take care | prendre soin de soi | Prends soin de toi.
tonight | ce soir | Tu es libre ce soir ?
later | plus tard | On se parle plus tard !
soon | bientôt | À bientôt !
friendship | l'amitié | Notre amitié compte beaucoup pour moi.
polite | poli | Elle est toujours polie.
rude | impoli ; grossier | Ne sois pas impoli.
shy | timide | Il est timide au début.
smart | intelligent | Elle est vraiment intelligente.
party | la fête | Viens à ma fête samedi !
game | le jeu | Faisons un jeu.
movie | le film | Tu veux voir un film ?
coffee | le café | Allons prendre un café.
lunch | le déjeuner | Tu veux déjeuner avec moi ?
together | ensemble | Nous rentrons toujours ensemble à pied.
kind | gentil | Elle est très gentille.
help | l'aide ; aider | Merci pour ton aide.
share | partager | Partageons ce gâteau.
gift | le cadeau | Ce cadeau est pour toi.
birthday | l'anniversaire | C'est quand ton anniversaire ?
photo | la photo | Envoie-moi la photo.
fun | amusant ; le plaisir | On s'est tellement amusés !
play | jouer | Tu peux jouer après l'école ?
visit | rendre visite | Je peux venir te voir ce week-end ?
wait | attendre | Attends-moi !
hug | le câlin ; serrer dans ses bras | Fais-moi un câlin !
high five | le check ; tope là | Tope là ! On a gagné !
wave | faire signe de la main | Elle m'a fait signe depuis le bus.
nickname | le surnom | C'est quoi ton surnom ?
neighbor | le voisin | Mon voisin est un bon ami.
team | l'équipe | Nous sommes dans la même équipe.
partner | le partenaire ; le binôme | Tu peux être mon binôme.
buddy | le pote | Salut, mon pote ! Ça va ?
pal | le copain | C'est un vieux copain d'école.
stranger | l'inconnu | Ne parle pas à un inconnu.
group | le groupe | Notre groupe se réunit tous les vendredis.
friendly | sympathique ; accueillant | Tout le monde ici est sympathique.
lonely | seul ; esseulé | Je me sens seul sans mes amis.
excited | impatient ; tout excité | J'ai tellement hâte de te voir !
worried | inquiet | Je m'inquiète pour toi.
tired | fatigué | Tu as l'air fatigué.
`,
  phrases: `
How are you doing? | Comment ça va ?
Long time no see! | Ça fait longtemps !
See you later! | À plus tard !
Hi! How are you? | Salut ! Ça va ?
I'm fine, thanks. And you? | Ça va bien, merci. Et toi ?
What's your name? | Comment tu t'appelles ?
Nice to meet you. | Enchanté.
Where are you from? | Tu viens d'où ?
I'm from Taiwan. | Je viens de Taïwan.
What do you do? | Qu'est-ce que tu fais dans la vie ?
I'm a student. | Je suis étudiant.
How old are you? | Tu as quel âge ?
Do you live near here? | Tu habites près d'ici ?
What's new? | Quoi de neuf ?
Not much. | Pas grand-chose.
What are you doing? | Qu'est-ce que tu fais ?
Are you free tonight? | Tu es libre ce soir ?
Let's hang out. | On se voit ?
Let's get coffee. | Allons prendre un café.
Do you want to come with me? | Tu veux venir avec moi ?
Sure! | Bien sûr !
Sounds good. | Ça marche.
See you later. | À plus.
See you tomorrow. | À demain.
Take care. | Prends soin de toi.
Bye! | Salut !
Thank you so much. | Merci beaucoup.
You're welcome. | De rien.
No problem. | Pas de problème.
I'm sorry. | Je suis désolé.
That's okay. | Ce n'est pas grave.
Excuse me. | Excuse-moi.
What's your phone number? | C'est quoi ton numéro de téléphone ?
Can I have your LINE ID? | Je peux avoir ton identifiant LINE ?
Text me. | Envoie-moi un texto.
I'll call you. | Je t'appelle.
You're my best friend. | Tu es mon meilleur ami.
I like you. | Je t'aime bien.
You're so funny! | Tu es trop drôle !
That's so cool! | C'est trop cool !
Really? | C'est vrai ?
Me too. | Moi aussi.
Me neither. | Moi non plus.
I agree. | Je suis d'accord.
I don't think so. | Je ne crois pas.
Good idea! | Bonne idée !
Happy birthday! | Joyeux anniversaire !
This is for you. | C'est pour toi.
I have a present for you. | J'ai un cadeau pour toi.
Congratulations! | Félicitations !
Good luck! | Bonne chance !
You can do it! | Tu vas y arriver !
Don't worry. | Ne t'inquiète pas.
Are you okay? | Ça va ?
What's wrong? | Qu'est-ce qui ne va pas ?
I'm sad. | Je suis triste.
I'm happy. | Je suis content.
I'm tired. | Je suis fatigué.
I'm busy today. | Je suis occupé aujourd'hui.
Wait for me! | Attends-moi !
Hurry up! | Dépêche-toi !
I'm here. | Je suis là.
Where are you? | Tu es où ?
I'm on my way. | J'arrive.
Sorry I'm late. | Désolé d'être en retard.
Let's meet at the station. | Retrouvons-nous à la gare.
What time? | À quelle heure ?
At six o'clock. | À six heures.
Let's take a selfie. | Faisons un selfie.
Send me the photo. | Envoie-moi la photo.
I miss you. | Tu me manques.
Come and visit me. | Viens me voir.
Can I come over? | Je peux passer ?
Come on in. | Entre.
Do you like it? | Ça te plaît ?
I love it! | J'adore !
That's great news! | C'est une super nouvelle !
That's too bad. | C'est dommage.
Have a good weekend. | Bon week-end.
How was your weekend? | Ton week-end s'est bien passé ?
It was fun. | C'était sympa.
What did you do? | Qu'est-ce que tu as fait ?
I stayed home. | Je suis resté à la maison.
Let's play together. | Jouons ensemble.
Can I join you? | Je peux me joindre à vous ?
This is my friend, Amy. | Voici mon amie Amy.
Do you know him? | Tu le connais ?
We met at school. | On s'est rencontrés à l'école.
We're good friends. | Nous sommes de bons amis.
You look great! | Tu as l'air en pleine forme !
I like your bag. | J'aime bien ton sac.
Thanks for coming. | Merci d'être venu.
Thanks for your help. | Merci pour ton aide.
Let me help you. | Laisse-moi t'aider.
Lunch is on me. | C'est moi qui t'invite à déjeuner.
Next time, it's my treat. | La prochaine fois, c'est moi qui invite.
Have fun! | Amuse-toi bien !
Talk to you soon. | On se reparle bientôt.
What's your favorite food? | C'est quoi ton plat préféré ?
Do you have any pets? | Tu as des animaux ?
That's not what I meant. | Ce n'est pas ce que je voulais dire.
Can we talk about this calmly? | On peut en parler calmement ?
I need you to listen to me. | J'ai besoin que tu m'écoutes.
I don't feel comfortable with that. | Ça me met mal à l'aise.
That's a personal matter. | C'est une affaire personnelle.
I'd rather not talk about it. | Je préfère ne pas en parler.
I need some space right now. | J'ai besoin d'un peu d'espace en ce moment.
I value our friendship. | Notre amitié compte beaucoup pour moi.
`,
});

// ---------- 中級 Intermediate ----------
addFrench("friends", {
  words: `
catch up | se raconter les dernières nouvelles | Allons prendre un café pour nous raconter les nouvelles.
hang out | traîner ensemble ; se voir | Nous traînons souvent au parc.
invite | inviter | J'aimerais t'inviter à ma fête.
text | envoyer un texto | Envoie-moi un texto quand tu rentres.
plans | les projets ; le programme | Tu as des projets ce week-end ?
cancel | annuler | Désolé, je dois annuler ce soir.
get together | se retrouver | Retrouvons-nous ce week-end.
chill | se détendre ; glander | Restons tranquilles à la maison ce soir.
gossip | les potins ; potiner | Je n'aime pas dire des potins sur mes amis.
rumor | la rumeur | Ne crois pas cette rumeur.
secret | le secret | Tu sais garder un secret ?
trust | faire confiance | Je te fais entièrement confiance.
loyal | loyal ; fidèle | C'est un ami fidèle.
honest | honnête ; franc | Merci d'avoir été franc avec moi.
jealous | jaloux | Tu es jaloux d'elle ?
awkward | gênant | Il y a eu un silence gênant.
embarrassed | gêné ; mal à l'aise | J'avais tellement honte !
compliment | le compliment | Merci pour le compliment !
apologize | s'excuser | Je voudrais m'excuser pour hier.
forgive | pardonner | Pardonne-moi, s'il te plaît.
favor | le service | Tu peux me rendre un service ?
advice | le conseil | J'ai besoin de tes conseils.
support | soutenir | Mes amis me soutiennent toujours.
disagree | ne pas être d'accord | Ce n'est pas grave de ne pas être d'accord.
make up | se réconcilier | Vous vous êtes réconciliés ?
group chat | la discussion de groupe | Je le mettrai dans la discussion de groupe.
selfie | le selfie | Faisons un selfie !
acquaintance | la connaissance | C'est plus une connaissance qu'un ami.
close friend | l'ami proche | C'est l'une de mes amies proches.
show up | se pointer ; venir | Il n'est pas venu hier soir.
flake | poser un lapin | Ne me pose pas encore un lapin !
introduce | présenter | Laisse-moi te présenter mon ami Tom.
mutual friend | l'ami commun | Nous nous sommes rencontrés par un ami commun.
grab a bite | manger un morceau | Tu veux manger un morceau après le travail ?
drop by | passer | N'hésite pas à passer quand tu veux.
run into | tomber sur | J'espère tomber de nouveau sur elle.
keep in touch | garder le contact | Restons en contact !
lose touch | perdre de vue | Ne perds pas de vue tes vieux amis.
reply | la réponse ; répondre | Désolé de répondre si tard.
seen | vu | Elle m'a encore laissé en « vu ».
emoji | l'émoji | Il ne répond qu'avec des émojis.
sticker | l'autocollant ; le sticker | Les stickers LINE sont trop mignons.
voice message | le message vocal | Je t'envoie un message vocal.
profile picture | la photo de profil | Jolie nouvelle photo de profil !
surprise party | la fête surprise | Nous préparons une fête surprise pour Jenny.
potluck | le repas partagé | Apporte un plat au repas partagé.
split | partager | Partageons le prix du taxi.
treat | inviter ; régaler | Ce soir, c'est moi qui invite.
owe | devoir | Je te dois une fière chandelle !
promise | promettre | Je te promets de ne le dire à personne.
personality | la personnalité | Elle a une super personnalité.
outgoing | sociable ; extraverti | Il est sociable et se fait facilement des amis.
easygoing | facile à vivre | Mon colocataire est très facile à vivre.
reliable | fiable | Sam est la personne la plus fiable que je connaisse.
mean | méchant | Ne sois pas méchant avec elle.
annoying | énervant ; agaçant | Ses blagues sont agaçantes.
argument | la dispute | Nous nous sommes disputés à propos de politique.
misunderstanding | le malentendu | Ce n'était qu'un malentendu.
peer | le pair | Les ados se soucient de ce que pensent leurs pairs.
crush | le béguin | J'ai le béguin pour quelqu'un dans ma classe.
date | le rendez-vous (amoureux) | Ils sont sortis ensemble hier soir.
break up | rompre | Ils ont décidé de rompre.
blind date | le rendez-vous arrangé | Mon ami m'a organisé un rendez-vous arrangé.
stay over | dormir chez quelqu'un | Je peux dormir chez toi ?
pajama party | la soirée pyjama | Nous avons fait une soirée pyjama vendredi.
comfort | réconforter | J'ai essayé de la réconforter après l'examen.
hit it off | s'entendre tout de suite | Nous nous sommes tout de suite entendus.
in common | en commun | Nous avons beaucoup de points communs.
chat app | l'application de messagerie | Nous parlons tous les jours sur une application de messagerie.
unfollow | ne plus suivre ; se désabonner | Elle s'est désabonnée de mon compte après notre dispute.
block | bloquer | J'ai dû le bloquer sur les réseaux sociaux.
mute | mettre en sourdine | J'ai mis le groupe en sourdine parce qu'il était trop bruyant.
read receipt | l'accusé de lecture | J'ai désactivé les accusés de lecture.
last-minute | de dernière minute | Désolé pour le changement de dernière minute.
rain check | partie remise | On peut remettre le dîner à plus tard ?
BFF | le meilleur ami pour la vie | C'est ma meilleure amie depuis la maternelle.
roommate | le colocataire ; le coloc | Mon coloc vient du Japon.
housemate | le colocataire | Ma colocataire fait un curry incroyable.
reunion | les retrouvailles ; la réunion d'anciens élèves | Notre réunion d'anciens élèves est le mois prochain.
farewell party | la fête d'adieu ; le pot de départ | Nous lui avons organisé une fête d'adieu.
welcome party | la fête de bienvenue | Nous avons fait une fête de bienvenue pour le nouvel élève.
karaoke night | la soirée karaoké | Tu viens à la soirée karaoké ?
game night | la soirée jeux | Nous faisons une soirée jeux tous les vendredis.
brunch | le brunch | Retrouvons-nous pour un brunch dimanche.
happy hour | l'happy hour | L'happy hour commence à cinq heures.
toast | le toast | Portons un toast à notre amitié.
cheers | santé ; tchin-tchin | Santé, tout le monde !
sense of humor | le sens de l'humour | Il a un grand sens de l'humour.
kindness | la gentillesse | Je n'oublierai jamais ta gentillesse.
generous | généreux | Elle est toujours généreuse de son temps.
stingy | radin | Ne sois pas si radin !
bossy | autoritaire | Elle peut être un peu autoritaire.
moody | lunatique | Il est d'humeur changeante toute la semaine.
considerate | attentionné | C'était attentionné de ta part d'appeler.
thoughtful | délicat ; prévenant | Quel cadeau délicat !
talkative | bavard | Mon ami est très bavard.
quiet | discret ; calme | Il est discret mais très drôle.
sincere | sincère | Merci pour tes conseils sincères.
bestie | la meilleure copine ; le meilleur pote | Je vais faire du shopping avec ma meilleure copine.
get along | bien s'entendre | Nous nous entendons vraiment bien.
a friend in need is a friend indeed | c'est dans le besoin qu'on reconnaît ses vrais amis | C'est dans le besoin qu'on reconnaît ses vrais amis.
birds of a feather flock together | qui se ressemble s'assemble | Qui se ressemble s'assemble.
best friends forever | meilleurs amis pour la vie | Nous sommes meilleurs amis pour la vie.
have your back | être là pour quelqu'un ; couvrir quelqu'un | Ne t'inquiète pas, je suis là pour toi.
two peas in a pod | comme deux gouttes d'eau ; inséparables | Ils se ressemblent comme deux gouttes d'eau.
lend an ear | prêter une oreille attentive | Tu peux m'écouter une minute ?
just kidding | je plaisante | Je plaisante ! Ne te fâche pas.
when pigs fly | quand les poules auront des dents | Mike qui paie le dîner ? Oui, quand les poules auront des dents !
pull my leg | faire marcher quelqu'un | Tu essaies de me faire marcher ?
peace out | salut, ciao | Bon, je dois y aller. Ciao !
spot on | pile dans le mille ; tout à fait juste | Tu as mis pile dans le mille. C'est exactement ce qui s'est passé.
get stood up | se faire poser un lapin | C'est horrible de se faire poser un lapin à un premier rendez-vous.
stand someone up | poser un lapin à quelqu'un | C'est impoli de poser un lapin à quelqu'un.
bail on | lâcher quelqu'un ; se défiler | Ne nous lâche pas !
`,
  phrases: `
What have you been up to? | Qu'est-ce que tu deviens ?
I'll take a rain check. | Ce sera pour une autre fois.
Just kidding! | Je plaisante !
What have you been up to lately? | Qu'est-ce que tu fais de beau ces temps-ci ?
I've been swamped with work. | Je suis débordé de travail.
We should catch up sometime. | On devrait se voir un de ces jours.
Let's grab a drink after work. | Allons boire un verre après le travail.
How about this Friday? | Et ce vendredi ?
I'm afraid I already have plans. | J'ai bien peur d'avoir déjà quelque chose de prévu.
Can I take a rain check? | On peut remettre ça à plus tard ?
Something came up, so I have to cancel. | J'ai un imprévu, je dois annuler.
Sorry for the short notice. | Désolé de te prévenir si tard.
No worries. Another time. | Pas de souci. Une autre fois.
I'm running about ten minutes late. | J'ai environ dix minutes de retard.
Save me a seat. | Garde-moi une place.
It's been ages since we last met. | Ça fait une éternité qu'on ne s'est pas vus.
You haven't changed a bit. | Tu n'as pas changé du tout.
How's your family doing? | Comment va ta famille ?
Are you still working at the same place? | Tu travailles toujours au même endroit ?
I heard you got a new job. Congratulations! | J'ai appris que tu avais un nouveau travail. Félicitations !
I'm so happy for you. | Je suis tellement content pour toi.
You deserve it. | Tu le mérites.
I'm sorry to hear that. | Je suis désolé d'apprendre ça.
That must be really hard. | Ça doit être vraiment dur.
Let me know if there's anything I can do. | Dis-moi si je peux faire quelque chose.
I'm here if you need to talk. | Je suis là si tu as besoin de parler.
Do you want to talk about it? | Tu veux en parler ?
I didn't mean to upset you. | Je ne voulais pas te faire de peine.
I think there's been a misunderstanding. | Je crois qu'il y a eu un malentendu.
Let's not argue about it. | Ne nous disputons pas pour ça.
I owe you one. | Je te revaudrai ça.
You saved my life! | Tu m'as sauvé la vie !
Don't mention it. | Il n'y a pas de quoi.
What are friends for? | C'est à ça que servent les amis.
I couldn't have done it without you. | Je n'aurais pas pu y arriver sans toi.
Can you keep a secret? | Tu sais garder un secret ?
My lips are sealed. | Motus et bouche cousue.
Don't tell anyone, okay? | Ne le dis à personne, d'accord ?
You won't believe what happened. | Tu ne vas pas croire ce qui s'est passé.
Guess who I ran into yesterday? | Devine sur qui je suis tombé hier ?
No way! | Pas possible !
Are you serious? | Tu es sérieux ?
You're kidding me! | Tu plaisantes !
I'm just joking. | Je rigole.
That's hilarious. | C'est hilarant.
I couldn't stop laughing. | Je n'arrêtais pas de rire.
That's a good point. | C'est vrai, bien vu.
I see what you mean. | Je vois ce que tu veux dire.
I'm not so sure about that. | Je n'en suis pas si sûr.
To be honest, I'm not a fan. | Pour être honnête, je n'accroche pas.
It's up to you. | C'est toi qui vois.
I don't mind either way. | Ça m'est égal.
Whatever works for you. | Comme ça t'arrange.
Let me think about it. | Laisse-moi y réfléchir.
Speaking of which, did you hear about Tom? | À propos, tu as entendu parler de Tom ?
Anyway, enough about me. How are you? | Bref, assez parlé de moi. Et toi, comment ça va ?
I've got to go, but let's talk soon. | Je dois y aller, mais on se reparle bientôt.
It was great seeing you. | C'était super de te voir.
Say hi to your sister for me. | Dis bonjour à ta sœur de ma part.
Keep in touch. | Restons en contact.
Let me know when you're back in town. | Fais-moi signe quand tu reviens en ville.
We should do this more often. | On devrait faire ça plus souvent.
I made a new friend at the gym. | Je me suis fait un nouvel ami à la salle de sport.
We hit it off right away. | Le courant est passé tout de suite.
We have a lot in common. | Nous avons beaucoup de points communs.
We've known each other since elementary school. | Nous nous connaissons depuis l'école primaire.
We lost touch after high school. | Nous nous sommes perdus de vue après le lycée.
We reconnected on social media. | Nous nous sommes retrouvés sur les réseaux sociaux.
She's more of an acquaintance than a friend. | C'est plus une connaissance qu'une amie.
He's a friend of a friend. | C'est un ami d'ami.
I'm throwing a party on Saturday. You should come. | J'organise une fête samedi. Tu devrais venir.
Feel free to bring a friend. | N'hésite pas à amener un ami.
Should I bring anything? | J'apporte quelque chose ?
Just bring yourself. | Viens juste toi-même.
Thanks for having me. | Merci de m'avoir reçu.
I had a blast. | Je me suis éclaté.
Let's split the bill. | Partageons l'addition.
I'll get the next one. | La prochaine, c'est pour moi.
Can I borrow some money? I'll pay you back tomorrow. | Tu peux me prêter un peu d'argent ? Je te rembourse demain.
Could you do me a favor? | Tu pourrais me rendre un service ?
Sure, what do you need? | Bien sûr, de quoi tu as besoin ?
I'm not really in the mood. | Je ne suis pas trop d'humeur.
I'm feeling a bit down today. | J'ai un peu le moral à zéro aujourd'hui.
Cheer up! | Courage !
Things will get better. | Ça va s'arranger.
Hang in there. | Tiens bon.
I've got your back. | Je suis là pour toi.
You're a true friend. | Tu es un vrai ami.
I'm lucky to have you. | J'ai de la chance de t'avoir.
Are you seeing anyone? | Tu vois quelqu'un en ce moment ?
We've been dating for a few months. | Nous sortons ensemble depuis quelques mois.
I think I have a crush on someone. | Je crois que j'ai le béguin pour quelqu'un.
They broke up last week. | Ils ont rompu la semaine dernière.
Do you want to come to my place for dinner? | Tu veux venir dîner chez moi ?
Let's do a video call this weekend. | Faisons un appel vidéo ce week-end.
I'll send you the link. | Je t'envoie le lien.
Did you see my message? | Tu as vu mon message ?
Sorry, I didn't see it. | Désolé, je ne l'ai pas vu.
Let's plan something fun. | Prévoyons quelque chose de sympa.
I'll introduce you to my friends. | Je te présenterai mes amis.
I appreciate your honesty. | J'apprécie ta franchise.
I didn't mean to hurt your feelings. | Je ne voulais pas te blesser.
Please don't jump to conclusions. | S'il te plaît, ne tire pas de conclusions hâtives.
I see where you're coming from. | Je comprends ton point de vue.
We don't have to agree on everything. | On n'est pas obligés d'être d'accord sur tout.
Let's agree to disagree. | Restons-en à nos désaccords.
I don't want this to come between us. | Je ne veux pas que ça se mette entre nous.
Let's not make a big deal out of it. | N'en faisons pas toute une histoire.
I hope we can work this out. | J'espère qu'on pourra arranger ça.
I think we need to be honest with each other. | Je crois qu'il faut qu'on soit honnêtes l'un envers l'autre.
I'd rather clear the air than let things get awkward. | Je préfère crever l'abcès plutôt que de laisser la situation devenir gênante.
I waited for an hour. I got stood up! | J'ai attendu une heure. On m'a posé un lapin !
He stood me up again. | Il m'a encore posé un lapin.
I can't believe he stood me up! | Je n'arrive pas à croire qu'il m'ait posé un lapin !
She stood her best friend up. | Elle a posé un lapin à sa meilleure amie.
She bailed on me at the last minute. | Elle m'a lâché à la dernière minute.
He flaked on me again! | Il m'a encore fait faux bond !
I hate it when people flake on plans. | Je déteste quand les gens annulent au dernier moment.
We were supposed to meet, but she ghosted me. | On devait se voir, mais elle m'a ghosté.
`,
});

// ---------- 高級 Advanced ----------
addFrench("friends", {
  words: `
small talk | les banalités ; le bavardage | Je ne suis pas doué pour les banalités.
drift apart | s'éloigner | Beaucoup d'amis s'éloignent après les études.
confide in | se confier à | Je peux toujours me confier à elle.
reconnect | renouer le contact | Les réseaux sociaux m'ont aidé à renouer avec d'anciens camarades.
tactful | plein de tact | Essaie d'avoir du tact quand tu fais des remarques.
banter | les plaisanteries ; la taquinerie | Leurs plaisanteries amicales ont fait rire tout le monde.
rapport | la bonne entente | Nous avons vite établi une bonne entente.
camaraderie | la camaraderie | La camaraderie entre coéquipiers était forte.
companionship | la compagnie | Les personnes âgées ont souvent besoin de compagnie.
kindred spirit | l'âme sœur ; l'esprit apparenté | J'ai tout de suite su que c'était une âme sœur.
frenemy | l'ami-ennemi | C'est plus une amie-ennemie qu'une amie.
falling-out | la brouille | Ils se sont brouillés pour une histoire d'argent.
ghost | ghoster ; disparaître sans prévenir | Il m'a ghostée après notre deuxième rendez-vous.
boundaries | les limites | Les amitiés saines ont besoin de limites claires.
vulnerable | vulnérable | C'est difficile de se montrer vulnérable avec de nouveaux amis.
empathy | l'empathie | Elle écoute avec une vraie empathie.
sarcastic | sarcastique | C'était sarcastique, cette remarque ?
witty | spirituel ; plein d'esprit | Il est plein d'esprit et a toujours la réplique facile.
genuine | sincère ; authentique | Sa gentillesse est sincère.
superficial | superficiel | Les amitiés en ligne peuvent sembler superficielles.
toxic | toxique | Il est temps de mettre fin à cette amitié toxique.
reciprocate | rendre la pareille | L'amitié fonctionne quand chacun rend la pareille.
solidarity | la solidarité | Nous avons fait preuve de solidarité envers notre ami.
peer pressure | la pression des pairs | Les ados cèdent souvent à la pression des pairs.
inside joke | la blague d'initiés | C'est une blague d'initiés. Il fallait être là.
heart-to-heart | la conversation à cœur ouvert | Nous avons eu une longue conversation à cœur ouvert hier soir.
socialize | voir du monde ; socialiser | Je vois peu de monde pendant les examens.
introvert | l'introverti | En tant qu'introverti, j'ai besoin d'être seul pour recharger mes batteries.
extrovert | l'extraverti | Les extravertis puisent leur énergie dans la compagnie des autres.
mingle | se mêler aux autres | Allons nous mêler aux gens et faire des rencontres.
icebreaker | le brise-glace | Nous avons commencé par un brise-glace amusant.
bond | créer des liens | Voyager ensemble nous a aidés à créer des liens.
confidant | le confident ; la confidente | C'est ma confidente depuis le lycée.
platonic | platonique | Leur relation est purement platonique.
fair-weather friend | l'ami des beaux jours | Un ami des beaux jours disparaît quand les choses se gâtent.
ride or die | l'ami à la vie à la mort | C'est mon amie à la vie à la mort.
wingman | le complice (de drague) | Tu peux être mon complice ce soir ?
third wheel | la cinquième roue du carrosse ; tenir la chandelle | J'avais l'impression de tenir la chandelle pendant leur rendez-vous.
FOMO | la peur de rater quelque chose (FOMO) | La peur de rater quelque chose me fait accepter toutes les fêtes.
social battery | la batterie sociale | Ma batterie sociale est à plat.
people-pleaser | celui qui veut plaire à tout le monde | Je veux plaire à tout le monde, je n'arrive pas à dire non.
passive-aggressive | passif-agressif | Ses remarques passives-agressives m'ont blessé.
gaslight | manipuler ; faire douter de soi | Il a essayé de me manipuler pour que je doute de moi.
manipulative | manipulateur | Un ami manipulateur déforme tes paroles.
envious | envieux | J'envie un peu sa réussite.
resentment | la rancœur | La rancœur non exprimée peut briser une amitié.
grudge | la rancune | Il lui en veut encore.
olive branch | le rameau d'olivier | Elle a tendu un rameau d'olivier après la dispute.
bury the hatchet | enterrer la hache de guerre | Il est temps d'enterrer la hache de guerre.
clear the air | crever l'abcès ; dissiper les malentendus | Il faut qu'on parle pour crever l'abcès.
mutual respect | le respect mutuel | L'amitié repose sur le respect mutuel.
emotional support | le soutien émotionnel | Les bons amis apportent un soutien émotionnel.
active listening | l'écoute active | L'écoute active donne aux gens le sentiment d'être entendus.
open up | s'ouvrir | Il lui a fallu des mois pour s'ouvrir.
put up with | supporter | Je ne supporte plus ses mensonges.
look up to | admirer | Je l'admire vraiment.
see eye to eye | être d'accord | Nous ne sommes pas toujours d'accord.
on the same wavelength | sur la même longueur d'onde | Nous sommes toujours sur la même longueur d'onde.
loner | le solitaire | C'est un peu un solitaire.
social circle | le cercle d'amis | Mon cercle d'amis s'est réduit après mon déménagement.
clique | la bande ; le clan | Les clans au lycée peuvent être cruels.
affinity | l'affinité | J'ai ressenti une affinité immédiate avec elle.
long-distance friendship | l'amitié à distance | Les appels vidéo font vivre notre amitié à distance.
loyalty | la loyauté | La loyauté compte plus que la popularité.
betray | trahir | Je n'aurais jamais cru qu'il me trahirait.
trustworthy | digne de confiance | C'est la personne la plus digne de confiance que je connaisse.
social isolation | l'isolement social | L'isolement social est mauvais pour la santé.
loneliness | la solitude | La solitude touche les gens de tous âges.
belonging | l'appartenance | Les amis nous donnent un sentiment d'appartenance.
reciprocity | la réciprocité | L'amitié dépend de la réciprocité.
vulnerability | la vulnérabilité | Montrer sa vulnérabilité crée la confiance.
self-disclosure | la confidence ; l'ouverture de soi | Se confier approfondit les relations.
people skills | le sens du relationnel | Elle a un excellent sens du relationnel.
charisma | le charisme | Son charisme attire les gens.
social anxiety | l'anxiété sociale | L'anxiété sociale rend les fêtes stressantes pour lui.
rejection | le rejet | La peur du rejet empêche beaucoup de gens de faire le premier pas.
exclusion | l'exclusion | Être exclue du groupe l'a profondément blessée.
cyberbullying | le cyberharcèlement | Le cyberharcèlement peut être incessant.
catfish | le faux profil ; l'imposteur en ligne | Il a compris qu'il parlait à un faux profil.
parasocial relationship | la relation parasociale | Les fans peuvent nouer une relation parasociale avec des streamers.
situationship | la relation floue | Ils sont dans une relation floue, pas en couple.
breadcrumbing | le breadcrumbing ; entretenir l'intérêt sans s'engager | Le breadcrumbing entretient l'intérêt de quelqu'un sans s'engager.
love bombing | le love bombing | Le love bombing est une tactique de manipulation courante.
red flag | le signal d'alarme | La jalousie dès le début est un signal d'alarme.
green flag | le bon signe | Respecter tes limites, c'est un bon signe.
emotional availability | la disponibilité émotionnelle | La disponibilité émotionnelle est essentielle dans les amitiés proches.
codependent | codépendant | Leur amitié était devenue codépendante.
enabler | le complice ; celui qui encourage | Ne sois pas complice de ses mauvaises habitudes.
backhanded compliment | le compliment à double tranchant | « Tu fais jeune pour ton âge », c'est un compliment à double tranchant.
white lie | le pieux mensonge | J'ai dit un pieux mensonge pour ménager ses sentiments.
diplomacy | la diplomatie | Il a fallu un peu de diplomatie pour régler la dispute.
discretion | la discrétion | J'ai entièrement confiance en sa discrétion.
benefit of the doubt | le bénéfice du doute | Accorde-lui le bénéfice du doute.
common ground | le terrain d'entente | Nous avons trouvé un terrain d'entente malgré nos différences.
shared values | les valeurs communes | Les amitiés durables reposent sur des valeurs communes.
networking event | l'événement de réseautage | Je l'ai rencontrée lors d'un événement de réseautage.
mentor | le mentor | Mon mentor est devenu un ami proche.
accountability partner | le partenaire de motivation | Mon partenaire de motivation me pousse à aller à la salle.
cheerleader | le premier supporter | Elle a toujours été ma première supportrice.
sounding board | la caisse de résonance ; l'oreille attentive | Il est une excellente oreille pour tester mes idées.
thick as thieves | comme larrons en foire | Ces deux-là s'entendent comme larrons en foire.
go back a long way | se connaître depuis longtemps | Nous nous connaissons depuis longtemps.
through thick and thin | contre vents et marées | Elle m'a soutenu contre vents et marées.
a shoulder to cry on | une épaule sur laquelle pleurer | Merci d'avoir été une épaule sur laquelle pleurer.
fall out | se brouiller | Ne vous brouillez pas pour de l'argent.
stab someone in the back | poignarder quelqu'un dans le dos | Un vrai ami ne poignarderait jamais quelqu'un dans le dos.
lie to my face | me mentir en face | Comment as-tu pu me mentir en face comme ça ?
bend over backwards | se mettre en quatre | Elle se mettrait en quatre pour m'aider.
give someone the cold shoulder | battre froid à quelqu'un | C'est impoli de battre froid à quelqu'un.
a friend of a friend | un ami d'ami | Je l'ai rencontré par un ami d'ami.
mend fences | recoller les morceaux | Il est temps de recoller les morceaux.
read me like a book | lire en moi comme dans un livre | Mon meilleur ami lit en moi comme dans un livre.
let the cat out of the bag | vendre la mèche | Qui a vendu la mèche ?
come clean | avouer ; dire la vérité | Je dois t'avouer quelque chose : c'est moi qui ai cassé ton casque.
old friends are the best friends | ce sont les vieux amis les meilleurs | Ce sont les vieux amis les meilleurs.
bros before hoes | les potes avant les meufs | Il a annulé son rendez-vous pour m'aider à déménager : « Les potes avant les meufs », il a dit.
`,
  phrases: `
I didn't mean to step on your toes. | Je ne voulais pas marcher sur tes plates-bandes.
Let's agree to disagree. | Restons-en à nos désaccords.
You can count on me. | Tu peux compter sur moi.
Making friends as an adult is surprisingly hard. | Se faire des amis à l'âge adulte est étonnamment difficile.
Friendships need time and effort to maintain. | Les amitiés demandent du temps et des efforts pour durer.
Some friendships naturally run their course. | Certaines amitiés s'éteignent naturellement.
It's okay to outgrow certain friendships. | Ce n'est pas grave de dépasser certaines amitiés.
We've drifted apart, but there's no bad blood. | Nous nous sommes éloignés, mais sans rancune.
I can pick up where I left off with my oldest friends. | Avec mes plus vieux amis, on reprend là où on s'était arrêtés.
True friends tell you what you need to hear, not what you want to hear. | Les vrais amis vous disent ce que vous avez besoin d'entendre, pas ce que vous voulez entendre.
I value honesty above all in a friendship. | Dans une amitié, je privilégie l'honnêteté avant tout.
Trust takes years to build and seconds to break. | La confiance met des années à se construire et quelques secondes à se briser.
I felt betrayed when she shared my secret. | Je me suis senti trahi quand elle a révélé mon secret.
It took a long time to rebuild our friendship. | Il a fallu longtemps pour reconstruire notre amitié.
Holding a grudge only hurts you in the end. | La rancune ne fait de mal qu'à soi-même au bout du compte.
I've learned to let go of friendships that drain me. | J'ai appris à lâcher les amitiés qui m'épuisent.
A toxic friend can do real damage to your self-esteem. | Un ami toxique peut vraiment abîmer l'estime de soi.
Reciprocity is the backbone of any friendship. | La réciprocité est la colonne vertébrale de toute amitié.
I always feel like I'm the one reaching out. | J'ai toujours l'impression que c'est moi qui fais le premier pas.
Quality matters far more than the number of friends you have. | La qualité compte bien plus que le nombre d'amis.
Online connections can't fully replace face-to-face contact. | Les liens en ligne ne remplacent pas complètement les rencontres en personne.
Loneliness has been described as an epidemic. | On a qualifié la solitude d'épidémie.
Social isolation is as harmful as smoking. | L'isolement social est aussi nocif que le tabac.
Strong social ties are linked to longer, healthier lives. | Des liens sociaux forts sont associés à une vie plus longue et en meilleure santé.
Men often find it harder to open up to friends. | Les hommes ont souvent plus de mal à se confier à leurs amis.
Vulnerability is what deepens a friendship. | C'est la vulnérabilité qui approfondit une amitié.
Small talk serves a social purpose, even if it feels trivial. | Les banalités ont une fonction sociale, même si elles semblent futiles.
I find large gatherings draining as an introvert. | En tant qu'introverti, je trouve les grands rassemblements épuisants.
I need time alone to recharge after socializing. | J'ai besoin d'être seul pour recharger mes batteries après avoir vu du monde.
Extroverts tend to get energy from being around people. | Les extravertis puisent leur énergie dans la compagnie des autres.
I'd rather have a deep conversation with one person than chat with ten. | Je préfère une conversation profonde avec une personne que bavarder avec dix.
She has a knack for putting people at ease. | Elle a le don de mettre les gens à l'aise.
He's the glue that holds our group together. | C'est lui le ciment de notre groupe.
Every friend group has its own inside jokes. | Chaque bande d'amis a ses blagues d'initiés.
I felt left out when they made plans without me. | Je me suis senti exclu quand ils ont fait des projets sans moi.
Group chats can create unspoken pressure to respond. | Les discussions de groupe créent une pression implicite à répondre.
Leaving someone on read can feel like a snub. | Laisser quelqu'un en « vu » peut passer pour un affront.
Tone is easily misread in text messages. | Le ton est facilement mal interprété dans les messages écrits.
It's better to have difficult conversations in person. | Il vaut mieux avoir les conversations difficiles en face à face.
I tried to give constructive feedback without sounding critical. | J'ai essayé de faire des remarques constructives sans paraître critique.
I bit my tongue to avoid an argument. | Je me suis mordu la langue pour éviter une dispute.
We agreed to disagree. | Nous avons convenu de ne pas être d'accord.
Politics is best avoided at the dinner table. | Mieux vaut éviter la politique à table.
Friends with different views can broaden your perspective. | Des amis aux opinions différentes peuvent élargir votre horizon.
It's hard to stay friends when your values diverge. | C'est difficile de rester amis quand les valeurs divergent.
Mixing money and friendship is risky. | Mélanger argent et amitié est risqué.
Never lend more than you can afford to lose. | Ne prêtez jamais plus que ce que vous pouvez vous permettre de perdre.
Going into business with friends can strain the relationship. | S'associer avec des amis peut mettre la relation à rude épreuve.
Workplace friendships can blur professional boundaries. | Les amitiés au travail peuvent brouiller les limites professionnelles.
Friendships often change after people have children. | Les amitiés changent souvent quand les gens ont des enfants.
Life stages shape who we spend our time with. | Les étapes de la vie déterminent avec qui nous passons notre temps.
Long-distance friendships take extra effort. | Les amitiés à distance demandent un effort supplémentaire.
We make a point of meeting up once a year. | Nous tenons à nous voir une fois par an.
Reunions bring back a flood of memories. | Les retrouvailles font remonter un flot de souvenirs.
Nostalgia can make old friendships seem better than they were. | La nostalgie peut embellir les anciennes amitiés.
Friendships formed in adversity tend to last. | Les amitiés nées dans l'adversité ont tendance à durer.
Shared experiences create lasting bonds. | Les expériences partagées créent des liens durables.
I met some of my closest friends while traveling. | J'ai rencontré certains de mes amis les plus proches en voyage.
Joining a club is a great way to meet like-minded people. | S'inscrire à un club est un excellent moyen de rencontrer des gens qui partagent vos goûts.
Volunteering connects you with people who share your values. | Le bénévolat vous met en contact avec des gens qui partagent vos valeurs.
Apps for making friends are becoming more popular. | Les applications pour se faire des amis gagnent en popularité.
It takes about fifty hours to go from acquaintance to friend. | Il faut environ cinquante heures pour passer de connaissance à ami.
Friendship is one of the most underrated sources of happiness. | L'amitié est l'une des sources de bonheur les plus sous-estimées.
Romantic relationships often get more attention than friendships. | Les relations amoureuses reçoivent souvent plus d'attention que les amitiés.
Good friends celebrate your successes without envy. | Les bons amis célèbrent vos réussites sans envie.
Jealousy can quietly poison a friendship. | La jalousie peut empoisonner une amitié en silence.
Social media makes it easy to compare ourselves to others. | Les réseaux sociaux facilitent la comparaison avec les autres.
Everyone's highlight reel looks better than your daily life. | Les meilleurs moments des autres paraissent toujours plus beaux que votre quotidien.
I've muted a few people for my own peace of mind. | J'ai mis quelques personnes en sourdine pour ma tranquillité d'esprit.
Ghosting is a cowardly way to end a relationship. | Le ghosting est une façon lâche de mettre fin à une relation.
I'd rather someone be upfront with me. | Je préfère qu'on soit franc avec moi.
I tend to people-please, which isn't always healthy. | J'ai tendance à vouloir plaire à tout le monde, ce qui n'est pas toujours sain.
Saying no is a skill worth learning. | Savoir dire non est une compétence qui vaut la peine d'être apprise.
Good boundaries make for better friendships. | De bonnes limites font de meilleures amitiés.
Active listening shows people you genuinely care. | L'écoute active montre aux gens qu'ils comptent vraiment pour vous.
Sometimes people just need to vent, not get advice. | Parfois, les gens ont juste besoin de vider leur sac, pas de conseils.
Offering unsolicited advice can come across as condescending. | Donner des conseils non sollicités peut paraître condescendant.
A heartfelt apology can repair a lot of damage. | Des excuses sincères peuvent réparer beaucoup de dégâts.
I owe her an apology for what I said. | Je lui dois des excuses pour ce que j'ai dit.
It takes courage to admit you were wrong. | Il faut du courage pour admettre qu'on a eu tort.
Forgiveness doesn't mean forgetting. | Pardonner ne veut pas dire oublier.
I gave him the benefit of the doubt. | Je lui ai accordé le bénéfice du doute.
First impressions can be misleading. | Les premières impressions peuvent être trompeuses.
I misjudged her at first, but she turned out to be great. | Je l'ai mal jugée au début, mais elle s'est révélée formidable.
We bonded over our shared love of old films. | Nous nous sommes rapprochés grâce à notre amour commun des vieux films.
Banter is how we show affection. | La taquinerie, c'est notre façon de montrer notre affection.
Teasing can cross the line if you're not careful. | La taquinerie peut dépasser les bornes si l'on n'y prend pas garde.
Read the room before you make a joke. | Sentez l'ambiance avant de faire une blague.
Humor is a great way to defuse tension. | L'humour est un excellent moyen de désamorcer les tensions.
Cultural differences can lead to awkward misunderstandings. | Les différences culturelles peuvent créer des malentendus gênants.
Directness is valued in some cultures and seen as rude in others. | La franchise est appréciée dans certaines cultures et jugée impolie dans d'autres.
I've had to learn the unwritten rules of socializing here. | J'ai dû apprendre les règles tacites de la vie sociale ici.
Making friends in a new country can be isolating at first. | Se faire des amis dans un nouveau pays peut être isolant au début.
Expat friendships form quickly but can be fleeting. | Les amitiés entre expatriés se nouent vite mais peuvent être éphémères.
Language barriers make it hard to connect on a deeper level. | La barrière de la langue empêche de créer des liens profonds.
Friends become our family when we're far from home. | Les amis deviennent notre famille quand nous sommes loin de chez nous.
A good friend is someone you can be silent with. | Un bon ami, c'est quelqu'un avec qui on peut se taire.
Friendship doesn't need constant contact to stay strong. | L'amitié n'a pas besoin de contacts constants pour rester forte.
Show up for people when it matters most. | Soyez là pour les gens quand ça compte le plus.
In the end, it's the people that make life meaningful. | Au bout du compte, ce sont les gens qui donnent du sens à la vie.
`,
});

// 安慰別人：別想太多、別在意
addFrench("friends", {
  words: `
it's not that deep | c'est pas si grave | Détends-toi, c'est pas si grave. Tout le monde s'en fiche.
don't sweat it | t'inquiète | T'inquiète. Je n'étais pas pressé.
`,
  phrases: `
I can't believe I spilled coffee during the meeting. | Je n'arrive pas à croire que j'ai renversé du café pendant la réunion.
Relax, it's not that deep. Nobody cares. | Détends-toi, c'est pas si grave. Tout le monde s'en fiche.
Sorry I replied so late! | Désolé d'avoir répondu si tard !
Don't sweat it. I wasn't in a rush. | T'inquiète. Je n'étais pas pressé.
`,
});

// 結束話題
addFrench("friends", {
  words: `
leave it at that | en rester là | On n'est pas d'accord, alors restons-en là.
`,
  phrases: `
Let's just leave it at that. | Restons-en là.
I'd rather not talk about it. Let's leave it at that. | Je préfère ne pas en parler. Restons-en là.
`,
});

// 俏皮口語
addFrench("friends", {
  words: `
buy your story | gober ton histoire | Je ne gobe pas ton histoire.
a zero | un zéro ; un bon à rien | Pour résoudre les problèmes, c'est un zéro.
kiss and tell | raconter ses histoires intimes | Je n'aime pas les gens qui racontent leurs histoires intimes.
punch line | la chute (d'une blague) | La chute de sa blague a fait rire tout le monde.
okey-dokey | d'acc ; ça marche | D'acc, j'arrive dans cinq minutes.
no-no | un interdit ; à ne pas faire | Jouer avec le feu, c'est vraiment à ne pas faire.
chit-chat | papoter ; le bavardage | On a passé l'après-midi à papoter autour d'un thé.
later, gator | à plus dans le bus | Bon, à plus tard. À plus dans le bus !
`,
  phrases: `
I don't buy your story. | Je ne gobe pas ton histoire.
You say you lost your wallet? Yeah, right. I don't buy your story. | Tu dis que tu as perdu ton portefeuille ? Mais oui, bien sûr. Je ne gobe pas ton histoire.
He is a zero when it comes to solving problems. | Pour résoudre les problèmes, c'est un zéro.
I don't like people who kiss and tell. | Je n'aime pas les gens qui racontent leurs histoires intimes.
The punch line of his joke made everyone laugh. | La chute de sa blague a fait rire tout le monde.
Okey-dokey, I'll be there in five minutes. | D'acc, j'arrive dans cinq minutes.
Playing with fire is a big no-no. | Jouer avec le feu, c'est vraiment à ne pas faire.
Eating during the meeting is a no-no here. | Ici, manger pendant les réunions, c'est interdit.
We spent the afternoon chit-chatting over tea. | On a passé l'après-midi à papoter autour d'un thé.
Alright, I'll catch you later. Later, gator! | Bon, à plus tard. À plus dans le bus !
`,
});

// 俏皮口語（進階）
addFrench("friends", {
  words: `
kiss of death | le coup fatal | Accepter ce poste a été le coup fatal pour sa carrière.
dog days | les jours caniculaires | Les jours caniculaires de l'été sont la période la plus chaude de l'année.
`,
  phrases: `
Accepting that job offer was the kiss of death for his career. | Accepter ce poste a été le coup fatal pour sa carrière.
The dog days of summer are the hottest time of the year. | Les jours caniculaires de l'été sont la période la plus chaude de l'année.
`,
});

// 沒有附帶條件
addFrench("friends", {
  words: `
no strings attached | sans contrepartie | Tu peux emprunter ma voiture ce week-end, sans contrepartie.
`,
  phrases: `
No strings attached. | Sans contrepartie.
He helped me move, no strings attached. | Il m'a aidé à déménager, sans rien demander en retour.
Is this really free, with no strings attached? | C'est vraiment gratuit, sans aucune condition ?
`,
});

// 一切順利
addFrench("friends", {
  words: `
hunky-dory | au poil ; impeccable | Ne t'inquiète pas pour moi, tout est au poil.
`,
  phrases: `
Everything's hunky-dory. | Tout est au poil.
Things aren't exactly hunky-dory at work right now. | Ce n'est pas vraiment la joie au travail en ce moment.
On the surface, everything looked hunky-dory. | En apparence, tout semblait parfait.
`,
});

// 聽起來耳熟
addFrench("friends", {
  words: `
ring a bell | dire quelque chose | Est-ce que le nom Kevin te dit quelque chose ?
`,
  phrases: `
Does that ring a bell? | Ça te dit quelque chose ?
That name rings a bell. | Ce nom me dit quelque chose.
Sorry, it doesn't ring a bell. | Désolé, ça ne me dit rien.
Her face rings a bell, but I can't remember where we met. | Son visage me dit quelque chose, mais je ne me souviens pas où on s'est rencontrés.
`,
});

// YOLO 人生只有一次
addFrench("friends", {
  words: `
YOLO | YOLO ; on ne vit qu'une fois | J'ai réservé un voyage au Japon à la dernière minute. On ne vit qu'une fois !
`,
  phrases: `
Just go for it. YOLO! | Fonce. On ne vit qu'une fois !
I quit my job to travel the world. YOLO. | J'ai quitté mon boulot pour faire le tour du monde. On ne vit qu'une fois.
YOLO isn't an excuse for bad decisions. | « On ne vit qu'une fois » n'est pas une excuse pour les mauvaises décisions.
`,
});

// 感情與交友用語
addFrench("friends", {
  words: `
leave someone on read | laisser quelqu'un en vu | C'est impoli de laisser quelqu'un en vu pendant des jours.
guilt-trip | culpabiliser | Ne me culpabilise pas pour que j'aille à la fête.
friend-zone | mettre dans la friend zone | J'ai peur qu'elle me mette dans la friend zone.
catch feelings | tomber amoureux ; s'attacher | On avait dit que ce serait juste pour s'amuser, mais j'ai commencé à m'attacher.
play it cool | jouer les indifférents | Il vient par ici. Fais comme si de rien n'était.
`,
  phrases: `
He ghosted me after our second date. | Il m'a ghosté après notre deuxième rendez-vous.
She left me on read all weekend. | Elle m'a laissé en vu tout le week-end.
Don't bail on me at the last minute. | Ne me lâche pas à la dernière minute.
I felt like a third wheel at their dinner. | Je me sentais de trop à leur dîner.
Stop trying to guilt-trip me into saying yes. | Arrête d'essayer de me culpabiliser pour que je dise oui.
She friend-zoned him. | Elle l'a mis dans la friend zone.
He stood me up last night. | Il m'a posé un lapin hier soir.
We met at a party and hit it off immediately. | On s'est rencontrés à une fête et le courant est passé tout de suite.
I've had a crush on him for years. | J'ai le béguin pour lui depuis des années.
I tried to play it cool when I saw him. | J'ai essayé de rester détendue quand je l'ai vu.
We used to be close, but we've drifted apart. | On était proches, mais on s'est éloignés.
They had a big argument, but they made up. | Ils se sont violemment disputés, mais ils se sont réconciliés.
I didn't expect to catch feelings for him. | Je ne m'attendais pas à tomber amoureuse de lui.
`,
});

// 超簡單／很難的說法
addFrench("friends", {
  words: `
easy peasy | fastoche | Ce puzzle, c'est fastoche.
child's play | un jeu d'enfant | Pour une cheffe comme elle, cette recette est un jeu d'enfant.
easy as pie | simple comme bonjour | Réparer l'imprimante, c'était simple comme bonjour.
cakewalk | une promenade de santé | Le premier tour était une promenade de santé.
nothing to it | rien de plus simple | Appuie juste sur ce bouton. Rien de plus simple.
in the bag | dans la poche | Détends-toi, l'affaire est dans la poche.
plain sailing | comme sur des roulettes | Une fois le permis obtenu, tout a marché comme sur des roulettes.
easy money | de l'argent facile | Vendre de vieux livres en ligne, c'est de l'argent facile.
second nature | une seconde nature | Après un mois, taper en anglais est devenu une seconde nature.
like clockwork | réglé comme une horloge | Ici, les trains sont réglés comme une horloge.
a cinch | du gâteau | Installer l'appli, c'est du gâteau.
too easy | pas de souci | Tu peux me prendre un café ? Pas de souci !
tough nut to crack | un vrai casse-tête | Ce problème de maths est un vrai casse-tête.
easier said than done | plus facile à dire qu'à faire | Arrêter le sucre, c'est plus facile à dire qu'à faire.
breeze through | passer haut la main | Elle va passer l'entretien haut la main.
ace it | cartonner | Tu as bien révisé. Tu vas cartonner !
nailed it | assurer | Tu as assuré ! Ce discours était parfait.
home and dry | tiré d'affaire | Encore un examen et on est tirés d'affaire.
a doddle | du gâteau | Le permis de conduire, c'était du gâteau.
`,
  phrases: `
Easy peasy, lemon squeezy! | Fastoche !
Don't worry, it's in the bag. | T'inquiète, c'est dans la poche.
Nailed it! | Réussi !
`,
});

// 日常口語回應
addFrench("friends", {
  words: `
deal breaker | rédhibitoire | Fumer, c'est rédhibitoire pour moi.
messing with you | faire marcher | Détends-toi, je te fais marcher.
sweat bullets | suer à grosses gouttes | Je sue toujours à grosses gouttes avant un entretien d'embauche.
home free | tiré d'affaire | Une fois ce rapport terminé, je suis tiré d'affaire.
I feel you | je te comprends | Je te comprends. Les lundis sont durs.
forget it | laisse tomber | Laisse tomber. Ce n'est pas important.
let go | lâcher prise | Il est temps de lâcher prise avec le passé.
my age | mon âge | Il a mon âge, donc on a beaucoup de points communs.
Are you game? | Partant ? | On va faire de la randonnée demain. Partant ?
what a pity | quel dommage | Quel dommage ! J'ai raté le bus.
do me a favor | rends-moi un service | Rends-moi un service et passe-moi le sel.
help yourself | sers-toi | Sers-toi, il y a des snacks.
fine by me | ça me va | Sept heures ? Ça me va.
in big trouble | dans de beaux draps | Si elle l'apprend, tu vas être dans de beaux draps.
how dare you | comment oses-tu | Comment oses-tu me parler comme ça ?
on to you | voir clair dans ton jeu | Arrête de mentir. Je vois clair dans ton jeu.
a close call | il était moins une | Cette voiture a failli nous renverser. Il était moins une !
`,
  phrases: `
This is a deal breaker. | C'est rédhibitoire.
I'm just messing with you. | Je te fais marcher, c'est tout.
He should be sweating bullets. | Il doit suer à grosses gouttes.
The project is finished. I'm home free now. | Le projet est terminé. Je suis enfin tiré d'affaire.
Say no more. I get it. | N'en dis pas plus. J'ai compris.
I feel you. I know how hard it is. | Je te comprends. Je sais à quel point c'est dur.
I didn't mean to upset you. No hard feelings, okay? | Je ne voulais pas te blesser. Sans rancune, d'accord ?
Forget it! I'm not going to help you this time. | N'y compte pas ! Cette fois, je ne vais pas t'aider.
Slow down! You're talking too fast. | Doucement ! Tu parles trop vite.
The movie was not bad. | Le film n'était pas mal.
Are you game? | Partant ?
That was a close call. | Il était moins une.
Stop trying to deceive me. I'm on to you. | Arrête d'essayer de me tromper. Je vois clair dans ton jeu.
What's it to you if I go out tonight? | Qu'est-ce que ça peut te faire si je sors ce soir ?
`,
});

// 空話；氣質
addFrench("friends", {
  words: `
hot air | du vent ; des paroles en l'air | Ses promesses, c'est du vent.
an air of | un air de | Il est entré avec un air assuré.
`,
  phrases: `
Don't listen to him. It's all hot air. | Ne l'écoute pas. Ce ne sont que des paroles en l'air.
She has an air of elegance. | Elle a un air élégant.
There's an air of mystery about him. | Il a un air mystérieux.
`,
});

// Everyday idioms: zone out, hit a snag, break the bank
addFrench("friends", {
  words: `
zone out | décrocher | J'ai tendance à décrocher pendant les longues réunions.
no peeking | on ne triche pas | Ferme les yeux, et on ne triche pas !
right under your nose | sous ton nez | Tes clés étaient juste sous ton nez.
hit a snag | rencontrer un obstacle | Nous avons rencontré un obstacle avec le visa.
get the picture | piger | J'ai pigé, pas besoin d'expliquer.
lose steam | s'essouffler | Beaucoup de projets s'essoufflent après le premier mois.
break the bank | se ruiner | Un bon dîner ne doit pas forcément vous ruiner.
`,
  phrases: `
I zoned out during the meeting. | J'ai décroché pendant la réunion.
Don't zone out while I'm talking to you. | Ne décroche pas pendant que je te parle.
No peeking! It's a surprise. | On ne regarde pas ! C'est une surprise.
The answer was right under my nose the whole time. | La réponse était sous mon nez depuis le début.
They were selling drugs right under the police's nose. | Ils vendaient de la drogue au nez et à la barbe de la police.
We've hit a snag, so the launch is delayed. | Nous avons rencontré un obstacle, le lancement est donc retardé.
Cut him some slack. It's his first day. | Sois indulgent avec lui. C'est son premier jour.
Do you get the picture now? | Tu as compris maintenant ?
Read the report first to get the full picture. | Lis d'abord le rapport pour avoir une vue d'ensemble.
I'm starting to lose steam after lunch. | Je commence à m'essouffler après le déjeuner.
The campaign is losing steam. | La campagne s'essouffle.
We got home safe and sound. | Nous sommes rentrés sains et saufs.
This phone won't break the bank. | Ce téléphone ne va pas vous ruiner.
We'll be there, rain or shine. | Nous serons là, qu'il pleuve ou qu'il vente.
`,
});

// Short everyday expressions: running on coffee, what gives, I gotta run
addFrench("friends", {
  words: `
running on coffee | carburer au café | J'ai à peine dormi cette nuit. Aujourd'hui, je carbure au café.
six seven | six seven (mème internet) | Pourquoi tout le monde n'arrête pas de dire six seven ?
on the dot | pile | Le train est arrivé à 9 h pile.
I gotta run | je dois filer | Il se fait tard. Je dois filer !
have a good one | bonne journée | Merci pour votre aide. Bonne journée !
what gives | qu'est-ce qui se passe | Tu es bizarre depuis ce matin. Qu'est-ce qui se passe ?
`,
  phrases: `
I'm running on coffee and four hours of sleep. | Je carbure au café et à quatre heures de sommeil.
Please keep me in the loop if anything changes. | Tiens-moi au courant s'il y a du changement.
Before we start, let's make sure we're on the same page. | Avant de commencer, assurons-nous d'être sur la même longueur d'onde.
I've been cleaning the house all afternoon. I'm beat! | J'ai fait le ménage tout l'après-midi. Je suis crevé !
Sorry I forgot to bring your book. | Désolé, j'ai oublié d'apporter ton livre.
Don't sweat it. You can bring it next time. | Ne t'en fais pas. Tu l'apporteras la prochaine fois.
The movie starts at 7:30, so let's be there right on the dot. | Le film commence à 19 h 30, alors soyons là pile à l'heure.
Don't worry about the test. It's a piece of cake. | Ne t'inquiète pas pour l'examen. C'est du gâteau.
My brother lives abroad, so I only see him once in a blue moon. | Mon frère vit à l'étranger, alors je ne le vois que tous les trente-six du mois.
Sorry, I gotta run. Talk later! | Désolé, je dois filer. On se parle plus tard !
You too, have a good one! | Toi aussi, bonne journée !
The store was supposed to open at nine. What gives? | Le magasin devait ouvrir à neuf heures. Qu'est-ce qui se passe ?
`,
});

// 順路: heading that way, on my way, out of my way
addFrench("friends", {
  words: `
heading that way | aller dans cette direction | Monte. Je vais dans cette direction de toute façon.
on my way | sur mon chemin | La poste est sur mon chemin pour aller au travail.
out of my way | pas sur mon chemin | Désolé, l'aéroport n'est pas vraiment sur mon chemin.
go out of your way | se donner du mal | Tu n'avais pas besoin de te donner autant de mal pour moi.
`,
  phrases: `
Can you drop me off near the station? | Tu peux me déposer près de la gare ?
Sure! I'm heading that way anyway. | Bien sûr ! Je vais dans cette direction de toute façon.
Is the supermarket far from here? | Le supermarché est loin d'ici ?
No, it's on my way home. | Non, c'est sur mon chemin pour rentrer.
Would it be too much trouble to take this to the office? | Est-ce que ça te dérangerait d'apporter ça au bureau ?
Not at all. It's not out of my way. | Pas du tout. Ce n'est pas un détour pour moi.
I can pick you up. It's on my way. | Je peux passer te prendre. C'est sur mon chemin.
Are you sure? I don't want you to go out of your way. | Tu es sûr ? Je ne veux pas que tu fasses un détour pour moi.
It's a bit out of my way, but I don't mind. | C'est un peu un détour, mais ça ne me dérange pas.
Thanks for going out of your way to help me. | Merci de t'être donné du mal pour m'aider.
Which way are you heading? | Tu vas dans quelle direction ?
`,
});

// 12 everyday expressions: thanks but no thanks, cold fish...
addFrench("friends", {
  words: `
thanks, but no thanks | merci, mais non merci | Il a proposé de m'aider, mais j'ai dit merci, mais non merci.
I second that | je suis d'accord | Une pizza ce soir ? Je suis d'accord !
go to the dogs | aller à vau-l'eau | Sans bons managers, l'entreprise pourrait aller à vau-l'eau.
let's do this | c'est parti | Tout le monde est prêt ? C'est parti !
home bird | le casanier | Mon frère est un casanier et sort rarement.
use your noodle | faire travailler ses méninges | Fais travailler tes méninges et relis la question.
long in the tooth | pas tout jeune | Ma voiture n'est plus toute jeune.
all for nothing | pour rien | On s'est entraînés pendant des mois, et tout ça pour rien.
cold fish | un pisse-froid | Son nouveau patron a l'air d'être un pisse-froid.
`,
  phrases: `
Do you fancy coming to the cinema with us tonight? | Ça te dirait de venir au cinéma avec nous ce soir ?
Thanks, but no thanks. I'm a little tired. | Merci, mais non merci. Je suis un peu fatigué.
I think we should take a break. | Je pense qu'on devrait faire une pause.
I second that! | Je suis tout à fait d'accord !
This neighborhood has really gone to the dogs. | Ce quartier est vraiment parti à vau-l'eau.
We've got a big project ahead of us. Let's do this! | On a un gros projet devant nous. C'est parti !
She's a real home bird. She prefers staying in. | C'est une vraie casanière. Elle préfère rester à la maison.
Come on, use your noodle! You can figure it out. | Allez, fais travailler tes méninges ! Tu peux trouver.
This computer is getting a bit long in the tooth. | Cet ordinateur commence à dater un peu.
She's your double! | C'est ton sosie !
She's the spitting image of her mother. | C'est le portrait craché de sa mère.
My dad will go bananas if he finds out. | Mon père va péter les plombs s'il l'apprend.
Stop dilly-dallying! We're going to be late. | Arrête de traîner ! On va être en retard.
I worked so hard, but it was all for nothing. | J'ai travaillé si dur, mais tout ça pour rien.
He's a real cold fish. He never shows any emotion. | C'est un vrai pisse-froid. Il ne montre jamais ses émotions.
`,
});

// Slang: ten to one, bite me, on the go, I dig your style
addFrench("friends", {
  words: `
ten to one | à coup sûr | À coup sûr, il a encore oublié ses clés.
bite me | va te faire voir | Je lui ai demandé de ranger, et il m'a juste dit : « Va te faire voir. »
banana oil | des sornettes | Grand-père dit que toutes les pubs, ce sont des sornettes.
on the go | toujours sur la brèche | Les infirmières sont sur la brèche pendant tout leur service.
dig | kiffer | Je kiffe vraiment cette chanson.
`,
  phrases: `
Ten to one, she's already at home. | À coup sûr, elle est déjà rentrée.
You're not the boss of me. Bite me! | Tu n'es pas mon chef. Va te faire voir !
That's a bunch of banana oil! | Ce sont des sornettes !
We had a disagreement, but no hard feelings. | On n'était pas d'accord, mais sans rancune.
We hit it off at the party. | On a tout de suite accroché à la fête.
You don't have to impress anyone. Just keep it real. | Tu n'as besoin d'impressionner personne. Reste toi-même.
I've been on the go all day. | J'ai couru toute la journée.
It took me months to get over the breakup. | Il m'a fallu des mois pour me remettre de la rupture.
Forget it! I'm not changing my mind. | Laisse tomber ! Je ne changerai pas d'avis.
You're speaking too fast. Slow down! | Tu parles trop vite. Ralentis !
You need to slow down and get some rest. | Tu dois lever le pied et te reposer un peu.
I dig your style. It's really cool. | Je kiffe ton style. C'est vraiment cool.
He's my age. | Il a mon âge.
She's my age, so we have a lot in common. | Elle a mon âge, donc on a beaucoup de points communs.
`,
});

// Gen Z slang: sigma, rizz, no cap, touch grass, delulu
addFrench("friends", {
  words: `
sigma | le loup solitaire | Il pense que ne pas venir à la fête fait de lui un loup solitaire.
rizz | le charme | Mon cousin n'a aucun charme avec les filles.
Fanum tax | la taxe des copains | Mon petit frère a prélevé sa taxe sur mes chips.
no cap | sans mentir | C'est le meilleur burger de la ville, sans mentir.
that's cap | c'est du flan | Tu as couru dix kilomètres avant le petit-déjeuner ? C'est du flan.
touch grass | sortir prendre l'air | Pose ton téléphone et va prendre l'air.
bussin | trop bon | Les raviolis de mamie sont trop bons.
delulu | à côté de la plaque | Elle est un peu à côté de la plaque en pensant devenir célèbre du jour au lendemain.
`,
  phrases: `
Bro is wearing all black and ignoring everyone... total sigma energy. | Il est tout en noir et il ignore tout le monde... une vraie énergie de loup solitaire.
How did you get her number? Teach me your rizz! | Comment tu as eu son numéro ? Apprends-moi ton charme !
Hand over your fries. It's the Fanum tax! | Donne-moi tes frites. C'est la taxe des copains !
I aced the test, no cap! | J'ai cartonné à l'examen, sans mentir !
That's cap. | C'est du flan.
You've been online for ten hours... go touch grass. | Tu es en ligne depuis dix heures... va prendre l'air.
This pizza is bussin! | Cette pizza est trop bonne !
I'm delulu if I think he'll text me back. | Je rêve si je crois qu'il va me répondre.
Delulu is the solulu. | Rêver, c'est la solution. (jeu de mots)
`,
});

// Can't decide: torn, indecisive, in two minds
addFrench("friends", {
  words: `
can't decide | n'arrive pas à choisir | Je n'arrive pas à choisir entre le rouge et le bleu.
torn between | partagé entre | Elle est partagée entre deux offres d'emploi.
indecisive | indécis | Mon père est tellement indécis au restaurant.
having a crisis | faire une crise | Je fais une crise à cause de ma coupe de cheveux.
flip-flopping | changer d'avis sans arrêt | Arrête de changer d'avis sans arrêt et choisis une date.
in two minds | partagé | Je suis partagé à l'idée de déménager à Taipei.
`,
  phrases: `
I can't decide what to eat tonight. | Je n'arrive pas à décider ce que je vais manger ce soir.
I can't decide between pasta and pizza. | Je n'arrive pas à choisir entre les pâtes et la pizza.
I'm still on the fence about buying this phone. | J'hésite encore à acheter ce téléphone.
I'm torn between staying home and going out. | Je suis partagé entre rester à la maison et sortir.
I think I'm overthinking this. | Je crois que je réfléchis trop.
I'm so indecisive when it comes to shopping. | Je suis tellement indécis quand il s'agit de faire les magasins.
I'm having a crisis over what to wear tonight. | C'est la crise : je ne sais pas quoi mettre ce soir.
I keep flip-flopping between the two options. | Je n'arrête pas d'hésiter entre les deux options.
I'm in two minds about taking the job. | J'hésite à accepter ce poste.
Just pick one. You can't go wrong. | Choisis-en un. Tu ne peux pas te tromper.
`,
});

// TV-show phrases: hang tight, do the honors, dog-tired
addFrench("friends", {
  words: `
January and May | un couple avec une grande différence d'âge | Les gens disaient que leur mariage était celui d'un couple avec une grande différence d'âge.
feel like | avoir envie de | Tu as envie de manger des nouilles ?
bump into | tomber sur | On ne sait jamais sur qui on va tomber au marché de nuit.
little did I know | j'étais loin de me douter | J'étais loin de me douter que le petit voisin timide deviendrait mon mari.
hang tight | patiente un peu | Patiente un peu, le bus arrive bientôt.
have a heart | avoir du cœur | Aie un peu de cœur et laisse les enfants veiller un peu plus.
do the honors | faire les honneurs | C'est toi qui as trouvé l'endroit, alors fais les honneurs et commande.
dog-tired | crevé | Après le déménagement, on était tous crevés.
`,
  phrases: `
Their relationship is a real January and May romance. | Entre eux, il y a une vraie grande différence d'âge.
I feel like having something sweet. | J'ai envie de manger quelque chose de sucré.
I don't feel like going out tonight. | Je n'ai pas envie de sortir ce soir.
I bumped into my former classmate at the supermarket. | Je suis tombé sur un ancien camarade de classe au supermarché.
Spill the tea! I want to know what happened. | Balance tout ! Je veux savoir ce qui s'est passé.
Who's got the tea about their breakup? | Qui connaît les dessous de leur rupture ?
Little did I know that he would become my best friend. | J'étais loin de me douter qu'il deviendrait mon meilleur ami.
Hang tight. I'll be right back. | Patiente un peu. Je reviens tout de suite.
Hang tight while I check your reservation. | Patientez un instant, je vérifie votre réservation.
No way! You actually met him? | Sans blague ! Tu l'as vraiment rencontré ?
No way am I paying for all of this. | Pas question que je paie tout ça.
I'm exhausted. I'm going to hit the sack. | Je suis épuisé. Je vais me coucher.
It's getting late. Let's hit the sack. | Il se fait tard. Allons nous coucher.
Have a heart! She's having a really hard day. | Aie un peu de cœur ! Elle passe une journée vraiment difficile.
Would you do the honors and open the gift? | Veux-tu faire les honneurs et ouvrir le cadeau ?
Who wants to do the honors and make the first toast? | Qui veut faire les honneurs et porter le premier toast ?
I've been running around all day. I'm dog-tired. | J'ai couru partout toute la journée. Je suis crevé.
She came home dog-tired after work. | Elle est rentrée crevée après le travail.
He's always late, so don't hold your breath. | Il est toujours en retard, alors n'y compte pas trop.
Don't hold your breath waiting for an apology. | N'attends pas d'excuses, tu risques d'attendre longtemps.
`,
});

// Everyday phrases: no biggie, she's a ten, I'm over you, get a life
addFrench("friends", {
  words: `
no biggie | pas de souci | Tu as renversé mon café ? Pas de souci.
a ten | un dix sur dix | Mes amies disent qu'il est un dix sur dix, mais moi j'aime surtout ses blagues.
I'm over you | je t'ai oublié | Arrête de m'écrire, s'il te plaît. Je t'ai oublié.
get a life | se trouver une vie | Un type en ligne m'a dit de me trouver une vie.
`,
  phrases: `
You rock! Your advice really helped me. | Tu assures ! Tes conseils m'ont vraiment aidé.
Break a leg! I know you're going to do great. | Merde ! Je sais que tu vas être génial.
Sorry I forgot to call you. | Désolé, j'ai oublié de t'appeler.
No biggie. Don't worry about it. | Pas de souci. Ne t'en fais pas.
He's a ten in my book. | Pour moi, c'est un dix sur dix.
It's time to bite the bullet and have that difficult conversation. | Il est temps de prendre son courage à deux mains et d'avoir cette conversation difficile.
Can I take a rain check? I'm tied up this weekend. | On peut remettre ça ? Je suis pris ce week-end.
I'm finally over him. I feel much better now. | Je l'ai enfin oublié. Je me sens beaucoup mieux.
Get a life! Stop worrying about what other people do. | Trouve-toi une vie ! Arrête de t'occuper de ce que font les autres.
She's always on the ball during meetings. | Elle est toujours très réactive en réunion.
Don't jump the gun. We haven't made a final decision yet. | Ne brûle pas les étapes. Nous n'avons pas encore pris de décision finale.
`,
});

// you're something else
addFrench("friends", {
  words: `
something else | quelque chose | La vue d'en haut, c'était quelque chose.
`,
  phrases: `
You are something else! | Tu es incroyable !
You finished the whole thing in one night? You're something else. | Tu as tout fini en une nuit ? Tu es incroyable.
Her voice is really something else. | Sa voix, c'est vraiment quelque chose.
You ate my cake again? You're something else, you know that? | Tu as encore mangé mon gâteau ? Tu es incroyable, tu sais ?
`,
});

// 12 natural expressions: how kind of you, chill out, hold your horses...
addFrench("friends", {
  words: `
how kind of you | comme c'est gentil de votre part | Comme c'est gentil de votre part de nous apporter de la soupe !
how big of you | comme c'est généreux | Tu me laisses utiliser ma propre voiture ? Comme c'est généreux.
`,
  phrases: `
How kind of you to help that old man carry his bags! | C'est vraiment gentil d'aider ce vieil homme à porter ses sacs !
I stayed up late last night, so I'm not myself today. | Je me suis couché tard hier soir, alors je ne suis pas dans mon assiette aujourd'hui.
You look so stressed. Why not chill out for a while? | Tu as l'air très stressé. Pourquoi ne pas te détendre un peu ?
If you keep practicing, you'll ace it. | Si tu continues à t'entraîner, tu vas cartonner.
You aced the interview! | Tu as cartonné à l'entretien !
Hold your horses! We still have plenty of time. | Doucement ! On a encore largement le temps.
The news came out of the blue. | La nouvelle est tombée sans prévenir.
He called me out of the blue. | Il m'a appelé à l'improviste.
Don't spill the beans about the surprise party! | Ne vends pas la mèche pour la fête surprise !
He's rich, but he's still very down to earth. | Il est riche, mais il reste très simple.
Let's cut to the chase. What's the real problem? | Allons droit au but. Quel est le vrai problème ?
You hit the nail on the head. That's exactly the problem. | Tu as mis le doigt dessus. C'est exactement le problème.
Hold on, I'm grabbing my keys. | Attends, je prends mes clés.
Hold on a second. I'll be right back. | Attends une seconde. Je reviens tout de suite.
`,
});

// fill me in
addFrench("friends", {
  words: `
fill you in | te mettre au courant | Tu as raté la réunion ? Amy va te mettre au courant.
up to speed | mettre quelqu'un à jour | Laisse-moi te mettre à jour sur le projet.
`,
  phrases: `
I haven't heard the story yet. Fill me in. | Je ne connais pas encore l'histoire. Raconte-moi.
Fill me in on what I missed. | Raconte-moi ce que j'ai raté.
I'll fill you in later. | Je te raconterai plus tard.
Can someone fill me in? What's going on? | Quelqu'un peut me mettre au courant ? Qu'est-ce qui se passe ?
Let me bring you up to speed. | Laisse-moi te mettre à jour.
`,
});

// Accepting things: that's just the way it is, that's life
addFrench("friends", {
  words: `
the way it is | c'est comme ça | Le loyer n'arrête pas d'augmenter. C'est comme ça.
that's life | c'est la vie | On a perdu en finale, mais c'est la vie.
that's the way the cookie crumbles | c'est la vie | L'affaire est tombée à l'eau. Bon, c'est la vie.
such is life | ainsi va la vie | J'ai encore raté le dernier train. Ainsi va la vie.
`,
  phrases: `
It is the way it is. | C'est comme ça.
That's just the way it is. We can't change it. | C'est comme ça. On ne peut pas le changer.
I don't like it either, but that's the way it is. | Ça ne me plaît pas non plus, mais c'est comme ça.
It rained on our only beach day. That's life. | Il a plu le seul jour de plage. C'est la vie.
You can't win them all. | On ne peut pas gagner à tous les coups.
`,
});

// on a winning streak
addFrench("friends", {
  words: `
winning streak | la série de victoires | Il enchaîne les victoires aux échecs depuis un mois.
losing streak | la série de défaites | Notre équipe a enfin mis fin à sa série de défaites.
lucky streak | la période de chance | Ma période de chance s'est terminée quand j'ai perdu mon portefeuille.
`,
  phrases: `
I'm on a winning streak. | Je suis sur une série de victoires.
I've won three games in a row. I'm on a winning streak! | J'ai gagné trois parties d'affilée. Je suis sur une série de victoires !
Let's keep the streak going. | Continuons sur cette lancée.
Our team is on a losing streak. | Notre équipe enchaîne les défaites.
My lucky streak finally ran out. | Ma chance a fini par tourner.
`,
});

// She's salty, your move, forty winks, ditto, snow job
addFrench("friends", {
  words: `
salty about | rageux à cause de | Il est encore rageux de ne pas avoir été choisi pour l'équipe.
your move | à toi de jouer | Je me suis excusé en premier. À toi de jouer.
forty winks | une petite sieste | Grand-père fait une petite sieste après le déjeuner.
ditto | pareil | Tu as faim ? Pareil.
five by five | cinq sur cinq | Essai radio : je te reçois cinq sur cinq.
loud and clear | fort et clair | Tu m'entends ? Fort et clair.
one-eighty | un virage à 180 degrés | Après le voyage, elle a fait un virage à 180 degrés sur le camping.
snow job | du baratin | Le vendeur nous a servi du vrai baratin.
`,
  phrases: `
She's salty. | Elle est rageuse.
She's still salty about losing the game. | Elle est encore rageuse d'avoir perdu la partie.
I've made my offer. Your move. | J'ai fait mon offre. À toi de jouer.
I'm going to catch forty winks before dinner. | Je vais faire une petite sieste avant le dîner.
I really need a vacation. | J'ai vraiment besoin de vacances.
Ditto! | Pareil !
Fixing this computer problem is a piece of cake for him. | Pour lui, régler ce problème d'ordinateur, c'est du gâteau.
It was a piece of cake! | C'était du gâteau !
She's been on cloud nine since she got the promotion. | Elle est aux anges depuis sa promotion.
I read you five by five. Go ahead. | Je te reçois cinq sur cinq. Vas-y.
Loud and clear. | Fort et clair.
He did a one-eighty on the issue. | Il a fait un virage à 180 degrés sur la question.
Can I ask you a few questions? | Je peux te poser quelques questions ?
Sure, fire away! | Bien sûr, vas-y !
Let me pour you some water. Say when. | Je te sers de l'eau. Dis-moi stop.
That's enough, thanks. | Ça suffit, merci.
Don't fall for his snow job. He's just trying to sell you something you don't need. | Ne te laisse pas avoir par son baratin. Il veut juste te vendre quelque chose dont tu n'as pas besoin.
`,
});

// I need to zone out: clear my head, unwind, veg out, decompress
addFrench("friends", {
  words: `
clear my head | me vider la tête | Je vais faire une promenade pour me vider la tête.
unwind | décompresser | Un bain chaud m'aide à décompresser après le travail.
decompress | souffler | Laisse-moi dix minutes pour souffler après la réunion.
veg out | glander | Ce week-end, je veux juste glander sur le canapé.
switch off | déconnecter | Je n'arrive pas à déconnecter, même en vacances.
breather | une pause | Faisons une pause avant le prochain tour.
`,
  phrases: `
I need to zone out for a bit. | J'ai besoin de décrocher un peu.
I need to clear my head. | J'ai besoin de me vider la tête.
My brain is fried. I need to switch off for a while. | J'ai le cerveau grillé. J'ai besoin de déconnecter un moment.
After that exam, I just want to veg out. | Après cet examen, je veux juste glander.
I'm going to sit by the sea and do nothing. | Je vais m'asseoir au bord de la mer et ne rien faire.
Leave me alone for ten minutes. I need to decompress. | Laisse-moi seul dix minutes. J'ai besoin de souffler.
Sorry, I spaced out. What did you say? | Désolé, j'étais dans la lune. Tu disais quoi ?
I just need a breather. | J'ai juste besoin de souffler un peu.
`,
});

// blank out vs zone out: my mind went blank
addFrench("friends", {
  words: `
blank out | avoir un trou | J'ai toujours un trou quand on me demande mon numéro de téléphone.
mind went blank | avoir un blanc | J'ai eu un blanc quand le professeur m'a interrogé.
`,
  phrases: `
I blanked out during the test. | J'ai eu un trou pendant l'examen.
My mind went blank. | J'ai eu un blanc.
I was so nervous that my mind went blank on stage. | J'étais si nerveux que j'ai eu un blanc sur scène.
Sorry, I totally blanked on your name. | Désolé, ton nom m'échappe complètement.
`,
});

// 12 everyday idioms (I'm cooked, kill two birds with one stone, let sleeping dogs lie...)
addFrench("friends", {
  words: `
cooked | cuit / foutu | J'ai à peine dormi cette nuit. Je suis complètement cuit aujourd'hui.
kill two birds with one stone | faire d'une pierre deux coups | Je peux faire du sport en promenant mon chien : je fais d'une pierre deux coups.
let sleeping dogs lie | ne pas réveiller le chat qui dort | Ils ont enfin arrêté de se disputer. Ne réveille pas le chat qui dort.
`,
  phrases: `
If my boss sees this mistake, I'm cooked. | Si mon patron voit cette erreur, je suis foutu.
You need to pull yourself together before the meeting. | Tu dois te ressaisir avant la réunion.
She got cold feet just before the wedding. | Elle a eu la frousse juste avant le mariage.
You should sign up now, or you might miss the boat. | Tu devrais t'inscrire maintenant, sinon tu risques de rater le coche.
My brother cooks dinner once in a blue moon. | Mon frère cuisine le dîner tous les trente-six du mois.
Someone spilled the beans about our surprise party. | Quelqu'un a vendu la mèche pour notre fête surprise.
I'm feeling a little under the weather, so I'll stay home today. | Je ne me sens pas très bien, alors je reste à la maison aujourd'hui.
We haven't decided where to eat. Let's play it by ear. | On n'a pas décidé où manger. On verra sur le moment.
That restaurant's name rings a bell. Have we been there before? | Le nom de ce restaurant me dit quelque chose. On y est déjà allés ?
`,
});

// catch up on (補進度) and make the most of (把握機會)
addFrench("friends", {
  words: `
catch up on | rattraper | J'ai beaucoup de travail à rattraper.
make the most of | profiter au maximum de | Je veux profiter au maximum de mes vacances.
`,
  phrases: `
I stayed up too late last night. I need to catch up on sleep. | Je me suis couché trop tard hier soir. Je dois rattraper mon sommeil.
I spent the weekend catching up on my homework. | J'ai passé le week-end à rattraper mes devoirs.
I've been so busy lately. I need to catch up on my missed workouts. | J'ai été très occupé ces derniers temps. Je dois rattraper mes séances manquées.
I need to catch up on my tuition payments. | Je dois régulariser mes frais de scolarité en retard.
Let's make the most of today and get everything done. | Profitons au maximum d'aujourd'hui pour tout terminer.
You should make the most of this opportunity. | Tu devrais saisir pleinement cette opportunité.
I'm going to make the most of my time here. | Je vais profiter au maximum de mon temps ici.
You have to make the most of what you have. | Il faut tirer le meilleur parti de ce qu'on a.
`,
});

// Slang: brain rot
addFrench("friends", {
  words: `
brain rot | cerveau en compote | Après trois heures de réunion budgétaire, j'ai le cerveau en compote.
`,
  phrases: `
I've been scrolling short videos all night. Total brain rot. | J'ai fait défiler des vidéos courtes toute la nuit. Cerveau en compote.
`,
});

// Sassy slang comebacks: nobody asked, extra, cringe, mid, take the L...
addFrench("friends", {
  words: `
nobody asked | personne n'a demandé | Personne n'a demandé, mais merci du partage.
cool story, bro | passionnant, mec | Il a parlé de sa voiture pendant une heure, et j'ai juste dit : « Passionnant, mec. »
extra | too much | Tu portes un smoking pour un barbecue ? Tu es vraiment too much.
sounds like a you problem | c'est ton problème | Tu as oublié tes devoirs ? C'est ton problème.
cringe | gênant | Sa danse au mariage était tellement gênante.
mid | moyen | Tout le monde a adoré ce film, mais je l'ai trouvé moyen.
weird flex but ok | drôle de façon de frimer | « Je n'ai pas dormi depuis deux jours. » « Drôle de façon de frimer, mais OK. »
basic | banal | Encore un latte à la citrouille ? Tu es tellement banal.
cry me a river | pleure un bon coup | Tu dois travailler un samedi ? Pleure un bon coup.
take the L | accepter la défaite | Tu as perdu le pari, alors accepte la défaite.
`,
  phrases: `
Why are you so salty? | Pourquoi tu es si vexé ?
You're capping. | Tu racontes des bobards.
You're delulu. | Tu délires complètement.
Drama much? | Un peu dramatique, non ?
It's mid. | C'est moyen.
That's cringe. | C'est gênant.
`,
});

// karma is real (善有善報、惡有惡報) and what goes around comes around (因果循環)
addFrench("friends", {
  words: `
karma is real | le karma existe vraiment | Il a doublé tout le monde dans la file, puis il a raté son bus. Le karma existe vraiment.
what goes around comes around | on récolte ce que l'on sème | Il a menti à tout le monde, et maintenant personne ne lui fait confiance. On récolte ce que l'on sème.
`,
  phrases: `
I helped a stranger yesterday, and today I found twenty dollars. Karma is real! | J'ai aidé un inconnu hier, et aujourd'hui j'ai trouvé vingt dollars. Le karma existe vraiment !
He was rude to the waiter, and then he spilled coffee on his shirt. Karma is real. | Il a été impoli avec le serveur, puis il a renversé du café sur sa chemise. Le karma existe vraiment.
Be nice to people. Karma is real. | Sois gentil avec les gens. Le karma existe vraiment.
She took credit for my work, and now her boss found out. What goes around comes around. | Elle s'est attribué mon travail, et maintenant son patron l'a découvert. On récolte ce que l'on sème.
Don't worry about him. What goes around comes around. | Ne t'en fais pas pour lui. Tôt ou tard, on récolte ce que l'on sème.
You were always there for your friends, and now they're there for you. What goes around comes around. | Tu as toujours été là pour tes amis, et maintenant ils sont là pour toi. On récolte ce que l'on sème.
`,
});

// money is no object (錢不是問題)
addFrench("friends", {
  words: `
money is no object | l'argent n'est pas un problème | Choisis le restaurant que tu veux. Ce soir, l'argent n'est pas un problème.
`,
  phrases: `
If money were no object, I'd travel around the world. | Si l'argent n'était pas un problème, je ferais le tour du monde.
For his daughter's wedding, money is no object. | Pour le mariage de sa fille, il ne regarde pas à la dépense.
Money is no object when it comes to her health. | Quand il s'agit de sa santé, l'argent n'est pas un problème.
They live as if money is no object. | Ils vivent comme si l'argent n'était pas un problème.
`,
});

// 自然結束對話、優雅離場 (ending a conversation politely)
addFrench("friends", {
  words: `
I'll get out of your hair | je ne vais pas te déranger plus longtemps | Je sais que tu es occupé, alors je ne vais pas te déranger plus longtemps.
I'll let you go | je te laisse | Je ne vais pas te retenir plus longtemps. Je te laisse.
I'll leave you to it | je te laisse travailler | On dirait que tu as beaucoup à faire. Je te laisse travailler.
don't be a stranger | ne te fais pas rare | C'était super de te revoir. Ne te fais pas rare !
I've gotta bounce | faut que je file | Il se fait tard. Faut que je file.
let's call it a night | arrêtons-nous là pour ce soir | On a eu une longue journée. Arrêtons-nous là pour ce soir.
we'll pick this up later | on reprendra ça plus tard | On manque de temps. On reprendra ça plus tard.
don't get up | ne te lève pas | Merci de m'avoir reçu. Ne te lève pas, je connais le chemin.
keep me posted | tiens-moi au courant | Dis-moi ce qui se passe. Tiens-moi au courant !
duty calls | le devoir m'appelle | J'aimerais bien rester, mais le devoir m'appelle.
give me a shout | fais-moi signe | Si tu as besoin de quoi que ce soit, fais-moi signe.
that's a wrap | c'est dans la boîte | On a tout terminé. C'est dans la boîte !
I'd better get going | je ferais mieux d'y aller | C'était super de prendre des nouvelles, mais je ferais mieux d'y aller.
take it easy | prends soin de toi | À la semaine prochaine. Prends soin de toi !
catch you on the flip side | à la prochaine | Faut que j'y aille. À la prochaine !
`,
  phrases: `
I know you're busy, so I'll get out of your hair. | Je sais que tu es occupé, alors je ne vais pas te déranger plus longtemps.
I won't keep you any longer. I'll let you go. | Je ne vais pas te retenir plus longtemps. Je te laisse.
Looks like you have a lot to do. I'll leave you to it. | On dirait que tu as beaucoup à faire. Je te laisse travailler.
It was great seeing you again. Don't be a stranger! | C'était super de te revoir. Ne te fais pas rare !
It's getting late. I've gotta bounce. | Il se fait tard. Faut que je file.
We've had a long day. Let's call it a night. | On a eu une longue journée. Arrêtons-nous là pour ce soir.
We're running out of time. We'll pick this up later. | On manque de temps. On reprendra ça plus tard.
We can talk about this another time. | On pourra en parler une autre fois.
Thanks for having me. Don't get up. I can see myself out. | Merci de m'avoir reçu. Ne te lève pas, je connais le chemin.
Let me know what happens. Keep me posted! | Dis-moi ce qui se passe. Tiens-moi au courant !
I'd love to stay, but duty calls. | J'aimerais bien rester, mais le devoir m'appelle.
If you need anything, give me a shout. | Si tu as besoin de quoi que ce soit, fais-moi signe.
We've finished everything. That's a wrap! | On a tout terminé. C'est dans la boîte !
It's been great catching up, but I'd better get going. | C'était super de prendre des nouvelles, mais je ferais mieux d'y aller.
See you next week. Take it easy! | À la semaine prochaine. Prends soin de toi !
I've gotta go now. Catch you on the flip side! | Faut que j'y aille. À la prochaine !
`,
});

// 回應稱讚，讓聊天有來有往 (responding to compliments)
addFrench("friends", {
  words: `
you're making me blush | tu me fais rougir | « Tu es trop gentille ! » « Tu me fais rougir ! »
you're not so bad yourself | tu n'es pas mal non plus | « Tu es vraiment quelqu'un de merveilleux. » « Tu n'es pas mal non plus. »
I know, right | je sais, hein | « Tu es trop gentil ! » « Je sais, hein ? Je plaisante ! »
right back at you | toi aussi | « Tu es vraiment attentionné. » « Toi aussi ! »
flattery will get you everywhere | la flatterie te mènera loin | « Tu es magnifique aujourd'hui ! » « La flatterie te mènera loin ! »
`,
  phrases: `
Stop it, you're making me blush! | Arrête, tu me fais rougir !
Thanks! You're not so bad yourself. | Merci ! Tu n'es pas mal non plus.
I know, right? Just kidding! | Je sais, hein ? Je plaisante !
"You're so thoughtful." "Right back at you!" | « Tu es vraiment attentionné. » « Toi aussi ! »
Flattery will get you everywhere! | La flatterie te mènera loin !
`,
});

addFrench("friends", {
  words: `
give someone a hand | donner un coup de main à quelqu'un | Tu peux me donner un coup de main avec ces cartons ?
top-notch | de premier ordre | La cuisine ici est de premier ordre.
go figure | allez comprendre | Elle dit qu'elle déteste faire les magasins, mais elle est au centre commercial tous les week-ends. Allez comprendre.
chill out | se détendre, se calmer | Calme-toi. Ce n'est pas grave.
catch you later | à plus tard | Je dois filer. À plus !
`,
  phrases: `
The interview is over. I think I'm home free now. | L'entretien est fini. Je crois que le plus dur est fait.
You practiced so much. You're going to ace it! | Tu t'es tellement entraîné. Tu vas assurer !
Could you give me a hand setting up the computer? | Tu pourrais me donner un coup de main pour installer l'ordinateur ?
With your experience, the job is practically in the bag. | Avec ton expérience, le poste est pratiquement dans la poche.
We don't have much time, so let's cut to the chase. | On n'a pas beaucoup de temps, alors allons droit au but.
Hang tight. Your order will be ready soon. | Patientez un instant. Votre commande sera bientôt prête.
The service at this hotel is top-notch. | Le service dans cet hôtel est de premier ordre.
He bought an expensive gym membership but never goes there. Go figure! | Il a pris un abonnement de sport hors de prix mais il n'y va jamais. Allez comprendre !
Chill out. We can figure this out together. | Du calme. On peut trouver une solution ensemble.
I'm heading to lunch. Catch you later! | Je vais déjeuner. À plus tard !
Stop beating around the bush and tell me what happened. | Arrête de tourner autour du pot et dis-moi ce qui s'est passé.
Don't worry about the test. It's easy peasy! | Ne t'inquiète pas pour l'examen. C'est simple comme bonjour !
`,
});

addFrench("friends", {
  words: `
get cold feet | se dégonfler | On avait acheté les billets pour le saut à l'élastique, mais Tom s'est dégonflé.
`,
  phrases: `
I'm starting to get cold feet about moving abroad. | Je commence à hésiter à partir vivre à l'étranger.
Don't get cold feet now. You've wanted this for years! | Ne te dégonfle pas maintenant. Tu en rêves depuis des années !
He got cold feet and didn't show up to the audition. | Il s'est dégonflé et n'est pas venu à l'audition.
It's normal to get cold feet before a big change. | C'est normal d'avoir des doutes avant un grand changement.
`,
});

addFrench("friends", {
  words: `
feel blue | avoir le cafard | J'ai toujours le cafard les dimanches de pluie.
once in a blue moon | tous les trente-six du mois | Mon oncle nous rend visite tous les trente-six du mois.
blue blood | le sang bleu | Sa famille a du sang bleu depuis des siècles.
in the red | dans le rouge | Mon compte en banque est encore dans le rouge.
in the black | bénéficiaire | Après deux années difficiles, le café est enfin bénéficiaire.
see red | voir rouge | Je vois rouge quand les gens passent devant tout le monde.
green | novice, inexpérimenté | Le nouveau stagiaire est encore un peu novice.
green with envy | vert de jalousie | Tes photos du Japon m'ont rendu vert de jalousie.
green-eyed monster | la jalousie | Ne laisse pas la jalousie gâcher votre amitié.
`,
  phrases: `
I tend to feel blue when the weather is gloomy. | J'ai tendance à avoir le cafard quand le temps est maussade.
We eat out once in a blue moon. | On va au restaurant tous les trente-six du mois.
He called me out of the blue after ten years. | Il m'a appelé à l'improviste après dix ans.
She comes from a blue-blooded family. | Elle vient d'une famille aristocratique.
The restaurant has been in the red for months. | Le restaurant est dans le rouge depuis des mois.
She saw red when she discovered the truth. | Elle a vu rouge quand elle a découvert la vérité.
We had to deal with a lot of red tape to get the permit. | On a dû affronter beaucoup de paperasse pour obtenir le permis.
He's still green when it comes to managing a team. | Il est encore novice pour ce qui est de gérer une équipe.
He was green with envy when he heard about their vacation. | Il était vert de jalousie quand il a entendu parler de leurs vacances.
She got a little jealous when she saw her friend's new car. | Elle a été un peu jalouse en voyant la nouvelle voiture de son amie.
`,
});

addFrench("friends", {
  words: `
holy moly | oh là là | Oh là là, regarde la taille de cette pizza !
you do you | fais comme tu le sens | De l'ananas sur la pizza ? Bon, fais comme tu le sens.
willy-nilly | n'importe comment | Tu ne peux pas dépenser ton argent n'importe comment.
get off my back | lâche-moi les baskets | J'ai dit que je le ferais plus tard. Lâche-moi les baskets !
you're in for a treat | tu vas te régaler | Attends de goûter les raviolis de ma mère. Tu vas te régaler.
face the music | assumer les conséquences | Il a séché les cours toute la semaine, et maintenant il doit assumer les conséquences.
long time no see | ça fait longtemps | Ça fait longtemps ! Tu as l'air en pleine forme.
I'm in | je suis partant | « Pizza ce soir ? » « Je suis partant ! »
`,
  phrases: `
Holy moly! I can't believe you won the lottery! | Oh là là ! Je n'arrive pas à croire que tu as gagné au loto !
This math problem is easy peasy. | Ce problème de maths, c'est simple comme bonjour.
I'm always on the go. I barely have time to relax. | Je suis toujours en mouvement. J'ai à peine le temps de me détendre.
If that makes you happy, you do you. | Si ça te rend heureux, fais comme tu le sens.
Don't make decisions willy-nilly. | Ne prends pas de décisions n'importe comment.
"Can you hear me clearly?" "Five by five!" | « Tu m'entends bien ? » « Cinq sur cinq ! »
I'm busy right now. Get off my back and let me focus! | Je suis occupé. Lâche-moi les baskets et laisse-moi me concentrer !
This restaurant's dessert is amazing. You're in for a treat! | Le dessert de ce restaurant est incroyable. Tu vas te régaler !
You made the mistake, so it's time to face the music. | C'est toi qui as fait l'erreur, alors il est temps d'assumer.
No matter what happens, I want you to be happy. | Quoi qu'il arrive, je veux que tu sois heureux.
Long time no see! How have you been? | Ça fait longtemps ! Comment tu vas ?
"We're going hiking this weekend. Are you coming?" "I'm in!" | « On fait une randonnée ce week-end. Tu viens ? » « Je suis partant ! »
`,
});
