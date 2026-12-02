import { Fragment, Slide } from '@revealjs/react';
import { Card } from '../components/Card';
import { Frame } from '../components/Frame';
import { Media } from '../components/Media';
import Pipeline from '../diagrams/Pipeline';
import { n } from '../lib/notes';

/** Qui utilise l'ERP ? (profils) */
function Profils() {
  return (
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
          <Card reveal tone="brand" title="Responsable Qualité" style={{ padding: '14px 22px' }}>
            tous les droits · rôles · sauvegarde
          </Card>
          <Card reveal title="Chefs de départements" style={{ padding: '14px 22px' }}>
            tous les droits · rôles · sauvegarde · Notes Organisationnel · sur son département
          </Card>
          <Card reveal title="Professeurs · Vacataires" style={{ padding: '14px 22px' }}>
            étudiants · stages · Tutorat · Fiches ressources
          </Card>
        </div>
      </Frame>
    </Slide>
  );
}

/** De la maquette à l'écran */
function Maquettes() {
  return (
    <Slide notes={n`
ORATEUR : Mathis · 1:30 (cumul 6:00)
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
  );
}

/** Besoin central : CI/CD + Docker */
function MiseEnProd() {
  return (
    <Slide notes={n`
ORATEUR : Anton · 0:30 (cumul 6:30)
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
  );
}

/** 02 · Analyse du besoin */
export default function Analyse() {
  return (
    <>
      <Profils />
      <Maquettes />
      <MiseEnProd />
    </>
  );
}
