// Bibliothèque élargie : abdominaux et gainage, mobilité et échauffement, cardio. Même format que ex-haut.js.
// Tout exercice avec sauts porte la famille « impact » : il n'est jamais proposé automatiquement.
import { n } from './library.js';
const JUMP = 'Exercice avec sauts : à éviter si un genou, une cheville ou le dos est sensible.';

// ---------- Abdominaux et gainage ----------
n('pallof-press*', 'Développé Pallof', 'abdos', 'twist', 'obliques abdos', 'deltoides', 'élastiques', 'gainage', 1, 1, '3x8-12', 'epaule1',
  'De profil à l’élastique fixé à hauteur de poitrine, mains contre le sternum.|Tends les bras devant toi sans te laisser tourner.|Reviens lentement, puis change de côté.',
  'Le but est de résister à la rotation', 'Laisser le buste pivoter|Hausser les épaules', 'Rapproche-toi du point de fixation.', 'Tiens 5 secondes bras tendus.', 'Teste la fixation de l’élastique.');
n('cable-crunch', 'Enroulement à genoux, poulie', 'abdos', 'crunch', 'abdos', 'obliques', 'poulie', 'iso', 2, 2, '3x10-15', 'dos1 nuque1 genou1',
  'À genoux face à la poulie haute, corde de chaque côté de la tête.|Enroule le buste vers les cuisses en soufflant.|Remonte lentement.',
  'Le bassin reste immobile', 'S’asseoir sur les talons|Tirer avec les bras', 'Charge minimale.', 'Tiens 2 secondes en bas.');
n('cable-chop*', 'Rotation de haut en bas, poulie', 'abdos', 'twist', 'obliques', 'abdos deltoides', 'poulie', 'poly', 2, 2, '3x10-12', 'dos1 epaule1',
  'De profil à la poulie haute, mains jointes sur la poignée.|Tire en diagonale vers la hanche opposée, en tournant le buste.|Reviens lentement, puis change de côté.',
  'Les hanches accompagnent le mouvement', 'Tirer avec les bras seulement|Arrondir le dos', 'Charge minimale.', 'Retour en 4 secondes.');
n('reverse-crunch', 'Enroulement du bassin', 'abdos', 'crunch', 'abdos', 'flechisseurs', 'tapis', 'iso', 2, 2, '3x8-12', 'dos1 nuque1',
  'Sur le dos, genoux pliés au-dessus des hanches.|Enroule le bassin pour amener les genoux vers la poitrine.|Redescends vertèbre par vertèbre.',
  'Petit mouvement, sans élan', 'Lancer les jambes|Appuyer sur la nuque', 'Amplitude réduite.', 'Descente en 4 secondes.');
n('bicycle-crunch', 'Vélo au sol', 'abdos', 'twist', 'obliques abdos', 'flechisseurs', 'tapis', 'iso', 2, 2, '3x12-16', 'dos1 nuque1 hanche1',
  'Sur le dos, mains aux tempes, genoux pliés levés.|Rapproche une épaule du genou opposé pendant que l’autre jambe s’allonge.|Alterne lentement.',
  'C’est l’épaule qui tourne, pas le coude', 'Tirer sur la nuque|Pédaler trop vite', 'Pieds plus hauts.', 'Tiens 2 secondes de chaque côté.');
n('leg-lowers', 'Descentes de jambes', 'abdos', 'deadbug', 'abdos', 'flechisseurs', 'tapis', 'iso', 2, 2, '3x6-10', 'dos2 hanche1',
  'Sur le dos, jambes vers le plafond, bas du dos plaqué.|Descends les jambes lentement, tant que le dos reste au sol.|Remonte.',
  'Arrête-toi avant que le dos se creuse', 'Creuser le dos|Laisser tomber les jambes', 'Genoux pliés, ou une jambe à la fois.', 'Descente en 5 secondes.');
