// Bibliothèque élargie, bas du corps : quadriceps, ischio-jambiers, fessiers, adducteurs et abducteurs, mollets.
// Même format que ex-haut.js.
import { n } from './library.js';
const KNEE = 'Sollicite fortement les genoux : réduis l’amplitude au moindre inconfort.';
const COACH = 'Technique à apprendre avec un coach avant de charger.';

// ---------- Quadriceps ----------
n('front-squat', 'Squat avant à la barre', 'jambes', 'squat', 'quadris', 'fessiers abdos lombaires', 'barre', 'poly', 3, 3, '3x6-8', 'genou2 dos1 poignet1 cheville1 hanche1',
  'Barre sur l’avant des épaules, coudes hauts devant toi.|Descends entre les jambes, buste droit.|Remonte en gardant les coudes hauts.',
  'Tout le pied reste au sol', 'Laisser tomber les coudes|Décoller les talons', 'Squat avec haltère contre la poitrine.', 'Pause d’une seconde en bas.', `${KNEE} ${COACH}`);
n('hack-squat', 'Hack squat à la machine', 'jambes', 'squat', 'quadris', 'fessiers', 'machine', 'poly', 2, 3, '3x8-12', 'genou2 hanche1 dos1',
  'Dos et bassin plaqués, pieds largeur de bassin, au milieu du plateau.|Descends en gardant les genoux dans l’axe des pieds.|Pousse dans tout le pied, sans verrouiller.',
  'Le bassin ne se décolle pas', 'Descendre trop bas|Verrouiller les genoux', 'Demi-amplitude, charge légère.', 'Descente en 4 secondes.', KNEE);
n('walking-lunge', 'Fentes marchées', 'jambes', 'squat', 'quadris fessiers', 'ischios moyen mollets', 'haltères', 'poly', 2, 3, '3x8-12', 'genou2 hanche1 cheville1',
  'Haltères le long du corps, fais un grand pas en avant.|Descends jusqu’à ce que le genou arrière approche du sol.|Pousse dans le pied avant et enchaîne avec l’autre jambe.',
  'Buste droit, pas sur deux rails', 'Poser les pieds sur une seule ligne|Laisser le genou rentrer', 'Sans haltères, pas plus courts.', 'Pause d’une seconde en bas.', KNEE);
n('step-up*', 'Montées sur une marche', 'jambes', 'squat', 'quadris fessiers', 'moyen mollets', 'corps', 'poly', 1, 2, '3x8-10', 'genou1 hanche1 cheville1',
  'Pied entier posé sur une marche stable.|Monte en poussant dans ce pied, sans élan de l’autre jambe.|Redescends lentement, puis change de côté.',
  'Le genou suit la direction des orteils', 'Pousser avec la jambe du bas|Redescendre en tombant', 'Marche plus basse, main sur une rampe.', 'Marche plus haute, ou haltères.');
n('step-down*', 'Descente contrôlée d’une marche', 'jambes', 'squat', 'quadris', 'moyen fessiers', 'corps', 'poly', 2, 2, '3x6-8', 'genou2 hanche1 cheville1',
  'Debout sur une marche basse, un pied dans le vide.|Plie la jambe d’appui pour effleurer le sol avec le talon.|Remonte sans pousser sur l’autre pied, puis change de côté.',
  'Bassin horizontal', 'Laisser le genou rentrer|Descendre trop vite', 'Marche plus basse, main en appui.', 'Descente en 4 secondes.', KNEE);
n('heel-squat', 'Squat, talons surélevés', 'jambes', 'squat', 'quadris', 'fessiers abdos', 'haltères', 'poly', 2, 2, '3x10-12', 'genou2 hanche1',
  'Talons sur une cale ou deux disques, haltère contre la poitrine.|Descends buste droit, genoux vers l’avant.|Remonte sans verrouiller les genoux.',
  'La cale déplace le travail vers l’avant des cuisses', 'Se pencher en avant|Rebondir en bas', 'Sans charge, demi-amplitude.', 'Descente en 4 secondes.', KNEE);
n('spanish-squat', 'Squat tenu, élastique derrière les genoux', 'jambes', 'squat', 'quadris', 'fessiers', 'élastiques', 'poly', 2, 2, '3x20s', 'genou1',
  'Élastique solide fixé devant toi, passé derrière les genoux.|Recule pour le tendre, puis descends, tibias verticaux.|Tiens la position, buste droit.',
  'L’élastique retient les tibias', 'Avancer les genoux|Fixation trop haute', 'Reste plus haut.', 'Descends un peu plus bas.', 'Teste la fixation avant de te pencher en arrière.');
