import { Fragment as ReactFragment } from 'react';
import { Fragment, Slide, Stack } from '@revealjs/react';
import { Media } from '../components/Media';
import { Frame } from '../components/Frame';
import Mcd from '../diagrams/Mcd';
import { CONTRIBUTIONS, type Contribution, type SousDiapo } from '../data/contributions';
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

/** Domaines déjà présents à la reprise (sept. 2026) */
const REPRISE_DOMAINES: [string, string][] = [
  ['Pédagogie', 'fiches ressources + PDF · MCCC · SAE · compétences'],
  ['Enseignants', 'liste · heures CM / TD / TP'],
  ['Droits', 'rôles + permissions configurables'],
  ['Connexion', 'CAS université + JWT · mails automatiques'],
];

/** Ce qui existait à la reprise */
function Reprise() {
  const stats: [number, string, boolean?][] = [
    [EVOLUTION.controllersBefore, 'controllers'],
    [EVOLUTION.entitiesBefore, 'entités'],
    [EVOLUTION.testsBefore, 'test', true],
  ];
  return (
    <Slide notes={n`
ORATEURS : Tous · 0:30 (cumul 14:30)
• Ce qui existait quand on a repris IUT-Xpress en septembre : le cœur pédagogique (fiches ressources avec export PDF, MCCC, SAE, compétences), les enseignants et leurs heures, les rôles avec des permissions configurables, la connexion CAS avec un JWT et les mails automatiques. Techniquement : ${EVOLUTION.controllersBefore} controllers, ${EVOLUTION.entitiesBefore} entités et un seul test.
• L'architecture n'a pas changé : Vue 3 → API REST → Spring Boot (Controller → Service → Repository) → MariaDB. Chacun présente maintenant ce qu'il a ajouté.
SOURCES : comparaison nbillaud1/sae_erp (03/09) et fork IUT-Xpress-A.
`}>
      <Frame kicker="Ce qu'on en a fait · sept. 2026" title="Ce qui existait à la reprise">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="contrib">
            {REPRISE_DOMAINES.map(([h, p]) => (
              <div key={h} className="card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
                  <span className="dot" style={{ background: 'var(--orange)' }} />
                  <h3 style={{ margin: 0 }}>{h}</h3>
                </div>
                <p className="muted">{p}</p>
              </div>
            ))}
          </div>

          <div
            className="card brand"
            style={{
              padding: '18px 28px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span className="chip brand">Socle technique</span>
                <span style={{ fontWeight: 700, fontSize: 24 }}>Architecture conservée</span>
              </div>
              <p className="small muted" style={{ marginTop: 8 }}>
                Vue 3 → API REST → Spring Boot → MariaDB
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
              {stats.map(([value, label, warn], i) => (
                <div
                  key={label}
                  style={{
                    borderLeft: i > 0 ? '2px solid var(--line-soft)' : undefined,
                    paddingLeft: i > 0 ? 28 : 0,
                    textAlign: 'center',
                  }}
                >
                  <div
                    style={{
                      fontSize: 38,
                      fontWeight: 800,
                      lineHeight: 1.05,
                      fontVariantNumeric: 'tabular-nums',
                      color: warn ? 'var(--ko)' : 'var(--brand)',
                    }}
                  >
                    {value}
                  </div>
                  <div className="small muted" style={{ marginTop: 2 }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

/** Diapo des ajouts d'un membre : ses cartes. */
function ContributionSlide({ who, title, cards, images }: Contribution, i: number) {
  return (
    <Slide key={`${who}-${i}`} notes={n`
ORATEUR : ${who} · 0:45 (cumul ${mmss(14 * 60 + 30 + 45 * (i + 1))})
Présenter ses ajouts, une carte après l'autre.
SOURCE : git log du fork IUT-Xpress-A depuis le 01/09/2026 (commits de ${who}).
`}>
      <Frame kicker={`Ce qu'on a ajouté · ${who}`} title={title}>
        {images ? (
          <div className="contrib-images">
            {images.map((image, imageIndex) => (
              <div key={image.src} className={`contrib-image contrib-image-${imageIndex + 1}`}>
                <Media
                  src={image.src}
                  label={image.label}
                  width={imageIndex === 0 ? 1080 : 380}
                  height={imageIndex === 0 ? 490 : 440}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="contrib">
            {cards.map(([h, p]) => (
              <div key={h} className="card">
                <h3>{h}</h3>
                <p>{p}</p>
              </div>
            ))}
          </div>
        )}
      </Frame>
    </Slide>
  );
}

function ContributionImageStep({ who, title, images, step }: {
  who: string;
  title: string;
  images: NonNullable<Contribution['images']>;
  step: number;
}) {
  return (
    <Slide key={`${who}-image-${step}`} notes={n`
ORATEUR : ${who} · 0:45
${step === 0 ? 'Page d’aide. Flèche bas : ouvrir la modale d’ajout.' : step === 1 ? 'Modale d’ajout. Flèche bas : afficher la modale de retrait.' : 'Modale de retrait.'}
`}>
      <Frame kicker={`Ce qu'on a ajouté · ${who}`} title={title}>
        <div className="contrib-images">
          {images.map((image, imageIndex) => (
            imageIndex <= step && (
              <div key={image.src} className={`contrib-image contrib-image-${imageIndex + 1}`}>
                <Media
                  src={image.src}
                  label={image.label}
                  width={imageIndex === 0 ? 1080 : 380}
                  height={imageIndex === 0 ? 490 : 440}
                />
              </div>
            )
          ))}
        </div>
      </Frame>
    </Slide>
  );
}

function ContributionImagesStack({ who, title, images }: {
  who: string;
  title: string;
  images: NonNullable<Contribution['images']>;
}) {
  return (
    <Stack key={who}>
      {images.map((_, step) => (
        <ContributionImageStep key={`${who}-step-${step}`} who={who} title={title} images={images} step={step} />
      ))}
    </Stack>
  );
}

/** Sous-diapo (↓) : un GIF de l'application qui montre une des contributions. */
function GifSlide({ who, gif }: Contribution) {
/** Sous-diapo (↓) : un GIF ou une capture de l'application qui montre une des contributions. */
function GifSlide({ who, gif }: { who: string; gif?: SousDiapo }) {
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

/** Diapo visuelle dédiée aux tests et à la qualité back (Hugo). */
function HugoCouverture() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · sous-diapo visuelle
• Pour illustrer la montée en charge des tests : voici la courbe de couverture SonarQube d'octobre à fin novembre.
• On part de 0 ligne couverte (1 seul test au départ) pour arriver à près de 8 700 lignes couvertes sur ~9 900, avec ${SONAR_NOW.coverage} de couverture sur le nouveau code et ${EVOLUTION.testsNow} méthodes @Test dans ${EVOLUTION.testFilesNow} fichiers.
• Sur l'ensemble des deux équipes, j'ai contribué à 37 commits sur erp_back/src/test (services permissions, connexion, MCCC, ressources, fiches, SAE, compétences, mails, sauvegarde…).
• En complément de SonarQube et JaCoCo, j'ai aussi ajouté PMD et SpotBugs dans build.gradle le 13/11 pour renforcer l'analyse statique en CI.
SOURCES : capture SonarQube Cloud (Graph type: Coverage, oct. → nov. 2026) ; git log erp_back/src/test (notes/analyse.md) ; build.gradle (13/11/2026).
`}>
      <Frame
        kicker="Ce qu'on a ajouté · Hugo"
        title="Couverture de tests et qualité back"
        source="SonarQube Cloud (oct. → nov. 2026) · git log IUT-Xpress-A"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '730px 1fr',
            gap: 24,
            alignItems: 'center',
            height: '100%',
            paddingBottom: 18,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <span className="chip ok">SonarQube · Coverage</span>
              <span className="small muted">0 → ~8,7k lignes couvertes</span>
            </div>
            <Media
              src="/assets/captures/sonar-coverage-evolution.png"
              label="Courbe SonarQube d'évolution de la couverture de tests"
              width={730}
              height={441}
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div
              className="card"
              style={{ padding: '16px 22px', borderColor: '#b9dcbb', background: '#f4faf4' }}
            >
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: 'var(--ok)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {EVOLUTION.testsBefore} → {EVOLUTION.testsNow} @Test
              </div>
              <p className="small muted" style={{ marginTop: 6 }}>
                {EVOLUTION.testFilesNow} fichiers · {SONAR_NOW.coverage} sur le nouveau code
              </p>
            </div>

            <div className="card brand" style={{ padding: '16px 22px' }}>
              <div
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: 'var(--brand)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                37 commits
              </div>
              <p className="small muted" style={{ marginTop: 6 }}>
                sur <code>src/test</code> · 1<sup>er</sup> contributeur (A + N)
              </p>
            </div>

            <div className="card" style={{ padding: '16px 22px' }}>
              <h3 style={{ fontSize: 28, marginBottom: 6 }}>Analyse statique en CI</h3>
              <p className="small muted">
                Ajout de <strong>PMD</strong> et <strong>SpotBugs</strong> dans Gradle (13/11) + JaCoCo
              </p>
            </div>
          </div>
        </div>
      </Frame>
    </Slide>
  );
}

/** Une diapo par membre (contenu dans src/data/contributions.ts, à valider par chacun).
 *  Si le membre a un `gif` ou une `capture`, sa diapo devient une pile verticale : cartes, puis GIF / capture en dessous. */
function Contributions() {
  return (
    <>
      {CONTRIBUTIONS.map((c, i) => c.gif || c.capture ? (
        <Stack key={c.who}>
      {CONTRIBUTIONS.map((c, i) => c.gif ? (
        <Stack key={`${c.who}-${i}`}>
          {ContributionSlide(c, i)}
          <GifSlide who={c.who} gif={c.gif} />
          <GifSlide who={c.who} gif={c.capture} />
        </Stack>
      ) : c.images ? (
        <ContributionImagesStack key={`${c.who}-${i}`} who={c.who} title={c.title} images={c.images} />
      ) : c.who === 'Hugo' ? (
        <ReactFragment key={`${c.who}-${i}`}>
          {ContributionSlide(c, i)}
          <HugoCouverture />
        </ReactFragment>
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

/** Modèle de données (MLD) */
function ModeleDonnees() {
  return (
    <Slide notes={n`
ORATEUR : Hugo · 1:00 (cumul 19:15)
Le modèle logique de données, centré sur le cœur métier (les entités Sécurité et Structure sont référencées par clés étrangères : universityDepartmentID, pathID, connection_id).
• [clic] Pédagogie : Resource, Skill et Sae sont reliés par les tables d'association à clé composite (ResourceSkill, SaeSkill) portant l'année universitaire et le coefficient. ResourceSheet porte la fiche ressource, liée à la ressource, à ses heures (1..1) et à la MCCC.
• [clic] MCCC & heures : Mccc associe une ressource, un parcours (pathID) et une année (contrainte unique), avec un bloc CourseHours en 1..1 (CM, TD, TP, DS, projet, alternance) et des coefficients par compétence via McccSkill (UK mcccID, skillID).
• [clic] Note organisationnelle : OrganisationalNote lie un enseignant (Teacher) à une ressource (UK teacherID, resourceID) avec le booléen isManager qui désigne l'enseignant référent.
On est passés de ${EVOLUTION.entitiesBefore} à ${EVOLUTION.entitiesNow} entités : les ajouts couvrent aussi le tutorat, les stages, les étudiants, les groupes et l'organigramme.
SOURCES : erp_back/src/main/java/fr/iut_unilim/erp_back/entity (relations JPA et contraintes @UniqueConstraint), comptage vs nbillaud1/sae_erp.
`}>
      <Frame kicker="Architecture · données (MLD)" title="Modèle de données : Pédagogie, MCCC et Notes">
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
