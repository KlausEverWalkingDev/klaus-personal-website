import { Pipe, PipeTransform } from '@angular/core';

/** Formats an ISO date string as `14 de julho de 2020`. */
@Pipe({ name: 'datePt' })
export class DatePtPipe implements PipeTransform {
  private static readonly formatter = new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  transform(value: string | Date | null | undefined): string {
    if (!value) {
      return '';
    }

    // A bare `YYYY-MM-DD` is anchored at midday UTC so the calendar day
    // survives every timezone the site is rendered or read in.
    const date =
      typeof value === 'string'
        ? new Date(value.length === 10 ? `${value}T12:00:00Z` : value)
        : value;

    return Number.isNaN(date.getTime())
      ? String(value)
      : DatePtPipe.formatter.format(date);
  }
}