n('bar-rollout', 'Roulé de barre à genoux', 'abdos', 'plank', 'abdos', 'dorsaux deltoides', 'barre tapis', 'gainage', 3, 3, '3x4-8', 'dos2 epaule2 genou1 poignet1',
  'À genoux, mains sur une barre munie de disques ronds.|Fais-la rouler devant toi, bassin rentré.|Reviens en tirant avec le ventre.',
  'Va moins loin plutôt que de creuser le dos', 'Laisser tomber le bassin|Plier les bras', 'Roule vers un mur qui limite l’amplitude.', 'Pause d’une seconde en avant.');
n('bear-hold', 'Position de l’ours', 'abdos', 'plank', 'abdos', 'quadris deltoides', 'tapis', 'gainage', 1, 2, '3x20s', 'poignet1 epaule1 genou1',
  'À quatre pattes, mains sous les épaules, orteils au sol.|Décolle les genoux de quelques centimètres.|Tiens, dos plat, en respirant.',
  'Genoux près du sol', 'Lever les fesses|Arrondir le dos', 'Tiens 10 secondes.', 'Décolle une main ou un pied.');
n('suitcase-carry*', 'Marche, une charge d’un seul côté', 'abdos', 'carry', 'obliques avantbras', 'moyen trapSup', 'kettlebell', 'poly', 1, 2, '3x30s', 'dos1 poignet1 cheville1',
  'Un kettlebell dans une seule main, bras tendu.|Marche droit, sans te pencher.|Repose dos plat, puis change de côté.',
  'Épaules à la même hauteur', 'Pencher le buste|Laisser la charge toucher la jambe', 'Charge plus légère.', 'Marche plus lentement.');
n('db-side-bend*', 'Inclinaisons latérales, haltère', 'abdos', 'side-flex', 'obliques', 'lombaires', 'haltères', 'iso', 1, 1, '3x10-15', 'dos1',
  'Debout, un haltère dans une main, l’autre sur la hanche.|Incline-toi du côté de l’haltère.|Remonte droit, puis change de côté.',
  'Reste dans un seul plan, comme entre deux vitres', 'Se pencher en avant|Aller trop loin', 'Haltère plus léger.', 'Descente en 3 secondes.');
n('heel-touch', 'Touches de talons', 'abdos', 'crunch', 'obliques', 'abdos', 'tapis', 'iso', 1, 1, '3x12-20', 'dos1 nuque1',
  'Sur le dos, genoux pliés, épaules à peine décollées.|Touche un talon, puis l’autre, en glissant sur le côté.|Garde le ventre serré.',
  'Regard vers le plafond', 'Tirer sur la nuque|Décoller tout le dos', 'Repose la tête entre deux touches.', 'Tiens 2 secondes de chaque côté.');
n('v-up', 'V au sol', 'abdos', 'crunch', 'abdos flechisseurs', 'quadris', 'tapis', 'iso', 3, 3, '3x5-10', 'dos2 nuque1 hanche1',
  'Sur le dos, bras derrière la tête, jambes tendues.|Monte en même temps le buste et les jambes, mains vers les pieds.|Redescends lentement.',
  'Souffle en montant', 'Donner de l’élan|Laisser tomber les jambes', 'Genoux pliés.', 'Ne pose pas les talons.');
n('kb-windmill*', 'Moulin au kettlebell', 'abdos', 'side-flex', 'obliques', 'deltoides moyen ischios', 'kettlebell', 'poly', 3, 2, '3x4-6', 'epaule2 dos1 hanche1',
  'Kettlebell bras tendu au-dessus de la tête, pieds tournés du côté opposé.|Recule la hanche et descends l’autre main le long de la jambe.|Remonte en gardant le bras vertical, puis change de côté.',
  'Regarde le kettlebell du début à la fin', 'Plier le bras levé|Arrondir le dos', 'Sans charge.', 'Pause de 2 secondes en bas.', 'Apprends le geste sans charge.');
