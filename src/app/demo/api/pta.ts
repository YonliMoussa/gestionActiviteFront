export interface PTA {
  id?: number;
  annee?: Date;               // type Date car utilisé avec p-calendar
  titre?: string;
  pao_source_id?: string;     // lié au dropdown (souvent string via binding)
}

// Payload simplifié pour l’envoi vers le backend
export interface PtaPayload {
  annee: number;              // ex: 2024
  titre: string;
  pao_source_id: number;      // id numérique attendu par le backend
}