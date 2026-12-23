// 法文對照（Français）：銀行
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

addFrench("bank", {
  words: `
bank | la banque | La banque ouvre à neuf heures.
bank account | le compte bancaire | Je veux ouvrir un compte bancaire.
money | l'argent | J'ai besoin d'argent.
cash | les espèces | Vous avez des espèces ?
coin | la pièce | J'ai beaucoup de pièces.
bill | le billet | Pouvez-vous me faire la monnaie d'un billet de 1 000 dollars ?
change | la monnaie | Tu as de la monnaie pour le bus ?
ATM | le distributeur | Y a-t-il un distributeur près d'ici ?
card | la carte | Insérez votre carte dans la machine.
debit card | la carte de débit | Je paie avec ma carte de débit.
credit card | la carte de crédit | Je peux payer par carte de crédit ?
PIN | le code PIN | Saisissez votre code PIN.
password | le mot de passe | J'ai oublié mon mot de passe.
deposit | déposer | Je veux déposer de l'argent.
withdraw | retirer | Je dois retirer 3 000 dollars.
save | économiser | J'économise chaque mois.
savings | les économies | Mes économies sont à la banque.
savings account | le compte d'épargne | J'ai ouvert un compte d'épargne.
balance | le solde | Je vais vérifier mon solde.
teller | le guichetier | Le guichetier a compté l'argent.
counter | le guichet | Allez au guichet 3, s'il vous plaît.
number ticket | le ticket numéroté | Prenez un ticket numéroté et attendez.
queue | la file d'attente | La file d'attente est très longue aujourd'hui.
form | le formulaire | Veuillez remplir ce formulaire.
sign | signer | Signez ici, s'il vous plaît.
signature | la signature | Votre signature ne correspond pas.
ID card | la carte d'identité | Montrez-moi votre carte d'identité, s'il vous plaît.
passport | le passeport | Les étrangers ont besoin d'un passeport pour ouvrir un compte.
passbook | le livret | Pouvez-vous mettre à jour mon livret ?
seal | le sceau | À Taïwan, beaucoup de gens utilisent un sceau à la banque.
account number | le numéro de compte | Quel est votre numéro de compte ?
transfer | virer | Je veux virer de l'argent à ma mère.
fee | les frais | Y a-t-il des frais ?
free | gratuit | Les virements sont gratuits avec cette appli.
interest | les intérêts | La banque verse un peu d'intérêts.
loan | le prêt | J'ai besoin d'un prêt pour une voiture.
borrow | emprunter | Je veux emprunter de l'argent.
lend | prêter | Les banques prêtent de l'argent aux gens.
pay | payer | Je paie mon loyer le premier du mois.
payment | le paiement | Votre paiement a été effectué.
salary | le salaire | Mon salaire est versé sur ce compte.
receipt | le reçu | Vous voulez un reçu ?
statement | le relevé | Mon relevé bancaire est arrivé aujourd'hui.
open an account | ouvrir un compte | Je voudrais ouvrir un compte.
close an account | fermer un compte | Je veux fermer un compte que je n'utilise pas.
branch | l'agence | Quelle agence a ouvert votre compte ?
open | ouvert | La banque est-elle ouverte le samedi ?
closed | fermé | La banque est fermée aujourd'hui.
opening hours | les horaires d'ouverture | Quels sont vos horaires d'ouverture ?
holiday | le jour férié | Les banques sont fermées les jours fériés.
dollar | le dollar | Ça coûte cinquante dollars.
NT dollar | le dollar taïwanais | Je veux changer des dollars américains en dollars taïwanais.
currency | la devise | De quelle devise avez-vous besoin ?
exchange | changer | Je veux changer des yens.
exchange rate | le taux de change | Quel est le taux de change aujourd'hui ?
foreign currency | les devises étrangères | Vous achetez des devises étrangères ?
count | compter | Veuillez compter l'argent.
amount | le montant | Écrivez le montant ici.
total | le total | Le total est de 5 000 dollars.
rich | riche | Pas besoin d'être riche pour économiser.
poor | pauvre | Les mauvaises habitudes peuvent vous garder pauvre.
spend | dépenser | Ne dépense pas tout ton argent.
piggy bank | la tirelire | Mon fils met des pièces dans sa tirelire.
wallet | le portefeuille | J'ai laissé mon portefeuille à la maison.
lost | perdu | Ma carte est perdue.
stolen | volé | Mon portefeuille a été volé.
block | bloquer | Veuillez bloquer ma carte.
new card | la nouvelle carte | Quand ma nouvelle carte arrivera-t-elle ?
app | l'appli | J'utilise l'appli de la banque tous les jours.
online banking | la banque en ligne | La banque en ligne fait gagner du temps.
log in | se connecter | Je n'arrive pas à me connecter à l'appli.
code | le code | Saisissez le code reçu par SMS.
phone number | le numéro de téléphone | Veuillez mettre à jour votre numéro de téléphone.
address | l'adresse | J'ai déménagé, je dois donc changer mon adresse.
security guard | l'agent de sécurité | L'agent de sécurité a ouvert la porte.
safe | le coffre-fort | L'argent est gardé dans un coffre-fort.
help desk | l'accueil | Demandez à l'accueil.
customer | le client | La banque a beaucoup de clients.
staff | le personnel | Le personnel était très gentil.
wait | attendre | Veuillez attendre votre numéro.
next | suivant | Au suivant, s'il vous plaît !
number | le numéro | Mon numéro est le 25.
machine | la machine | La machine a avalé ma carte.
out of order | en panne | Ce distributeur est en panne.
slot | la fente | Insérez la carte dans la fente.
screen | l'écran | Suivez les étapes à l'écran.
button | le bouton | Appuyez sur le bouton vert.
cancel | annuler | Appuyez sur annuler pour arrêter.
confirm | confirmer | Veuillez confirmer le montant.
enough | assez | Je n'ai pas assez d'argent.
cheap | bon marché | Cette formule est bon marché.
expensive | cher | Envoyer de l'argent à l'étranger coûte cher.
budget | le budget | J'ai fait un budget pour ce mois-ci.
owe | devoir | Je dois de l'argent à la banque.
pay back | rembourser | Je rembourserai le prêt en deux ans.
red envelope | l'enveloppe rouge | J'ai mis l'argent de mes enveloppes rouges à la banque.
gold | l'or | Certaines banques vendent de l'or.
bank card | la carte bancaire | J'ai perdu ma carte bancaire.
bank clerk | l'employé de banque | Ma tante est employée de banque.
contactless | sans contact | Cette carte est sans contact.
tap | passer | Passez simplement votre carte ici.
cash back | la remise en argent | Cette carte offre 2 % de remise en argent.
limit | le plafond | Ma carte a un plafond bas.
daily limit | le plafond quotidien | Le distributeur a un plafond quotidien.
mobile payment | le paiement mobile | J'utilise le paiement mobile au magasin.
checking account | le compte courant | Aux États-Unis, on paie ses factures depuis un compte courant.
time deposit | le dépôt à terme | Un dépôt à terme rapporte plus d'intérêts.
interest rate | le taux d'intérêt | Le taux d'intérêt est de 1,7 %.
minimum balance | le solde minimum | Gardez un solde minimum pour éviter des frais.
annual fee | la cotisation annuelle | Cette carte n'a pas de cotisation annuelle.
mortgage | le prêt immobilier | Nous avons contracté un prêt immobilier sur 30 ans.
down payment | l'apport | Nous avons économisé pendant cinq ans pour l'apport.
installment | la mensualité | J'ai payé l'ordinateur en douze mensualités.
monthly payment | le remboursement mensuel | Mon remboursement mensuel est de 25 000 dollars.
credit limit | la limite de crédit | Puis-je augmenter ma limite de crédit ?
credit score | la cote de crédit | Payer à temps améliore votre cote de crédit.
credit history | l'historique de crédit | Les nouveaux arrivants n'ont pas d'historique de crédit.
overdraft | le découvert | Je suis tombé à découvert par erreur.
overdue | en retard | Votre paiement est en retard.
late fee | les pénalités de retard | J'ai payé des pénalités de retard parce que j'avais oublié.
minimum payment | le paiement minimum | Ne payer que le paiement minimum vous coûte plus cher.
due date | la date d'échéance | La date d'échéance est le 15.
wire transfer | le virement international | J'ai envoyé un virement international au Japon.
remittance | le transfert de fonds | Les transferts de fonds de l'étranger prennent quelques jours.
SWIFT code | le code SWIFT | Vous avez besoin du code SWIFT pour les virements internationaux.
bank code | le code banque | Saisissez le code banque et le numéro de compte.
recipient | le bénéficiaire | Vérifiez le nom du bénéficiaire avant d'envoyer.
handling fee | les frais de traitement | Les frais de traitement sont de 30 dollars.
service charge | les frais de service | Il y a des frais de service pour les relevés papier.
e-statement | le relevé électronique | Passez au relevé électronique pour économiser du papier.
direct debit | le prélèvement automatique | Ma facture de téléphone est payée par prélèvement automatique.
automatic payment | le paiement automatique | Configurez le paiement automatique pour ne jamais oublier une facture.
standing order | le virement permanent | J'ai un virement permanent pour mon loyer.
transaction | la transaction | Je ne reconnais pas cette transaction.
pending | en attente | Le paiement est toujours en attente.
refund | le remboursement | Le remboursement apparaîtra dans cinq jours.
dispute | contester | Je veux contester ce débit.
charge | le débit | Il y a un débit que je n'ai pas fait.
unauthorized | non autorisé | Je vois un paiement non autorisé.
fraud | la fraude | Appelez la banque tout de suite si vous soupçonnez une fraude.
scam | l'arnaque | C'était une arnaque téléphonique.
phishing | l'hameçonnage | Cet e-mail est une tentative d'hameçonnage.
one-time password | le code à usage unique | Ne partagez jamais votre code à usage unique.
verify | vérifier | Nous devons vérifier votre identité.
identity | l'identité | Veuillez apporter une preuve de votre identité.
proof of address | le justificatif de domicile | Une facture d'électricité sert de justificatif de domicile.
Alien Resident Certificate | le titre de séjour | Les étrangers ont besoin d'un titre de séjour pour ouvrir un compte.
joint account | le compte joint | Ma femme et moi avons un compte joint.
account holder | le titulaire du compte | Seul le titulaire du compte peut le fermer.
dormant account | le compte inactif | Mon ancien compte est devenu un compte inactif.
digital bank | la banque numérique | Les banques numériques n'ont pas d'agences.
mobile banking | la banque mobile | La banque mobile me permet de payer mes factures dans le bus.
QR code payment | le paiement par QR code | Beaucoup de marchés de nuit acceptent le paiement par QR code.
e-wallet | le portefeuille électronique | Je garde un peu d'argent dans mon portefeuille électronique.
top up | recharger | Je dois recharger ma carte.
cash advance | l'avance de fonds | Une avance de fonds sur une carte de crédit coûte très cher.
revolving credit | le crédit renouvelable | Le crédit renouvelable peut vous piéger dans les dettes.
debt | la dette | Je veux sortir de mes dettes.
borrower | l'emprunteur | L'emprunteur doit payer à temps.
lender | le prêteur | Le prêteur a vérifié mes revenus.
personal loan | le prêt personnel | Il a contracté un prêt personnel pour payer son mariage.
car loan | le prêt auto | Mon prêt auto se termine l'année prochaine.
student loan | le prêt étudiant | Je rembourse encore mon prêt étudiant.
pay off | solder | Il m'a fallu trois ans pour solder le prêt de ma voiture.
principal | le capital | Une partie de chaque paiement va au capital.
loan term | la durée du prêt | La durée du prêt est de sept ans.
fixed rate | le taux fixe | J'ai choisi un taux fixe.
variable rate | le taux variable | Un taux variable peut augmenter.
grace period | la période de grâce | Il y a une période de grâce de deux ans sur le prêt immobilier.
collateral | la garantie | La maison sert de garantie pour le prêt.
guarantor | le garant | Mon père était mon garant.
apply | demander | Je veux demander une carte de crédit.
application | la demande | Votre demande a été approuvée.
approve | approuver | La banque approuvera le prêt dans une semaine.
reject | refuser | Ils peuvent refuser votre demande.
income | les revenus | Il vous faut un justificatif de revenus.
pay slip | la fiche de paie | Apportez vos trois dernières fiches de paie.
financial advisor | le conseiller financier | Mon conseiller financier m'a suggéré un fonds.
wealth management | la gestion de patrimoine | La banque a une équipe de gestion de patrimoine.
fund | le fonds | Ce fonds investit en Asie.
insurance | l'assurance | Le guichetier a essayé de me vendre une assurance.
foreign currency account | le compte en devises | Je garde des dollars américains sur un compte en devises.
buying rate | le cours d'achat | Le cours d'achat de la banque est plus bas.
selling rate | le cours de vente | Vérifiez le cours de vente avant d'acheter des yens.
spread | l'écart | L'écart sur le change en espèces est important.
traveler's check | le chèque de voyage | Presque plus personne n'utilise de chèques de voyage.
check | le chèque | J'ai reçu un chèque de mon entreprise.
cash a check | encaisser un chèque | Puis-je encaisser un chèque ici ?
bounce | être refusé | Son chèque a été refusé.
safe deposit box | le coffre bancaire | Je garde mon or dans un coffre bancaire.
vault | la chambre forte | L'argent liquide est enfermé dans la chambre forte.
appointment | le rendez-vous | Prenez rendez-vous pour un prêt immobilier.
customer service | le service client | J'ai appelé le service client au sujet de ma carte.
hotline | la ligne d'assistance | La ligne d'assistance est ouverte 24 heures sur 24.
report a lost card | déclarer la perte d'une carte | Appelez maintenant pour déclarer la perte d'une carte.
replacement card | la carte de remplacement | Une carte de remplacement coûte 100 dollars.
expiry date | la date d'expiration | Vérifiez la date d'expiration de votre carte.
activate | activer | Activez votre carte avant de l'utiliser.
reward points | les points de fidélité | J'ai payé mon vol avec des points de fidélité.
bank holiday | le jour férié bancaire | Lundi est un jour férié bancaire au Royaume-Uni.
business day | le jour ouvrable | Le virement prend deux jours ouvrables.
cutoff time | l'heure limite | L'heure limite pour les virements le jour même est 15 h 30.
deposit slip | le bordereau de dépôt | Remplissez d'abord un bordereau de dépôt.
withdrawal slip | le bordereau de retrait | Signez le bordereau de retrait, s'il vous plaît.
cash machine | le distributeur automatique | Le distributeur automatique est au coin de la rue.
cardless withdrawal | le retrait sans carte | Le retrait sans carte fonctionne avec l'appli.
cross-bank | interbancaire | Les retraits interbancaires coûtent cinq dollars.
emergency fund | le fonds d'urgence | Gardez six mois de dépenses dans un fonds d'urgence.
compound interest | les intérêts composés | Les intérêts composés font croître votre épargne avec le temps.
save up | mettre de côté | Je veux mettre de l'argent de côté pour un voyage au Japon.
frozen | gelé | Mon compte est gelé.
central bank | la banque centrale | La banque centrale a relevé ses taux d'un quart de point.
monetary policy | la politique monétaire | La politique monétaire influence les taux des prêts immobiliers.
inflation | l'inflation | L'inflation ronge votre épargne.
real interest rate | le taux d'intérêt réel | Avec 3 % d'inflation, le taux d'intérêt réel est négatif.
rate hike | la hausse des taux | Une nouvelle hausse des taux pénaliserait les emprunteurs.
rate cut | la baisse des taux | Les marchés attendent une baisse des taux en juin.
basis point | le point de base | Les taux ont augmenté de 25 points de base.
liquidity | la liquidité | La banque dispose de beaucoup de liquidités.
bank run | la ruée bancaire | Des rumeurs en ligne ont déclenché une ruée bancaire.
deposit insurance | la garantie des dépôts | La garantie des dépôts couvre jusqu'à trois millions de dollars.
solvency | la solvabilité | Les régulateurs ont mis en doute la solvabilité de la banque.
insolvent | insolvable | Le prêteur est devenu insolvable.
bailout | le renflouement | Les contribuables ont payé le renflouement.
capital requirement | l'exigence de fonds propres | Des exigences de fonds propres plus strictes rendent les banques plus sûres.
regulator | le régulateur | Le régulateur a infligé une amende à la banque.
Financial Supervisory Commission | la Commission de surveillance financière | La Commission de surveillance financière supervise les banques à Taïwan.
compliance | la conformité | Elle travaille au service conformité d'une grande banque.
money laundering | le blanchiment d'argent | Les banques doivent signaler les soupçons de blanchiment d'argent.
anti-money laundering | la lutte contre le blanchiment | Les règles de lutte contre le blanchiment ont ralenti l'ouverture de comptes.
KYC | la connaissance client | La banque a demandé plus de documents pour la connaissance client.
due diligence | la diligence raisonnable | La banque a exercé une diligence raisonnable sur l'entreprise.
source of funds | l'origine des fonds | Veuillez expliquer l'origine des fonds de ce dépôt.
suspicious transaction | la transaction suspecte | Le guichetier a signalé une transaction suspecte.
money mule | la mule financière | Ne prêtez votre compte à personne ; vous pourriez devenir une mule financière.
shell company | la société écran | L'argent est passé par une société écran.
offshore account | le compte offshore | Il a caché de l'argent sur un compte offshore.
sanctions | les sanctions | La banque a reçu une amende pour avoir violé les sanctions.
creditworthiness | la capacité d'emprunt | Ils évaluent votre capacité d'emprunt avant de prêter.
debt-to-income ratio | le taux d'endettement | Votre taux d'endettement est trop élevé.
loan-to-value ratio | la quotité de financement | La quotité de financement est plafonnée à 80 %.
underwriting | l'analyse du dossier | L'analyse du dossier a pris trois semaines.
appraisal | l'expertise | L'expertise était inférieure au prix.
refinance | refinancer | Nous avons refinancé pour obtenir un meilleur taux.
prepayment penalty | la pénalité de remboursement anticipé | Vérifiez s'il y a une pénalité de remboursement anticipé avant de rembourser plus tôt.
amortization | l'amortissement | Le tableau d'amortissement montre chaque paiement.
default | faire défaut | Si vous faites défaut, la banque peut saisir la maison.
foreclosure | la saisie immobilière | La maison a fait l'objet d'une saisie immobilière.
bad debt | la créance irrécouvrable | La banque a passé la créance irrécouvrable en perte.
non-performing loan | le prêt non performant | Les prêts non performants ont augmenté l'an dernier.
write off | passer en perte | Ils ont dû passer des millions en perte.
debt collector | le recouvreur de créances | Un recouvreur de créances n'arrêtait pas de l'appeler.
debt consolidation | le regroupement de crédits | Le regroupement de crédits a réduit sa mensualité.
bankruptcy | la faillite | Il s'est déclaré en faillite.
net interest margin | la marge nette d'intérêts | Des taux plus élevés augmentent la marge nette d'intérêts.
retail banking | la banque de détail | La banque de détail sert les clients ordinaires.
investment banking | la banque d'investissement | La banque d'investissement gère les fusions et les introductions en Bourse.
private banking | la banque privée | La banque privée s'adresse aux clients très fortunés.
high-net-worth | fortuné | Les clients fortunés ont un banquier attitré.
relationship manager | le chargé de clientèle | Mon chargé de clientèle m'appelle chaque trimestre.
fintech | la fintech | Les applis fintech changent notre façon de payer.
open banking | l'open banking | L'open banking permet aux applis de voir vos données avec votre accord.
cross-border payment | le paiement transfrontalier | Les paiements transfrontaliers deviennent plus rapides.
correspondent bank | la banque correspondante | Le virement est passé par une banque correspondante.
intermediary fee | les frais d'intermédiaire | Des frais d'intermédiaire ont été prélevés sur mon virement.
IBAN | l'IBAN | Les banques européennes demandent un IBAN.
letter of credit | la lettre de crédit | L'exportateur a demandé une lettre de crédit.
trade finance | le financement du commerce | Les exportateurs taïwanais dépendent du financement du commerce.
hedge | se couvrir | L'entreprise se couvre contre le risque de change.
currency risk | le risque de change | Détenir des dollars américains comporte un risque de change.
depreciate | se déprécier | Le yen s'est fortement déprécié.
appreciate | s'apprécier | Le dollar taïwanais s'est apprécié face au dollar américain.
structured product | le produit structuré | Les produits structurés peuvent être difficiles à comprendre.
mis-selling | la vente abusive | La banque a reçu une amende pour vente abusive.
risk tolerance | la tolérance au risque | Le conseiller m'a interrogé sur ma tolérance au risque.
suitability | l'adéquation | Un test d'adéquation est obligatoire avant d'acheter un fonds.
fiduciary duty | le devoir fiduciaire | Les conseillers ont un devoir fiduciaire envers leurs clients.
trust account | le compte fiduciaire | L'argent est détenu sur un compte fiduciaire.
escrow | le séquestre | L'acompte est placé sous séquestre jusqu'à la signature.
power of attorney | la procuration | Mon fils a une procuration sur mes comptes.
beneficiary | le bénéficiaire | Désignez un bénéficiaire pour ce compte.
inheritance | la succession | Les banques gèlent les comptes jusqu'au règlement de la succession.
estate | le patrimoine | Le patrimoine a été partagé entre trois enfants.
negative interest rate | le taux d'intérêt négatif | Avec un taux d'intérêt négatif, on paie pour garder son argent à la banque.
quantitative easing | l'assouplissement quantitatif | L'assouplissement quantitatif a fait baisser les taux longs.
reserve requirement | le taux de réserves obligatoires | La banque centrale a relevé le taux de réserves obligatoires.
interbank rate | le taux interbancaire | Le taux interbancaire a bondi du jour au lendemain.
yield | le rendement | Les rendements obligataires ont augmenté après l'annonce.
stress test | le test de résistance | Toutes les grandes banques ont réussi le test de résistance.
systemic risk | le risque systémique | La faillite d'une seule banque peut créer un risque systémique.
too big to fail | trop gros pour faire faillite | Certaines banques sont considérées comme trop grosses pour faire faillite.
moral hazard | l'aléa moral | Les renflouements créent un aléa moral.
contagion | la contagion | Les régulateurs ont agi vite pour stopper la contagion.
bank failure | la faillite bancaire | C'était la plus grosse faillite bancaire depuis 2008.
asset | l'actif | Les prêts sont des actifs pour une banque.
liability | le passif | Un dépôt est un passif pour une banque.
balance sheet | le bilan | Le bilan de la banque semble solide.
provision | la provision | La banque a constitué une provision pour créances douteuses.
credit rating | la notation de crédit | La notation de crédit de la banque a été abaissée.
downgrade | la dégradation | Une dégradation augmente le coût de l'emprunt.
syndicated loan | le prêt syndiqué | Dix banques ont participé au prêt syndiqué.
credit line | la ligne de crédit | L'entreprise a puisé dans sa ligne de crédit.
working capital | le fonds de roulement | Les petites entreprises ont besoin de prêts pour leur fonds de roulement.
SME loan | le prêt aux PME | L'État garantit une partie de chaque prêt aux PME.
credit guarantee | la garantie de crédit | Une garantie de crédit a aidé la start-up à obtenir un prêt.
microloan | le microcrédit | Un microcrédit l'a aidée à ouvrir un stand de nourriture.
predatory lending | le prêt abusif | Le prêt abusif cible les personnes en difficulté.
loan shark | l'usurier | N'empruntez jamais à un usurier.
usury | l'usure | Facturer 60 % d'intérêts, c'est de l'usure.
annual percentage rate | le taux annuel effectif global | Comparez le taux annuel effectif global, pas seulement la mensualité.
fine print | les petits caractères | Lisez les petits caractères avant de signer.
hidden fees | les frais cachés | Méfiez-vous des frais cachés.
cashless society | la société sans espèces | Taïwan se dirige-t-elle vers une société sans espèces ?
digital currency | la monnaie numérique | Plusieurs pays testent une monnaie numérique de banque centrale.
two-factor authentication | l'authentification à deux facteurs | Activez l'authentification à deux facteurs dans votre appli bancaire.
account takeover | la prise de contrôle de compte | La fraude par prise de contrôle de compte est en hausse.
chargeback | la rétrofacturation | J'ai demandé une rétrofacturation à l'émetteur de ma carte.
card issuer | l'émetteur de la carte | Appelez l'émetteur de votre carte si vous voyagez à l'étranger.
`,
  phrases: `
I'd like to open an account. | Je voudrais ouvrir un compte.
What do I need to open an account? | De quoi ai-je besoin pour ouvrir un compte ?
Where is the nearest ATM? | Où est le distributeur le plus proche ?
I want to withdraw some cash. | Je veux retirer des espèces.
I'd like to deposit this money. | Je voudrais déposer cet argent.
How much is the fee? | Combien coûtent les frais ?
Can I check my balance? | Puis-je vérifier mon solde ?
Which counter should I go to? | À quel guichet dois-je aller ?
Can I see your ID, please? | Puis-je voir votre pièce d'identité, s'il vous plaît ?
I forgot my PIN. | J'ai oublié mon code PIN.
The ATM ate my card. | Le distributeur a avalé ma carte.
My card doesn't work. | Ma carte ne fonctionne pas.
I lost my debit card. | J'ai perdu ma carte de débit.
Please cancel my card. | Veuillez annuler ma carte.
I want to transfer money to this account. | Je veux virer de l'argent sur ce compte.
How long does a transfer take? | Combien de temps prend un virement ?
Can I change money here? | Puis-je changer de l'argent ici ?
I'd like to change US dollars into NT dollars. | Je voudrais changer des dollars américains en dollars taïwanais.
What's today's exchange rate? | Quel est le taux de change aujourd'hui ?
Can I have small bills, please? | Puis-je avoir des petites coupures, s'il vous plaît ?
Can you break this bill? | Pouvez-vous me faire la monnaie de ce billet ?
What time does the bank open? | À quelle heure ouvre la banque ?
What time does the bank close? | À quelle heure ferme la banque ?
Is the bank open on weekends? | La banque est-elle ouverte le week-end ?
The bank closes at 3:30. | La banque ferme à 15 h 30.
I need a receipt. | J'ai besoin d'un reçu.
Would you like a receipt? | Voulez-vous un reçu ?
How much do you want to withdraw? | Combien voulez-vous retirer ?
I'd like to withdraw 10,000 dollars. | Je voudrais retirer 10 000 dollars.
How would you like your cash? | Comment voulez-vous vos billets ?
All in thousands, please. | Tout en billets de mille, s'il vous plaît.
Please count it. | Veuillez compter.
Is there a fee for this? | Y a-t-il des frais pour ça ?
It's free of charge. | C'est gratuit.
I want to update my passbook. | Je veux mettre à jour mon livret.
The passbook machine is over there. | La machine à livrets est là-bas.
Did you bring your seal? | Avez-vous apporté votre sceau ?
I don't have a seal. Can I sign instead? | Je n'ai pas de sceau. Puis-je signer à la place ?
Can you write down your account number? | Pouvez-vous écrire votre numéro de compte ?
I'm a foreigner. Can I open an account? | Je suis étranger. Puis-je ouvrir un compte ?
You need your passport and your ARC. | Il vous faut votre passeport et votre titre de séjour.
Do you have a phone number in Taiwan? | Avez-vous un numéro de téléphone à Taïwan ?
My company pays my salary into this account. | Mon entreprise verse mon salaire sur ce compte.
I want to save more money this year. | Je veux économiser davantage cette année.
How much interest do I get? | Combien d'intérêts vais-je recevoir ?
The interest is very low. | Les intérêts sont très bas.
I want to pay my credit card bill. | Je veux payer ma facture de carte de crédit.
Can I pay my bills here? | Puis-je payer mes factures ici ?
Please enter your PIN. | Veuillez saisir votre code PIN.
Take your card and cash. | Reprenez votre carte et vos billets.
Don't forget your card. | N'oublie pas ta carte.
The ATM is out of cash. | Le distributeur n'a plus de billets.
The ATM isn't working. | Le distributeur ne marche pas.
Is there another ATM nearby? | Y a-t-il un autre distributeur à proximité ?
Can I use a foreign card here? | Puis-je utiliser une carte étrangère ici ?
There's an ATM in the convenience store across the street. | Il y a un distributeur dans la supérette en face.
I need some coins. | J'ai besoin de quelques pièces.
Can I change these coins into bills? | Puis-je échanger ces pièces contre des billets ?
Number 25, please go to counter 4. | Numéro 25, guichet 4, s'il vous plaît.
Sorry, the system is down. | Désolé, le système est en panne.
Please come back tomorrow. | Veuillez revenir demain.
How can I help you today? | Que puis-je faire pour vous aujourd'hui ?
I have a question about my account. | J'ai une question sur mon compte.
I want to change my address. | Je veux changer mon adresse.
I changed my phone number. | J'ai changé de numéro de téléphone.
I can't log in to my bank app. | Je n'arrive pas à me connecter à mon appli bancaire.
I didn't get the code. | Je n'ai pas reçu le code.
Can you send the code again? | Pouvez-vous renvoyer le code ?
I want to reset my password. | Je veux réinitialiser mon mot de passe.
Someone stole my wallet. | Quelqu'un a volé mon portefeuille.
Please block my card right away. | Veuillez bloquer ma carte immédiatement.
When will I get my new card? | Quand vais-je recevoir ma nouvelle carte ?
Do you take mobile payment? | Vous acceptez le paiement mobile ?
I'm saving for a new phone. | J'économise pour un nouveau téléphone.
I put a little money in the bank every month. | Je mets un peu d'argent à la banque chaque mois.
I don't have enough money in my account. | Je n'ai pas assez d'argent sur mon compte.
My account is empty. | Mon compte est vide.
Payday is on the fifth. | Le jour de paie est le 5.
I just got paid. | Je viens d'être payé.
I'm broke until payday. | Je suis fauché jusqu'au jour de paie.
Can you lend me 500 dollars? | Tu peux me prêter 500 dollars ?
I'll pay you back tomorrow. | Je te rembourse demain.
I want to get a loan. | Je veux obtenir un prêt.
I put my red envelope money in a savings account. | J'ai mis l'argent de mes enveloppes rouges sur un compte d'épargne.
Let's open an account for our son. | Ouvrons un compte pour notre fils.
Can a child open an account? | Un enfant peut-il ouvrir un compte ?
A parent must come with the child. | Un parent doit accompagner l'enfant.
Where do I sign? | Où dois-je signer ?
Is this the right form? | C'est le bon formulaire ?
Can you help me fill this out? | Pouvez-vous m'aider à remplir ceci ?
Is there an English form? | Y a-t-il un formulaire en anglais ?
The line is too long. I'll come back later. | La file est trop longue. Je reviendrai plus tard.
I want to send money to my family. | Je veux envoyer de l'argent à ma famille.
Keep your PIN secret. | Gardez votre code PIN secret.
Cover the keypad when you type your PIN. | Cachez le clavier quand vous tapez votre code PIN.
How much money is in my account? | Combien d'argent y a-t-il sur mon compte ?
I'd like a new passbook. | Je voudrais un nouveau livret.
My passbook is full. | Mon livret est plein.
Is there a bank in this mall? | Y a-t-il une banque dans ce centre commercial ?
Can I use the ATM inside? | Puis-je utiliser le distributeur à l'intérieur ?
Can I deposit coins at the ATM? | Puis-je déposer des pièces au distributeur ?
The bank is on the second floor. | La banque est au premier étage.
I'd like to open a time deposit. | Je voudrais ouvrir un dépôt à terme.
What's the interest rate for a one-year time deposit? | Quel est le taux d'un dépôt à terme d'un an ?
Can I break the time deposit early? | Puis-je rompre le dépôt à terme plus tôt ?
You'll lose some of the interest if you break it early. | Vous perdrez une partie des intérêts si vous le rompez plus tôt.
Is there a minimum balance? | Y a-t-il un solde minimum ?
There's a monthly fee if your balance falls below 10,000. | Il y a des frais mensuels si votre solde passe sous 10 000.
I'd like to apply for a credit card. | Je voudrais demander une carte de crédit.
Does this card have an annual fee? | Cette carte a-t-elle une cotisation annuelle ?
The annual fee is waived if you use it six times a year. | La cotisation annuelle est offerte si vous l'utilisez six fois par an.
What's my credit limit? | Quelle est ma limite de crédit ?
Can I raise my credit limit temporarily? | Puis-je augmenter temporairement ma limite de crédit ?
Will my card work overseas? | Ma carte fonctionnera-t-elle à l'étranger ?
There's a 1.5% foreign transaction fee. | Il y a des frais de transaction à l'étranger de 1,5 %.
I don't recognize this charge. | Je ne reconnais pas ce débit.
I think my card has been skimmed. | Je pense que ma carte a été clonée.
I'd like to dispute a transaction. | Je voudrais contester une transaction.
We'll freeze the card and send you a new one. | Nous allons bloquer la carte et vous en envoyer une nouvelle.
The refund should appear within seven business days. | Le remboursement devrait apparaître sous sept jours ouvrables.
I paid twice by mistake. | J'ai payé deux fois par erreur.
Can I split this into installments? | Puis-je payer en plusieurs fois ?
Is it interest-free? | C'est sans intérêts ?
Twelve installments with zero interest. | Douze mensualités sans intérêts.
I'll pay the full amount this month. | Je paierai le montant total ce mois-ci.
Never pay only the minimum. | Ne payez jamais seulement le minimum.
I missed the due date. | J'ai raté la date d'échéance.
Can you waive the late fee? | Pouvez-vous annuler les pénalités de retard ?
Set up auto-pay so you don't forget. | Configurez le prélèvement automatique pour ne pas oublier.
I'd like to send a wire transfer to the US. | Je voudrais envoyer un virement aux États-Unis.
What information do you need for an international transfer? | De quelles informations avez-vous besoin pour un virement international ?
I need the recipient's name, bank, account number and SWIFT code. | Il me faut le nom du bénéficiaire, la banque, le numéro de compte et le code SWIFT.
What's the purpose of this remittance? | Quel est l'objet de ce transfert ?
It's for my daughter's tuition. | C'est pour les frais de scolarité de ma fille.
The money hasn't arrived yet. | L'argent n'est pas encore arrivé.
Can you trace the transfer? | Pouvez-vous retrouver le virement ?
The intermediary bank took a fee. | La banque intermédiaire a prélevé des frais.
Transfers after 3:30 will be processed the next business day. | Les virements après 15 h 30 seront traités le jour ouvrable suivant.
I sent money to the wrong account. | J'ai envoyé de l'argent sur le mauvais compte.
Can you reverse it? | Pouvez-vous l'annuler ?
We need the other bank's consent to return the money. | Nous avons besoin de l'accord de l'autre banque pour récupérer l'argent.
I want to buy some Japanese yen. | Je veux acheter des yens.
The rate is better if you buy online. | Le taux est meilleur si vous achetez en ligne.
You can pick up the cash at the airport branch. | Vous pouvez retirer les espèces à l'agence de l'aéroport.
The yen is cheap right now. | Le yen est bon marché en ce moment.
I'd like to open a US dollar account. | Je voudrais ouvrir un compte en dollars américains.
We're thinking about buying an apartment. | Nous pensons acheter un appartement.
How much can we borrow? | Combien pouvons-nous emprunter ?
Usually up to 80 percent of the price. | Généralement jusqu'à 80 % du prix.
How much is the down payment? | À combien s'élève l'apport ?
Is the mortgage rate fixed or variable? | Le taux du prêt immobilier est-il fixe ou variable ?
Most mortgages in Taiwan have a variable rate. | La plupart des prêts immobiliers à Taïwan ont un taux variable.
Can I get a grace period? | Puis-je obtenir une période de grâce ?
During the grace period, you only pay interest. | Pendant la période de grâce, vous ne payez que les intérêts.
What documents do I need for a loan? | Quels documents me faut-il pour un prêt ?
Please bring your tax return and pay slips. | Veuillez apporter votre déclaration d'impôts et vos fiches de paie.
How long will the approval take? | Combien de temps prendra l'approbation ?
Your loan has been approved. | Votre prêt a été approuvé.
Unfortunately, your application was declined. | Malheureusement, votre demande a été refusée.
Could you tell me why? | Pourriez-vous me dire pourquoi ?
I want to pay off my loan early. | Je veux rembourser mon prêt par anticipation.
Is there a penalty for paying early? | Y a-t-il une pénalité en cas de remboursement anticipé ?
I'd like to make an appointment with a loan officer. | Je voudrais prendre rendez-vous avec un conseiller en prêts.
My account has been frozen. Why? | Mon compte a été gelé. Pourquoi ?
Your account was flagged as a possible scam account. | Votre compte a été signalé comme possible compte frauduleux.
I got a text saying my account is locked. | J'ai reçu un SMS disant que mon compte était bloqué.
Banks never ask for your password by phone. | Les banques ne demandent jamais votre mot de passe par téléphone.
Don't click links in text messages. | Ne cliquez pas sur les liens dans les SMS.
Hang up and call 165. | Raccrochez et appelez le 165.
Someone asked me to go to an ATM to cancel an installment plan. | Quelqu'un m'a demandé d'aller à un distributeur pour annuler un paiement échelonné.
That's a classic scam. | C'est une arnaque classique.
The teller stopped me from sending money to a scammer. | Le guichetier m'a empêché d'envoyer de l'argent à un escroc.
May I ask what this withdrawal is for? | Puis-je vous demander à quoi sert ce retrait ?
For large cash withdrawals, we need to ask a few questions. | Pour les retraits importants en espèces, nous devons poser quelques questions.
Please call ahead for withdrawals over 500,000 dollars. | Veuillez appeler à l'avance pour les retraits de plus de 500 000 dollars.
I'd like to switch to e-statements. | Je voudrais passer aux relevés électroniques.
Can I get a statement for the last three months? | Puis-je avoir un relevé des trois derniers mois ?
I need a bank reference letter for my visa. | J'ai besoin d'une attestation bancaire pour mon visa.
Can you issue a proof of deposit in English? | Pouvez-vous émettre une attestation de dépôt en anglais ?
I'd like to set up a standing order for my rent. | Je voudrais mettre en place un virement permanent pour mon loyer.
I want to add a payee in the app. | Je veux ajouter un bénéficiaire dans l'appli.
The daily limit for transfers to new accounts is 50,000. | Le plafond quotidien des virements vers de nouveaux comptes est de 50 000.
Can I raise my transfer limit? | Puis-je augmenter mon plafond de virement ?
I'd like to withdraw cash without my card. | Je voudrais retirer de l'argent sans ma carte.
Using another bank's ATM costs a small fee. | Utiliser le distributeur d'une autre banque coûte des frais modestes.
My financial advisor keeps pushing insurance products. | Mon conseiller financier n'arrête pas de pousser des produits d'assurance.
I'm not interested in that fund, thanks. | Ce fonds ne m'intéresse pas, merci.
What are the fees on this fund? | Quels sont les frais de ce fonds ?
Can I take the brochure home and think about it? | Puis-je emporter la brochure et y réfléchir ?
I'd like to close my account. | Je voudrais fermer mon compte.
Why do you want to close it? | Pourquoi voulez-vous le fermer ?
I'm moving back to my country. | Je retourne dans mon pays.
My account has been dormant for years. | Mon compte est inactif depuis des années.
Can my wife access my account? | Ma femme peut-elle accéder à mon compte ?
Only if it's a joint account. | Seulement s'il s'agit d'un compte joint.
I'd like to rent a safe deposit box. | Je voudrais louer un coffre à la banque.
Do you have any boxes available? | Avez-vous des coffres disponibles ?
My card expires next month. | Ma carte expire le mois prochain.
How do I activate my new card? | Comment activer ma nouvelle carte ?
I want to redeem my reward points. | Je veux utiliser mes points de fidélité.
Which card gives the best cash back? | Quelle carte offre la meilleure remise en argent ?
I'd rather use a debit card so I don't overspend. | Je préfère utiliser une carte de débit pour ne pas trop dépenser.
My credit score went up after I paid off my card. | Ma cote de crédit a augmenté après avoir remboursé ma carte.
As a foreigner, it's hard to get a credit card at first. | En tant qu'étranger, il est difficile d'obtenir une carte de crédit au début.
Start with a secured card to build credit. | Commencez par une carte garantie pour vous construire un historique de crédit.
I'm putting aside 20 percent of my salary. | Je mets de côté 20 % de mon salaire.
How many months of expenses should I keep in savings? | Combien de mois de dépenses dois-je garder en épargne ?
I keep my emergency fund in a high-interest account. | Je garde mon fonds d'urgence sur un compte à taux élevé.
Digital banks often offer higher rates on savings. | Les banques numériques offrent souvent des taux d'épargne plus élevés.
Your transfer is still being processed. | Votre virement est toujours en cours de traitement.
The money should arrive in two to three business days. | L'argent devrait arriver sous deux à trois jours ouvrables.
The central bank surprised markets with a rate hike. | La banque centrale a surpris les marchés avec une hausse des taux.
Higher rates are good for savers but bad for borrowers. | Des taux plus élevés profitent aux épargnants mais pénalisent les emprunteurs.
With inflation at 3%, cash in the bank is losing value. | Avec une inflation de 3 %, l'argent à la banque perd de la valeur.
My mortgage payment jumped after the last hike. | Ma mensualité a bondi après la dernière hausse.
Should I lock in a fixed rate now? | Devrais-je bloquer un taux fixe maintenant ?
It depends on where you think rates are heading. | Cela dépend de l'évolution des taux selon vous.
Taiwan's central bank tightened rules on mortgages for second homes. | La banque centrale de Taïwan a durci les règles des prêts pour les résidences secondaires.
The loan-to-value cap for a second home is lower. | Le plafond de financement pour une résidence secondaire est plus bas.
Banks are rationing mortgage lending this quarter. | Les banques rationnent les prêts immobiliers ce trimestre.
There's a queue for mortgage approvals. | Il y a une file d'attente pour l'approbation des prêts immobiliers.
Your debt-to-income ratio is above our limit. | Votre taux d'endettement dépasse notre limite.
The appraisal came in below the purchase price. | L'expertise est inférieure au prix d'achat.
So you'll need to cover the gap yourself. | Vous devrez donc combler l'écart vous-même.
Refinancing could save you 200,000 over the life of the loan. | Refinancer pourrait vous faire économiser 200 000 sur la durée du prêt.
Factor in the prepayment penalty and appraisal fee before you switch. | Tenez compte de la pénalité de remboursement anticipé et des frais d'expertise avant de changer.
Read the fine print on that zero-interest offer. | Lisez les petits caractères de cette offre sans intérêts.
The zero-interest deal comes with a hefty handling fee. | L'offre sans intérêts s'accompagne de frais de dossier élevés.
Compare the APR, not the advertised rate. | Comparez le TAEG, pas le taux annoncé.
Revolving interest on credit cards can reach 15 percent. | Les intérêts renouvelables sur les cartes de crédit peuvent atteindre 15 %.
He fell behind on payments and the debt snowballed. | Il a pris du retard dans ses paiements et sa dette a fait boule de neige.
She's negotiating a repayment plan with the bank. | Elle négocie un plan de remboursement avec la banque.
Debt negotiation can lower your interest and stretch out the term. | La négociation de dette peut réduire vos intérêts et allonger la durée.
It will hurt your credit for years. | Cela nuira à votre crédit pendant des années.
If the borrower defaults, the guarantor is on the hook. | Si l'emprunteur fait défaut, le garant est responsable.
Never act as a guarantor for someone you don't fully trust. | Ne vous portez jamais garant pour quelqu'un en qui vous n'avez pas entièrement confiance.
Non-performing loans are still low in Taiwan. | Les prêts non performants restent faibles à Taïwan.
Several regional banks collapsed after a run on deposits. | Plusieurs banques régionales se sont effondrées après une ruée sur les dépôts.
Depositors pulled billions out in a single day. | Les déposants ont retiré des milliards en une seule journée.
Social media made the bank run faster than ever. | Les réseaux sociaux ont rendu la ruée bancaire plus rapide que jamais.
The government stepped in to guarantee all deposits. | Le gouvernement est intervenu pour garantir tous les dépôts.
In Taiwan, deposits are insured up to three million dollars per bank. | À Taïwan, les dépôts sont garantis jusqu'à trois millions de dollars par banque.
Spread your money across banks if you have more than that. | Répartissez votre argent entre plusieurs banques si vous avez plus que cela.
Bailouts reward risky behavior. | Les renflouements récompensent les comportements risqués.
Regulators want banks to hold more capital. | Les régulateurs veulent que les banques détiennent plus de fonds propres.
The bank was fined for weak anti-money laundering controls. | La banque a reçu une amende pour des contrôles anti-blanchiment insuffisants.
We're required to ask about the source of these funds. | Nous sommes tenus de vous interroger sur l'origine de ces fonds.
Could you provide documents showing where this money came from? | Pourriez-vous fournir des documents montrant d'où vient cet argent ?
It's from the sale of my apartment. | Il provient de la vente de mon appartement.
Opening an account as a foreigner involves a lot of paperwork. | Ouvrir un compte en tant qu'étranger implique beaucoup de paperasse.
Banks have become stricter because of scam accounts. | Les banques sont devenues plus strictes à cause des comptes frauduleux.
Selling or renting your account to anyone is a crime. | Vendre ou louer son compte à qui que ce soit est un crime.
He was charged as a money mule after lending his bank card. | Il a été poursuivi comme mule financière après avoir prêté sa carte bancaire.
Scammers often pose as bank staff or police. | Les escrocs se font souvent passer pour des employés de banque ou des policiers.
Banks in Taiwan now check on elderly customers making large withdrawals. | Les banques à Taïwan vérifient désormais auprès des clients âgés qui font de gros retraits.
The teller's questions may feel nosy, but they stop a lot of fraud. | Les questions du guichetier peuvent sembler indiscrètes, mais elles empêchent beaucoup de fraudes.
Turn on two-factor authentication and transaction alerts. | Activez l'authentification à deux facteurs et les alertes de transaction.
I got a login alert from a device I don't recognize. | J'ai reçu une alerte de connexion depuis un appareil inconnu.
Freeze the account first, then change all your passwords. | Bloquez d'abord le compte, puis changez tous vos mots de passe.
The merchant refused to refund me, so I filed a chargeback. | Le commerçant a refusé de me rembourser, alors j'ai demandé une rétrofacturation.
Keep all receipts and messages as evidence. | Conservez tous les reçus et messages comme preuves.
The NT dollar has strengthened against the US dollar. | Le dollar taïwanais s'est renforcé face au dollar américain.
A stronger NT dollar hurts exporters. | Un dollar taïwanais plus fort pénalise les exportateurs.
Exporters hedge with forward contracts. | Les exportateurs se couvrent avec des contrats à terme.
Holding US dollar deposits for the interest means taking on currency risk. | Détenir des dépôts en dollars pour les intérêts implique un risque de change.
A high rate means nothing if the currency drops 5 percent. | Un taux élevé ne vaut rien si la devise chute de 5 %.
Buy foreign currency in stages instead of all at once. | Achetez des devises en plusieurs fois plutôt qu'en une seule.
International transfers still take days and pass through several banks. | Les virements internationaux prennent encore des jours et passent par plusieurs banques.
Each intermediary bank takes a cut. | Chaque banque intermédiaire prend sa part.
Ask the sender to choose OUR so the recipient pays no fees. | Demandez à l'expéditeur de choisir OUR pour que le bénéficiaire ne paie aucuns frais.
Fintech apps often offer better exchange rates than traditional banks. | Les applis fintech offrent souvent de meilleurs taux de change que les banques traditionnelles.
Are digital banks as safe as traditional ones? | Les banques numériques sont-elles aussi sûres que les banques traditionnelles ?
They're licensed and covered by deposit insurance too. | Elles sont agréées et couvertes par la garantie des dépôts elles aussi.
Branch visits are falling as more people bank on their phones. | Les visites en agence diminuent à mesure que plus de gens gèrent leur banque sur leur téléphone.
Older customers still prefer to talk to a teller. | Les clients âgés préfèrent encore parler à un guichetier.
Is Taiwan ready to go cashless? | Taïwan est-elle prête à se passer d'espèces ?
Night markets and temples still run mostly on cash. | Les marchés de nuit et les temples fonctionnent encore surtout en espèces.
A central bank digital currency could change how we pay. | Une monnaie numérique de banque centrale pourrait changer notre façon de payer.
Privacy is the biggest concern with a digital currency. | La vie privée est la principale préoccupation liée à une monnaie numérique.
The advisor recommended a structured product I didn't understand. | Le conseiller m'a recommandé un produit structuré que je ne comprenais pas.
If you can't explain it, don't buy it. | Si vous ne pouvez pas l'expliquer, ne l'achetez pas.
What happens to my principal if the market falls? | Qu'arrive-t-il à mon capital si le marché baisse ?
This product is not principal-protected. | Ce produit n'offre pas de garantie en capital.
Many retirees lost money on products that were mis-sold to them. | Beaucoup de retraités ont perdu de l'argent sur des produits qui leur avaient été vendus de manière abusive.
The bank has to assess your risk tolerance first. | La banque doit d'abord évaluer votre tolérance au risque.
Who earns the commission on this product? | Qui touche la commission sur ce produit ?
Ask whether your advisor is paid by commission or by fee. | Demandez si votre conseiller est rémunéré à la commission ou par honoraires.
We set up a trust to manage my mother's money. | Nous avons créé une fiducie pour gérer l'argent de ma mère.
A trust protects older people from scams and family disputes. | Une fiducie protège les personnes âgées contre les arnaques et les conflits familiaux.
After he passed away, the bank froze his accounts. | Après son décès, la banque a gelé ses comptes.
The heirs must agree before the money can be released. | Les héritiers doivent être d'accord avant que l'argent puisse être débloqué.
You'll need a power of attorney to act on his behalf. | Il vous faudra une procuration pour agir en son nom.
Small businesses struggle to get loans without collateral. | Les petites entreprises ont du mal à obtenir des prêts sans garantie.
The credit guarantee fund covers up to 80 percent of the loan. | Le fonds de garantie de crédit couvre jusqu'à 80 % du prêt.
We drew down our credit line to pay suppliers. | Nous avons puisé dans notre ligne de crédit pour payer les fournisseurs.
The bank called in the loan when sales dropped. | La banque a exigé le remboursement du prêt quand les ventes ont chuté.
Banks lend you an umbrella when it's sunny and take it back when it rains. | Les banques vous prêtent un parapluie quand il fait beau et le reprennent quand il pleut.
Ten banks formed a syndicate to finance the new fab. | Dix banques ont formé un syndicat pour financer la nouvelle usine de puces.
Banks earn most of their profit from the gap between lending and deposit rates. | Les banques tirent l'essentiel de leurs profits de l'écart entre taux de prêt et taux de dépôt.
Rate cuts squeeze banks' margins. | Les baisses de taux compriment les marges des banques.
The bank set aside more provisions for bad loans. | La banque a constitué davantage de provisions pour créances douteuses.
Is your bank too big to fail, or just too big? | Votre banque est-elle trop grosse pour faire faillite, ou juste trop grosse ?
Never borrow from loan sharks, no matter how desperate you are. | N'empruntez jamais à des usuriers, même en cas de désespoir.
Online lending apps can charge outrageous fees. | Les applis de prêt en ligne peuvent facturer des frais exorbitants.
Can you walk me through all the fees? | Pouvez-vous m'expliquer tous les frais ?
I'd like that in writing, please. | Je voudrais l'avoir par écrit, s'il vous plaît.
I'm going to shop around before I commit. | Je vais comparer avant de m'engager.
Another bank offered me a lower rate. Can you match it? | Une autre banque m'a proposé un taux plus bas. Pouvez-vous vous aligner ?
As a long-standing customer, I'd expect better terms. | En tant que client de longue date, j'attendrais de meilleures conditions.
I'd like to escalate this complaint. | Je voudrais faire remonter cette réclamation.
If the bank won't help, you can go to the Financial Ombudsman Institution. | Si la banque ne vous aide pas, vous pouvez saisir l'organisme de médiation financière.
Keep a record of every call: the date, the time and the staff member's name. | Gardez une trace de chaque appel : la date, l'heure et le nom de l'employé.
Compound interest works for you when you save and against you when you borrow. | Les intérêts composés jouent pour vous quand vous épargnez et contre vous quand vous empruntez.
Pay yourself first: save before you spend. | Payez-vous d'abord : épargnez avant de dépenser.
Don't keep all your money in one bank. | Ne gardez pas tout votre argent dans la même banque.
The loan officer asked for two years of tax returns. | Le chargé de prêts a demandé deux années de déclarations d'impôts.
Self-employed borrowers face tougher checks. | Les emprunteurs indépendants font l'objet de contrôles plus stricts.
The bank flagged the transfer and asked me to come in person. | La banque a signalé le virement et m'a demandé de venir en personne.
Interest income above a certain amount is taxable. | Les revenus d'intérêts au-delà d'un certain montant sont imposables.
`,
});

addFrench("bank", {
  words: `
save money | économiser de l'argent | On peut économiser de l'argent en cuisinant à la maison.
make a deposit | faire un dépôt | Je voudrais faire un dépôt.
withdrawal | le retrait | Je voudrais faire un retrait, s'il vous plaît.
take out money | retirer de l'argent | Je dois retirer de l'argent au distributeur.
`,
  phrases: `
I'm trying to save money for a trip to Japan. | J'essaie d'économiser pour un voyage au Japon.
I'd like to deposit some money into my account. | Je voudrais déposer de l'argent sur mon compte.
I'd like to make a deposit. | Je voudrais faire un dépôt.
I need to take some money out of the ATM. | Je dois retirer de l'argent au distributeur.
I'd like to make a withdrawal, please. | Je voudrais faire un retrait, s'il vous plaît.
You need your PIN to withdraw money from an ATM. | Il faut votre code PIN pour retirer de l'argent au distributeur.
The hotel requires a deposit. | L'hôtel demande une caution.
How much can I withdraw per day? | Combien est-ce que je peux retirer par jour ?
`,
});