n('zercher-squat', 'Squat, barre au creux des coudes', 'jambes', 'squat', 'quadris fessiers', 'abdos lombaires ischios', 'barre', 'poly', 3, 3, '3x6-8', 'genou2 dos2 coude1 hanche1',
  'Barre au creux des coudes, bras contre le buste.|Descends en gardant le dos droit.|Remonte en poussant dans tout le pied.',
  'Une serviette autour de la barre protège les coudes', 'Arrondir le haut du dos|Laisser la barre s’éloigner', 'Squat avec haltère contre la poitrine.', 'Pause d’une seconde en bas.', `${KNEE} ${COACH}`);
n('band-tke*', 'Fin d’extension du genou, élastique', 'jambes', 'knee-ext', 'quadris', '', 'élastiques', 'iso', 1, 1, '3x12-15', 'genou1',
  'Élastique fixé devant toi, passé derrière un genou un peu plié.|Tends la jambe en contractant la cuisse.|Relâche lentement, puis change de côté.',
  'Le pied reste à plat', 'Donner un coup de genou|Tourner le pied', 'Élastique plus souple.', 'Tiens 3 secondes jambe tendue.');
n('sissy-squat', 'Sissy squat avec appui', 'jambes', 'knee-ext', 'quadris', 'abdos flechisseurs', 'corps', 'iso', 3, 3, '3x5-8', 'genou2 cheville1',
  'Une main en appui, pieds largeur de bassin, talons levés.|Avance les genoux et recule le buste, corps droit des genoux aux épaules.|Remonte en serrant les cuisses.',
  'Petite amplitude au début', 'Casser le bassin|Descendre trop bas', 'Extension du genou à l’élastique.', 'Descente en 4 secondes.', 'Contrainte très forte sur les genoux : à éviter au moindre antécédent.');
n('leg-press-one*', 'Presse à cuisses, une jambe', 'jambes', 'squat', 'quadris fessiers', 'ischios moyen', 'machine', 'poly', 2, 2, '3x8-12', 'genou2 dos1 hanche1',
  'Dos plaqué, un pied au milieu du plateau, l’autre au sol.|Plie la jambe, genou dans l’axe du pied.|Pousse sans verrouiller, puis change de côté.',
  'Bassin bien à plat', 'Tourner le bassin|Charger comme à deux jambes', 'Charge minimale.', 'Descente en 4 secondes.', KNEE);
n('reverse-nordic', 'Bascule arrière à genoux', 'jambes', 'knee-ext', 'quadris', 'flechisseurs abdos', 'tapis', 'iso', 3, 2, '3x5-8', 'genou2 cheville1',
  'À genoux sur un tapis épais, corps droit, fessiers serrés.|Incline tout le corps vers l’arrière, lentement.|Reviens en serrant les cuisses.',
  'Alignement genoux, hanches, épaules', 'S’asseoir sur les talons|Cambrer', 'Incline-toi très peu.', 'Descente en 5 secondes.', KNEE);
n('split-squat-db*', 'Fente fixe, haltères', 'jambes', 'squat', 'quadris fessiers', 'moyen ischios', 'haltères', 'poly', 2, 2, '3x8-10', 'genou2 hanche1 cheville1',
  'Un pied loin devant l’autre, haltères le long du corps.|Descends à la verticale.|Remonte en poussant dans le pied avant, puis change de côté.',
  'Le poids reste sur la jambe avant', 'Se pencher en avant|Pieds alignés sur une corde', 'Sans charge, avec un appui.', 'Descente en 4 secondes.', KNEE);

// ---------- Ischio-jambiers ----------
n('deadlift', 'Soulevé de terre', 'jambes', 'power', 'ischios fessiers lombaires', 'quadris trapSup dorsaux avantbras', 'barre', 'poly', 3, 3, '3x5-6', 'dos2 genou1 hanche1 poignet1',
  'Barre au-dessus du milieu des pieds, mains juste à l’extérieur des jambes.|Dos plat, pousse le sol : genoux et hanches se tendent ensemble.|Repose la barre en reculant les fesses.',
  'La barre reste au contact des jambes|Gaine avant de soulever', 'Arrondir le dos|Tirer avec les bras', 'Soulevé avec kettlebell.', 'Pause d’une seconde sous les genoux.', `${COACH} À éviter en cas de douleur au bas du dos.`);
