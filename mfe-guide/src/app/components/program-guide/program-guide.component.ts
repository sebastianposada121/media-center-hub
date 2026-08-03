import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ScheduleCardComponent } from '../schedule-card/schedule-card.component';

@Component({
  selector: 'app-program-guide',
  standalone: true,
  imports: [CommonModule, ScheduleCardComponent],
  template: `
    <div class="flex items-center justify-between mb-4">
      <div class="flex items-center gap-2">
        <span class="w-3 h-3 rounded-full bg-[#dd0031]"></span>
        <h2 class="text-sm font-semibold text-rose-300 uppercase tracking-wider">
          MFE 3: Guía de Eventos y Programación
        </h2>
      </div>
      <span class="text-xs bg-rose-950/80 text-rose-300 border border-rose-800 px-2 py-0.5 rounded-full flex items-center gap-1">
        <i class="fa-brands fa-angular text-[#dd0031]"></i> Angular Component
      </span>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
      <app-schedule-card
        *ngFor="let event of events"
        [event]="event"
        (reminderTriggered)="onReminder($event)"
      ></app-schedule-card>
    </div>

    <div *ngIf="reminderMessage" class="mt-3 text-center text-xs text-rose-400 font-mono">
      {{ reminderMessage }}
    </div>
  `,
  styles: [],
})
export class ProgramGuideComponent {
  reminderMessage = '';

  events = [
    {
      title: 'Gran Final CyberSports',
      description: 'Los dos mejores equipos disputan el título mundial de deportes electrónicos.',
      time: '18:00 - 20:00',
      status: 'LIVE' as const,
    },
    {
      title: 'Music Beats Live Session',
      description: 'Set de música electrónica en vivo con iluminación interactiva y DJs invitados.',
      time: '20:15 - 21:30',
      status: 'UPCOMING' as const,
    },
    {
      title: 'Tech Conference: Web 2026',
      description: 'Keynote sobre la evolución de los Microfrontends y arquitecturas edge.',
      time: '21:45 - 23:00',
      status: 'LATER' as const,
    },
  ];

  onReminder(eventName: string) {
    window.dispatchEvent(
      new CustomEvent('MFE_REMINDER_ADDED', {
        detail: { event: eventName, reminderSet: true },
      })
    );
    this.reminderMessage = `✓ Recordatorio activado para: ${eventName}`;
    setTimeout(() => (this.reminderMessage = ''), 3000);
  }
}
