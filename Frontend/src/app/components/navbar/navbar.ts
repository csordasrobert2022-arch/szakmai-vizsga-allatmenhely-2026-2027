import { Component, ChangeDetectorRef, inject} from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
	private cdr = inject(ChangeDetectorRef);
	menuNyitva: boolean = false;

	menuValtas(){
		this.menuNyitva = !this.menuNyitva;
	}

	menuBezar(){
		setTimeout(() => {
            this.menuNyitva = false;
			this.cdr.detectChanges(); 
        }, 80);
	}
}