n('sumo-deadlift', 'Soulevé de terre sumo', 'jambes', 'power', 'fessiers adducteurs ischios', 'quadris lombaires trapSup', 'barre', 'poly', 3, 3, '3x5-6', 'dos2 hanche2 genou1 poignet1',
  'Pieds très écartés, pointes ouvertes, mains entre les jambes.|Genoux vers l’extérieur, buste plus droit, pousse le sol.|Repose en contrôlant.',
  'Les genoux suivent les orteils', 'Laisser les genoux rentrer|Monter les hanches d’abord', 'Squat sumo avec kettlebell.', 'Pause d’une seconde en bas.', COACH);
n('lying-leg-curl', 'Leg curl à plat ventre', 'jambes', 'knee-flex', 'ischios', 'mollets', 'machine', 'iso', 1, 2, '3x10-12', 'genou1 dos1',
  'À plat ventre, coussin au-dessus des talons, genoux juste au bord.|Ramène les talons vers les fesses.|Reviens lentement, jambes presque tendues.',
  'Le bassin reste contre le banc', 'Lever les fesses|Donner un à-coup', 'Charge minimale.', 'Retour en 4 secondes.');
n('nordic-curl', 'Curl nordique', 'jambes', 'knee-flex', 'ischios', 'fessiers mollets', 'tapis', 'iso', 3, 3, '3x3-5', 'genou2 dos1',
  'À genoux sur un tapis épais, chevilles solidement calées.|Incline le corps vers l’avant, le plus lentement possible.|Amortis avec les mains, puis repousse le sol pour revenir.',
  'Corps droit des genoux aux épaules', 'Casser le bassin|Tomber sans freiner', 'Incline-toi très peu, ou aide-toi d’un élastique.', 'Freine plus longtemps.', 'Très intense : commence par 2 ou 3 répétitions.');
n('sliding-leg-curl', 'Curl au sol, talons glissés', 'jambes', 'knee-flex', 'ischios fessiers', 'abdos', 'tapis', 'poly', 2, 2, '3x6-10', 'genou1 dos1',
  'Sur le dos, talons sur une serviette, sur un sol lisse. Monte le bassin.|Éloigne lentement les talons, bassin haut.|Ramène-les vers les fesses.',
  'Le bassin ne redescend pas', 'Laisser tomber le bassin|Cambrer', 'Fais seulement l’aller, puis repose.', 'Une jambe après l’autre.');
n('single-rdl*', 'Soulevé roumain sur une jambe', 'jambes', 'hinge', 'ischios fessiers', 'moyen lombaires', 'haltères', 'poly', 2, 2, '3x6-10', 'dos1 hanche1 cheville1 genou1',
  'Debout sur une jambe, genou souple, haltère dans la main opposée.|Bascule le buste pendant que l’autre jambe recule.|Redresse-toi en serrant le fessier, puis change de côté.',
  'Bassin face au sol', 'Ouvrir la hanche|Arrondir le dos', 'Pointe du pied arrière au sol.', 'Descente en 4 secondes.');
n('good-morning', 'Good morning à la barre', 'jambes', 'hinge', 'ischios lombaires', 'fessiers', 'barre', 'poly', 3, 2, '3x8-10', 'dos2 hanche1 genou1',
  'Barre légère sur le haut du dos, genoux souples.|Recule les fesses et incline le buste, dos plat.|Reviens en poussant les hanches vers l’avant.',
  'Arrête dès que le dos veut s’arrondir', 'Descendre trop bas|Charger trop vite', 'Version à l’élastique.', 'Descente en 4 secondes.', `${COACH} À éviter en cas de douleur au bas du dos.`);
n('band-good-morning', 'Good morning à l’élastique', 'jambes', 'hinge', 'ischios fessiers', 'lombaires', 'élastiques', 'poly', 1, 1, '3x12-15', 'dos1 hanche1',
  'Élastique sous les pieds et derrière les épaules.|Recule les fesses, dos plat, genoux souples.|Redresse-toi en serrant les fessiers.',
  'Le mouvement vient des hanches', 'Arrondir le dos|Plier trop les genoux', 'Sans élastique.', 'Tiens 2 secondes en bas.');
n('kb-deadlift', 'Soulevé de terre, kettlebell', 'jambes', 'hinge', 'fessiers ischios', 'quadris lombaires avantbras', 'kettlebell', 'poly', 1, 2, '3x10-12', 'dos1 hanche1 genou1',
  'Kettlebell entre les pieds, dos plat, fesses en arrière.|Pousse le sol pour te redresser, bras tendus.|Repose-le au même endroit.',
  'Le bon exercice pour apprendre le geste', 'S’accroupir comme un squat|Arrondir le dos', 'Kettlebell posé sur une marche.', 'Descente en 3 secondes.');
