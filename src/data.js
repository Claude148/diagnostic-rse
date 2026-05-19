// ISO 26000 — 7 questions centrales avec critères et descripteurs de maturité 1-5
// Échelle: 1 Initial · 2 Reproductible · 3 Défini · 4 Maîtrisé · 5 Optimisé

export const ISO26000 = [
  {
    id: "gouvernance",
    code: "QC1",
    title: "Gouvernance de l'organisation",
    short: "Gouvernance",
    description:
      "Système par lequel l'organisation prend et applique des décisions pour atteindre ses objectifs en intégrant la responsabilité sociétale.",
    color: "var(--accent-1)",
    criteria: [
      {
        id: "g1",
        title: "Engagement formel de la direction",
        question: "Dans quelle mesure la direction porte-t-elle un engagement RSE explicite et public ?",
        evidence: [
          "Charte ou politique RSE signée et datée",
          "PV de revue de direction mentionnant la RSE",
          "Lettre d'engagement publiée sur le site web",
          "Déclinaison RSE dans le plan stratégique",
          "Rapport extra-financier ou DPEF / CSRD",
          "Part variable des dirigeants indexée sur des KPI RSE"
        ],
        levels: [
          "Aucun engagement formalisé. La RSE n'est pas évoquée par la direction.",
          "Engagement oral ou déclaratif, sans document signé ni diffusion interne.",
          "Politique RSE écrite, signée par la direction et communiquée aux collaborateurs.",
          "Politique RSE intégrée à la stratégie, revue annuellement, déclinée en objectifs mesurables.",
          "Engagement public, audité par un tiers, intégré aux rémunérations des dirigeants."
        ],
        reco: {
          1: "Rédiger une charte RSE en 1 page, la faire signer par le dirigeant et l'afficher.",
          2: "Formaliser la politique en document daté, validé en CODIR et diffusé à tous les salariés.",
          3: "Décliner la politique en objectifs annuels chiffrés (KPI) revus en revue de direction.",
          4: "Publier un rapport RSE annuel et faire vérifier les indicateurs par un tiers indépendant."
        }
      },
      {
        id: "g2",
        title: "Identification et dialogue avec les parties prenantes",
        question: "Comment identifiez-vous et dialoguez-vous avec vos parties prenantes ?",
        evidence: [
          "Cartographie des parties prenantes",
          "Matrice de matérialité datée",
          "Comptes-rendus de comités ou groupes de dialogue",
          "Enquêtes de satisfaction (clients, salariés, fournisseurs)",
          "Plan de communication parties prenantes"
        ],
        levels: [
          "Aucune cartographie. Les parties prenantes ne sont pas identifiées.",
          "Liste informelle des parties prenantes principales (clients, salariés).",
          "Cartographie formelle avec hiérarchisation des enjeux par partie prenante.",
          "Dialogue structuré (enquêtes, comités) avec retours documentés et plans d'action.",
          "Co-construction continue : parties prenantes impliquées dans les décisions stratégiques."
        ],
        reco: {
          1: "Lister sur une page les 5 catégories de parties prenantes les plus critiques pour votre activité.",
          2: "Réaliser une matrice de matérialité : enjeux × importance pour chaque partie prenante.",
          3: "Mettre en place une enquête annuelle de satisfaction par catégorie de partie prenante.",
          4: "Créer un comité de parties prenantes consulté sur les décisions stratégiques majeures."
        }
      },
      {
        id: "g3",
        title: "Pilotage et reporting des performances RSE",
        question: "Disposez-vous d'indicateurs pour piloter vos performances RSE ?",
        evidence: [
          "Tableau de bord RSE / liste des KPI",
          "Procédure de collecte des données extra-financières",
          "Rapport annuel RSE / GRI / CSRD",
          "Attestation d'un organisme tiers indépendant (OTI)",
          "Revues périodiques de performance RSE"
        ],
        levels: [
          "Aucun indicateur RSE suivi.",
          "Quelques indicateurs collectés ponctuellement (énergie, accidents).",
          "Tableau de bord RSE consolidé avec 10-20 KPI revus trimestriellement.",
          "Reporting aligné sur un référentiel (GRI, CSRD) avec données auditables.",
          "Pilotage temps réel, intégré au reporting financier, avec analyse prédictive."
        ],
        reco: {
          1: "Démarrer avec 5 indicateurs simples : consommation énergie, eau, déchets, accidents, formation.",
          2: "Construire un tableau de bord RSE trimestriel avec responsable nommé pour chaque KPI.",
          3: "Aligner le reporting sur la CSRD / GRI selon votre obligation réglementaire.",
          4: "Intégrer les KPI RSE au reporting financier et viser une assurance limitée d'un OTI."
        }
      },
      {
        id: "g4",
        title: "Éthique et conformité",
        question: "Existe-t-il un dispositif éthique et de conformité formalisé ?",
        evidence: [
          "Code de conduite / charte éthique signé",
          "Procédure d'alerte interne (Sapin II)",
          "Registre des alertes et de leur traitement",
          "Plan de formation éthique et taux de complétion",
          "PV du comité éthique",
          "Rapports d'audit conformité"
        ],
        levels: [
          "Aucun code de conduite. La conformité n'est pas formalisée.",
          "Règlement intérieur basique sans volet éthique étendu.",
          "Code de conduite signé par les salariés, formation à l'embauche.",
          "Dispositif d'alerte interne, formations régulières, comité éthique.",
          "Programme intégrant fournisseurs, audit annuel, indicateurs publics de conformité."
        ],
        reco: {
          1: "Rédiger un code de conduite simple couvrant cadeaux, conflits d'intérêts, harcèlement, corruption.",
          2: "Mettre en place un dispositif d'alerte interne conforme à la loi Sapin II.",
          3: "Programmer une formation éthique annuelle obligatoire pour tous les collaborateurs.",
          4: "Étendre le code aux fournisseurs critiques et auditer leur conformité annuellement."
        }
      }
    ]
  },
  {
    id: "droits-homme",
    code: "QC2",
    title: "Droits de l'Homme",
    short: "Droits humains",
    description:
      "Respect des droits inhérents à tous les êtres humains, vigilance sur l'ensemble de la sphère d'influence de l'organisation.",
    color: "var(--accent-2)",
    criteria: [
      {
        id: "dh1",
        title: "Devoir de vigilance",
        question: "Disposez-vous d'un processus de vigilance sur les droits humains ?",
        evidence: [
          "Cartographie des risques droits humains",
          "Plan de vigilance publié (loi 2017-399)",
          "Questionnaires fournisseurs droits humains",
          "Rapports d'audit fournisseurs critiques",
          "Clauses contractuelles droits humains"
        ],
        levels: [
          "Aucun processus identifié. Les risques droits humains ne sont pas évalués.",
          "Sensibilisation interne sans cartographie des risques.",
          "Cartographie des risques droits humains documentée pour les activités principales.",
          "Plan de vigilance étendu aux fournisseurs critiques avec audits.",
          "Vigilance étendue à toute la chaîne de valeur, publication annuelle conforme à la loi."
        ],
        reco: {
          1: "Cartographier les risques droits humains liés à vos activités (travail forcé, discriminations, sécurité).",
          2: "Évaluer la criticité des fournisseurs et identifier les pays/secteurs à risque.",
          3: "Auditer annuellement les fournisseurs critiques avec questionnaire dédié droits humains.",
          4: "Publier un plan de vigilance complet conforme à la loi de 2017 même si non assujetti."
        }
      },
      {
        id: "dh2",
        title: "Non-discrimination et diversité",
        question: "Quelle est votre maturité sur la diversité et l'inclusion ?",
        evidence: [
          "Index égalité professionnelle F/H et publication",
          "Accord ou plan d'action égalité / diversité",
          "Déclaration annuelle obligatoire d'emploi handicap (DOETH)",
          "Statistiques de recrutement / promotion par critère",
          "Programme de formation aux biais inconscients",
          "Certification ou label (GEEIS, Diversité, Egapro)"
        ],
        levels: [
          "Aucune politique. Pas de suivi des indicateurs de diversité.",
          "Respect du cadre légal minimum (égalité H/F, handicap).",
          "Politique diversité écrite, indicateurs suivis, accord égalité signé.",
          "Plan d'action diversité actif (recrutement, promotion, formation managers).",
          "Diversité pilier stratégique, objectifs publics, certification externe (GEEIS, etc.)."
        ],
        reco: {
          1: "Calculer votre index égalité professionnelle même si non obligatoire pour votre taille.",
          2: "Former tous les managers aux biais inconscients et au recrutement inclusif.",
          3: "Mettre en place un plan de promotion équilibrée et un mentorat pour les sous-représentés.",
          4: "Viser une certification externe (GEEIS, Label Diversité) avec audit indépendant."
        }
      },
      {
        id: "dh3",
        title: "Mécanisme de signalement et résolution des griefs",
        question: "Comment les atteintes aux droits peuvent-elles être signalées ?",
        evidence: [
          "Procédure de signalement documentée",
          "Plateforme d'alerte (lien, captures)",
          "Registre des alertes (anonymisé)",
          "Bilan annuel des signalements et traitement",
          "Communication interne sur le dispositif"
        ],
        levels: [
          "Aucun canal de signalement. Les victimes n'ont pas de recours interne.",
          "Signalement par voie hiérarchique uniquement.",
          "Dispositif d'alerte interne accessible, garantissant la confidentialité.",
          "Plateforme externe indépendante, ouverte aux tiers (fournisseurs, riverains).",
          "Mécanisme audité, statistiques publiées, recours et réparation systématisés."
        ],
        reco: {
          1: "Mettre en place un canal de signalement confidentiel (email dédié, plateforme tierce).",
          2: "Communiquer activement sur le dispositif et garantir la non-rétaliation.",
          3: "Étendre l'accès aux parties prenantes externes (fournisseurs, clients, riverains).",
          4: "Publier annuellement les statistiques d'alertes et le suivi des recours."
        }
      },
      {
        id: "dh4",
        title: "Groupes vulnérables",
        question: "Prenez-vous en compte les groupes vulnérables dans vos décisions ?",
        evidence: [
          "Conventions avec ESAT / entreprises adaptées",
          "Convention avec mission locale, Cap Emploi",
          "Programme d'alternance / stages QPV / REP",
          "Adhésion PAQTE, Les Entreprises s'engagent",
          "Mesure d'impact social (SROI)"
        ],
        levels: [
          "Aucune considération spécifique.",
          "Respect des obligations légales (handicap, jeunes, seniors).",
          "Actions ciblées vers un groupe (insertion handicap, alternants).",
          "Politique inclusive structurée vers plusieurs groupes vulnérables.",
          "Engagement reconnu (PAQTE, entreprises adaptées partenaires, etc.)."
        ],
        reco: {
          1: "Atteindre le taux légal d'emploi de personnes handicapées (6%) ou contractualiser avec ESAT/EA.",
          2: "Lancer un programme d'alternance / stages avec écoles de zones prioritaires.",
          3: "Adhérer à un collectif type PAQTE, La France une chance, Les Entreprises s'engagent.",
          4: "Mesurer l'impact social de vos programmes inclusion avec méthodologie type SROI."
        }
      }
    ]
  },
  {
    id: "travail",
    code: "QC3",
    title: "Relations et conditions de travail",
    short: "Travail",
    description:
      "Politiques et pratiques relatives au travail effectué dans, par ou pour le compte de l'organisation, y compris le travail sous-traité.",
    color: "var(--accent-3)",
    criteria: [
      {
        id: "t1",
        title: "Santé et sécurité au travail",
        question: "Comment gérez-vous la santé et la sécurité au travail ?",
        evidence: [
          "DUERP à jour et plan d'action associé",
          "Taux de fréquence (TF) et de gravité (TG) annuels",
          "Programme de prévention / formations sécurité",
          "Registre des accidents et presqu'accidents",
          "Certification ISO 45001 ou MASE",
          "PV CSSCT / comité sécurité"
        ],
        levels: [
          "DUERP absent ou non à jour. Aucun suivi des accidents.",
          "DUERP à jour. Quelques actions de prévention basiques.",
          "Programme prévention actif, taux de fréquence et gravité suivis.",
          "Certification (ISO 45001 ou équivalent), comité santé/sécurité actif.",
          "Culture sécurité forte, indicateurs précurseurs, démarche bien-être globale."
        ],
        reco: {
          1: "Mettre à jour le DUERP avec participation des salariés et plan d'action priorisé.",
          2: "Définir des objectifs annuels de réduction du TF / TG et nommer un référent sécurité.",
          3: "Engager une démarche ISO 45001 ou équivalent (MASE pour industriels).",
          4: "Développer des indicateurs précurseurs (presqu'accidents, audits comportementaux)."
        }
      },
      {
        id: "t2",
        title: "Dialogue social",
        question: "Comment se structure le dialogue avec les représentants du personnel ?",
        evidence: [
          "PV des réunions CSE / CSSCT",
          "BDESE à jour",
          "Accords d'entreprise signés (intitulés, dates)",
          "Calendrier social annuel",
          "NAO et bilan annuel"
        ],
        levels: [
          "Dialogue minimal limité au cadre légal strict.",
          "Instances en place mais réunions formelles uniquement.",
          "Dialogue constructif, accords d'entreprise négociés régulièrement.",
          "Accords nombreux (QVT, télétravail, intéressement), agenda social co-construit.",
          "Co-décision sur enjeux stratégiques, modèle de référence sectoriel."
        ],
        reco: {
          1: "Garantir la tenue rigoureuse des réunions CSE et la mise à disposition de la BDESE.",
          2: "Négocier un premier accord au-delà du légal (télétravail, QVT, droit à la déconnexion).",
          3: "Co-construire un agenda social annuel avec les organisations syndicales.",
          4: "Étendre le dialogue social à la stratégie (raison d'être, transformation, transition)."
        }
      },
      {
        id: "t3",
        title: "Développement des compétences et employabilité",
        question: "Quel investissement dans le développement de vos collaborateurs ?",
        evidence: [
          "Plan de développement des compétences",
          "% de la masse salariale dédié à la formation",
          "Taux de tenue des entretiens professionnels",
          "Cartographie des métiers et GEPP",
          "Bilan formation annuel",
          "Catalogue ou plateforme d'apprentissage"
        ],
        levels: [
          "Formations obligatoires uniquement. Pas de plan structuré.",
          "Plan de formation annuel basique, peu d'entretiens professionnels.",
          "Entretiens professionnels systématiques, GPEC en place.",
          "Investissement formation > 2.5% MS, mobilité interne active, GEPP dynamique.",
          "Université interne, learning anywhere, certifications externes, > 4% MS."
        ],
        reco: {
          1: "Assurer la tenue effective des entretiens professionnels tous les 2 ans.",
          2: "Construire un plan de développement des compétences orienté transitions (numérique, écologique).",
          3: "Déployer une GEPP : cartographie métiers, viviers, parcours de mobilité.",
          4: "Lancer une académie interne avec parcours certifiants et budget formation > 3% MS."
        }
      },
      {
        id: "t4",
        title: "Rémunération et partage de la valeur",
        question: "Comment partagez-vous la valeur créée avec vos collaborateurs ?",
        evidence: [
          "Accord d'intéressement / participation",
          "Règlement PEE / PERCO et taux d'abondement",
          "Benchmark / grille de rémunération",
          "Ratio d'équité (max / médiane)",
          "Bilan social et NAO",
          "Opérations d'actionnariat salarié"
        ],
        levels: [
          "Salaires au minimum légal / conventionnel uniquement.",
          "Politique salariale équitable mais sans dispositif collectif.",
          "Intéressement OU participation en place.",
          "Intéressement + participation + abondement PEE/PERCO, prime de partage.",
          "Actionnariat salarié large, ratio d'équité publié, salaire décent garanti."
        ],
        reco: {
          1: "Réaliser un benchmark de rémunération et corriger les écarts injustifiés.",
          2: "Mettre en place un accord d'intéressement, même symbolique.",
          3: "Compléter par un PEE avec abondement employeur sur les versements volontaires.",
          4: "Publier le ratio d'équité (rémunération max / médiane) et viser un salaire décent."
        }
      },
      {
        id: "t5",
        title: "Qualité de vie au travail",
        question: "Quelle politique pour la qualité de vie et conditions de travail (QVCT) ?",
        evidence: [
          "Accord QVCT / télétravail / déconnexion",
          "Résultats du baromètre social (eNPS, engagement)",
          "Plan d'action sur la charge / risques psychosociaux",
          "Taux d'absentéisme et de turn-over",
          "Certification Great Place To Work, Top Employer"
        ],
        levels: [
          "Aucune action structurée sur le sujet.",
          "Quelques initiatives ponctuelles (afterworks, salle de pause).",
          "Accord QVT signé, télétravail formalisé, baromètre social annuel.",
          "Démarche QVCT structurée : ergonomie, charge, sens, équilibre vie pro/perso.",
          "Démarche reconnue (Great Place To Work top 10, B Corp, etc.)."
        ],
        reco: {
          1: "Lancer un baromètre social anonyme annuel pour mesurer l'engagement.",
          2: "Formaliser un accord télétravail et droit à la déconnexion.",
          3: "Investiguer la charge de travail par service et engager un plan d'action.",
          4: "Candidater à un label QVT externe (Great Place To Work, Top Employer)."
        }
      }
    ]
  },
  {
    id: "environnement",
    code: "QC4",
    title: "Environnement",
    short: "Environnement",
    description:
      "Prévention de la pollution, utilisation durable des ressources, lutte contre le changement climatique et protection de la biodiversité.",
    color: "var(--accent-4)",
    criteria: [
      {
        id: "e1",
        title: "Bilan carbone et trajectoire climatique",
        question: "Où en êtes-vous dans la mesure et la réduction de vos émissions ?",
        evidence: [
          "Bilan GES (scopes 1, 2, 3) daté",
          "Plan de transition climatique",
          "Trajectoire validée SBTi (lettre d'approbation)",
          "Dépôt sur ADEME / CDP Climate",
          "Rapport climat dans la DPEF / CSRD"
        ],
        levels: [
          "Aucune mesure d'empreinte carbone.",
          "Bilan partiel scopes 1 & 2, ponctuel.",
          "Bilan scopes 1, 2, 3 annuel avec plan de réduction interne.",
          "Trajectoire alignée 1.5°C validée SBTi ou équivalent, action sur scope 3.",
          "Net Zéro 2040, comptabilité carbone temps réel, contribution hors chaîne de valeur."
        ],
        reco: {
          1: "Réaliser un premier bilan GES scopes 1 & 2 avec un outil simple (Bilan Carbone, ADEME).",
          2: "Étendre le bilan au scope 3 (achats, transport, usage produits) — souvent 80% du total.",
          3: "Définir une trajectoire de réduction conforme aux SBTi (-4.2%/an alignée 1.5°C).",
          4: "Faire valider la trajectoire par SBTi et publier les progrès dans un rapport climat dédié."
        }
      },
      {
        id: "e2",
        title: "Économie circulaire et déchets",
        question: "Comment gérez-vous les ressources et les déchets ?",
        evidence: [
          "Registre des déchets et BSD",
          "Tonnages par catégorie et taux de valorisation",
          "Démarche tri 7 flux (loi AGEC)",
          "Études d'écoconception (ACV)",
          "Plans de réemploi / réparation / location"
        ],
        levels: [
          "Gestion réglementaire minimale des déchets.",
          "Tri sélectif déployé, suivi des volumes principaux.",
          "Programme réduction à la source, valorisation > 60%, économie circulaire pilotée.",
          "Démarche écoconception, partenariats filières, valorisation > 80%.",
          "Zéro déchet ultime, modèle économique circulaire (service, réemploi, location)."
        ],
        reco: {
          1: "Déployer le tri 7 flux (loi AGEC) sur l'ensemble des sites.",
          2: "Mesurer les volumes par catégorie et fixer un objectif de réduction à la source.",
          3: "Lancer un projet d'écoconception sur le produit/service le plus volumineux.",
          4: "Étudier un modèle d'économie de la fonctionnalité (vendre l'usage plutôt que le bien)."
        }
      },
      {
        id: "e3",
        title: "Énergie et ressources",
        question: "Quelle est votre stratégie énergie et ressources naturelles ?",
        evidence: [
          "Suivi mensuel des consommations (énergie, eau)",
          "Audit énergétique réglementaire",
          "Contrats d'électricité verte avec garanties d'origine",
          "Étude d'autoconsommation / PPA",
          "Plan de sobriété énergétique"
        ],
        levels: [
          "Pas de suivi des consommations.",
          "Consommations suivies, quelques actions d'efficacité.",
          "Plan de sobriété structuré, % énergies renouvelables tracé.",
          "Audit énergétique régulier, autoconsommation, contrats verts, -20% énergie / 5 ans.",
          "100% EnR, bâtiments BEPOS, autonomie ressources critiques."
        ],
        reco: {
          1: "Suivre les consommations énergétiques mensuelles par site (factures + sous-comptage).",
          2: "Réaliser un audit énergétique réglementaire et exécuter les actions à TRI < 3 ans.",
          3: "Passer à un contrat d'électricité 100% renouvelable (avec garanties d'origine traçables).",
          4: "Étudier l'autoconsommation solaire et les contrats PPA long terme."
        }
      },
      {
        id: "e4",
        title: "Biodiversité et écosystèmes",
        question: "Comment intégrez-vous la biodiversité dans vos activités ?",
        evidence: [
          "Diagnostic biodiversité des sites",
          "Indicateurs MSA / Global Biodiversity Score",
          "Plan de gestion différenciée des espaces",
          "Partenariats ONG (LPO, OFB, FNH...)",
          "Stratégie Nature SBTN"
        ],
        levels: [
          "Aucune prise en compte.",
          "Respect des obligations réglementaires (études d'impact).",
          "Diagnostic biodiversité réalisé, actions sur les sites (haies, prairies).",
          "Stratégie biodiversité structurée, indicateurs MSA / STAR, partenariat ONG.",
          "Engagement net positif, restauration d'écosystèmes hors site, science-based targets nature."
        ],
        reco: {
          1: "Réaliser un diagnostic biodiversité simple de vos sites (espèces, habitats, pressions).",
          2: "Engager des actions sur sites : prairies fleuries, ruches, nichoirs, gestion différenciée.",
          3: "Évaluer votre empreinte biodiversité (Global Biodiversity Score) sur l'amont.",
          4: "Définir des SBTN (Science-Based Targets for Nature) et viser un impact net positif."
        }
      }
    ]
  },
  {
    id: "loyaute",
    code: "QC5",
    title: "Loyauté des pratiques",
    short: "Loyauté",
    description:
      "Comportement éthique dans les relations avec autres organisations : lutte contre la corruption, concurrence loyale, RSE dans la chaîne de valeur.",
    color: "var(--accent-5)",
    criteria: [
      {
        id: "l1",
        title: "Lutte anti-corruption",
        question: "Quel dispositif anti-corruption avez-vous mis en place ?",
        evidence: [
          "Cartographie des risques de corruption",
          "Code anti-corruption interne",
          "Procédure d'évaluation des tiers (KYC)",
          "Registre des cadeaux et invitations",
          "Plan de formation et taux de complétion",
          "Rapports d'audit anti-corruption",
          "Certification ISO 37001"
        ],
        levels: [
          "Aucun dispositif identifié.",
          "Sensibilisation orale, sans procédures formalisées.",
          "Cartographie risques corruption, code anti-corruption, formations.",
          "Programme complet conforme Sapin II : tous piliers actifs.",
          "Programme audité, certifié ISO 37001, étendu à la chaîne de valeur."
        ],
        reco: {
          1: "Réaliser une cartographie des risques de corruption par processus.",
          2: "Rédiger un code anti-corruption et former les fonctions exposées (achats, ventes).",
          3: "Déployer les 8 piliers Sapin II même sans obligation légale.",
          4: "Viser une certification ISO 37001 et auditer les tiers à haut risque."
        }
      },
      {
        id: "l2",
        title: "Achats responsables",
        question: "Vos achats intègrent-ils des critères RSE ?",
        evidence: [
          "Charte achats responsables signée fournisseurs",
          "Grille de notation appels d'offres avec critères RSE pondérés",
          "Évaluations EcoVadis / questionnaires RSE fournisseurs",
          "Plans de progrès co-construits",
          "Bilan dépenses par catégorie et géographie"
        ],
        levels: [
          "Critères prix/qualité/délai uniquement.",
          "Quelques critères RSE ponctuels dans certains appels d'offres.",
          "Charte achats responsables signée par fournisseurs critiques, critères RSE pondérés.",
          "Évaluation RSE systématique (EcoVadis ou équivalent), plan de progrès.",
          "Coût total écologique et social intégré, fournisseurs en co-conception RSE."
        ],
        reco: {
          1: "Rédiger une charte achats responsables et la faire signer aux fournisseurs principaux.",
          2: "Pondérer 10-20% RSE dans la grille de notation des appels d'offres significatifs.",
          3: "Évaluer les fournisseurs critiques via EcoVadis ou un questionnaire dédié.",
          4: "Engager des plans de progrès co-construits et mesurer leur impact CO2 / social."
        }
      },
      {
        id: "l3",
        title: "Concurrence loyale et transparence",
        question: "Comment garantissez-vous une concurrence loyale ?",
        evidence: [
          "Politique de concurrence interne",
          "Formations équipes commerciales / dirigeants",
          "Procédure de gestion des contacts concurrents",
          "Inscription au registre HATVP (lobbying)",
          "Publication des positions et financements politiques"
        ],
        levels: [
          "Aucune sensibilisation au droit de la concurrence.",
          "Information générale sur les règles de concurrence.",
          "Formation cadres commerciaux + procédures (échange info, rencontres concurrents).",
          "Programme de conformité concurrence, audits internes réguliers.",
          "Programme audité, transparence des engagements (lobbying, financements politiques)."
        ],
        reco: {
          1: "Sensibiliser les équipes commerciales aux interdictions (ententes, abus, prix imposés).",
          2: "Formaliser des règles internes pour les contacts avec concurrents (salons, fédérations).",
          3: "Auditer périodiquement le respect des règles de concurrence et de lobbying.",
          4: "Publier annuellement vos positions de lobbying et inscription au registre HATVP."
        }
      },
      {
        id: "l4",
        title: "Promotion de la RSE dans la chaîne de valeur",
        question: "Aidez-vous vos partenaires à progresser en RSE ?",
        evidence: [
          "Document d'attentes RSE fournisseurs",
          "Convocations / programmes des journées fournisseurs",
          "Ressources mises à disposition (kits, formations)",
          "Bilans des plans d'accompagnement",
          "Indicateurs d'impact sur la filière"
        ],
        levels: [
          "Aucun accompagnement.",
          "Communication des attentes RSE sans accompagnement.",
          "Formation/ressources mises à disposition des fournisseurs.",
          "Programme d'accompagnement structuré (audits, coaching, financements).",
          "Effet d'entraînement mesurable sur la filière, partenariats sectoriels."
        ],
        reco: {
          1: "Communiquer vos attentes RSE dans un document dédié aux fournisseurs.",
          2: "Organiser une journée fournisseurs annuelle sur les enjeux RSE de la filière.",
          3: "Proposer un accompagnement (diagnostic, formation) aux PME de votre panel.",
          4: "Investir dans la transformation des fournisseurs critiques (préfinancement, joint ventures)."
        }
      }
    ]
  },
  {
    id: "consommateurs",
    code: "QC6",
    title: "Questions relatives aux consommateurs",
    short: "Consommateurs",
    description:
      "Responsabilités envers les utilisateurs finaux : information loyale, sécurité, consommation durable, données personnelles, accessibilité.",
    color: "var(--accent-6)",
    criteria: [
      {
        id: "c1",
        title: "Information loyale et marketing responsable",
        question: "Vos pratiques marketing et commerciales sont-elles loyales ?",
        evidence: [
          "Charte communication responsable",
          "Procédure de validation des allégations environnementales",
          "Justificatifs des claims (ACV, certifications)",
          "Conformité Loi Climat 2021 / décret Green Claims",
          "Plan de formation marketing responsable"
        ],
        levels: [
          "Pratiques marketing classiques sans contrôle éthique.",
          "Respect du cadre légal (DGCCRF).",
          "Charte communication responsable, contrôle des allégations environnementales.",
          "Allégations RSE vérifiées par tiers, conformité Loi Climat / Green Claims.",
          "Engagement marketing désinfluence / sobriété, contribution à la consommation responsable."
        ],
        reco: {
          1: "Vérifier qu'aucune communication n'utilise les mots 'neutre en carbone' / '100% écologique' sans preuve.",
          2: "Rédiger une charte communication responsable interne (allégations, écoblanchiment).",
          3: "Faire vérifier les allégations environnementales par un tiers compétent.",
          4: "S'engager publiquement contre l'obsolescence marketing et pour la sobriété."
        }
      },
      {
        id: "c2",
        title: "Sécurité, qualité et information des produits",
        question: "Comment garantissez-vous la sécurité et la qualité de vos produits/services ?",
        evidence: [
          "Certification ISO 9001 ou équivalent",
          "Procédure de rappel produit et essais",
          "Analyses de cycle de vie (ACV)",
          "Fiches techniques / affichage environnemental",
          "Bilan des incidents qualité / sécurité"
        ],
        levels: [
          "Conformité réglementaire de base.",
          "Système qualité informel.",
          "Système qualité certifié (ISO 9001 ou équivalent), procédure de rappel.",
          "Écoconception, ACV sur produits clés, transparence composition / origine.",
          "Affichage environnemental complet, traçabilité totale, score environnemental public."
        ],
        reco: {
          1: "Documenter une procédure de rappel produit et la tester annuellement.",
          2: "Engager une certification qualité ISO 9001 ou équivalent sectoriel.",
          3: "Réaliser une ACV (analyse de cycle de vie) des 3 produits phares.",
          4: "Publier un affichage environnemental (Éco-score, AGEC) sur tous les produits."
        }
      },
      {
        id: "c3",
        title: "Protection des données et vie privée",
        question: "Quelle est votre maturité sur la protection des données personnelles ?",
        evidence: [
          "Registre des traitements RGPD à jour",
          "Désignation DPO et rapport annuel",
          "AIPD sur les traitements sensibles",
          "Politique de protection des données publiée",
          "Certification ISO 27701 / ISO 27001",
          "Registre des violations de données"
        ],
        levels: [
          "Conformité RGPD partielle.",
          "Registre de traitement de base, mentions légales à jour.",
          "DPO désigné, processus RGPD documentés, formation collaborateurs.",
          "Privacy by design, AIPD systématiques, audits réguliers.",
          "Certification ISO 27701, transparence radicale (dashboard données), éthique algorithmique."
        ],
        reco: {
          1: "Mettre à jour le registre des traitements et nommer un référent RGPD.",
          2: "Former tous les collaborateurs aux fondamentaux RGPD une fois par an.",
          3: "Intégrer le privacy by design dans les nouveaux projets via une AIPD.",
          4: "Viser une certification ISO 27701 et publier une politique d'éthique algorithmique."
        }
      },
      {
        id: "c4",
        title: "Service client et résolution des litiges",
        question: "Comment traitez-vous les réclamations et accompagnez-vous vos clients ?",
        evidence: [
          "Procédure de traitement des réclamations",
          "Indicateurs NPS / CSAT publiés",
          "Convention avec un médiateur de la consommation",
          "Politique de garantie / réparabilité / SAV",
          "Bilan annuel réclamations et délais de réponse"
        ],
        levels: [
          "Pas de processus formalisé.",
          "Adresse mail / téléphone dédié, suivi informel.",
          "Processus formalisé, délais d'engagement, satisfaction mesurée.",
          "Médiation indépendante accessible, NPS suivi, parcours réparation/réemploi.",
          "Engagement service client public, garantie étendue, accompagnement usage durable."
        ],
        reco: {
          1: "Mettre en place une adresse réclamation unique avec engagement de réponse < 5 jours.",
          2: "Mesurer la satisfaction (NPS / CSAT) sur chaque interaction et publier les résultats.",
          3: "Adhérer à un dispositif de médiation de la consommation indépendant.",
          4: "Engager publiquement une garantie étendue / réparabilité et l'afficher (indice durabilité)."
        }
      }
    ]
  },
  {
    id: "communautes",
    code: "QC7",
    title: "Communautés et développement local",
    short: "Communautés",
    description:
      "Engagement et contribution au développement des communautés dans lesquelles l'organisation opère, ancrage territorial.",
    color: "var(--accent-7)",
    criteria: [
      {
        id: "co1",
        title: "Ancrage territorial et emploi local",
        question: "Quel est votre ancrage économique et social sur vos territoires ?",
        evidence: [
          "Part des achats locaux (< 100 km)",
          "Part des recrutements locaux",
          "Conventions avec collectivités / France Travail",
          "Participation à un dispositif Territoires d'industrie",
          "Bilan socio-économique territorial (LIOM, ETI)"
        ],
        levels: [
          "Aucune politique territoriale spécifique.",
          "Emploi local de fait, sans politique formalisée.",
          "Politique d'ancrage écrite : recrutement local, achats locaux > 30%.",
          "Partenariats territoriaux (collectivités, missions locales), achats locaux > 50%.",
          "Modèle d'entreprise contributive (territoires d'industrie, SCOP, raison d'être territoriale)."
        ],
        reco: {
          1: "Mesurer la part d'achats et d'emplois locaux (< 100 km) actuelle.",
          2: "Définir une politique 'priorité locale' à compétences/coûts équivalents.",
          3: "Signer un partenariat avec mission locale, France Travail, école locale.",
          4: "S'inscrire dans une démarche Territoires d'industrie ou pacte territorial."
        }
      },
      {
        id: "co2",
        title: "Mécénat et engagement solidaire",
        question: "Comment soutenez-vous les causes d'intérêt général ?",
        evidence: [
          "Politique de mécénat et budget annuel",
          "Liste des projets / associations soutenus",
          "Reçus fiscaux émis (article 238 bis)",
          "Bilan du mécénat de compétences (jours offerts)",
          "Statuts de la fondation / fonds de dotation",
          "Mesure d'impact (SROI)"
        ],
        levels: [
          "Aucun mécénat structuré.",
          "Mécénat ponctuel selon opportunités.",
          "Politique de mécénat écrite, budget annuel, gouvernance dédiée.",
          "Mécénat de compétences + financier, journées solidarité salariés.",
          "Fondation d'entreprise, % du résultat dédié, impact mesuré (SROI)."
        ],
        reco: {
          1: "Définir 1 à 3 causes prioritaires alignées avec votre mission.",
          2: "Sanctuariser un budget annuel et créer un comité mécénat interne.",
          3: "Ouvrir le mécénat de compétences avec des jours de bénévolat sur temps de travail.",
          4: "Créer une fondation ou un fonds de dotation et mesurer l'impact (SROI)."
        }
      },
      {
        id: "co3",
        title: "Éducation, formation et insertion",
        question: "Contribuez-vous à l'éducation et l'insertion sur vos territoires ?",
        evidence: [
          "Conventions stages / alternance / apprentissage",
          "% d'alternants dans l'effectif",
          "Versements de la taxe d'apprentissage (établissements bénéficiaires)",
          "Adhésion PAQTE / La France une chance",
          "Programmes d'insertion pour publics éloignés de l'emploi"
        ],
        levels: [
          "Aucune action.",
          "Accueil de stagiaires de manière ponctuelle.",
          "Politique d'accueil structurée stages, apprentissage > 5% effectif.",
          "Partenariats écoles, classes en entreprise, parrainage de jeunes.",
          "Programme d'insertion ambitieux (réfugiés, décrocheurs, QPV), école interne."
        ],
        reco: {
          1: "Définir un plan d'accueil annuel de stagiaires de 3ème (notamment QPV / REP).",
          2: "Atteindre 5% d'alternants dans l'effectif, anticipant la cible loi 'avenir professionnel'.",
          3: "Signer une convention avec une école ou université locale (taxe d'apprentissage fléchée).",
          4: "Adhérer au PAQTE ou créer un programme d'insertion pour publics éloignés de l'emploi."
        }
      },
      {
        id: "co4",
        title: "Dialogue avec les riverains et impact territorial",
        question: "Comment dialoguez-vous avec les riverains et minimisez votre impact local ?",
        evidence: [
          "Cartographie des nuisances (bruit, trafic, odeurs)",
          "Mesures de bruit / qualité de l'air",
          "Comptes-rendus du comité de riverains",
          "Communications grand public / journées portes ouvertes",
          "Registre des plaintes / incidents et résolutions"
        ],
        levels: [
          "Aucun dialogue. Les nuisances ne sont pas suivies.",
          "Dialogue réactif lors d'incidents ou de plaintes.",
          "Cartographie des impacts locaux, dialogue régulier, point de contact identifié.",
          "Comité de riverains, journées portes ouvertes, mesures d'évitement / réduction.",
          "Contribution nette positive au territoire, indicateurs partagés, gouvernance ouverte."
        ],
        reco: {
          1: "Identifier un référent 'voisinage' et lui dédier une adresse / numéro public.",
          2: "Cartographier les nuisances potentielles (bruit, trafic, odeurs, visuel) et les mesurer.",
          3: "Organiser une journée portes ouvertes annuelle et un comité de riverains.",
          4: "Publier un rapport d'impact local annuel co-construit avec collectivités et riverains."
        }
      }
    ]
  }
];

