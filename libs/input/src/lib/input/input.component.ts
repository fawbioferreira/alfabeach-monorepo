import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ab-input',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
})
export class InputComponent {
  /**
   * Defines if the input is multilne
   */
  @Input() multiline = false;
  /**
   * Defines the label of the input
   */
  @Input() label = '';
  /**
   * Defines the ID of the input
   */
  @Input() id = '';
  /**
   * Defines if the input is disabled
   */
  @Input() disabled = false;

  getContainerClasses(): string {
    let classes = 'input-container';

    if (this.label) classes += ' with-label';

    return classes;
  }
}