n('kb-swing', 'Swing au kettlebell', 'jambes', 'power', 'fessiers ischios', 'lombaires abdos coeur trapSup', 'kettlebell', 'poly', 2, 3, '4x10-15', 'dos2 hanche1 epaule1',
  'Kettlebell un peu devant toi, dos plat, saisis-le à deux mains.|Envoie-le entre les jambes, puis projette les hanches vers l’avant.|Il monte à hauteur de poitrine sans tirer des bras.',
  'Ce sont les hanches qui lancent la charge', 'Faire un squat|Lever avec les épaules', 'Soulevé de terre avec kettlebell.', 'Pause d’une seconde entre deux swings.', 'Apprends d’abord le soulevé de terre. Dégage l’espace devant toi.');
n('bridge-walkout', 'Pont, marche des talons', 'jambes', 'hip-ext', 'ischios fessiers', 'abdos', 'tapis', 'poly', 2, 2, '3x5-8', 'genou1 dos1',
  'En pont, bassin haut, en appui sur les talons.|Éloigne les pieds à petits pas, sans baisser le bassin.|Reviens de la même façon.',
  'Petits pas réguliers', 'Laisser tomber le bassin|Faire de trop grands pas', 'Seulement deux pas.', 'Va plus loin.');
n('elevated-bridge', 'Pont, talons sur une chaise', 'jambes', 'hip-ext', 'ischios fessiers', 'lombaires', 'tapis', 'poly', 1, 2, '3x10-12', 'dos1 nuque1 genou1',
  'Sur le dos, talons sur une chaise stable, genoux pliés.|Pousse dans les talons pour monter le bassin.|Redescends lentement.',
  'Côtes basses en haut', 'Cambrer|Pousser sur la nuque', 'Pieds au sol.', 'Une jambe à la fois.', 'Cale la chaise contre un mur.');

// ---------- Fessiers ----------
n('donkey-kick*', 'Extension de hanche à quatre pattes', 'fessiers', 'hip-kick', 'fessiers', 'ischios abdos', 'tapis', 'iso', 1, 1, '3x12-15', 'genou1 poignet1 dos1',
  'À quatre pattes, dos plat.|Pousse un talon vers le plafond, genou plié.|Reviens sans poser le genou, puis change de côté.',
  'Le bas du dos ne bouge pas', 'Cambrer pour monter plus haut|Se pencher sur un côté', 'Sur les avant-bras.', 'Élastique au-dessus des genoux.');
n('frog-pump', 'Pont, plantes de pieds jointes', 'fessiers', 'hip-ext', 'fessiers', 'adducteurs', 'tapis', 'iso', 1, 1, '3x15-20', 'hanche1 dos1',
  'Sur le dos, plantes de pieds jointes, genoux ouverts.|Monte le bassin en serrant les fessiers.|Redescends sans poser.',
  'Petite amplitude, contraction forte', 'Cambrer|Forcer l’ouverture des genoux', 'Pont fessier classique.', 'Tiens 3 secondes en haut.');
n('cable-pull-through', 'Tirage entre les jambes à la poulie', 'fessiers', 'hinge', 'fessiers ischios', 'lombaires', 'poulie', 'poly', 1, 2, '3x12-15', 'dos1 hanche1',
  'Dos à la poulie basse, corde entre les jambes, un pas en avant.|Recule les fesses et laisse la corde passer derrière toi.|Redresse-toi en serrant les fessiers.',
  'Les bras ne tirent pas', 'Plier les genoux comme un squat|Se pencher en arrière en haut', 'Charge minimale.', 'Tiens 2 secondes debout.');
n('curtsy-lunge*', 'Fente croisée arrière', 'fessiers', 'squat', 'fessiers moyen', 'quadris adducteurs', 'corps', 'poly', 2, 2, '3x8-10', 'genou2 hanche1 cheville1',
  'Debout, recule un pied en diagonale, derrière l’autre.|Descends buste droit, bassin face devant.|Reviens, puis change de côté.',
  'Le genou avant suit les orteils', 'Tourner le bassin|Croiser trop loin', 'Fente arrière simple.', 'Haltères le long du corps.', KNEE);
