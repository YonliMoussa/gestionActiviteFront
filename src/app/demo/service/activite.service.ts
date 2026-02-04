import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Axe } from '../api/axe';
import { Pao } from '../api/pao';
import { PtaPayload, PTA } from '../api/pta';
import { ActivitePao,LigneActivitePta } from '../api/activite';
import { Objectif } from '../api/objectif';
import { Action } from '../api/action';
import { environment } from 'src/environments/environment';

@Injectable({
    providedIn: 'root',
})
export class ActiviteService {
    constructor(private http: HttpClient) {}

    //fonctions pour recuperer les donnes en considerant l'arborescence

    getActivites(): Observable<LigneActivitePta[]> {
        return this.http.get<LigneActivitePta[]>(
            `${environment.apiUrl}/lignes-activite-pta`
        );
    }
    getPaos(): Observable<Pao[]> {
        return this.http.get<Pao[]>(`${environment.apiUrl}/pao`);
    }

    //obtenir les pta dun pao donne
    getPtasByPao(paoId: number): Observable<PTA[]> {
        return this.http.get<PTA[]>(`${environment.apiUrl}/pta/pao/${paoId}`);
    }
    //obtenir les axes d'un pta donne
    getAxesByPta(ptaId: number): Observable<Axe[]> {
        return this.http.get<Axe[]>(`${environment.apiUrl}/pta/${ptaId}/axes`);
    }
    //obtenir les objectifs d'un axe donné
    getObjectifsByAxe(axeId: number): Observable<Objectif[]> {
        return this.http.get<Objectif[]>(
            `${environment.apiUrl}/objectifs/axe/${axeId}`
        );
    }

    //obtenir les actions dun objectif donné
    getActionsByObjectif(objId: number): Observable<Action[]> {
        return this.http.get<Action[]>(
            `${environment.apiUrl}/actions/objectif/${objId}`
        );
    }

    getActivitesByAction(actionId: number): Observable<ActivitePao[]> {
        return this.http.get<ActivitePao[]>(
            `${environment.apiUrl}/activites-pao/action/${actionId}`
        );
    }
    // Création à partir d'une activité existante
    createLigneFromActivitePao(
        ptaId: number,
        activitePaoId: number
    ): Observable<any> {
        return this.http.post(
            `${environment.apiUrl}/lignes-activite-pta/from-activite-pao?ptaId=${ptaId}&activitePaoId=${activitePaoId}`,
            null
        );
    }

    // Création d'une nouvelle ligne
    createNouvelleLigne(
        ptaId: number,
        actionId: number,
        ligneData: any
    ): Observable<any> {
        return this.http.post(
            `${environment.apiUrl}/lignes-activite-pta/new?ptaId=${ptaId}&actionId=${actionId}`,
            ligneData
        );
    }
}
