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
• [clic] Tests : on partait de 1 seul test. Aujourd'hui, le back a ${EVOLUTION.testFilesNow} fichiers de test et ${EVOLUTION.testsNow} tests exécutés (0 échec). JaCoCo mesure ${SONAR_NOW.coverage} de couverture lignes. Ces chiffres comptent le travail des deux équipes. Il reste à tester le front : 0 test pour l'instant.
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
          <AvantApres label="Tests" before={`${EVOLUTION.testsBefore} test`} after={`${EVOLUTION.testsNow} tests · ${SONAR_NOW.coverage} de couverture`} />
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
- Courbe SonarQube : montée en charge de la couverture (oct. → fin nov.)
- Chiffres : 0 → 8 668 / 9 724 lignes couvertes (${SONAR_NOW.coverage} JaCoCo) · ${EVOLUTION.testsNow} tests (0 échec) · ${EVOLUTION.testFilesNow} fichiers
- Contribution perso : 37 commits sur erp_back/src/test (permissions, connexion, MCCC, ressources, fiches, SAE, compétences, mails, sauvegarde…)
SOURCES : capture SonarQube Cloud (Graph type: Coverage, oct. → nov. 2026) ; git log erp_back/src/test (notes/analyse.md).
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
              <span className="small muted">0 → 8 668 / 9 724 lignes couvertes</span>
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
                {EVOLUTION.testsBefore} → {EVOLUTION.testsNow} tests
              </div>
              <p className="small muted" style={{ marginTop: 6 }}>
                {EVOLUTION.testFilesNow} fichiers · {SONAR_NOW.coverage} de couverture (JaCoCo)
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
        <Stack key={`${c.who}-${i}`}>
          {ContributionSlide(c, i)}
          {c.gif && <GifSlide who={c.who} gif={c.gif} />}
          {c.capture && <GifSlide who={c.who} gif={c.capture} />}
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
- Périmètre du MLD : cœur métier (Sécurité & Structure référencées par FK : universityDepartmentID, pathID, connection_id)
- [clic] Pédagogie : Resource / Skill / Sae + tables d'association à clé composite (ResourceSkill, SaeSkill : année, coeff) + ResourceSheet (heures 1..1, MCCC)
- [clic] MCCC & heures : Mccc (ressource + pathID + année, UK) · CourseHours 1..1 (CM, TD, TP, DS, projet, alternance) · McccSkill (coeff/compétence)
- [clic] Note organisationnelle : OrganisationalNote (Teacher ↔ Resource, UK) + isManager (référent)
- Évolution : ${EVOLUTION.entitiesBefore} → ${EVOLUTION.entitiesNow} entités (ajouts : tutorat, stages, étudiants, groupes, organigramme)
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