n('reverse-hyper', 'Relevé de jambes, ventre sur un banc', 'fessiers', 'hip-ext', 'fessiers lombaires', 'ischios', 'banc', 'iso', 2, 2, '3x10-12', 'dos1 hanche1',
  'Ventre sur un banc, hanches au bord, mains agrippées, jambes vers le sol.|Monte les jambes jusqu’à l’alignement du corps.|Redescends lentement.',
  'Serre les fessiers en montant', 'Se cambrer au-dessus de la ligne|Balancer les jambes', 'Genoux pliés.', 'Tiens 2 secondes en haut.');
n('machine-glute-kick*', 'Poussée arrière à la machine', 'fessiers', 'hip-kick', 'fessiers', 'ischios quadris', 'machine', 'poly', 1, 2, '3x10-12', 'genou1 hanche1 dos1',
  'Buste contre le coussin, un pied sur la plateforme.|Pousse vers l’arrière en serrant le fessier.|Reviens lentement, puis change de côté.',
  'Bassin face à la machine', 'Cambrer|Verrouiller le genou', 'Charge minimale.', 'Tiens 2 secondes jambe tendue.');
n('single-hip-thrust*', 'Hip thrust sur une jambe', 'fessiers', 'hip-ext', 'fessiers', 'ischios moyen abdos', 'banc', 'poly', 3, 3, '3x6-10', 'genou1 dos1 hanche1',
  'Haut du dos sur un banc, un pied au sol, l’autre jambe levée.|Pousse dans le talon pour monter le bassin.|Redescends lentement, puis change de côté.',
  'Bassin horizontal', 'Laisser tomber une hanche|Cambrer en haut', 'À deux jambes.', 'Tiens 3 secondes en haut.');
n('bridge-march', 'Pont fessier, marche sur place', 'fessiers', 'hip-ext', 'fessiers', 'abdos ischios flechisseurs', 'tapis', 'gainage', 2, 1, '3x8-12', 'dos1 hanche1 genou1',
  'En pont, bassin haut, pieds à plat.|Lève un genou vers toi sans que le bassin bouge.|Repose et alterne.',
  'Bassin stable comme une table', 'Laisser tomber une hanche|Aller trop vite', 'Décolle à peine le pied.', 'Tiens 3 secondes genou levé.');

// ---------- Adducteurs et abducteurs ----------
n('adductor-machine', 'Machine adducteurs', 'jambes', 'hip-add', 'adducteurs', '', 'machine', 'iso', 1, 2, '3x12-15', 'hanche2',
  'En position assise, dos calé, coussins à l’intérieur des genoux.|Resserre les jambes sans à-coup.|Laisse-les s’ouvrir lentement.',
  'Règle une ouverture confortable', 'Ouvrir trop loin au départ|Relâcher d’un coup', 'Charge minimale, ouverture réduite.', 'Tiens 2 secondes jambes serrées.');
n('cable-adduction*', 'Adduction debout à la poulie', 'jambes', 'hip-add', 'adducteurs', 'moyen', 'poulie', 'iso', 2, 1, '3x10-12', 'hanche2 genou1',
  'De profil à la poulie basse, sangle à la cheville la plus proche.|Ramène la jambe devant l’autre.|Reviens lentement, puis change de côté.',
  'Main en appui, buste droit', 'Balancer la jambe|Pencher le buste', 'Charge minimale.', 'Tiens 2 secondes jambe croisée.');
n('band-adduction*', 'Adduction debout à l’élastique', 'jambes', 'hip-add', 'adducteurs', 'moyen', 'élastiques', 'iso', 1, 1, '3x12-15', 'hanche1 genou1',
  'Élastique fixé au ras du sol, sur le côté, autour de la cheville proche.|Ramène la jambe vers l’autre, puis un peu devant.|Reviens en freinant, puis change de côté.',
  'Jambe d’appui souple', 'Tourner le bassin|Laisser l’élastique tirer d’un coup', 'Élastique plus souple.', 'Tiens 2 secondes.', 'Teste la fixation de l’élastique.');
n('side-lying-adduction*', 'Adduction au sol, sur le côté', 'jambes', 'hip-add', 'adducteurs', '', 'tapis', 'iso', 1, 1, '3x10-15', 'hanche1',
  'Sur le côté, jambe du dessous tendue, l’autre pied posé devant.|Lève la jambe du dessous de quelques centimètres.|Redescends sans poser, puis change de côté.',
  'Pointe de pied vers l’avant', 'Rouler en arrière|Tourner le pied vers le plafond', 'Amplitude très petite.', 'Tiens 3 secondes en haut.');
