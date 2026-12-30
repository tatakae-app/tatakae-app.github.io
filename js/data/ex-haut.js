// Bibliothèque élargie, haut du corps : pectoraux, dos, épaules, biceps, triceps, avant-bras, cou.
// Format court lu par n() (library.js) : listes séparées par des espaces, phrases par « | ».
// Une étoile après l'identifiant = un côté à la fois. Dose = séries x répétitions, ou x secondes (« s »).
// Démonstration 3D de chaque exercice : js/art3d/moves3d-plus.js (dessin de secours : scripts/poses2d.sh).
import { n } from './library.js';

// ---------- Pectoraux ----------
n('incline-db-bench', 'Développé incliné haltères', 'pecs', 'push-h', 'pecs', 'deltoides triceps', 'haltères banc', 'poly', 2, 2, '3x8-12', 'epaule2 coude1 poignet1',
  'Dossier incliné à 30°, dos calé, haltères au-dessus du haut de la poitrine.|Descends les haltères de chaque côté, coudes à 45° du buste.|Pousse vers le plafond sans cogner les haltères.',
  'Pieds ancrés, omoplates serrées', 'Banc trop redressé : ce sont les épaules qui travaillent|Cambrer fortement', 'Un dossier moins incliné et des haltères légers.', 'Pause d’une seconde en bas.', 'Pose les haltères sur tes cuisses avant de te relever.');
n('db-fly', 'Écartés couchés haltères', 'pecs', 'fly', 'pecs', 'deltoides', 'haltères banc', 'iso', 2, 2, '3x10-12', 'epaule2 coude1',
  'Sur le banc, bras au-dessus de la poitrine, coudes à peine pliés.|Ouvre les bras en arc de cercle jusqu’à sentir un étirement doux.|Referme comme pour entourer un gros arbre.',
  'L’angle des coudes ne change pas', 'Descendre trop bas|Transformer le geste en développé', 'Au sol, pour limiter l’amplitude.', 'Ouverture en 4 secondes.', 'Choisis une charge nettement plus légère que pour un développé.');
n('pec-deck', 'Butterfly à la machine', 'pecs', 'fly', 'pecs', 'deltoides', 'machine', 'iso', 1, 2, '3x10-15', 'epaule1 coude1',
  'Règle le siège : poignées à hauteur de poitrine, dos plaqué.|Rapproche les bras devant toi.|Ouvre lentement, sans laisser claquer les poids.',
  'Épaules basses', 'Décoller le dos du dossier|Ouvrir les bras trop loin en arrière', 'Amplitude réduite, charge légère.', 'Tiens 2 secondes bras refermés.');
n('low-cable-fly', 'Écartés à la poulie, de bas en haut', 'pecs', 'fly', 'pecs', 'deltoides', 'poulie', 'iso', 2, 2, '3x10-15', 'epaule1 coude1',
  'Dos aux poulies basses, un pied devant, bras ouverts vers le bas.|Remonte les mains en arc de cercle jusqu’à hauteur du visage.|Redescends lentement.',
  'Coudes souples, poitrine ouverte', 'Hausser les épaules|Pousser avec les bras', 'Un bras après l’autre.', 'Tiens une seconde mains réunies.');
n('band-fly', 'Écartés debout à l’élastique', 'pecs', 'fly', 'pecs', 'deltoides', 'élastiques', 'iso', 1, 1, '3x12-15', 'epaule1 coude1',
  'Élastique passé dans le dos ou fixé derrière toi, bras ouverts à hauteur de poitrine.|Ramène les mains l’une vers l’autre, coudes à peine pliés.|Ouvre en freinant.',
  'Buste immobile', 'Avancer la tête|Laisser l’élastique tirer d’un coup', 'Élastique plus souple.', 'Tiens 2 secondes mains jointes.', 'Vérifie l’état et la fixation de l’élastique.');
n('cable-press-one*', 'Développé à la poulie, un bras', 'pecs', 'push-h', 'pecs', 'triceps obliques', 'poulie', 'poly', 2, 2, '3x10-12', 'epaule1 coude1 dos1',
  'Dos à la poulie réglée à hauteur de poitrine, pied opposé devant.|Pousse la poignée droit devant toi sans tourner le buste.|Reviens lentement, puis change de côté.',
  'Le ventre empêche la rotation', 'Laisser le buste pivoter|Avancer l’épaule', 'Charge légère, pieds plus écartés.', 'Pieds côte à côte.');
n('squeeze-press', 'Développé haltères serrés', 'pecs', 'push-h', 'pecs', 'triceps', 'haltères tapis', 'poly', 2, 2, '3x10-12', 'epaule1 coude1 poignet1',
  'En position allongée, les deux haltères collés l’un contre l’autre sur la poitrine.|Presse-les ensemble et pousse vers le plafond.|Redescends sans relâcher la pression.',
  'La pression entre les haltères ne s’arrête jamais', 'Laisser les haltères se séparer|Écarter les coudes', 'Avec un seul haltère tenu entre les paumes.', 'Montée et descente en 3 secondes.');
n('kb-floor-press*', 'Développé au sol, un kettlebell', 'pecs', 'push-h', 'pecs', 'triceps deltoides abdos', 'kettlebell tapis', 'poly', 2, 2, '3x8-10', 'epaule1 coude1 poignet1',
  'Allonge-toi, kettlebell dans une main, coude au sol, avant-bras vertical.|Pousse le kettlebell au-dessus de l’épaule.|Redescends jusqu’à poser doucement le bras, puis change de côté.',
  'Poignet droit, dans l’axe de l’avant-bras', 'Casser le poignet|Rouler sur le côté', 'Kettlebell plus léger.', 'Jambes tendues au sol.', 'Prends et repose le kettlebell à deux mains, en roulant sur le côté.');
n('hand-release-pushup', 'Pompes, mains décollées en bas', 'pecs', 'push-h', 'pecs', 'triceps deltoides trapezes', 'corps tapis', 'poly', 3, 3, '3x5-8', 'epaule2 coude1 poignet2 dos1',
  'En planche, mains sous les épaules.|Descends jusqu’à poser la poitrine au sol, puis décolle les mains une seconde.|Repose-les et remonte d’un seul bloc.',
  'Le corps remonte en même temps, comme une planche', 'Remonter la poitrine avant le bassin|Coudes en croix', 'Sur les genoux.', 'Tends les bras devant toi en bas.');
n('spiderman-pushup', 'Pompes, genou vers le coude', 'pecs', 'push-h', 'pecs obliques', 'triceps deltoides flechisseurs', 'corps tapis', 'poly', 3, 3, '3x4-8', 'epaule2 coude2 poignet2 hanche1',
  'En planche, mains un peu plus larges que les épaules.|En descendant, ramène un genou vers le coude du même côté.|Repousse le sol en reposant le pied, puis alterne.',
  'Bassin bas et stable', 'Tourner tout le bassin|Raccourcir la pompe', 'Fais seulement le mouvement de jambe, en planche.', 'Pause d’une seconde en bas.');

