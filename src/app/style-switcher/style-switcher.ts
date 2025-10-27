import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-style-switcher',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './style-switcher.html',
  styleUrls: ['./style-switcher.scss']
})
export class StyleSwitcherComponent {
  selectedStyle = 'white';
  styles = [
    { value: 'white', label: 'White' },
    { value: 'black', label: 'Black' },
    { value: 'red', label: 'Red' }
  ];
}