n('copenhagen-plank*', 'Planche de Copenhague', 'jambes', 'hip-add', 'adducteurs obliques', 'moyen abdos', 'banc tapis', 'gainage', 3, 3, '3x10s', 'hanche2 epaule1 genou1 dos1',
  'Sur le côté, avant-bras au sol, jambe du dessus posée sur un banc.|Monte le bassin pour aligner le corps.|Tiens en respirant, puis change de côté.',
  'Commence avec le genou sur le banc, pas la cheville', 'Laisser tomber le bassin|Tenir en apnée', 'Genou en appui, jambe du dessous au sol.', 'Ajoute 5 secondes.', 'Très intense pour l’intérieur de la cuisse : progresse lentement.');
n('pillow-squeeze', 'Serrer un coussin entre les genoux', 'jambes', 'hip-add', 'adducteurs', 'abdos', 'tapis', 'iso', 1, 1, '3x10-12', 'genou1',
  'Sur le dos, genoux pliés, un coussin entre les genoux.|Serre le coussin 3 secondes en soufflant.|Relâche sans le laisser tomber.',
  'Force progressive', 'Cambrer|Bloquer la respiration', 'Serre à moitié de ta force.', 'Fais-le en pont.');
n('lateral-lunge*', 'Fente latérale', 'jambes', 'squat', 'adducteurs quadris', 'fessiers moyen', 'corps', 'poly', 2, 2, '3x8-10', 'genou2 hanche1 cheville1',
  'Debout, fais un grand pas sur le côté.|Recule les fesses et plie cette jambe, l’autre reste tendue.|Repousse le sol pour revenir, puis change de côté.',
  'Les deux pieds restent à plat', 'Laisser le genou rentrer|Arrondir le dos', 'Pas plus court.', 'Haltère contre la poitrine.', KNEE);
n('sumo-squat', 'Squat sumo, kettlebell', 'jambes', 'squat', 'adducteurs fessiers quadris', 'ischios', 'kettlebell', 'poly', 1, 2, '3x10-12', 'genou2 hanche1',
  'Pieds larges, pointes ouvertes, kettlebell bras tendus entre les jambes.|Descends à la verticale, genoux vers l’extérieur.|Remonte en serrant fessiers et cuisses.',
  'Buste droit', 'Laisser les genoux rentrer|Se pencher en avant', 'Sans charge.', 'Pause d’une seconde en bas.', KNEE);
n('cossack-squat', 'Squat cosaque', 'jambes', 'squat', 'adducteurs quadris', 'fessiers moyen', 'corps', 'poly', 3, 2, '3x4-6', 'genou2 hanche2 cheville1',
  'Pieds très écartés.|Descends sur une jambe, l’autre reste tendue, pointe vers le plafond.|Remonte et passe de l’autre côté.',
  'Le talon d’appui reste au sol', 'Décoller le talon|Arrondir le dos', 'Mains en appui, demi-amplitude.', 'Pause de 2 secondes en bas.', KNEE);
n('fire-hydrant*', 'Ouverture de hanche à quatre pattes', 'fessiers', 'hip-abd', 'moyen', 'fessiers abdos', 'tapis', 'iso', 1, 1, '3x10-15', 'genou1 poignet1 hanche1',
  'À quatre pattes, dos plat.|Écarte un genou sur le côté, toujours plié.|Reviens sans poser, puis change de côté.',
  'Le bassin ne tourne pas', 'Pencher tout le corps|Aller trop vite', 'Sur les avant-bras.', 'Élastique au-dessus des genoux.');
n('band-walk', 'Pas latéraux à l’élastique', 'fessiers', 'hip-abd', 'moyen', 'fessiers quadris', 'élastiques', 'iso', 1, 1, '3x10-12', 'hanche1 genou1 cheville1',
  'Élastique autour des chevilles ou au-dessus des genoux, genoux souples.|Fais un pas de côté, puis ramène l’autre pied sans détendre l’élastique.|Reviens dans l’autre sens.',
  'Pieds parallèles, buste stable', 'Traîner les pieds|Laisser les genoux rentrer', 'Élastique au-dessus des genoux.', 'Descends un peu plus.');
