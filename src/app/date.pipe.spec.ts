import { DatePtPipe } from './date.pipe';

describe('DatePtPipe', () => {
  let pipe: DatePtPipe;

  beforeEach(() => {
    pipe = new DatePtPipe();
  });

  it('returns an empty string for empty input', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
    expect(pipe.transform('')).toBe('');
  });

  it('formats a bare YYYY-MM-DD at midday UTC', () => {
    expect(pipe.transform('2020-07-14')).toBe('14 de julho de 2020');
  });

  it('anchors the calendar day across timezones', () => {
    // The midday anchor should keep the day regardless of the runtime zone.
    expect(pipe.transform('2021-09-02')).toContain('2 de setembro de 2021');
  });

  it('formats a full ISO timestamp', () => {
    expect(pipe.transform('2021-09-02T12:00:00Z')).toBe(
      '2 de setembro de 2021',
    );
  });

  it('formats a Date instance', () => {
    expect(pipe.transform(new Date('2020-07-14T12:00:00Z'))).toBe(
      '14 de julho de 2020',
    );
  });

  it('returns the raw value when parsing fails', () => {
    expect(pipe.transform('not-a-date')).toBe('not-a-date');
  });
});