// ---------- Dos ----------
n('straight-arm-pulldown', 'Tirage bras tendus à la poulie', 'dos', 'pull-v', 'dorsaux', 'triceps abdos', 'poulie', 'iso', 2, 2, '3x10-15', 'epaule1',
  'Face à la poulie haute, buste un peu incliné, bras tendus devant toi.|Descends la barre vers les cuisses sans plier les coudes.|Remonte en contrôlant jusqu’à hauteur des yeux.',
  'Coudes souples et fixes', 'Plier les bras|Se balancer', 'Charge minimale.', 'Tiens 2 secondes barre contre les cuisses.');
n('cable-row-one*', 'Rowing à la poulie, un bras', 'dos', 'pull-h', 'dorsaux trapezes', 'biceps deltArr obliques', 'poulie', 'poly', 1, 2, '3x10-12', 'epaule1 coude1',
  'Debout face à la poulie, pied opposé devant, bras tendu.|Tire la poignée vers le bas des côtes en reculant l’omoplate.|Reviens lentement, puis change de côté.',
  'Le coude frôle le corps', 'Tourner le buste pour tirer|Hausser l’épaule', 'Charge légère, main libre en appui.', 'Tiens 2 secondes coude en arrière.');
n('chest-supported-row', 'Rowing haltères, buste sur banc incliné', 'dos', 'pull-h', 'trapezes dorsaux', 'deltArr biceps', 'haltères banc', 'poly', 1, 2, '3x10-12', 'epaule1 coude1 nuque1',
  'À plat ventre sur un banc incliné, haltères bras tendus vers le sol.|Tire les coudes vers le plafond en serrant les omoplates.|Redescends jusqu’à tendre les bras.',
  'La poitrine reste sur le banc : le bas du dos est ménagé', 'Décoller le buste|Relever la tête', 'Haltères plus légers.', 'Tiens 2 secondes en haut.');
n('tbar-row', 'Rowing T, barre calée au sol', 'dos', 'pull-h', 'trapezes dorsaux', 'biceps deltArr lombaires', 'barre', 'poly', 3, 3, '3x6-10', 'dos2 epaule1 coude1 genou1',
  'Une extrémité de la barre calée dans un angle, l’autre chargée entre tes jambes.|Buste incliné, dos plat, tire la barre vers la poitrine.|Redescends bras presque tendus.',
  'Hanches en arrière, dos long', 'Arrondir le dos|Se redresser à chaque tirage', 'Rowing buste appuyé sur un banc.', 'Pause d’une seconde en haut.', 'À éviter en cas de douleur au bas du dos.');
n('machine-row', 'Tirage horizontal à la machine', 'dos', 'pull-h', 'trapezes dorsaux', 'biceps deltArr', 'machine', 'poly', 1, 2, '3x10-12', 'epaule1 coude1',
  'Règle le siège : poitrine contre le coussin, poignées à hauteur du ventre.|Tire les coudes en arrière en serrant les omoplates.|Reviens lentement, sans laisser les poids se toucher.',
  'Poitrine en contact avec le coussin', 'Tirer avec les bras seulement|Hausser les épaules', 'Charge légère.', 'Retour en 4 secondes.');
n('gorilla-row', 'Rowing alterné, deux kettlebells', 'dos', 'pull-h', 'dorsaux trapezes', 'biceps deltArr abdos', 'kettlebell', 'poly', 2, 2, '3x8-12', 'dos2 epaule1 coude1 hanche1',
  'Pieds écartés, kettlebells au sol entre les jambes, dos plat.|Tire un kettlebell vers la hanche en appuyant sur l’autre.|Repose-le et alterne.',
  'Le bassin reste face au sol', 'Pivoter à chaque tirage|Arrondir le dos', 'Kettlebells posés sur des marches.', 'Tiens 2 secondes en haut.');
n('renegade-row', 'Rowing en planche', 'dos', 'pull-h', 'dorsaux abdos', 'biceps trapezes obliques deltoides', 'haltères tapis', 'poly', 3, 3, '3x5-8', 'epaule2 poignet2 dos1 coude1',
  'En planche, mains sur deux haltères stables, pieds écartés.|Tire un haltère vers la hanche sans tourner le bassin.|Repose-le doucement et alterne.',
  'Imagine un verre d’eau posé sur le bas du dos', 'Balancer le bassin|Creuser le dos', 'Genoux au sol.', 'Rapproche les pieds.', 'Prends des haltères hexagonaux, qui ne roulent pas.');
n('band-straight-pulldown', 'Tirage bras tendus à l’élastique', 'dos', 'pull-v', 'dorsaux', 'triceps abdos', 'élastiques', 'iso', 1, 1, '3x12-15', 'epaule1',
  'Élastique fixé en hauteur, bras tendus devant toi.|Amène les mains vers les cuisses sans plier les coudes.|Remonte en freinant.',
  'Épaules loin des oreilles', 'Plier les coudes|Cambrer', 'Élastique plus souple.', 'Tiens 3 secondes en bas.', 'Teste la fixation avant de tirer fort.');
n('db-shrug', 'Haussements d’épaules haltères', 'dos', 'shrug', 'trapSup', 'avantbras', 'haltères', 'iso', 1, 2, '3x10-15', 'nuque1 epaule1',
  'Debout, haltères le long du corps, nuque longue.|Monte les épaules vers les oreilles, bras tendus.|Redescends lentement, jusqu’en bas.',
  'Mouvement vertical, sans rouler les épaules', 'Faire des cercles d’épaules|Avancer la tête', 'Sans charge.', 'Tiens 2 secondes en haut.');
n('farmer-walk', 'Marche du fermier', 'dos', 'carry', 'trapSup avantbras', 'abdos moyen mollets', 'kettlebell', 'poly', 1, 2, '3x30s', 'dos1 epaule1 poignet1 cheville1',
  'Un kettlebell dans chaque main, soulevé dos plat.|Marche à petits pas, buste droit, épaules basses.|Repose les charges en pliant les jambes.',
  'Grandis-toi à chaque pas', 'Se pencher en avant|Laisser les charges se balancer', 'Charges plus légères, trajet plus court.', 'Allonge la distance avant d’alourdir.', 'Dégage le passage avant de commencer.');
n('incline-y-raise', 'Élévations en Y sur banc incliné', 'dos', 'rear', 'trapezes', 'deltArr deltoides', 'haltères banc', 'iso', 2, 1, '3x8-12', 'epaule2 nuque1',
  'À plat ventre sur un banc incliné, bras vers le sol, pouces vers le haut.|Lève les bras en Y, dans le prolongement du buste.|Redescends lentement.',
  'Descends les omoplates vers les poches', 'Hausser les épaules|Prendre trop lourd', 'Sans charge.', 'Tiens 2 secondes en haut.', 'Très léger : les muscles visés sont petits.');