n('hip-hitch*', 'Bascule du bassin sur une marche', 'fessiers', 'hip-abd', 'moyen', 'obliques', 'corps', 'iso', 2, 1, '3x10-12', 'hanche1 cheville1',
  'Un pied sur une marche, l’autre dans le vide, jambes tendues.|Laisse descendre le bassin du côté libre.|Remonte-le avec la hanche d’appui, puis change de côté.',
  'Les genoux ne se plient pas', 'Plier la jambe d’appui|Pencher le buste', 'Une main en appui.', 'Tiens 3 secondes en haut.');
n('side-plank-leg*', 'Planche latérale, jambe levée', 'fessiers', 'hip-abd', 'moyen obliques', 'abdos deltoides', 'tapis', 'gainage', 3, 3, '3x10s', 'epaule2 hanche2 dos1 coude1',
  'En planche latérale sur l’avant-bras, corps aligné.|Lève la jambe du dessus sans bouger le bassin.|Tiens, puis change de côté.',
  'Hanches l’une au-dessus de l’autre', 'Laisser tomber le bassin|Rouler en avant', 'Genou du dessous au sol.', 'Ajoute 5 secondes.');

// ---------- Mollets et chevilles ----------
n('single-calf*', 'Montée sur pointe, une jambe', 'jambes', 'calf', 'mollets', '', 'corps', 'iso', 2, 2, '3x8-12', 'cheville2 genou1',
  'Sur un pied, une main en appui.|Monte le plus haut possible sur la pointe.|Redescends en 3 secondes, puis change de côté.',
  'Appui sur le gros orteil', 'Rouler vers l’extérieur du pied|Rebondir', 'Aide-toi de l’autre pied.', 'Avant du pied sur une marche.');
n('seated-calf', 'Mollets assis à la machine', 'jambes', 'calf', 'mollets', '', 'machine', 'iso', 1, 2, '3x12-15', 'cheville2',
  'En position assise, avant des pieds sur la marche, coussins sur les cuisses.|Laisse descendre les talons.|Monte sur la pointe des pieds.',
  'Genoux pliés : c’est la partie profonde du mollet qui travaille', 'Rebondir en bas|Petite amplitude', 'Charge minimale.', 'Tiens 2 secondes en haut.');
n('press-calf', 'Mollets à la presse', 'jambes', 'calf', 'mollets', '', 'machine', 'iso', 2, 2, '3x12-15', 'cheville2 genou1',
  'Avant des pieds en bas du plateau, jambes presque tendues.|Pousse avec la pointe des pieds.|Laisse revenir les orteils vers toi, lentement.',
  'Genoux souples, jamais verrouillés', 'Verrouiller les genoux|Placer les pieds trop bas', 'Charge minimale.', 'Tiens 2 secondes pointes tendues.', 'Garde les sécurités de la presse à portée de main.');
n('db-step-calf', 'Mollets sur une marche, haltères', 'jambes', 'calf', 'mollets', 'avantbras', 'haltères', 'iso', 2, 2, '3x10-15', 'cheville2 genou1',
  'Avant des pieds sur une marche stable, haltères le long du corps.|Descends les talons sous le niveau de la marche.|Monte haut sur les pointes.',
  'Amplitude complète, sans rebond', 'Rebondir|Se pencher en avant', 'Un seul haltère, l’autre main en appui.', 'Descente en 4 secondes.');
n('bent-knee-calf', 'Montées sur pointes, genoux pliés', 'jambes', 'calf', 'mollets', 'quadris', 'corps', 'iso', 1, 1, '3x12-15', 'cheville2 genou1',
  'Mains contre un mur, genoux un peu pliés.|Monte sur la pointe des pieds sans tendre les jambes.|Redescends lentement.',
  'L’angle des genoux ne change pas', 'Tendre les jambes en montant|Aller trop vite', 'Amplitude réduite.', 'Une jambe à la fois.');
n('donkey-calf', 'Mollets, buste penché', 'jambes', 'calf', 'mollets', 'ischios', 'corps', 'iso', 2, 1, '3x12-15', 'cheville2',
  'Avant-bras sur un plan de travail, hanches pliées, jambes tendues.|Monte sur la pointe des pieds.|Redescends jusqu’à sentir l’étirement.',
  'Dos plat, poids sur l’avant des pieds', 'Arrondir le dos|Plier les genoux', 'Amplitude réduite.', 'Avant des pieds sur une marche.');
