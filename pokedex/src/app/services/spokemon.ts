import { HttpResponse } from '@capacitor/core';
import { Injectable } from '@angular/core';
import {CapacitorHttp} from '@capacitor/core';

@Injectable({
  providedIn: 'root'
})
export class SPokemon {
  private readonly URL_BASE = 'https://pokeapi.co/api/v2/pokemon/';

  private nextUrl = `${this.URL_BASE}?limit20&offset=0`;
  
  getPokemons() {

  if(this.nextUrl) {
    return CapacitorHttp.get({url:this.nextUrl, params:{}})
    .then( (response: HttpResponse) =>{
      console.log("la respuesta es:");
      console.log(response);

      //confirma si tiene al atributo data
      if(response.data) {
        const result:[] = response.data.results;//armacena el arreglo pokemon
        this.nextUrl = response.data.next;//actualiza la siguiente url
        const promises :Promise<HttpResponse>[] = [];

        result.forEach( (pokemon:any) => {
          promises.push(CapacitorHttp.get({url:pokemon.url, params:{}}));
        });
      }
    });
  }
    return null;
}
}