n('roman-back-ext', 'Extensions au banc à lombaires', 'dos', 'back-ext', 'lombaires', 'fessiers ischios', 'machine', 'iso', 2, 2, '3x8-12', 'dos2 hanche1',
  'Coussin juste sous les hanches, chevilles calées, bras croisés.|Incline le buste, dos plat.|Remonte jusqu’à l’alignement, pas plus haut.',
  'Serre les fessiers en remontant', 'Se cambrer en haut|Remonter avec élan', 'Amplitude réduite.', 'Descente en 4 secondes.', 'À éviter en cas de douleur au bas du dos.');
n('back-ext-machine', 'Extension du dos à la machine', 'dos', 'back-ext', 'lombaires', 'fessiers', 'machine', 'iso', 1, 1, '3x10-15', 'dos2',
  'Dos contre le coussin, pieds calés, bras croisés.|Pousse le coussin vers l’arrière jusqu’à te redresser.|Reviens lentement vers l’avant.',
  'Mouvement lent et régulier', 'Partir en grande cambrure|Charger trop vite', 'Charge minimale, petite amplitude.', 'Retour en 4 secondes.', 'À éviter en cas de douleur au bas du dos.');
n('swimmers', 'Nage au sol', 'dos', 'back-ext', 'lombaires', 'fessiers trapezes deltArr', 'tapis', 'gainage', 2, 1, '3x20s', 'dos1 epaule1 nuque1',
  'À plat ventre, bras devant toi, front près du sol.|Décolle un peu bras et jambes, puis alterne bras et jambe opposés.|Garde de petits battements réguliers.',
  'Regard vers le tapis', 'Relever la tête|Monter trop haut', 'Un bras et une jambe à la fois, lentement.', 'Ajoute 5 secondes.');
n('prone-angel', 'Ange à plat ventre', 'dos', 'rear', 'trapezes deltArr', 'lombaires dorsaux', 'tapis', 'iso', 1, 1, '3x6-10', 'epaule1 nuque1 dos1',
  'À plat ventre, bras le long du corps, mains décollées.|Fais glisser les bras en arc de cercle jusqu’au-dessus de la tête.|Reviens par le même chemin, sans toucher le sol.',
  'Front bas, nuque longue', 'Hausser les épaules|Creuser le dos', 'Pose les mains entre deux répétitions.', 'Tiens 2 secondes bras en croix.');
n('rack-pull', 'Soulevé de terre partiel', 'dos', 'power', 'lombaires fessiers', 'trapSup dorsaux ischios avantbras', 'barre', 'poly', 3, 3, '3x5-8', 'dos2 hanche1 genou1 poignet1',
  'Barre posée sur des supports à hauteur de genoux, pieds sous la barre.|Dos plat, pousse les hanches vers l’avant pour te redresser.|Repose la barre en reculant les fesses.',
  'La barre reste contre les cuisses', 'Arrondir le dos|Se pencher en arrière en haut', 'Soulevé roumain avec haltères.', 'Pause d’une seconde en haut.', 'Technique à apprendre avec un coach avant de charger.');

// ---------- Épaules ----------
n('front-raise', 'Élévations frontales haltères', 'epaules', 'front-raise', 'deltoides', 'pecs trapezes', 'haltères', 'iso', 1, 2, '3x10-12', 'epaule2 nuque1',
  'Debout, haltères devant les cuisses.|Lève les bras devant toi jusqu’à hauteur d’épaules.|Redescends lentement.',
  'Ventre gainé, épaules basses', 'Donner de l’élan avec le dos|Monter au-dessus des épaules', 'Un bras après l’autre.', 'Tiens 2 secondes en haut.');
n('cable-front-raise', 'Élévation frontale à la poulie', 'epaules', 'front-raise', 'deltoides', 'pecs abdos', 'poulie', 'iso', 2, 2, '3x10-12', 'epaule2',
  'Dos à la poulie basse, barre tenue entre les jambes.|Lève la barre devant toi jusqu’à hauteur d’épaules.|Redescends en retenant la charge.',
  'Coudes à peine pliés', 'Se pencher en arrière|Monter trop haut', 'Charge minimale.', 'Descente en 4 secondes.');
n('arnold-press', 'Développé Arnold', 'epaules', 'push-v', 'deltoides', 'triceps trapezes', 'haltères', 'poly', 2, 2, '3x8-12', 'epaule2 coude1 nuque1',
  'En position assise, haltères devant le visage, paumes vers toi.|Ouvre les coudes et tourne les paumes vers l’avant en poussant.|Fais le chemin inverse en redescendant.',
  'Rotation progressive, sans à-coup', 'Tourner les mains seulement en haut|Cambrer', 'Développé classique, sans rotation.', 'Descente en 4 secondes.');
n('bar-ohp', 'Développé debout à la barre', 'epaules', 'push-v', 'deltoides', 'triceps abdos trapezes', 'barre', 'poly', 3, 3, '3x6-10', 'epaule2 coude1 dos1 nuque1 poignet1',
  'Debout, barre sur le haut de la poitrine, mains juste plus larges que les épaules.|Serre fessiers et ventre, puis pousse la barre au-dessus de la tête.|Redescends jusqu’aux clavicules.',
  'Recule un peu la tête pour laisser passer la barre', 'Cambrer pour pousser|Pousser la barre vers l’avant', 'Développé assis avec haltères.', 'Pause d’une seconde en bas.');
n('landmine-press*', 'Développé à la barre calée, un bras', 'epaules', 'push-v', 'deltoides pecs', 'triceps abdos', 'barre', 'poly', 2, 2, '3x8-10', 'epaule1 coude1 dos1',
  'Une extrémité de la barre calée au sol, l’autre dans la main, à l’épaule.|Pousse vers l’avant et le haut en gardant le buste droit.|Redescends à l’épaule, puis change de côté.',
  'Trajectoire en diagonale, plus douce pour l’épaule', 'Tourner le buste|Cambrer', 'Les deux mains sur la barre.', 'Un genou au sol.');
n('kb-press*', 'Développé épaule, un kettlebell', 'epaules', 'push-v', 'deltoides', 'triceps obliques', 'kettlebell', 'poly', 2, 2, '3x6-10', 'epaule2 coude1 poignet1 nuque1',
  'Debout, kettlebell à l’épaule, contre l’avant-bras.|Pousse-le au-dessus de la tête, bras près de l’oreille.|Redescends en contrôlant, puis change de côté.',
  'Poignet droit, côtes basses', 'Pencher le buste|Laisser le poignet se casser', 'Kettlebell plus léger, ou haltère.', 'Un genou au sol.');
n('push-press', 'Développé avec impulsion des jambes', 'epaules', 'power', 'deltoides quadris', 'triceps fessiers abdos', 'barre', 'poly', 3, 3, '4x4-6', 'epaule2 coude1 genou1 dos1 poignet1',
  'Barre sur le haut de la poitrine, pieds largeur de bassin.|Plie un peu les genoux, puis pousse le sol pour lancer la barre.|Termine bras tendus, puis redescends en amortissant.',
  'Les jambes donnent l’élan, les bras terminent', 'Descendre trop bas|Se pencher en avant', 'Barre à vide.', 'Tiens 2 secondes en haut.', 'Technique à apprendre avec un coach avant de charger.');
