import { Deck, Slide, Fragment } from '@revealjs/react';
import RevealNotes from 'reveal.js/plugin/notes';
import 'reveal.js/reveal.css';

import { Frame, Media } from './components/Frame';
import Funnel from './diagrams/Funnel';
import Bars from './diagrams/Bars';
import Radar from './diagrams/Radar';
import Pipeline from './diagrams/Pipeline';
import BeforeAfterTable from './components/BeforeAfterTable';
import AuthSequence from './diagrams/AuthSequence';
import Mcd from './diagrams/Mcd';
import Timeline from './diagrams/Timeline';
import Kanban from './diagrams/Kanban';
import { EVOLUTION, ISSUES_COMMON, PROJECTS, RADAR, SONAR_NOW } from './data/chiffres';

/** Démarre les animations SMIL (begin="indefinite") contenues dans un fragment qui s'affiche. */
function playSmil(el: Element | null | undefined) {
  el?.querySelectorAll('animateMotion, animate, animateTransform').forEach((a) => {
    const anim = a as SVGAnimationElement;
    if (anim.getAttribute('begin') === 'indefinite') anim.beginElement();
  });
}

const n = (strings: TemplateStringsArray, ...v: unknown[]) => String.raw({ raw: strings }, ...v).trim();

export default function App() {
  return (
    <Deck
      plugins={[RevealNotes]}
      config={{
        width: 1280,
        height: 720,
        margin: 0,
        hash: true,
        controls: true,
        progress: true,
        slideNumber: 'c/t',
        transition: 'fade',
        backgroundTransition: 'fade',
        center: false,
        showNotes: false,
        pdfSeparateFragments: true,
      }}
      onReady={(deck) => {
        // Exposé pour les scripts Playwright (capture, export PDF, vérification)
        (window as unknown as { Reveal: unknown }).Reveal = deck;
      }}
      onFragmentShown={(e) => {
        const ev = e as unknown as { fragment?: Element; fragments?: Element[] };
        (ev.fragments ?? [ev.fragment]).forEach(playSmil);
      }}
    >
      {/* 1 ─ Titre */}
      <Slide notes={n`
ORATEUR : Mathis · 0:15 (cumul 0:15)
« Bonjour. Nous sommes l'équipe A du projet IUT-Xpress : Mathis, Anton, Hugo, Adam et Alexandre. Nous allons vous présenter où nous en sommes à mi-parcours de la SAE ERP. »
`}>
        <div className="hero">
          <div className="kicker">SAE · BUT Informatique 3 · Soutenance de mi-parcours</div>
          <h1>IUT-Xpress</h1>
          <h3 style={{ marginTop: 14, fontWeight: 600 }}>L'ERP de gestion pédagogique de l'IUT</h3>
          <p className="subtitle" style={{ marginTop: 48 }}>Équipe A : Mathis · Anton · Hugo · Adam · Alexandre</p>
          <p className="subtitle">IUT du Limousin · lundi 7 décembre 2026</p>
        </div>
      </Slide>

      {/* 1b ─ Sommaire */}
      <Slide notes={n`
ORATEUR : Mathis · 0:15 (cumul 0:30)
« Six temps : le contexte et l'analyse du besoin, les trois projets qu'on a comparés et notre choix, ce qu'on a construit dessus, notre organisation et l'usage de l'IA, une démonstration, puis un bilan. »
`}>
        <Frame kicker="Sommaire" title="Le déroulé de la présentation">
          <ol className="toc">
            {[
              ['Contexte et analyse', 'le besoin, les utilisateurs, les maquettes'],
              ['Pistes envisagées', 'trois projets comparés, la solution retenue'],
              ['Ce qu’on en a fait', 'corrections, architecture, CAS, permissions, données'],
              ['Gestion de projet', 'Kanban, forks, planning, usage de l’IA'],
              ['Démonstration', 'un scénario de bout en bout'],
              ['Bilan', 'où on en est, et la suite'],
            ].map(([t, d], i) => (
              <li key={t} className="card">
                <span className="toc-num">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{t}</h3>
                  <p className="muted">{d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Frame>
      </Slide>

      {/* 2 ─ Contexte */}
      <Slide notes={n`
ORATEUR : Mathis · 2:30 (cumul 3:00)
• Le besoin : l'IUT gère aujourd'hui les fiches ressources, les MCCC (heures, enseignants, SAE, compétences) et les droits des utilisateurs avec des outils dispersés. L'objectif de la SAE est un ERP unique pour ça.
• [clic ×3] Point de départ : on ne part pas de zéro. Trois projets d'étudiants existaient déjà : IUT-Xpress, gest-iut et Syncadia.
• [clic] Notre première tâche a été de les départager avec une grille de critères…
• [clic] … pour n'en garder qu'un, qu'on fait évoluer.
• Particularité : deux équipes de cinq (A et N) travaillent sur le même produit, chacune dans son fork, avec des fusions régulières dans un dépôt commun. Aujourd'hui, c'est l'équipe A qui présente.
SOURCES : sujet SAE ; dépôts SAE-BUT-3-ERP (IUT-Xpress, IUT-Xpress-A, IUT-Xpress-N).
`}>
        <Frame kicker="Contexte" title="Un ERP pour l'IUT, à partir de l'existant">
          <div style={{ display: 'flex', gap: 14, marginBottom: 16, alignItems: 'center' }}>
          </div>
          <Funnel mode="context" />
        </Frame>
      </Slide>

      {/* 3 ─ Analyse : profils */}
      <Slide notes={n`
ORATEUR : Adam · 1:30 (cumul 4:30)
• On a d'abord identifié qui utilise l'ERP. Les quatre rôles ci-dessous sont ceux créés au démarrage de l'application (RoleLoader).
• [clic] Le Super-Admin a tous les droits : c'est codé en dur pour le rôle n° 1. Il gère les rôles, les permissions et la sauvegarde de la base.
• [clic] L'Administrateur (scolarité / département) gère par défaut les IUT, départements, parcours, étudiants et stages.
• [clic] Professeur et Vacataire n'ont aucun droit par défaut : c'est l'administrateur qui les coche. Le droit de remplir une fiche ressource dépend aussi du lien entre l'enseignant et la ressource (note organisationnelle, enseignant référent).
• Ce découpage nous a guidés : le cœur du produit, ce sont des droits configurables, pas des rôles figés. Les rôles sont des exemples de départ ; chaque IUT peut en créer.
SOURCES : erp_back/.../loaders/RoleLoader.java ; PermissionService.hasPrivilege (rôle id 1) ; commits krousseau19 du 13/11 (accès aux fiches par note organisationnelle).
`}>
        <Frame kicker="Analyse" title="Qui utilise l'ERP ?">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Fragment as="div" className="card brand" animation="fade-up" style={{ padding: '14px 22px' }}>
                <h3>Responsable Qualité</h3>
                <p>tous les droits · rôles · sauvegarde</p>
              </Fragment>
              <Fragment as="div" className="card" animation="fade-up" style={{ padding: '14px 22px' }}>
                <h3>Chefs de départements</h3>
                <p>tous les droits · rôles · sauvegarde · Notes Organisationnel · sur son département</p>
              </Fragment>
              <Fragment as="div" className="card" animation="fade-up" style={{ padding: '14px 22px' }}>
                <h3>Professeurs · Vacataires</h3>
                <p>étudiants · stages · Tutorat · Fiches ressources</p>
              </Fragment>
          </div>
        </Frame>
      </Slide>

      {/* 4 ─ Maquettes */}
      <Slide notes={n`
ORATEUR : Adam · 1:30 (cumul 6:00)
• Pour les nouveaux écrans, on maquette avant de coder. Ici, une maquette réalisée avec Claude Design : l'écran « Notes organisationnelles », qui affiche pour chaque UE les ressources, l'enseignant référent et l'équipe pédagogique.
• On reprend la charte de l'application : bandeau bordeaux → orange, filtres en haut, tableau groupé par UE.
• Trois choix fonctionnels qu'on retrouve dans cet écran :
  1. un enseignant référent par ressource, qui donne aussi les droits sur la fiche ;
  2. des filtres par UE, ressource et enseignant pour retrouver une ligne vite ;
  3. une hiérarchie UE → ressource → équipe, qui reprend l'organisation réelle du département.
• [clic] À droite, l'écran réellement développé : on retrouve la même structure.
SOURCES : sources/maquette/MCCC – Équipe pédagogique par UE.html (Claude Design) ; entité OrganisationalNote (teacher, resource, isManager).
`}>
        <Frame kicker="Analyse · maquettage" title="De la maquette à l'écran">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, height: '100%', alignContent: 'center', margin: '0 -36px' }}>
            <div>
              <span className="chip" style={{ marginBottom: 10 }}>Maquette · Claude Design</span>
              <img className="media" src="/assets/maquettes/mccc-equipe-ue.png" alt="Maquette Claude Design : notes organisationnelles" style={{ width: '100%', height: 430, objectFit: 'cover', objectPosition: 'top left' }} />
            </div>
            <Fragment as="div" animation="fade-up">
              <span className="chip ok" style={{ marginBottom: 10 }}>Écran réalisé</span>
              <Media src="/assets/captures/notes-organisationnelles.png" label="capture de l'écran réalisé" width={602} height={430} />
            </Fragment>
          </div>
        </Frame>
      </Slide>

      {/* 4b ─ Mise en production : CI/CD + Docker */}
      <Slide notes={n`
ORATEUR : Adam · 0:30 (cumul 6:30)
• Le besoin central, c'est la mise en production et la fiabilisation : l'application existe déjà, il faut qu'elle tourne en conditions réelles à l'IUT et qu'on puisse s'y fier.
• [clic] La CI (GitHub Actions) tourne à chaque push ou pull request sur master et dev : côté back, les tests Gradle avec couverture JaCoCo puis une analyse SonarQube ; côté front, le lint et le build.
• [clic] La CD ne part que sur master, et seulement si la CI est verte : elle construit deux images Docker (front et back), les pousse sur le registre GitHub (ghcr.io), puis un runner installé sur le VPS fait docker compose pull et up.
• [clic] Sur le VPS, quatre conteneurs dans un même réseau : une passerelle nginx en HTTPS, qui envoie « / » vers le front (le build Vue servi par nginx) et « /api » et « /login/cas » vers le back Spring Boot sur le port 3000 ; le back attend que MariaDB soit prête (healthcheck), et les données sont dans un volume.
• Fiabiliser, c'est aussi durcir cette chaîne : aujourd'hui les tests et le lint sont en continue-on-error, donc un test cassé ne bloque pas encore le déploiement.
SOURCES : .github/workflows/ci.yml et cd.yml ; docker-compose.yml ; nginx/default.conf ; erp_front/Dockerfile ; erp_back/Dockerfile (dépôt IUT-Xpress-A).
`}>
        <Frame kicker="Analyse · besoin central" title="Mettre en production et fiabiliser">
          <Pipeline />
        </Frame>
      </Slide>

      {/* 5 ─ Les 3 pistes */}
      <Slide notes={n`
ORATEUR : Alexandre · 1:30 (cumul 8:00)
• Les trois projets candidats.
• [clic] IUT-Xpress : Vue 3, Spring Boot, MariaDB. Fiches ressources, SAE, compétences, enseignants et heures, récapitulatif, connexion CAS et surtout un système de permissions configurable par fonctionnalité.
• [clic] gest-iut : une interface agréable et adaptative, mais un code entièrement généré par IA, sans tests et sans mise en production. Fonctions inachevées : le TAC n'est pas fini, les notifications ne sont pas vérifiables, et il y a peu de contrôle des saisies.
• [clic] Syncadia : beaucoup de fonctionnalités (import CSV, export PDF, alternances) et des tests, mais une interface difficile à comprendre et des rôles complètement figés.
SOURCES : Comparatif technique des projets.pdf (colonne « Les fonctionnalités », « Ergonomie/IHM »), précision de l'équipe sur gest-iut (100 % IA, aucune mise en prod).
`}>
        <Frame kicker="Pistes envisagées" title="Trois projets candidats" source="comparatif technique (PDF)">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 22 }}>
            {([
              ['xpress', ['Fiches ressources, SAE, compétences', 'Enseignants + heures, récapitulatif', 'CAS · permissions configurables'], 'MariaDB'],
              ['gest', ['IHM agréable et adaptative', 'Code 100 % généré par IA', 'TAC inachevé, peu de contrôles'], 'PostgreSQL'],
              ['sync', ['MCCC, import CSV, export PDF', 'IHM difficile à comprendre', 'Rôles 100 % figés'], 'PostgreSQL'],
            ] as const).map(([k, items, db]) => (
              <Fragment key={k} as="div" className="card" animation="fade-up">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span className="dot" style={{ background: PROJECTS[k].color }} />
                  <h3 style={{ margin: 0 }}>{PROJECTS[k].name}</h3>
                </div>
                <span className="chip" style={{ marginBottom: 10 }}>{db}</span>
                <ul>{items.map((t) => <li key={t}>{t}</li>)}</ul>
              </Fragment>
            ))}
          </div>
        </Frame>
      </Slide>

      {/* 6 ─ Comparatif chiffré */}
      <Slide notes={n`
ORATEUR : Alexandre · 2:00 (cumul 10:00)
On a passé les trois projets aux mêmes outils.
• [clic] SonarQube, nombre total d'issues : 284 pour IUT-Xpress, 124 pour gest-iut, 610 pour Syncadia.
• [clic] Ce qui compte surtout, c'est la gravité : 14 High pour IUT-Xpress, contre 32 High ou pire (dont 2 Blocker) pour gest-iut et 64 (61 High, 3 Blocker) pour Syncadia. IUT-Xpress a le moins d'issues graves.
• [clic] OWASP ZAP : 6 alertes pour IUT-Xpress et gest-iut, aucune élevée. Syncadia : 8, dont 3 moyennes.
• [clic] Les tests : c'est le point faible d'IUT-Xpress, qui n'en avait aucun. Syncadia avait 59 tests, dont 5 en échec, pour 33 % de couverture. On y revient juste après.
SOURCES : Comparatif technique des projets.pdf, colonnes Sécurité, Les tests, QdC. Pour gest-iut, « 32 high (ou pire) » inclut les 2 Blocker.
`}>
        <Frame kicker="Pistes envisagées · comparatif technique" title="Les mêmes outils pour les trois projets" source="comparatif technique (PDF) — SonarQube, OWASP ZAP">
          <Bars />
        </Frame>
      </Slide>

      {/* 7 ─ Radar */}
      <Slide notes={n`
ORATEUR : Alexandre · 1:00 (cumul 11:00)
• Pour synthétiser, on a noté chaque projet sur 5 pour six critères, à partir du comparatif.
• [clic] Syncadia : 11/30. Seuls les tests le sauvent ; l'ergonomie et la qualité sont très basses.
• [clic] gest-iut : 13/30. Il a la meilleure ergonomie, mais pas de tests et aucune mise en prod.
• [clic] IUT-Xpress : 17/30, le plus équilibré. Son trou, ce sont les tests.
GRILLE (notes/plan.md) :
Fonctionnalités 4/3/3 · Ergonomie 3/4/1 · Sécurité ZAP 4/4/2 · Tests 0/0/2 · Qualité Sonar 3/2/1 · Mise en prod 3/0/2 (ordre : IUT-Xpress / gest-iut / Syncadia).
La BDD n'est pas notée : le comparatif ne juge le modèle que pour IUT-Xpress (MariaDB, MCD complet).
`}>
        <Frame kicker="Pistes envisagées · synthèse" title="Six critères, notés sur 5" source="notes de l'équipe à partir du comparatif">
          <Radar />
        </Frame>
      </Slide>

      {/* 8 ─ Solution retenue */}
      <Slide notes={n`
ORATEUR : Hugo · 1:30 (cumul 12:30)
• [clic] On fait passer les trois projets dans la grille…
• [clic] … gest-iut et Syncadia sont écartés…
• [clic] … et on retient IUT-Xpress, avec ${RADAR.xpress.reduce((a, b) => a + b, 0)}/30.
Pourquoi, en quatre points :
  1. Les permissions configurables par fonctionnalité : exactement ce qu'il faut pour des IUT qui ne s'organisent pas tous pareil. Syncadia avait des rôles figés.
  2. La connexion CAS de l'université, déjà en place.
  3. Un MCD complet sur MariaDB.
  4. Un lancement simple (Docker pour la base) et un rapport ZAP propre.
SOURCES : PDF + grille (notes/plan.md).
`}>
        <Frame kicker="Solution retenue" title="IUT-Xpress : le plus équilibré">
          <Funnel mode="choice" />
        </Frame>
      </Slide>

      {/* 9 ─ Faiblesses → corrections */}
      <Slide notes={n`
ORATEUR : Hugo · 1:30 (cumul 14:00)
On l'a choisi en connaissant ses faiblesses. Voici ce qu'on en a fait.
• [clic] Tests : on partait de 1 seul test. Aujourd'hui, le back a ${EVOLUTION.testFilesNow} fichiers de test et ${EVOLUTION.testsNow} méthodes @Test. Sonar mesure ${SONAR_NOW.coverage} de couverture sur le nouveau code. Ces chiffres comptent le travail des deux équipes. Il reste à tester le front : 0 test pour l'instant.
• [clic] Qualité : Sonar tourne dans la CI GitHub Actions, avec PMD et SpotBugs depuis le 13/11. Soyons honnêtes : la quality gate est encore en échec, avec ${SONAR_NOW.newIssues} issues sur le nouveau code. C'est notre prochaine priorité. La duplication est à ${SONAR_NOW.duplication}.
• [clic] Responsive : la carte « Responsive design » est en review sur notre tableau.
SOURCES : comptage dans erp_back/src/test (30/11) vs nbillaud1/sae_erp ; capture SonarQube (nouveau code depuis le ${SONAR_NOW.since}) ; .github/workflows/ci.yml ; build.gradle ; GitHub Projects équipe A.
`}>
        <Frame kicker="Solution retenue · faiblesses assumées" title="Ce qu'on a corrigé depuis la reprise">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontSize: 28 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr 60px 1.4fr', columnGap: 18 }}>
              <div />
              <div className="small muted" style={{ fontWeight: 800 }}>À LA REPRISE</div>
              <div />
              <div className="small muted" style={{ fontWeight: 800 }}>AUJOURD'HUI</div>
            </div>
            {([
              ['Tests', `${EVOLUTION.testsBefore} test`, `${EVOLUTION.testsNow} @Test · ${SONAR_NOW.coverage} de couverture`],
              ['Qualité', '284 issues Sonar', `Sonar + PMD + SpotBugs en CI · ${SONAR_NOW.newIssues} issues à traiter`],
              ['Responsive', 'non fait', 'en review'],
            ] as const).map(([k, before, after]) => (
              <Fragment key={k} as="div" animation="fade-up" style={{ display: 'grid', gridTemplateColumns: '200px 1fr 60px 1.4fr', columnGap: 18, alignItems: 'center' }}>
                <div style={{ fontWeight: 800 }}>{k}</div>
                <div className="card" style={{ padding: '14px 20px', borderColor: '#f1c4c6' }}>{before}</div>
                <div style={{ fontSize: 40, color: '#d47200', textAlign: 'center' }}>→</div>
                <div className="card" style={{ padding: '14px 20px', borderColor: '#b9dcbb', background: '#f4faf4' }}>{after}</div>
              </Fragment>
            ))}
          </div>
          <p className="small muted" style={{ marginTop: 26 }}>Chiffres des équipes A + N · quality gate Sonar encore en échec</p>
        </Frame>
      </Slide>

      {/* 10 ─ Architecture : avant / après */}
      <Slide notes={n`
ORATEUR : Hugo · 1:30 (cumul 15:30)
• À gauche, ce qui existait quand on a repris IUT-Xpress en septembre : le cœur pédagogique (fiches ressources avec export PDF, MCCC, SAE, compétences), les enseignants et leurs heures, les rôles avec des permissions configurables, la connexion CAS avec un JWT et les mails automatiques. Techniquement : ${EVOLUTION.controllersBefore} controllers, ${EVOLUTION.entitiesBefore} entités et un seul test.
• [clic] À droite, ce que chacun de l'équipe A a ajouté :
  – Mathis : refonte du front en Tailwind puis passage en TypeScript, contrôle d'accès par permissions côté front et back, fiabilisation du CAS, Docker.
  – Anton : CI/CD avec SonarQube, coefficients par compétence et MCCC par année, import/export CSV (coefficients, rappels), tableau des utilisateurs, journal d'amélioration continue (TAC).
  – Hugo : tests unitaires du back, back des notes organisationnelles, sauvegarde et restauration de la base, tutorat avec groupes, outils, matériel et partenariats.
  – Adam : tests des services, pages d'erreur 403 / 404, refonte de la page Aide, couleurs par département.
  – Alexandre : refonte de l'interface (accueil, connexion, modales, responsive), écrans des notes organisationnelles, pages de sauvegarde.
• L'équipe N a ajouté en parallèle les étudiants, groupes, stages et aménagements. Au total, ${EVOLUTION.testsNow} tests au back.
• L'architecture elle-même n'a pas changé : Vue 3 → API REST → Spring Boot (Controller → Service → Repository) → MariaDB. Aujourd'hui : ${EVOLUTION.controllersNow} controllers, ${EVOLUTION.entitiesNow} entités, ${EVOLUTION.vueNow} composants Vue.
SOURCES : comparaison nbillaud1/sae_erp (03/09) et fork IUT-Xpress-A (controllers et entités de erp_back, package.json, .github/workflows) ; répartition par personne : git log --author du fork IUT-Xpress-A depuis le 01/09/2026.
`}>
        <Frame kicker="Architecture" title="Ce qui existait, ce qu'on a ajouté">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.45fr', gap: 24, alignItems: 'start' }}>
            <BeforeAfterTable
              head="À la reprise · sept. 2026"
              tone="before"
              rows={[
                ['Pédagogie', 'fiches ressources + PDF · MCCC · SAE · compétences'],
                ['Enseignants', 'liste · heures CM / TD / TP'],
                ['Droits', 'rôles + permissions configurables'],
                ['Connexion', 'CAS université + JWT · mails auto'],
                ['Technique', `${EVOLUTION.controllersBefore} controllers · ${EVOLUTION.entitiesBefore} entités · ${EVOLUTION.testsBefore} test`],
              ]}
            />
            <Fragment as="div" animation="fade-up">
              <BeforeAfterTable
                head="Ajouté depuis · équipe A, par personne"
                tone="after"
                rows={[
                  ['Mathis', 'refonte Tailwind · TypeScript · permissions front et back · CAS · Docker'],
                  ['Anton', 'CI/CD + SonarQube · coefficients et MCCC · import/export CSV · TAC'],
                  ['Hugo', 'tests back · notes organisationnelles · sauvegarde BDD · tutorat · outils, matériel'],
                  ['Adam', 'tests services · pages 403 / 404 · page Aide · couleurs des départements'],
                  ['Alexandre', 'refonte UI (accueil, connexion, modales) · écrans notes organisationnelles · sauvegarde'],
                ]}
              />
            </Fragment>
          </div>
        </Frame>
      </Slide>

      {/* 11 ─ Authentification */}
      <Slide notes={n`
ORATEUR : Anton · 1:30 (cumul 17:00)
En production, on se connecte avec le CAS de l'université : l'ERP ne stocke aucun mot de passe.
• [clic] L'utilisateur clique sur « Connexion » ; le front le redirige vers le serveur CAS.
• [clic] Il saisit ses identifiants universitaires… sur le CAS, pas chez nous.
• [clic] Le CAS le renvoie vers notre back avec un ticket.
• [clic] Le back valide ce ticket auprès du CAS (protocole CAS 3.0) et récupère l'identifiant, le mail et le nom.
• [clic] Si la personne fait partie du personnel, on crée ou charge son compte, puis on signe un JWT. J'ai ajouté cette création automatique le 12/11.
• [clic] Le back redirige vers le front avec ce jeton.
• [clic] Ensuite, chaque appel API porte le cookie, que le JwtFilter vérifie.
En développement, le profil Spring « dev » remplace le CAS par une connexion locale avec un identifiant de test. Ce profil n'est jamais chargé en production.
SOURCES : services/api.js (connectWithCas), CasSecurityConfig.java, CasUserProvisioningService, AuthSuccess.vue, AuthService.handleCasLogin, JwtFilter.java, SecurityConfig.java (@Profile dev/test).
`}>
        <Frame kicker="Architecture · authentification" title="Connexion via le CAS de l'université">
          <AuthSequence />
        </Frame>
      </Slide>

      {/* 12b ─ Permissions en vrai */}
      <Slide notes={n`
ORATEUR : Anton · 1:00 (cumul 18:00)
• C'est le point fort qui nous a fait choisir IUT-Xpress : un rôle porte une liste de permissions (${EVOLUTION.permissions} aujourd'hui), vérifiées côté front (routes gardées) et côté back (${EVOLUTION.preAuthorize} @PreAuthorize).
• En vrai : l'administrateur ouvre le rôle Professeur, active « Gestion des SAE » et enregistre. L'enseignant se reconnecte, et une nouvelle tuile « Contenu UE » apparaît. On n'a pas touché au code et on n'a rien redéployé.
SOURCE : enregistrement de l'application (profil dev, base de démo).
`}>
        <Frame kicker="Architecture · permissions" title="Une permission cochée, un menu en plus">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Media src="/assets/gif/permission-menu.gif" label="GIF permission → nouveau menu" width={880} height={495} />
          </div>
        </Frame>
      </Slide>

      {/* 13 ─ MCD */}
      <Slide notes={n`
ORATEUR : Anton · 1:00 (cumul 19:00)
Le modèle de données, simplifié en quatre groupes.
• [clic] Sécurité : utilisateur, rôle, bitset de permissions et menus.
• [clic] Structure : IUT, départements, parcours.
• [clic] Pédagogie : ressources et leurs fiches, SAE, compétences, avec les tables de liaison.
• [clic] MCCC : la MCCC relie une ressource, un parcours et des heures (CM, TD, TP, DS, projet, alternance), avec un coefficient par compétence. La note organisationnelle lie un enseignant à une ressource, en tant que référent ou non.
On est passés de ${EVOLUTION.entitiesBefore} à ${EVOLUTION.entitiesNow} entités : les ajouts couvrent le tutorat, les stages, les étudiants, les groupes et les aménagements.
SOURCES : erp_back/src/main/java/fr/iut_unilim/erp_back/entity (relations @ManyToOne/@OneToMany), comptage vs nbillaud1/sae_erp.
`}>
        <Frame kicker="Architecture · données" title="Le modèle de données, simplifié">
          <Mcd />
        </Frame>
      </Slide>

      {/* 14 ─ Gestion de projet */}
      <Slide notes={n`
ORATEUR : Mathis · 1:30 (cumul 20:30)
• On travaille en Kanban sur GitHub Projects : Backlog, Ready, In progress, In review, Done.
• [clic] Sur le tableau de l'équipe A : 64 cartes, dont 51 terminées. Il reste 2 cartes en cours, 4 en review, et 7 en attente (Ready et Backlog).
• [clic] Chaque équipe travaille dans son fork, puis ouvre une pull request vers le dépôt commun. Le tableau commun aux deux équipes compte 245 cartes, dont 174 terminées. On fait un rapport d'avancement chaque semaine.
[À COMPLÉTER : outil de communication, fréquence des réunions, rôles dans l'équipe]
SOURCES : GitHub Projects SAE-BUT-3-ERP « ERP-Alexandre » et « IUT'Xpress Project » (30/11/2026) ; PR des forks.
`}>
        <Frame kicker="Gestion de projet" title="Kanban, forks et pull requests" source="GitHub Projects, 30/11/2026">
          <Kanban />
        </Frame>
      </Slide>

      {/* 15 ─ Frise & activité */}
      <Slide notes={n`
ORATEUR : Mathis · 1:00 (cumul 21:30)
• [clic] La frise : on a repris le code le 3 septembre, créé l'organisation GitHub le 14, fusionné la connexion CAS mi-octobre, mis en production le tutorat et les stages le 13 novembre, et le TAC le 25.
• [clic] L'activité monte fortement à partir d'octobre. Le pic de 236 commits correspond à la semaine de la mise en production. La semaine 44, sans aucun commit, correspond à [À COMPLÉTER : vacances ?]. On ne lit pas ces chiffres comme un classement : un commit ne vaut pas un autre.
[À COMPLÉTER : planning prévu au départ, pour comparer prévu / réel]
SOURCES : git log du fork IUT-Xpress-A (commits par semaine ISO depuis le 01/09/2026) ; dates des PR GitHub.
`}>
        <Frame kicker="Gestion de projet" title="Planning réel et activité" source="historique git, PR GitHub">
          <Timeline />
        </Frame>
      </Slide>

      {/* 16 ─ IA */}
      <Slide notes={n`
ORATEUR : Adam · 2:00 (cumul 23:30)
[À COMPLÉTER : consignes à venir — quand, comment, pourquoi, utilité, à refaire ?]
• Le lien avec le comparatif : gest-iut a été entièrement généré par IA. Résultat : une belle interface, mais pas de tests, pas de mise en production et des fonctions inachevées. C'est une des raisons pour lesquelles on ne l'a pas retenu.
• Cette présentation a été préparée avec Claude Code : analyse du dépôt, diagrammes, enregistrements. Nous avons vérifié nous-mêmes chaque chiffre affiché, à partir du comparatif, du code et de git.
`}>
        <Frame kicker="Utilisation de l'IA" title="L'IA dans le projet">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
            <div className="card"><h3>Quand · comment · pourquoi</h3><p className="todo">[À COMPLÉTER]</p></div>
            <div className="card"><h3>Utile ? À refaire ?</h3><p className="todo">[À COMPLÉTER]</p></div>
            <Fragment as="div" className="card" animation="fade-up" style={{ borderColor: PROJECTS.gest.color }}>
              <h3>Leçon du comparatif</h3>
              <p>gest-iut : code 100 % IA → aucun test, aucune mise en prod</p>
            </Fragment>
            <Fragment as="div" className="card" animation="fade-up">
              <h3>Cette présentation</h3>
              <p>préparée avec Claude Code, chiffres vérifiés par l'équipe</p>
            </Fragment>
          </div>
        </Frame>
      </Slide>

      {/* 17 ─ Démonstration */}
      <Slide notes={n`
ORATEURS : Hugo (partie admin) puis Alexandre (partie enseignant) · 3:30 (cumul 27:00)
La vidéo dure 2 min, sans son : on la commente en direct. Des bandeaux numérotés (1 à 9) indiquent chaque étape. Le déroulé minuté et le texte sont dans notes/script_demo.md.
Hugo : étapes 1 à 5 (0:00 → 0:50). Alexandre : étapes 6 à 9 (0:50 → 2:00).
Si la vidéo ne se lance pas : cliquer sur ▶ ; elle est aussi disponible dans export/.
`}>
        <Frame kicker="Démonstration" title="Un scénario de bout en bout">
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <Media src="/assets/video/demo.mp4" label="vidéo de démonstration (2 min)" width={924} height={520} video />
          </div>
        </Frame>
      </Slide>

      {/* 18 ─ Bilan */}
      <Slide notes={n`
ORATEUR : Anton · 1:30 (cumul 28:30)
• Fait : la connexion CAS en production, le système de permissions côté front, une grosse refonte du front, les notes organisationnelles, l'import et l'export CSV, et ${EVOLUTION.testsNow} tests côté back avec les deux équipes.
• En cours : responsive, nettoyage Sonar, import/export de toutes les données, TAC.
• À faire : faire passer la quality gate Sonar (${SONAR_NOW.newIssues} issues), écrire les premiers tests front, et durcir la transmission du jeton CAS (aujourd'hui passé dans l'URL puis dans un cookie posé par le front). Il reste ${ISSUES_COMMON.open} issues ouvertes sur le dépôt commun.
« Merci, nous sommes prêts pour vos questions. »
SOURCES : PR du fork A, GitHub Projects (statuts), capture Sonar, gh issue list (30/11).
`}>
        <Frame kicker="Bilan à mi-parcours" title="Où on en est, et la suite">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 560px', gap: 26, alignItems: 'start' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <Fragment as="div" className="card" animation="fade-up" style={{ borderColor: '#2e7d32', padding: '12px 20px' }}>
                <h3 style={{ color: '#1b5e20', fontSize: 28 }}>Fait</h3>
                <p>CAS en prod · permissions côté front · refonte du front · notes organisationnelles · import/export CSV</p>
              </Fragment>
              <Fragment as="div" className="card" animation="fade-up" style={{ borderColor: '#d47200', padding: '12px 20px' }}>
                <h3 style={{ color: '#8a4500', fontSize: 28 }}>En cours</h3>
                <p>responsive · nettoyage Sonar · import/export de tout · TAC</p>
              </Fragment>
              <Fragment as="div" className="card" animation="fade-up" style={{ borderColor: '#b51621', padding: '12px 20px' }}>
                <h3 style={{ color: '#96111a', fontSize: 28 }}>À faire</h3>
                <p>quality gate Sonar · tests du front · jeton CAS plus sûr · {ISSUES_COMMON.open} issues ouvertes</p>
              </Fragment>
            </div>
            <div>
              <Media src="/assets/gif/utilisateur-theme.gif" label="GIF création d'utilisateur + thème sombre" width={560} height={315} />
              <p className="small muted" style={{ marginTop: 8 }}>Ergonomie retravaillée : modales, thème sombre</p>
            </div>
          </div>
        </Frame>
      </Slide>

      {/* 19 ─ Questions */}
      <Slide notes={n`
TOUS · 20 min de questions. Réponses préparées : notes/questions_jury.md
`}>
        <div className="hero">
          <div className="kicker">Merci de votre attention</div>
          <h1>Questions</h1>
          <p className="subtitle" style={{ marginTop: 30 }}>Équipe A · IUT-Xpress · github.com/SAE-BUT-3-ERP</p>
        </div>
      </Slide>
    </Deck>
  );
}
