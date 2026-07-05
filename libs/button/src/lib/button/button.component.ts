import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

type Variant = 'primary' | 'secondary' | 'tertiary';
type Theme = 'blue' | 'violet';

@Component({
  selector: 'ab-button',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css',
})
export class ButtonComponent {
  @Input() text = "";

  /**
   * Define variante do botão.
   */
  @Input() variant: Variant = 'primary';
  /**
   * Define se o botão está desabilitado.
   */
  @Input() disabled = false;
  /**
   * Define o tema do botão.
   */
  @Input() theme: Theme = 'blue';

  getClasses(): string {
    return `${this.variant} ${this.theme}`;
  }
}