n('rear-fly', 'Oiseau haltères, buste penché', 'epaules', 'rear', 'deltArr', 'trapezes', 'haltères', 'iso', 2, 1, '3x10-15', 'epaule1 dos1 nuque1',
  'Buste incliné, dos plat, haltères sous les épaules.|Ouvre les bras sur les côtés, coudes à peine pliés.|Redescends lentement.',
  'Pense à éloigner les mains l’une de l’autre', 'Se redresser à chaque répétition|Prendre trop lourd', 'Poitrine appuyée sur un banc incliné.', 'Tiens 2 secondes bras ouverts.');
n('reverse-pec-deck', 'Oiseau à la machine', 'epaules', 'rear', 'deltArr', 'trapezes', 'machine', 'iso', 1, 1, '3x12-15', 'epaule1',
  'Poitrine contre le dossier, poignées à hauteur d’épaules.|Ouvre les bras vers l’arrière.|Reviens lentement.',
  'Épaules basses, nuque longue', 'Tirer avec le dos|Plier les coudes', 'Charge minimale.', 'Tiens 2 secondes bras ouverts.');
n('cable-rear-fly', 'Oiseau aux poulies croisées', 'epaules', 'rear', 'deltArr', 'trapezes', 'poulie', 'iso', 2, 1, '3x10-15', 'epaule1',
  'Entre deux poulies, chaque main tient le câble du côté opposé.|Ouvre les bras à l’horizontale.|Reviens en croisant les mains devant toi.',
  'Bras presque tendus', 'Reculer le buste|Hausser les épaules', 'Un bras après l’autre.', 'Tiens une seconde bras ouverts.');
n('prone-t', 'T à plat ventre', 'epaules', 'rear', 'deltArr trapezes', 'lombaires', 'tapis', 'iso', 1, 1, '3x8-12', 'epaule1 nuque1',
  'À plat ventre, bras en croix, pouces vers le plafond.|Décolle les bras en serrant les omoplates.|Redescends sans relâcher.',
  'Front posé ou juste au-dessus du sol', 'Relever la tête|Plier les coudes', 'Un bras à la fois.', 'Tiens 5 secondes en haut.');
n('upright-row', 'Tirage menton, prise large', 'epaules', 'lat-raise', 'deltoides trapSup', 'biceps', 'poulie', 'poly', 2, 2, '3x10-12', 'epaule2 coude1 poignet1 nuque1',
  'Face à la poulie basse, mains plus larges que les épaules.|Monte la barre le long du corps, coudes vers les côtés.|Arrête à hauteur de poitrine, puis redescends.',
  'Les coudes ne dépassent pas les épaules', 'Prise trop serrée|Monter jusqu’au menton', 'Élévations latérales.', 'Descente en 3 secondes.', 'À éviter si l’épaule pince.');
n('machine-lateral', 'Élévations latérales à la machine', 'epaules', 'lat-raise', 'deltoides', 'trapSup', 'machine', 'iso', 1, 2, '3x10-15', 'epaule2',
  'Bras contre les coussins, coudes pliés, dos calé.|Écarte les coudes jusqu’à hauteur d’épaules.|Redescends lentement.',
  'Pousse avec les coudes, pas avec les mains', 'Hausser les épaules|Monter trop haut', 'Charge minimale.', 'Tiens 2 secondes en haut.');
n('side-lying-lateral*', 'Élévation latérale au sol, sur le côté', 'epaules', 'lat-raise', 'deltoides', 'deltArr', 'haltères tapis', 'iso', 2, 1, '3x10-12', 'epaule1',
  'Sur le côté, haltère léger devant la hanche, bras presque tendu.|Lève le bras jusqu’à la verticale, sans aller plus loin.|Redescends lentement, puis change de côté.',
  'Buste immobile', 'Rouler en arrière|Prendre trop lourd', 'Sans charge.', 'Descente en 4 secondes.');
n('lying-ext-rotation*', 'Rotation externe, sur le côté', 'epaules', 'rear', 'deltArr', 'trapezes', 'haltères tapis', 'iso', 1, 1, '3x12-15', 'epaule1 coude1',
  'Sur le côté, coude plié contre la taille, haltère très léger.|Fais pivoter l’avant-bras vers le plafond.|Redescends lentement, puis change de côté.',
  'Le coude reste collé à la taille', 'Décoller le coude|Aller trop vite', 'Sans charge.', 'Tiens 2 secondes en haut.');
n('int-rotation*', 'Rotation interne à l’élastique', 'epaules', 'cuff', 'pecs', 'deltoides', 'élastiques', 'iso', 1, 1, '3x12-15', 'epaule1 coude1',
  'De profil à l’élastique fixé à hauteur de coude, avant-bras ouvert.|Ramène la main vers le ventre, coude collé au corps.|Reviens en freinant, puis change de côté.',
  'Mouvement lent, sans douleur', 'Écarter le coude|Tourner le buste', 'Élastique plus souple.', 'Tiens 2 secondes main au ventre.');
n('kb-halo', 'Halo autour de la tête', 'epaules', 'mob-haut', 'deltoides trapezes', 'triceps abdos', 'kettlebell', 'mob', 2, 1, '2x6-8', 'epaule2 nuque1 coude1',
  'Debout, kettlebell léger tenu à deux mains par les anses.|Fais-lui faire lentement le tour de la tête.|Change de sens à chaque tour.',
  'Buste immobile, ventre gainé', 'Bouger la tête pour éviter la charge|Cambrer', 'Avec un coussin ou un haltère léger.', 'Un genou au sol.', 'Kettlebell très léger, tenu fermement.');
n('z-press', 'Développé assis au sol', 'epaules', 'push-v', 'deltoides', 'triceps abdos lombaires', 'haltères tapis', 'poly', 3, 2, '3x6-10', 'epaule2 dos1 coude1 nuque1',
  'En position assise au sol, jambes tendues et écartées, haltères aux épaules.|Pousse vers le plafond, buste droit.|Redescends lentement.',
  'Sans dossier, le tronc fait tout le travail de maintien', 'Se pencher en arrière|Arrondir le bas du dos', 'Surélève les fesses sur un coussin.', 'Pause d’une seconde en bas.');

// ---------- Biceps ----------
n('hammer-curl', 'Curl marteau', 'biceps', 'curl', 'biceps avantbras', '', 'haltères', 'iso', 1, 2, '3x10-12', 'coude2 poignet1',
  'Debout, haltères le long du corps, paumes face à face.|Plie les coudes sans tourner les poignets.|Redescends lentement.',
  'Coudes contre les côtes', 'Balancer le buste|Avancer les coudes', 'Un bras après l’autre.', 'Descente en 4 secondes.');
n('concentration-curl*', 'Curl concentré', 'biceps', 'curl', 'biceps', 'avantbras', 'haltères', 'iso', 1, 2, '3x10-12', 'coude2 poignet1 dos1',
  'En position assise, jambes écartées, coude contre l’intérieur de la cuisse.|Monte l’haltère vers l’épaule.|Tends presque le bras, puis change de côté.',
  'Le bras reste immobile contre la cuisse', 'Lever l’épaule|Aider avec le dos', 'Haltère plus léger.', 'Tiens 2 secondes en haut.');