export const MATURITY_LABELS = [
  { score: 1, label: "Initial", color: "var(--mat-1)", description: "Pratiques ad hoc, non formalisées" },
  { score: 2, label: "Reproductible", color: "var(--mat-2)", description: "Pratiques émergentes, partiellement documentées" },
  { score: 3, label: "Défini", color: "var(--mat-3)", description: "Processus formalisés et déployés" },
  { score: 4, label: "Maîtrisé", color: "var(--mat-4)", description: "Mesuré, piloté, amélioration continue" },
  { score: 5, label: "Optimisé", color: "var(--mat-5)", description: "Référence sectorielle, innovation" }
];

// Données de démonstration (cotation partielle pour rendre l'app vivante)
export const DEMO_DATA = {
  "g1": 3, "g2": 2, "g3": 3, "g4": 4,
  "dh1": 2, "dh2": 3, "dh3": 3, "dh4": 2,
  "t1": 4, "t2": 3, "t3": 3, "t4": 2, "t5": 3,
  "e1": 2, "e2": 3, "e3": 2, "e4": 1,
  "l1": 3, "l2": 2, "l3": 3, "l4": 2,
  "c1": 3, "c2": 4, "c3": 4, "c4": 3,
  "co1": 3, "co2": 2, "co3": 3, "co4": 2
};

