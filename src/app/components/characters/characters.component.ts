import { Component, OnInit } from '@angular/core';
import { StarwarsService } from '../../services/starwars.service';
import { Character } from '../../models/character.model';

@Component({
selector: 'app-characters',
templateUrl: './characters.component.html',
styleUrls: ['./characters.component.css']
})

export class CharactersComponent implements OnInit {

characters: Character[] = [];

constructor(private starwarsService: StarwarsService) {}

ngOnInit(): void {

this.starwarsService.getCharacters().subscribe(data => {

this.characters = data.results;

});

}

}
