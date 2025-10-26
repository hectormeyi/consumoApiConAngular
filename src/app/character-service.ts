import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, forkJoin } from 'rxjs';
import { Character } from './character-interface';


@Injectable({
  providedIn: 'root'
})
export class CharacterService {
  private apiUrl = 'https://rickandmortyapi.com/api/character';

  constructor(private http: HttpClient) {}

  getCharacters(page: number = 1, pageSize: number = 12): Observable<Character[]> {
    const start = (page - 1) * pageSize + 1;
    const end = start + pageSize - 1;
    const requests: Observable<Character>[] = [];
    
    
    for (let i = start; i <= end && i <= 150; i++) {
      requests.push(this.getCharacter(i));
    }
    
    return forkJoin(requests);
  }

  getCharacter(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/${id}`);
  }
}