n('half-getup*', 'Demi-relevé turc', 'abdos', 'carry', 'abdos obliques', 'deltoides triceps', 'kettlebell tapis', 'poly', 3, 2, '3x3-5', 'epaule2 poignet1 dos1',
  'Sur le dos, kettlebell bras tendu vers le plafond, genou du même côté plié.|Roule sur le coude opposé, puis sur la main.|Redescends par les mêmes étapes, puis change de côté.',
  'Le bras chargé reste vertical', 'Se relever d’un coup|Quitter la charge des yeux', 'Sans charge, ou une chaussure sur le poing.', 'Tiens 3 secondes en appui sur la main.', 'Apprends le geste sans charge, espace dégagé.');
n('flutter-kick', 'Battements de jambes', 'abdos', 'deadbug', 'abdos flechisseurs', 'quadris', 'tapis', 'gainage', 2, 2, '3x20s', 'dos2 hanche1',
  'Sur le dos, mains sous les fesses, jambes décollées.|Fais de petits battements alternés.|Garde le bas du dos plaqué.',
  'Plus les jambes sont hautes, plus c’est accessible', 'Creuser le dos|Bloquer la respiration', 'Jambes plus hautes.', 'Jambes plus près du sol.');

// ---------- Mobilité et échauffement ----------
n('lunge-rotation', 'Fente avec rotation du buste', 'mobilite', 'mob-bas', 'flechisseurs trapezes', 'fessiers ischios', 'tapis', 'mob', 2, 1, '1x60s', 'hanche1 genou1 poignet1 dos1',
  'En grande fente, mains au sol de chaque côté du pied avant.|Ouvre un bras vers le plafond en tournant le buste.|Repose, puis change de côté à mi-temps.',
  'La jambe arrière reste active', 'Forcer la rotation|Laisser le genou avant rentrer', 'Genou arrière au sol.', 'Tiens 3 respirations bras ouvert.');
n('inchworm', 'Marche de la chenille', 'mobilite', 'mob-bas', 'ischios abdos', 'deltoides mollets', 'tapis', 'mob', 2, 2, '1x4-6', 'poignet1 epaule1 dos1',
  'Debout, penche-toi et pose les mains au sol, genoux souples.|Avance les mains jusqu’à la planche.|Reviens en marchant avec les mains, puis redresse-toi.',
  'Plie les genoux autant que nécessaire', 'Creuser le dos en planche|Aller trop vite', 'Mains sur une chaise.', 'Ajoute une pompe en planche.');
n('thread-needle', 'Enfiler l’aiguille', 'mobilite', 'mob-haut', 'trapezes', 'deltArr obliques', 'tapis', 'mob', 1, 1, '1x60s', 'epaule1 genou1 nuque1',
  'À quatre pattes, mains sous les épaules.|Glisse un bras sous l’autre, jusqu’à poser l’épaule.|Reviens, puis change de côté à mi-temps.',
  'Les hanches restent au-dessus des genoux', 'Appuyer sur la tête|Reculer le bassin', 'Amplitude réduite.', 'Ouvre ensuite le bras vers le plafond.');
n('hip-90-90', 'Rotations de hanches, assis en 90-90', 'mobilite', 'mob-bas', 'fessiers adducteurs', 'moyen flechisseurs', 'tapis', 'mob', 2, 1, '1x60s', 'hanche1 genou1',
  'En position assise, pieds écartés, mains en appui derrière toi.|Laisse tomber les deux genoux d’un côté.|Passe lentement de l’autre côté.',
  'Les talons restent en place', 'Forcer sur les genoux|S’affaisser en arrière', 'Amplitude réduite.', 'Sans les mains.');
n('down-dog', 'Chien tête en bas', 'mobilite', 'mob-bas', 'ischios mollets', 'dorsaux deltoides', 'tapis', 'mob', 1, 1, '1x40s', 'poignet1 epaule1',
  'À quatre pattes, puis pousse les fesses vers le haut.|Allonge le dos, genoux un peu pliés.|Presse un talon après l’autre vers le sol.',
  'Le dos long compte plus que les jambes tendues', 'Arrondir le dos|Hausser les épaules', 'Mains sur une chaise.', 'Lève une jambe.');
