# Données de démonstration

`mccc-demo.csv` : MCCC **fictive** (heures et coefficients inventés) au format d'import de l'application
(`erp_back/.../csv/mccc/McccCsvColumns.java` : séparateur `;`, UTF-8 avec BOM, colonnes « Coef UE<n> - <nom> »).
Les codes et intitulés reprennent le programme national du BUT Informatique (S1).
Elle sert uniquement à peupler une base locale vide pour les enregistrements de démo.

`taches-organigramme-demo.xlsx` : tâches **fictives** du département pour l'organigramme (4e onglet « TÂCHES » :
n°, thématique, tâche, qui fait ?, acteurs externes, livrables, outils, stockage), au format lu par
`OrganisationalTaskImportService`. La colonne « Qui fait ? » rattache chaque tâche aux cases par mots-clés.
Utilisé par `node scripts/gifs.mjs organigramme`.
