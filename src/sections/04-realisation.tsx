import { Fragment, Slide, Stack } from '@revealjs/react';
import BeforeAfterTable from '../components/BeforeAfterTable';
import { Media } from '../components/Media';
import { Frame } from '../components/Frame';
import Mcd from '../diagrams/Mcd';
import { CONTRIBUTIONS, type Contribution } from '../data/contributions';
import { EVOLUTION, SONAR_NOW } from '../data/chiffres';
import { mmss, n } from '../lib/notes';

const COLS = '200px 1fr 60px 1.4fr';

/** Une ligne « critère · avant → après » (diapo faiblesses), qui apparaît au clic. */
function AvantApres({ label, before, after }: { label: string; before: string; after: string }) {
  return (
    <Fragment as="div" animation="fade-up" style={{ display: 'grid', gridTemplateColumns: COLS, columnGap: 18, alignItems: 'center' }}>
      <div style={{ fontWeight: 800 }}>{label}</div>
      <div className="card" style={{ padding: '14px 20px', borderColor: '#f1c4c6' }}>{before}</div>
      <div style={{ fontSize: 40, color: '#d47200', textAlign: 'center' }}>→</div>
      <div className="card" style={{ padding: '14px 20px', borderColor: '#b9dcbb', background: '#f4faf4' }}>{after}</div>
    </Fragment>
  );
}

/** Faiblesses assumées → corrections */
function Faiblesses() {
  return (
    <Slide notes={n`
ORATEUR : Adam · 1:30 (cumul 14:00)
On l'a choisi en connaissant ses faiblesses. Voici ce qu'on en a fait.
• [clic] Tests : on partait de 1 seul test. Aujourd'hui, le back a ${EVOLUTION.testFilesNow} fichiers de test et ${EVOLUTION.testsNow} méthodes @Test. Sonar mesure ${SONAR_NOW.coverage} de couverture sur le nouveau code. Ces chiffres comptent le travail des deux équipes. Il reste à tester le front : 0 test pour l'instant.
• [clic] Qualité : Sonar tourne dans la CI GitHub Actions, avec PMD et SpotBugs depuis le 13/11. Soyons honnêtes : la quality gate est encore en échec, avec ${SONAR_NOW.newIssues} issues sur le nouveau code. C'est notre prochaine priorité. La duplication est à ${SONAR_NOW.duplication}.
• [clic] Responsive : la carte « Responsive design » est en review sur notre tableau.
SOURCES : comptage dans erp_back/src/test (30/11) vs nbillaud1/sae_erp ; capture SonarQube (nouveau code depuis le ${SONAR_NOW.since}) ; .github/workflows/ci.yml ; build.gradle ; GitHub Projects équipe A.
`}>
      <Frame kicker="Solution retenue · faiblesses assumées" title="Ce qu'on a corrigé depuis la reprise">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, fontSize: 28 }}>
          <div style={{ display: 'grid', gridTemplateColumns: COLS, columnGap: 18 }}>
            <div />
            <div className="small muted" style={{ fontWeight: 800 }}>À LA REPRISE</div>
            <div />
            <div className="small muted" style={{ fontWeight: 800 }}>AUJOURD'HUI</div>
          </div>
          <AvantApres label="Tests" before={`${EVOLUTION.testsBefore} test`} after={`${EVOLUTION.testsNow} @Test · ${SONAR_NOW.coverage} de couverture`} />
          <AvantApres label="Qualité" before="284 issues Sonar" after={`Sonar + PMD + SpotBugs en CI · ${SONAR_NOW.newIssues} issues à traiter`} />
          <AvantApres label="Responsive" before="non fait" after="en review" />
        </div>
        <p className="small muted" style={{ marginTop: 26 }}>Chiffres des équipes A + N · quality gate Sonar encore en échec</p>
      </Frame>
    </Slide>
  );
}

/** Ce qui existait à la reprise */
function Reprise() {
  return (
    <Slide notes={n`
ORATEURS : Tous · 0:30 (cumul 14:30)
• Ce qui existait quand on a repris IUT-Xpress en septembre : le cœur pédagogique (fiches ressources avec export PDF, MCCC, SAE, compétences), les enseignants et leurs heures, les rôles avec des permissions configurables, la connexion CAS avec un JWT et les mails automatiques. Techniquement : ${EVOLUTION.controllersBefore} controllers, ${EVOLUTION.entitiesBefore} entités et un seul test.
• L'architecture n'a pas changé : Vue 3 → API REST → Spring Boot (Controller → Service → Repository) → MariaDB. Chacun présente maintenant ce qu'il a ajouté.
SOURCES : comparaison nbillaud1/sae_erp (03/09) et fork IUT-Xpress-A.
`}>
      <Frame kicker="Ce qu'on en a fait" title="Ce qui existait à la reprise">
        <div style={{ maxWidth: 900 }}>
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
        </div>
      </Frame>
    </Slide>
  );
}

/** Diapo des ajouts d'un membre : ses cartes. */
function ContributionSlide({ who, title, cards }: Contribution, i: number) {
  return (
    <Slide key={who} notes={n`
ORATEUR : ${who} · 0:45 (cumul ${mmss(14 * 60 + 30 + 45 * (i + 1))})
Présenter ses ajouts, une carte après l'autre.
SOURCE : git log du fork IUT-Xpress-A depuis le 01/09/2026 (commits de ${who}).
`}>
      <Frame kicker={`Ce qu'on a ajouté · ${who}`} title={title}>
        <div className="contrib">
          {cards.map(([h, p]) => (
            <div key={h} className="card">
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </Frame>
    </Slide>
  );
}

/** Sous-diapo (↓) : un GIF de l'application qui montre une des contributions. */
function GifSlide({ who, gif }: Contribution) {
  if (!gif) return null;
  return (
    <Slide notes={n`
ORATEUR : ${who} · sous-diapo
${gif.notes}
`}>
      <Frame kicker={`Ce qu'on a ajouté · ${who}`} title={gif.title}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
          <Media src={gif.src} label={gif.label} width={880} height={495} />
          <p className="small muted">{gif.caption}</p>
        </div>
      </Frame>
    </Slide>
  );
}

/** Une diapo par membre (contenu dans src/data/contributions.ts, à valider par chacun).
 *  Si le membre a un `gif`, sa diapo devient une pile verticale : cartes, puis GIF en dessous. */
function Contributions() {
  return (
    <>
      {CONTRIBUTIONS.map((c, i) => c.gif ? (
        <Stack key={c.who}>
          {ContributionSlide(c, i)}
          <GifSlide {...c} />
        </Stack>
      ) : ContributionSlide(c, i))}
    </>
  );
}

/** Diapo blanche */
function DiapoBlanche() {
  return (
    <Slide notes={n`
ORATEURS : Tous · 0:00 (cumul 18:15)
Diapo blanche.
`}>
      <div />
    </Slide>
  );
}

/** Modèle de données (MCD) */
function ModeleDonnees() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 1:00 (cumul 19:15)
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
  );
}

/** 04 · Ce qu'on en a fait */
export default function Realisation() {
  return (
    <>
      <Faiblesses />
      <Reprise />
      <Contributions />
      <DiapoBlanche />
      <ModeleDonnees />
    </>
  );
}