n('band-passover', 'Passage d’épaules à l’élastique', 'mobilite', 'mob-haut', 'pecs deltoides', 'trapezes', 'élastiques', 'mob', 1, 1, '1x6-10', 'epaule1',
  'Debout, élastique tenu très large devant toi.|Monte les bras tendus, puis passe-les derrière si c’est confortable.|Reviens par le même chemin.',
  'Prise plus large si ça tire', 'Cambrer|Forcer le passage', 'Arrête-toi au-dessus de la tête.', 'Rapproche un peu les mains.');
n('counter-lat-stretch', 'Étirement du dos, mains en appui', 'mobilite', 'mob-haut', 'dorsaux', 'ischios deltoides', 'corps', 'mob', 1, 1, '1x40s', 'epaule1 dos1',
  'Mains sur un plan de travail, recule les pieds.|Plie les hanches et laisse descendre la poitrine.|Respire dans les côtes.',
  'Oreilles entre les bras', 'Creuser le bas du dos|Verrouiller les genoux', 'Mains plus haut, contre un mur.', 'Décale les mains d’un côté.');
n('pigeon', 'Posture du pigeon', 'mobilite', 'mob-bas', 'fessiers', 'flechisseurs', 'tapis', 'mob', 2, 1, '1x60s', 'genou2 hanche1',
  'À quatre pattes, avance un genou vers la main du même côté.|Allonge l’autre jambe derrière toi.|Incline le buste, puis change de côté à mi-temps.',
  'Un coussin sous la fesse avant aide beaucoup', 'Basculer sur un côté|Forcer sur le genou', 'Étirement des fessiers sur le dos.', 'Avance un peu le buste.', 'Si le genou avant tire, choisis la version sur le dos.');
n('triceps-stretch', 'Étirement des triceps', 'mobilite', 'mob-haut', 'triceps', 'dorsaux', 'corps', 'mob', 1, 1, '1x40s', 'epaule1 coude1',
  'Un bras levé, coude plié, main dans le dos.|L’autre main guide doucement le coude.|Respire, puis change de côté à mi-temps.',
  'Côtes basses', 'Cambrer|Pousser la tête en avant', 'Garde le coude devant toi.', 'Incline un peu le buste.');
n('windshield', 'Essuie-glaces, genoux pliés', 'mobilite', 'mob-bas', 'lombaires obliques', 'moyen', 'tapis', 'mob', 1, 1, '1x40s', 'dos1 hanche1',
  'Sur le dos, bras en croix, genoux pliés, pieds au sol.|Laisse tomber les genoux d’un côté.|Reviens et change de côté.',
  'Les épaules restent au sol', 'Aller trop vite|Forcer la descente', 'Amplitude réduite.', 'Pieds décollés du sol.');
n('torso-twist', 'Rotations du buste, debout', 'mobilite', 'mob-haut', 'obliques trapezes', '', 'corps', 'mob', 1, 1, '1x30s', 'dos1',
  'Debout, genoux souples, bras croisés sur la poitrine.|Tourne le buste d’un côté, puis de l’autre.|Laisse le regard suivre.',
  'Bassin face devant', 'Donner de l’élan|Verrouiller les genoux', 'En position assise.', 'Bras tendus sur les côtés.');
n('shoulder-rolls', 'Roulements d’épaules', 'mobilite', 'mob-haut', 'trapezes trapSup', 'deltoides', 'corps', 'mob', 1, 1, '1x30s', 'epaule1',
  'Debout ou en position assise, bras relâchés.|Monte les épaules, recule-les, puis descends-les.|Fais de grands cercles lents.',
  'Expire quand les épaules descendent', 'Aller trop vite|Crisper les mains', 'Cercles plus petits.', 'Une épaule après l’autre.');
n('rock-back', 'Bascule arrière à quatre pattes', 'mobilite', 'mob-bas', 'adducteurs fessiers', 'lombaires', 'tapis', 'mob', 1, 1, '1x8-10', 'genou1 poignet1 hanche1',
  'À quatre pattes, genoux un peu écartés, dos plat.|Recule les fesses vers les talons sans arrondir le dos.|Reviens lentement.',
  'Une bonne préparation au squat', 'Arrondir le bas du dos|S’affaisser sur les bras', 'Amplitude réduite.', 'Genoux plus écartés.');