n('incline-curl', 'Curl sur banc incliné', 'biceps', 'curl', 'biceps', 'avantbras', 'haltères banc', 'iso', 2, 2, '3x8-12', 'coude2 epaule1',
  'Dos sur un banc incliné, bras pendants derrière le buste.|Plie les coudes sans les avancer.|Redescends bras presque tendus.',
  'Les épaules restent contre le dossier', 'Avancer les coudes|Charger comme debout', 'Banc plus redressé.', 'Descente en 4 secondes.');
n('preacher-curl', 'Curl au pupitre', 'biceps', 'curl', 'biceps', 'avantbras', 'barre banc', 'iso', 2, 2, '3x8-12', 'coude2 poignet1',
  'Bras posés sur le pupitre, aisselles contre le bord.|Monte la barre vers les épaules.|Redescends sans tendre complètement les coudes.',
  'L’arrière des bras ne décolle pas', 'Relâcher d’un coup en bas|Décoller les fesses', 'Barre légère.', 'Descente en 4 secondes.', 'Ne force pas bras tendus : le coude y est vulnérable.');
n('zottman-curl', 'Curl Zottman', 'biceps', 'curl', 'biceps avantbras', '', 'haltères', 'iso', 2, 2, '3x8-10', 'coude2 poignet2',
  'Monte les haltères paumes vers le haut.|En haut, tourne les paumes vers le bas.|Redescends lentement ainsi, puis retourne les mains.',
  'La descente est la partie importante', 'Descendre trop vite|Prendre trop lourd', 'Curl marteau.', 'Descente en 5 secondes.');
n('spider-curl', 'Curl à plat ventre sur banc incliné', 'biceps', 'curl', 'biceps', 'avantbras', 'haltères banc', 'iso', 2, 2, '3x10-12', 'coude2 poignet1',
  'Poitrine sur un banc incliné, bras à la verticale.|Plie les coudes sans bouger les bras.|Redescends lentement.',
  'Le banc empêche de tricher', 'Balancer les bras|Relever la tête', 'Haltères plus légers.', 'Tiens 2 secondes en haut.');
n('cross-hammer-curl', 'Curl marteau croisé', 'biceps', 'curl', 'biceps avantbras', '', 'haltères', 'iso', 1, 2, '3x8-12', 'coude2 poignet1',
  'Debout, paumes vers les cuisses.|Monte un haltère vers l’épaule opposée, en passant devant le buste.|Redescends et alterne.',
  'L’épaule reste basse', 'Tourner le buste|Aller trop vite', 'Haltères plus légers.', 'Descente en 4 secondes.');
n('drag-curl', 'Curl, barre glissée contre le buste', 'biceps', 'curl', 'biceps', 'avantbras deltArr', 'barre', 'iso', 2, 2, '3x8-12', 'coude2 poignet1 epaule1',
  'Debout, barre contre les cuisses.|Monte la barre le long du corps en reculant les coudes.|Arrête sous la poitrine, puis redescends.',
  'La barre touche le corps du début à la fin', 'Avancer les coudes|Hausser les épaules', 'Barre légère.', 'Descente en 3 secondes.');
n('high-cable-curl', 'Curl bras en croix aux poulies', 'biceps', 'curl', 'biceps', 'deltoides', 'poulie', 'iso', 2, 2, '3x10-15', 'coude2 epaule1',
  'Entre deux poulies hautes, bras ouverts à hauteur d’épaules.|Plie les coudes pour amener les mains vers les tempes.|Reviens lentement.',
  'Les coudes restent à hauteur d’épaules', 'Laisser tomber les coudes|Avancer la tête', 'Un bras après l’autre.', 'Tiens 2 secondes bras pliés.');
n('machine-curl', 'Curl à la machine', 'biceps', 'curl', 'biceps', 'avantbras', 'machine', 'iso', 1, 2, '3x10-15', 'coude2',
  'Règle le siège : coudes alignés avec l’axe de la machine.|Plie les bras jusqu’au bout.|Reviens lentement, bras presque tendus.',
  'Épaules basses', 'Décoller les bras du coussin|Relâcher d’un coup', 'Charge minimale.', 'Tiens 2 secondes en haut.');
n('kb-curl', 'Curl à deux mains, kettlebell', 'biceps', 'curl', 'biceps', 'avantbras abdos', 'kettlebell', 'iso', 1, 2, '3x10-12', 'coude2 poignet1',
  'Debout, kettlebell tenu par les côtés de l’anse.|Plie les coudes pour l’amener à la poitrine.|Redescends lentement.',
  'Coudes contre les côtes', 'Se pencher en arrière|Lâcher la descente', 'Kettlebell plus léger.', 'Tiens 3 secondes à mi-hauteur.');
n('bayesian-curl*', 'Curl, bras en arrière à la poulie', 'biceps', 'curl', 'biceps', 'avantbras deltoides', 'poulie', 'iso', 2, 2, '3x10-12', 'coude2 epaule1',
  'Dos à la poulie basse, un pas en avant, bras tiré vers l’arrière.|Plie le coude sans avancer le bras.|Reviens lentement, puis change de côté.',
  'Le coude reste derrière le buste', 'Avancer le coude|Tourner le buste', 'Charge minimale.', 'Descente en 4 secondes.');
n('towel-iso-curl*', 'Curl tenu avec une serviette', 'biceps', 'curl', 'biceps', 'avantbras', 'corps', 'iso', 1, 1, '3x20s', 'coude1 poignet1',
  'Passe une serviette sous un pied ou une cuisse et tiens ses deux bouts.|Coude à 90°, tire vers le haut pendant que la jambe résiste.|Respire, relâche doucement, puis change de côté.',
  'Force progressive, sans à-coup', 'Bloquer la respiration|Arrondir le dos', 'Tire à moitié de ta force.', 'Change l’angle du coude.');

// ---------- Triceps ----------
n('skull-crusher', 'Barre au front', 'triceps', 'ext-tri', 'triceps', 'avantbras', 'barre banc', 'iso', 2, 2, '3x8-12', 'coude2 poignet1 epaule1',
  'Sur le banc, bras tendus au-dessus des épaules, prise serrée.|Plie seulement les coudes pour descendre la barre derrière le front.|Tends les bras.',
  'Coudes fixes, pointés vers le plafond', 'Écarter les coudes|Bouger les épaules', 'Avec des haltères légers.', 'Descente en 4 secondes.', 'Commence léger : la barre passe près du visage.');
n('floor-tri-ext', 'Extensions triceps au sol, haltères', 'triceps', 'ext-tri', 'triceps', '', 'haltères tapis', 'iso', 1, 2, '3x10-12', 'coude2 epaule1',
  'Sur le tapis, bras vers le plafond, paumes face à face.|Plie les coudes jusqu’à approcher les haltères des oreilles.|Tends les bras.',
  'Le bras ne bouge pas, seul l’avant-bras descend', 'Écarter les coudes|Laisser tomber les haltères', 'Un haltère tenu à deux mains.', 'Pause d’une seconde en bas.');
