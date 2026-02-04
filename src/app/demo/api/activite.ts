import { Action } from "./action";
import { PTA } from "./pta";

export interface ActivitePao {
  // Sélection hiérarchique
  pao?: string | number;            // ID ou nom du PAO
  pta?: string | number;            // ID ou nom du PTA
  axe?: string | number;            // ID ou nom de l'Axe
  objectif?: string | number;       // ID ou nom de l'Objectif
  action?: string | number;         // ID ou nom de l'Action
  activiteExistante?: string | number; // ID ou nom de l'activité existante

  // Informations de l'activité
  codeActivite?: string;
  libelleActivite?: string;
  descriptionActivite?: string;
  cout?: number;
  dateDebut?: Date | string;
  dateFin?: Date | string;
}

export interface LigneActivitePta {
  id?: number;
  pta?: PTA
  activitePao?:ActivitePao;
  action?: Action;
  codeActiviteAnnuelle?: string;
  libelleActiviteAnnuelle?: string;
  descriptionAnnuelle?: string;
  serviceResponsable?: any;
  indicateurResultatAnnuel?: string;
  uniteMesureIndicateurAnnuel?: string;
  cibleAnnuelleQuantifiee?: string;
  coutEstimatif?: number;
  sourceFinancement?: string;
  periodeDebut?: string | Date;
  periodeFin?: string | Date;
  observationSqs?: string;
  observationCodir?: string;
  observationDpsr?: string;
  motifRejetCodir?: string;
  motifRejetDpsr?: string;
  statutLigne?: string;
}