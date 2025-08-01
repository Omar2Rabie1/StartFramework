import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {
  ngAfterViewInit(): void {
    window.onscroll = () => this.scrollFunction();
  }

  scrollFunction(): void {
    const navbar = document.getElementById("navbar") as HTMLElement;
    const logo = document.getElementById("logo") as HTMLElement;

    if (!navbar || !logo) return; // أمان ضد null

    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
      navbar.style.padding = "5px 10px";
      logo.style.fontSize = "25px";
    } else {
      navbar.style.padding = "15px 10px";
      logo.style.fontSize = "35px";
    }
  }

}