n('close-grip-bench', 'Développé couché, prise serrée', 'triceps', 'push-h', 'triceps pecs', 'deltoides', 'barre banc', 'poly', 3, 3, '3x6-10', 'coude2 epaule1 poignet2',
  'Sur le banc, mains à largeur d’épaules.|Descends la barre vers le bas de la poitrine, coudes près du corps.|Pousse jusqu’à tendre les bras.',
  'Coudes proches des côtes', 'Mains trop serrées : le poignet souffre|Écarter les coudes', 'Barre à vide.', 'Pause d’une seconde en bas.', 'Demande une assistance ou règle les sécurités avant de charger.');
n('cable-overhead-ext', 'Extension au-dessus de la tête, poulie', 'triceps', 'ext-tri', 'triceps', 'abdos', 'poulie', 'iso', 2, 2, '3x10-15', 'coude2 epaule2',
  'Dos à la poulie, un pied devant, corde derrière la tête.|Tends les bras vers l’avant et le haut.|Reviens lentement, coudes pointés devant.',
  'Côtes basses, ventre gainé', 'Cambrer|Écarter les coudes', 'Charge minimale.', 'Tiens une seconde bras tendus.');
n('one-arm-overhead-ext*', 'Extension triceps, un bras levé', 'triceps', 'ext-tri', 'triceps', 'abdos', 'haltères', 'iso', 2, 2, '3x10-12', 'coude2 epaule2',
  'Debout ou en position assise, haltère bras tendu vers le plafond.|Plie le coude pour descendre l’haltère derrière la tête.|Tends le bras, puis change de côté.',
  'L’autre main peut stabiliser le bras', 'Laisser le coude partir sur le côté|Pencher le buste', 'Haltère très léger.', 'Descente en 4 secondes.');
n('dip-machine', 'Dips assis à la machine', 'triceps', 'dip', 'triceps', 'pecs deltoides', 'machine', 'poly', 1, 2, '3x10-12', 'coude1 epaule1 poignet1',
  'En position assise, dos calé, mains sur les poignées.|Pousse vers le bas jusqu’à tendre les bras.|Remonte lentement.',
  'Épaules loin des oreilles', 'Hausser les épaules|Se pencher en avant', 'Charge minimale.', 'Remontée en 4 secondes.');
n('tate-press', 'Développé Tate', 'triceps', 'ext-tri', 'triceps', '', 'haltères banc', 'iso', 2, 2, '3x8-12', 'coude2 epaule1',
  'Sur le banc, bras tendus, paumes vers les pieds.|Plie les coudes vers l’extérieur : les haltères descendent vers la poitrine.|Tends les bras.',
  'Les coudes restent ouverts', 'Laisser tomber les haltères|Bouger les épaules', 'Haltères très légers.', 'Descente en 3 secondes.');
n('bodyweight-tri-ext', 'Extensions triceps, mains en appui', 'triceps', 'ext-tri', 'triceps', 'abdos deltoides', 'corps', 'iso', 3, 3, '3x6-10', 'coude2 epaule1 poignet2',
  'Mains sur le bord d’une table solide, corps incliné et gainé.|Plie seulement les coudes : la tête passe sous le niveau des mains.|Tends les bras pour revenir.',
  'Le corps reste droit', 'Casser le bassin|Écarter les coudes', 'Mains plus haut, contre un mur.', 'Recule les pieds.', 'Vérifie que l’appui ne peut pas glisser.');
n('band-overhead-ext', 'Extension au-dessus de la tête, élastique', 'triceps', 'ext-tri', 'triceps', 'abdos', 'élastiques', 'iso', 1, 1, '3x12-15', 'coude2 epaule2',
  'Élastique sous un pied, passé dans le dos, mains derrière la tête.|Tends les bras vers le plafond.|Reviens en freinant.',
  'Coudes vers l’avant', 'Cambrer|Laisser l’élastique claquer', 'Élastique plus souple.', 'Tiens 2 secondes bras tendus.');
n('sphinx-pushup', 'Pompes sphinx', 'triceps', 'ext-tri', 'triceps', 'abdos deltoides pecs', 'corps tapis', 'poly', 3, 3, '3x4-8', 'coude2 poignet2 epaule1 dos1',
  'En planche, mains un peu devant les épaules.|Descends les deux avant-bras au sol en même temps.|Repousse dans les mains pour tendre les bras.',
  'Coudes vers l’arrière', 'Descendre un bras après l’autre|Lever les fesses', 'Sur les genoux.', 'Descente en 4 secondes.');

// ---------- Avant-bras ----------
n('wrist-curl', 'Flexions des poignets, haltères', 'avantbras', 'wrist', 'avantbras', '', 'haltères', 'iso', 1, 1, '3x12-15', 'poignet2',
  'En position assise, avant-bras sur les cuisses, paumes vers le haut.|Laisse descendre les haltères, poignets relâchés.|Enroule les poignets vers toi.',
  'Les avant-bras ne décollent pas', 'Plier les coudes|Aller trop vite', 'Haltères très légers.', 'Tiens 2 secondes en haut.');
n('wrist-ext', 'Extensions des poignets, haltères', 'avantbras', 'wrist', 'avantbras', '', 'haltères', 'iso', 1, 1, '3x12-15', 'poignet2 coude1',
  'En position assise, avant-bras sur les cuisses, paumes vers le bas.|Laisse descendre les mains.|Relève le dos des mains vers toi.',
  'Charge plus légère que pour les flexions', 'Lever les avant-bras|Donner un à-coup', 'Sans charge.', 'Descente en 4 secondes.');
n('reverse-curl', 'Curl inversé à la barre', 'avantbras', 'curl', 'avantbras biceps', '', 'barre', 'iso', 2, 2, '3x10-12', 'coude1 poignet2',
  'Debout, barre tenue paumes vers le sol.|Plie les coudes, poignets droits.|Redescends lentement.',
  'Le dos de la main reste aligné avec l’avant-bras', 'Casser les poignets|Balancer le buste', 'Avec des haltères légers.', 'Descente en 4 secondes.');
n('behind-back-wrist', 'Flexions des poignets, barre dans le dos', 'avantbras', 'wrist', 'avantbras', '', 'barre', 'iso', 2, 1, '3x12-15', 'poignet2 epaule1',
  'Debout, barre derrière les cuisses, paumes vers l’arrière.|Laisse rouler la barre vers les doigts.|Referme la main et enroule les poignets.',
  'Seules les mains bougent', 'Hausser les épaules|Reculer les bras', 'Barre légère.', 'Tiens 2 secondes en haut.');