n('ecc-calf*', 'Descente lente sur un mollet', 'jambes', 'calf', 'mollets', '', 'corps', 'iso', 2, 2, '3x8-10', 'cheville2',
  'Avant des pieds sur une marche, monte sur les deux pointes.|Passe le poids sur un seul pied.|Descends en 5 secondes sous la marche. Fais ensuite l’autre côté.',
  'Montée à deux pieds, descente sur un seul', 'Descendre trop vite|Monter sur une seule jambe', 'À plat, sans marche.', 'Descente en 8 secondes.', 'En cas de tendon douloureux, demande d’abord l’avis d’un kiné.');
n('toe-walk', 'Marche sur la pointe des pieds', 'jambes', 'ankle', 'mollets', 'tibial moyen', 'corps', 'iso', 1, 1, '3x30s', 'cheville1',
  'Debout, monte sur la pointe des pieds.|Avance à petits pas, talons hauts.|Garde le buste droit.',
  'Chevilles stables', 'Laisser redescendre les talons|Regarder ses pieds', 'Près d’un mur.', 'Haltères le long du corps.');
n('heel-walk', 'Marche sur les talons', 'jambes', 'ankle', 'tibial', 'mollets', 'corps', 'iso', 1, 1, '3x20s', 'cheville1',
  'Debout, lève l’avant des pieds.|Avance à petits pas sur les talons.|Garde les pointes hautes jusqu’au bout.',
  'Pas courts', 'Se pencher en arrière|Poser les pointes', 'Près d’un mur.', 'Ajoute 10 secondes.', 'Sur un sol qui ne glisse pas.');
n('band-dorsi*', 'Pointe vers soi à l’élastique', 'jambes', 'ankle', 'tibial', '', 'élastiques tapis', 'iso', 1, 1, '3x12-15', 'cheville1',
  'En position assise, jambe tendue, élastique fixé devant toi, autour du pied.|Ramène la pointe vers toi.|Relâche lentement, puis change de côté.',
  'Le talon ne bouge pas', 'Plier le genou|Tourner le pied', 'Sans élastique.', 'Tiens 3 secondes.');
n('band-plantar*', 'Pointe tendue à l’élastique', 'jambes', 'ankle', 'mollets', '', 'élastiques tapis', 'iso', 1, 1, '3x12-15', 'cheville1',
  'En position assise, élastique sous l’avant du pied, tenu dans les mains.|Pousse la pointe vers l’avant.|Reviens en freinant, puis change de côté.',
  'Dos droit, jambe tendue', 'Tirer avec les bras|Tordre la cheville', 'Élastique plus souple.', 'Retour en 4 secondes.');
n('band-eversion*', 'Cheville vers l’extérieur, élastique', 'jambes', 'ankle', 'tibial mollets', '', 'élastiques', 'iso', 1, 1, '2x12-15', 'cheville1',
  'En position assise, élastique autour des deux pieds, talons au sol.|Écarte l’avant d’un pied vers l’extérieur.|Reviens lentement, puis change de côté.',
  'Le genou reste immobile', 'Tourner toute la jambe|Aller trop vite', 'Sans élastique.', 'Tiens 3 secondes.');
n('pogo-hops', 'Petits rebonds sur place', 'jambes', 'impact', 'mollets', 'coeur', 'corps', 'cardio', 2, 2, '4x15s', 'cheville2 genou2',
  'Debout, genoux souples, mains sur les hanches.|Rebondis à peine du sol, chevilles toniques.|Atterris en silence, sur l’avant du pied.',
  'Rebonds très bas', 'Sauter haut|Atterrir jambes raides', 'Montées sur pointes rapides, sans décoller.', 'Ajoute 5 secondes.', 'Exercice avec sauts : à éviter si un genou ou une cheville est sensible.');
n('ankle-circles*', 'Cercles de cheville', 'mobilite', 'mob-bas', 'mollets tibial', '', 'corps', 'mob', 1, 1, '1x40s', 'cheville1',
  'Une main en appui, un pied décollé.|Dessine de grands cercles lents avec la pointe.|Change de sens, puis change de côté.',
  'Seule la cheville tourne', 'Bouger tout le tibia|Aller vite', 'En position assise.', 'Sans appui, pour l’équilibre.');
n('soleus-stretch', 'Étirement du mollet, genou plié', 'mobilite', 'mob-bas', 'mollets', '', 'corps', 'mob', 1, 1, '1x60s', 'cheville1 genou1',
  'Mains au mur, un pied devant l’autre, talons au sol.|Plie le genou arrière en gardant le talon posé.|Respire, puis change de côté à mi-temps.',
  'L’étirement se sent plus bas, près du talon', 'Décoller le talon|Tourner le pied', 'Rapproche les pieds.', 'Tiens 45 secondes par côté.');
