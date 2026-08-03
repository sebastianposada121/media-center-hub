import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ScheduleEvent {
  title: string;
  description: string;
  time: string;
  status: 'LIVE' | 'UPCOMING' | 'LATER';
}

@Component({
  selector: 'app-schedule-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="bg-slate-950 border rounded-xl p-3 flex flex-col justify-between"
      [class.border-rose-900]="event.status === 'LIVE'"
      [class.border-slate-800]="event.status !== 'LIVE'"
    >
      <div>
        <div class="flex items-center justify-between mb-2">
          <span
            class="text-[10px] border px-2 py-0.5 rounded font-semibold"
            [ngClass]="{
              'bg-red-600/30 text-red-300 border-red-500/40': event.status === 'LIVE',
              'bg-indigo-500/20 text-indigo-300 border-indigo-500/40': event.status === 'UPCOMING',
              'bg-slate-800 text-slate-400 border-slate-700': event.status === 'LATER'
            }"
          >
            {{ statusLabel }}
          </span>
          <span class="text-xs text-slate-400 font-mono">{{ event.time }}</span>
        </div>
        <h3 class="font-bold text-sm text-slate-200">{{ event.title }}</h3>
        <p class="text-xs text-slate-400 mt-1">{{ event.description }}</p>
      </div>
      <button
        *ngIf="event.status !== 'LIVE'"
        (click)="onReminder()"
        class="mt-3 w-full py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-colors cursor-pointer"
      >
        <i class="fa-regular fa-bell mr-1"></i> Recordar Evento
      </button>
      <button
        *ngIf="event.status === 'LIVE'"
        class="mt-3 w-full py-1.5 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/30 text-xs font-semibold opacity-75"
        disabled
      >
        Transmitiendo Ahora
      </button>
    </div>
  `,
  styles: [],
})
export class ScheduleCardComponent {
  @Input({ required: true }) event!: ScheduleEvent;
  @Output() reminderTriggered = new EventEmitter<string>();

  get statusLabel(): string {
    const labels: Record<string, string> = {
      LIVE: 'EN CURSO',
      UPCOMING: 'A CONTINUACIÓN',
      LATER: 'MÁS TARDE',
    };
    return labels[this.event.status] || '';
  }

  onReminder() {
    this.reminderTriggered.emit(this.event.title);
  }
}