n('plate-pinch', 'Pincement de disque', 'avantbras', 'grip', 'avantbras', 'trapSup', 'barre', 'iso', 2, 1, '3x20s', 'poignet1',
  'Debout, un disque léger pincé dans chaque main, doigts tendus.|Tiens sans bouger, bras le long du corps.|Repose avant que le disque ne glisse.',
  'Pouce en face des doigts', 'Coincer le disque contre la cuisse|Bloquer la respiration', 'Un livre épais dans chaque main.', 'Ajoute 5 secondes.', 'Garde les pieds écartés du disque.');
n('forearm-rotation*', 'Rotations de l’avant-bras', 'avantbras', 'wrist', 'avantbras', '', 'haltères', 'iso', 1, 1, '2x10-12', 'poignet1 coude1',
  'En position assise, avant-bras sur la cuisse, haltère tenu par un bout.|Tourne la paume vers le plafond, puis vers le sol.|Garde un rythme lent, puis change de côté.',
  'Le coude ne bouge pas', 'Lancer l’haltère|Plier le poignet', 'Tiens l’haltère plus près du milieu.', 'Tiens-le plus près du bout.');
n('radial-deviation*', 'Inclinaisons du poignet', 'avantbras', 'wrist', 'avantbras', '', 'haltères', 'iso', 2, 1, '2x10-12', 'poignet2',
  'Debout, bras le long du corps, haltère tenu par un bout, pouce devant.|Relève l’avant de l’haltère avec le poignet.|Redescends lentement, puis change de côté.',
  'Petit mouvement, bras immobile', 'Plier le coude|Prendre trop lourd', 'Une bouteille à moitié remplie.', 'Tiens 2 secondes en haut.');
n('towel-hang', 'Suspension à la serviette', 'avantbras', 'grip', 'avantbras dorsaux', 'biceps trapezes', 'traction', 'poly', 3, 3, '3x10s', 'epaule2 coude1 poignet1',
  'Deux serviettes solides passées sur la barre, une dans chaque main.|Suspends-toi, épaules actives.|Redescends en posant les pieds, avant de lâcher.',
  'Omoplates basses', 'Rester épaules relâchées|Sauter pour descendre', 'Pieds au sol pour t’alléger.', 'Ajoute 3 secondes.', 'Vérifie la solidité des serviettes et de la barre.');
n('towel-wring', 'Essorer une serviette', 'avantbras', 'wrist', 'avantbras', '', 'corps', 'iso', 1, 1, '3x20s', 'poignet1',
  'Tiens une serviette roulée devant toi, à deux mains.|Tourne les poignets en sens opposés, comme pour l’essorer.|Change de sens à mi-temps.',
  'Épaules relâchées', 'Hausser les épaules|Forcer dans la douleur', 'Serviette fine et sèche.', 'Serviette mouillée ou plus épaisse.');
n('finger-open', 'Ouverture des doigts à l’élastique', 'avantbras', 'grip', 'avantbras', '', 'élastiques', 'iso', 1, 1, '2x15-20', 'poignet1',
  'Petit élastique autour du bout des doigts et du pouce.|Écarte tous les doigts.|Referme lentement.',
  'Compense les gestes de prise de la journée', 'Plier le poignet|Relâcher d’un coup', 'Sans élastique.', 'Tiens 3 secondes doigts ouverts.');
n('cable-wrist-curl', 'Flexions des poignets à la poulie', 'avantbras', 'wrist', 'avantbras', '', 'poulie', 'iso', 1, 1, '3x12-15', 'poignet2',
  'Face à la poulie basse, coudes au corps, avant-bras à l’horizontale, paumes vers le haut.|Laisse les poignets s’ouvrir.|Enroule-les vers toi.',
  'Coudes à 90°, immobiles', 'Aider avec les biceps|Charger trop vite', 'Charge minimale.', 'Descente en 4 secondes.');
n('fingertip-wall', 'Appui sur les doigts, contre un mur', 'avantbras', 'grip', 'avantbras', 'pecs triceps', 'corps', 'gainage', 2, 1, '3x15s', 'poignet1 epaule1',
  'Debout face au mur, bras tendus, bout des doigts en appui.|Penche-toi un peu et tiens, doigts légèrement pliés.|Reviens en poussant.',
  'Répartis l’appui sur tous les doigts', 'Laisser les doigts se cambrer|Creuser le dos', 'Plus près du mur.', 'Recule les pieds.', 'Arrête si une articulation des doigts fait mal.');
n('grip-squeeze', 'Serrer une serviette roulée', 'avantbras', 'grip', 'avantbras', '', 'corps', 'iso', 1, 1, '3x15s', 'poignet1',
  'Une petite serviette roulée dans chaque main, bras le long du corps.|Serre fort en respirant.|Relâche et ouvre grand les doigts.',
  'Poignets droits', 'Bloquer la respiration|Crisper les épaules', 'Serre à moitié de ta force.', 'Bras tendus devant toi.');
n('kb-bottoms-up*', 'Kettlebell tenu à l’envers', 'avantbras', 'grip', 'avantbras deltoides', 'abdos triceps', 'kettlebell', 'gainage', 3, 2, '3x15s', 'poignet2 epaule1 coude1',
  'Kettlebell léger, boule vers le haut, coude à 90°.|Serre l’anse et garde la boule en équilibre.|Repose, puis change de côté.',
  'Avant-bras vertical, poignet droit', 'Prendre trop lourd|Regarder ailleurs', 'Aide avec l’autre main.', 'Marche lentement en tenant la position.', 'Garde la charge loin du visage et l’espace dégagé.');
n('forearm-stretch', 'Étirement des avant-bras', 'avantbras', 'mob-haut', 'avantbras', '', 'corps', 'mob', 1, 1, '1x40s', 'poignet1',
  'Un bras tendu devant toi, paume vers l’avant, doigts vers le haut.|Avec l’autre main, ramène doucement les doigts vers toi.|Change de bras à mi-temps.',
  'Étirement doux, coude souple', 'Tirer par à-coups|Hausser l’épaule', 'Coude plié.', 'Refais-le doigts vers le bas.');

// ---------- Cou ----------
// Gestes lents et légers : jamais de grande charge, de cercle complet ni d'à-coup.
const NECK = 'Arrête en cas de douleur, de vertige ou de fourmillements, et demande un avis médical s’ils reviennent.';
n('chin-tuck', 'Rentrer le menton', 'cou', 'neck', 'cou', 'trapezes', 'corps', 'iso', 1, 1, '2x8-10', 'nuque1',
  'Debout ou en position assise, regard droit devant.|Recule le menton à l’horizontale, comme pour faire un double menton.|Tiens 3 secondes, puis relâche.',
  'La tête recule, elle ne se baisse pas', 'Baisser le menton vers la poitrine|Forcer', 'Dos et tête contre un mur.', 'Tiens 5 secondes.', NECK);
n('lying-chin-tuck', 'Menton rentré, tête au sol', 'cou', 'neck', 'cou', '', 'tapis', 'iso', 1, 1, '2x8-10', 'nuque1',
  'En position allongée sur le dos, genoux pliés, tête au sol.|Allonge la nuque et presse doucement l’arrière du crâne dans le tapis.|Tiens 5 secondes, puis relâche.',
  'Mâchoire et épaules détendues', 'Pousser fort|Retenir sa respiration', 'Un petit coussin sous la tête.', 'Tiens 10 secondes.', NECK);