// Benchmark sectoriel par défaut (utilisé quand pas assez de données sectorielles)
export const BENCHMARK_DEFAULT = {
  "gouvernance": 2.8,
  "droits-homme": 2.3,
  "travail": 3.2,
  "environnement": 2.5,
  "loyaute": 2.7,
  "consommateurs": 3.0,
  "communautes": 2.4
};

// Alias pour compat
export const BENCHMARK = BENCHMARK_DEFAULT;

// Secteurs d'activité
export const SECTORS = [
  { value: "agriculture", label: "Agriculture, sylviculture et pêche" },
  { value: "industrie-extractive", label: "Industries extractives" },
  { value: "industrie-manufacturiere", label: "Industrie manufacturière" },
  { value: "energie", label: "Production et distribution d'énergie" },
  { value: "eau-dechets", label: "Eau, assainissement, gestion des déchets" },
  { value: "construction", label: "Construction et BTP" },
  { value: "commerce", label: "Commerce de gros et de détail" },
  { value: "transport-logistique", label: "Transport et logistique" },
  { value: "hotellerie-restauration", label: "Hébergement et restauration" },
  { value: "information-communication", label: "Information et communication" },
  { value: "finance-assurance", label: "Activités financières et d'assurance" },
  { value: "immobilier", label: "Activités immobilières" },
  { value: "conseil-services", label: "Conseil et services aux entreprises" },
  { value: "administration-publique", label: "Administration publique" },
  { value: "enseignement", label: "Enseignement" },
  { value: "sante-social", label: "Santé humaine et action sociale" },
  { value: "arts-loisirs", label: "Arts, spectacles et activités récréatives" },
  { value: "associations-ess", label: "Associations et ESS" },
  { value: "autre", label: "Autre" }
];
