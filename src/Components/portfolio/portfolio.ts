import { Component } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  standalone: true,
  imports: [],
  templateUrl: './portfolio.html',
  styleUrls: ['./portfolio.css']
})
export class Portfolio {
  selectImg: string = '';
  modalOpen: boolean = false; 

  images: string[] = [
    '../../assets/imgs/poert1.png',
    '../../assets/imgs/port2.png',
    '../../assets/imgs/port3.png',
    '../../assets/imgs/poert1.png',
    '../../assets/imgs/port2.png',
    '../../assets/imgs/port3.png'
  ];

  //  ! show model   !!!
  openModel(src: string): void {
    this.selectImg = src;
    this.modalOpen = true;
  }

  closeModel(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target.id === 'customModal') {
      this.modalOpen = false;
    }
  }
}