n('neck-iso-front', 'Résistance du cou, vers l’avant', 'cou', 'neck', 'cou', '', 'corps', 'iso', 1, 1, '2x10s', 'nuque1',
  'Paumes sur le front, tête droite.|Pousse le front dans les mains, qui empêchent tout mouvement.|Relâche doucement.',
  'Un effort léger suffit : un tiers de ta force', 'Laisser la tête bouger|Serrer les dents', 'Pousse encore plus légèrement.', 'Répète 3 fois.', NECK);
n('neck-iso-back', 'Résistance du cou, vers l’arrière', 'cou', 'neck', 'cou', 'trapSup', 'corps', 'iso', 1, 1, '2x10s', 'nuque1 epaule1',
  'Mains croisées derrière la tête, coudes ouverts.|Pousse la tête dans les mains, sans qu’elle bouge.|Relâche doucement.',
  'Menton légèrement rentré', 'Tirer sur la tête|Lever le menton', 'Pousse encore plus légèrement.', 'Répète 3 fois.', NECK);
n('neck-iso-side*', 'Résistance du cou, sur le côté', 'cou', 'neck', 'cou', 'trapSup', 'corps', 'iso', 1, 1, '2x10s', 'nuque1',
  'Une paume sur le côté de la tête, au-dessus de l’oreille.|Pousse la tête dans la main, sans l’incliner.|Relâche, puis change de côté.',
  'Les deux épaules restent basses', 'Incliner la tête|Hausser l’épaule', 'Pousse encore plus légèrement.', 'Répète 3 fois.', NECK);
n('neck-iso-rotation*', 'Résistance du cou, en rotation', 'cou', 'neck', 'cou', '', 'corps', 'iso', 1, 1, '2x10s', 'nuque1',
  'Tête droite, une main posée sur la tempe.|Essaie de tourner la tête vers la main, qui l’en empêche.|Relâche, puis change de côté.',
  'Effort progressif', 'Partir d’un coup|Bloquer la respiration', 'Pousse encore plus légèrement.', 'Répète 3 fois.', NECK);
n('neck-curl', 'Tête décollée, menton rentré', 'cou', 'neck', 'cou', 'abdos', 'tapis', 'iso', 2, 1, '2x5-8', 'nuque2',
  'En position allongée sur le dos, genoux pliés, menton rentré.|Décolle la tête de deux centimètres, sans avancer le menton.|Tiens 3 secondes, puis repose.',
  'Garde le même espace entre menton et gorge', 'Lancer le menton en avant|Monter trop haut', 'Reste sur « Menton rentré, tête au sol ».', 'Tiens 5 secondes.', NECK);
n('prone-neck-hold', 'Tête alignée, à plat ventre', 'cou', 'neck', 'cou', 'trapezes', 'tapis', 'iso', 1, 1, '2x15s', 'nuque1 dos1',
  'À plat ventre, front sur les mains.|Décolle le front d’un doigt, regard vers le sol, nuque longue.|Tiens, puis repose.',
  'La tête prolonge le dos', 'Regarder devant soi|Hausser les épaules', 'Tiens 5 secondes.', 'Tiens 25 secondes.', NECK);
n('side-neck-lift*', 'Tête décollée, sur le côté', 'cou', 'neck', 'cou', 'trapSup', 'tapis', 'iso', 2, 1, '2x5-8', 'nuque2',
  'En position allongée sur le côté, tête posée sur le bras.|Décolle la tête pour l’aligner avec la colonne.|Repose lentement, puis change de côté.',
  'Nez dans l’axe du sternum', 'Monter trop haut|Tourner la tête', 'Un coussin sous la tête.', 'Tiens 3 secondes.', NECK);
n('quad-neck-glide', 'Glissés du cou à quatre pattes', 'cou', 'neck', 'cou', 'trapezes', 'tapis', 'iso', 1, 1, '2x8-10', 'nuque1 poignet1',
  'À quatre pattes, dos plat, regard vers le sol.|Laisse la tête descendre un peu vers l’avant.|Remonte-la en rentrant le menton, dans l’axe du dos.',
  'Le haut du dos reste large', 'Lever les yeux|Creuser le dos', 'Avant-bras sur une table.', 'Tiens 3 secondes en haut.', NECK);
n('band-neck-back', 'Menton rentré contre l’élastique', 'cou', 'neck', 'cou', 'trapezes', 'élastiques', 'iso', 2, 1, '2x8-12', 'nuque2 epaule1',
  'Élastique très souple derrière la tête, tenu devant toi à deux mains.|Recule la tête à l’horizontale contre l’élastique.|Reviens lentement.',
  'Résistance minimale', 'Tirer fort avec les mains|Lever le menton', 'Sans élastique.', 'Tiens 3 secondes.', NECK);
n('neck-turn', 'Tourner la tête en douceur', 'cou', 'mob-haut', 'cou', '', 'corps', 'mob', 1, 1, '1x40s', 'nuque1',
  'Dos droit, épaules basses.|Tourne lentement la tête d’un côté, puis de l’autre.|Reste dans une amplitude confortable.',
  'Le menton reste à la même hauteur', 'Forcer en fin de mouvement|Tourner les épaules', 'Amplitude plus petite.', 'Respire deux fois de chaque côté.', NECK);
n('neck-nod', 'Dire oui, lentement', 'cou', 'mob-haut', 'cou', '', 'corps', 'mob', 1, 1, '1x30s', 'nuque1',
  'Dos droit, regard devant toi.|Baisse doucement le menton vers la gorge.|Reviens et lève un peu le regard, sans basculer la tête en arrière.',
  'Petit mouvement, sans élan', 'Basculer la tête en arrière|Aller vite', 'Seulement vers le bas.', 'Tiens 3 secondes en bas.', NECK);
n('chin-half-circle', 'Demi-cercles du menton', 'cou', 'mob-haut', 'cou', 'trapSup', 'corps', 'mob', 1, 1, '1x40s', 'nuque1',
  'Menton vers une épaule, sans forcer.|Fais-le glisser devant la gorge jusqu’à l’autre épaule.|Reviens par le même chemin.',
  'Par l’avant seulement', 'Faire un tour complet par l’arrière|Hausser les épaules', 'Demi-cercle plus petit.', 'Ralentis encore.', NECK);
n('levator-stretch', 'Étirement de l’arrière du cou', 'cou', 'mob-haut', 'cou trapSup', '', 'corps', 'mob', 1, 1, '1x60s', 'nuque1',
  'Tourne un peu la tête, puis baisse le nez vers l’aisselle.|Pose la main sur la tête, sans tirer.|Respire, puis change de côté à mi-temps.',
  'L’épaule opposée reste basse', 'Tirer sur la tête|Arrondir le dos', 'Sans la main.', 'Garde l’autre main sous la cuisse.', NECK);