n('seated-twist', 'Torsion en position assise', 'mobilite', 'mob-haut', 'obliques lombaires', 'fessiers trapezes', 'tapis', 'mob', 1, 1, '1x60s', 'dos1 hanche1',
  'En position assise au sol, une jambe tendue, l’autre pied posé de l’autre côté.|Tourne le buste vers le genou plié.|Respire, puis change de côté à mi-temps.',
  'Grandis-toi avant de tourner', 'Arrondir le dos|Tirer avec le bras', 'Sur une chaise.', 'Tourne un peu plus à chaque expiration.');
n('frog-stretch', 'Étirement de la grenouille', 'mobilite', 'mob-bas', 'adducteurs', 'fessiers', 'tapis', 'mob', 2, 1, '1x40s', 'hanche2 genou1',
  'À quatre pattes, écarte les genoux, pieds dans l’axe des genoux.|Pose les avant-bras et recule un peu les fesses.|Respire sans forcer.',
  'Un tapis épais sous les genoux', 'Creuser le dos|Forcer l’ouverture', 'Genoux moins écartés.', 'Petites bascules d’avant en arrière.');

// ---------- Cardio ----------
n('rower', 'Rameur', 'cardio', 'walk', 'coeur', 'dorsaux quadris ischios trapezes', 'cardio', 'cardio', 2, 2, '1x600s', 'dos1 genou1 epaule1',
  'Pieds sanglés, dos droit, bras tendus.|Pousse avec les jambes, incline un peu le buste, puis tire vers les côtes.|Reviens dans l’ordre inverse : bras, buste, jambes.',
  'Jambes, buste, bras, puis l’inverse', 'Tirer avec le dos arrondi|Plier les genoux trop tôt au retour', '5 minutes, résistance basse.', 'Alterne 1 min soutenue, 2 min douces.');
n('stair-climber', 'Simulateur d’escalier', 'cardio', 'steps', 'coeur', 'fessiers quadris mollets', 'cardio', 'cardio', 2, 2, '1x600s', 'genou1 cheville1 hanche1',
  'Commence lentement, buste droit.|Pose tout le pied sur chaque marche.|Ralentis pendant les 2 dernières minutes.',
  'Mains posées, sans s’appuyer', 'S’accrocher aux rampes|Monter sur la pointe des pieds', '5 minutes, vitesse minimale.', 'Alterne deux vitesses.');
n('ski-erg', 'Tirage de ski sur appareil', 'cardio', 'walk', 'coeur', 'dorsaux triceps abdos', 'cardio', 'cardio', 2, 2, '1x300s', 'epaule1 dos1',
  'Debout face à l’appareil, bras levés, poignées en mains.|Tire vers les hanches en pliant un peu le buste et les genoux.|Remonte en te grandissant.',
  'Le ventre lance le mouvement', 'Tirer avec les bras seulement|Arrondir le dos', '2 minutes, résistance basse.', 'Alterne 30 s soutenues, 1 min douce.');
n('stairs', 'Montées d’escalier', 'cardio', 'steps', 'coeur', 'fessiers quadris mollets', 'corps', 'cardio', 1, 2, '1x300s', 'genou1 cheville1 hanche1',
  'Monte à une allure régulière, une main près de la rampe.|Pose tout le pied.|Redescends en marchant pour récupérer.',
  'Tu dois pouvoir dire quelques mots', 'Descendre en courant|Partir trop vite', 'Un étage à la fois.', 'Ajoute un étage.');
n('jump-rope', 'Corde à sauter', 'cardio', 'impact', 'coeur mollets', 'avantbras deltoides', 'corde', 'cardio', 2, 3, '6x30s', 'genou2 cheville2 poignet1',
  'Coudes près du corps, la corde tourne avec les poignets.|Saute bas, sur l’avant des pieds.|Atterris genoux souples, sans bruit.',
  'Sauts de 2 cm, pas plus', 'Sauter trop haut|Tourner avec les bras', 'Un pas après l’autre, sans corde.', 'Ajoute 10 secondes.', JUMP);
n('jumping-jack', 'Jumping jacks', 'cardio', 'impact', 'coeur', 'deltoides moyen mollets', 'corps', 'cardio', 2, 2, '4x30s', 'genou2 cheville2 epaule1',
  'Debout, bras le long du corps.|Saute en écartant les pieds et en levant les bras.|Reviens en sautant, genoux souples.',
  'Atterris sans bruit', 'Jambes raides à l’arrivée|Genoux qui rentrent', 'Jumping jack sans saut.', 'Accélère un peu.', JUMP);
n('high-knees', 'Montées de genoux rapides', 'cardio', 'impact', 'coeur flechisseurs', 'quadris mollets', 'corps', 'cardio', 2, 3, '4x20s', 'genou2 cheville2 hanche1',
  'Cours sur place, sur l’avant des pieds.|Monte les genoux vers la hauteur des hanches.|Les bras accompagnent.',
  'Buste droit', 'Se pencher en arrière|Taper des pieds', 'Marche sur place active.', 'Ajoute 5 secondes.', JUMP);
n('butt-kicks', 'Talons-fesses', 'cardio', 'impact', 'coeur ischios', 'mollets', 'corps', 'cardio', 1, 2, '3x30s', 'genou1 cheville1',
  'Trottine sur place.|Ramène les talons vers les fesses, en alternant.|Garde le buste droit.',
  'Cuisses à la verticale', 'Se pencher en avant|Atterrir sur les talons', 'En marchant, sans saut.', 'Accélère un peu.', JUMP);
n('burpee', 'Burpee', 'cardio', 'impact', 'coeur', 'quadris pecs triceps abdos', 'corps tapis', 'cardio', 3, 3, '4x20s', 'genou2 poignet2 epaule2 dos1 cheville2',
  'Accroupis-toi, mains au sol, puis envoie les pieds en planche.|Ramène les pieds sous toi.|Redresse-toi en sautant, bras levés.',
  'Garde le ventre serré en planche', 'Laisser tomber le bassin|Atterrir jambes raides', 'Burpee sans saut.', 'Ajoute une pompe.', JUMP);
n('step-burpee', 'Burpee sans saut', 'cardio', 'cardio', 'coeur', 'quadris abdos deltoides', 'corps tapis', 'cardio', 2, 2, '4x30s', 'genou1 poignet1 epaule1 dos1 hanche1',
  'Accroupis-toi et pose les mains au sol.|Recule un pied, puis l’autre, jusqu’à la planche.|Reviens pied par pied et redresse-toi, bras levés.',
  'Un mouvement après l’autre, sans courir', 'Creuser le dos en planche|Arrondir le dos pour se relever', 'Mains sur une chaise stable.', 'Accélère un peu.');
n('skater-step', 'Pas du patineur, sans saut', 'cardio', 'cardio', 'coeur moyen', 'fessiers quadris', 'corps', 'cardio', 1, 2, '4x30s', 'genou1 hanche1 cheville1',
  'Fais un grand pas sur le côté.|Croise l’autre pied derrière et incline un peu le buste.|Repars de l’autre côté.',
  'Le genou d’appui reste stable', 'Laisser le genou rentrer|Arrondir le dos', 'Pas plus courts.', 'Touche le sol avec la main.');
n('step-cardio', 'Step rythmé', 'cardio', 'cardio', 'coeur', 'quadris fessiers mollets', 'corps', 'cardio', 1, 2, '4x45s', 'genou1 cheville1 hanche1',
  'Devant une marche basse et stable.|Monte un pied, puis l’autre, et redescends dans le même ordre.|Change de pied de départ à mi-temps.',
  'Pose tout le pied', 'Regarder ses pieds en permanence|Marche trop haute', 'Rythme plus lent.', 'Ajoute les bras.');
n('front-kicks', 'Coups de pied avant, lents', 'cardio', 'cardio', 'coeur flechisseurs', 'quadris abdos', 'corps', 'cardio', 1, 1, '3x30s', 'genou1 hanche1 cheville1',
  'En garde, poings près du visage.|Monte un genou, puis tends la jambe sans la verrouiller.|Repose et alterne.',
  'Équilibre d’abord, hauteur ensuite', 'Verrouiller le genou|Se pencher en arrière', 'Coups de pied plus bas.', 'Ajoute deux directs entre les coups de pied.');
n('squat-punch', 'Demi-squats et directs', 'cardio', 'cardio', 'coeur', 'quadris fessiers deltoides', 'corps', 'cardio', 1, 2, '4x30s', 'genou1 epaule1 coude1',
  'Pieds largeur d’épaules, poings en garde.|Fais un petit squat.|En remontant, envoie un direct de chaque bras.',
  'Souffle à chaque direct', 'Descendre trop bas|Verrouiller les coudes', 'Sans squat.', 'Un peu plus vite.');
n('squat-jump', 'Squats sautés', 'cardio', 'impact', 'coeur quadris', 'fessiers mollets', 'corps', 'cardio', 3, 3, '4x15s', 'genou2 cheville2 dos1 hanche1',
  'Descends en demi-squat, dos droit.|Saute en poussant dans tout le pied.|Atterris en douceur et amortis.',
  'Réception silencieuse', 'Atterrir genoux rentrés|Enchaîner sans contrôle', 'Squats rapides, sans saut.', 'Ajoute 5 secondes.', JUMP);
n('bear-crawl', 'Marche de l’ours', 'cardio', 'cardio', 'coeur abdos', 'deltoides quadris', 'corps tapis', 'cardio', 2, 2, '3x20s', 'poignet2 epaule1 genou1',
  'À quatre pattes, genoux décollés de quelques centimètres.|Avance la main et le pied opposés.|Fais quelques pas, puis recule.',
  'Dos plat, petits pas', 'Lever les fesses|Croiser les pieds', 'Position de l’ours, sans avancer.', 'Ralentis encore.');
n('db-thruster', 'Squat et poussée, haltères', 'cardio', 'power', 'quadris deltoides coeur', 'fessiers triceps abdos', 'haltères', 'poly', 2, 3, '3x8-12', 'genou2 epaule2 dos1 coude1',
  'Haltères aux épaules, descends en squat.|Remonte et pousse les haltères vers le plafond dans le même élan.|Ramène-les aux épaules en redescendant.',
  'Les jambes aident les bras', 'Se pencher en avant|Cambrer en haut', 'Haltères très légers.', 'Pause d’une seconde en bas.');
n('kb-clean*', 'Épaulé au kettlebell', 'cardio', 'power', 'fessiers coeur', 'ischios biceps trapSup avantbras', 'kettlebell', 'poly', 3, 3, '4x5-8', 'dos2 poignet1 coude1 epaule1',
  'Kettlebell entre les pieds, dos plat, une main sur l’anse.|Pousse les hanches et guide-le près du corps jusqu’à l’épaule.|Redescends-le entre les jambes, puis change de côté.',
  'Il tourne autour de la main, il ne tape pas l’avant-bras', 'Tirer avec le bras|Laisser la charge s’éloigner', 'Swing à deux mains.', 'Ajoute un développé.', 'Technique à apprendre avec un coach avant de charger.');
n('kb-snatch*', 'Arraché au kettlebell', 'cardio', 'power', 'fessiers coeur deltoides', 'ischios trapSup abdos', 'kettlebell', 'poly', 3, 3, '4x4-6', 'dos2 epaule2 poignet1 coude1',
  'Pars comme pour un swing, à une main.|Projette les hanches et guide le kettlebell près du corps jusqu’au-dessus de la tête.|Redescends-le en contrôlant, puis change de côté.',
  'La main passe autour de l’anse en haut', 'Bras loin du corps|Cambrer en haut', 'Épaulé au kettlebell.', 'Pause de 2 secondes en haut.', 'Technique à apprendre avec un coach avant de charger.');
