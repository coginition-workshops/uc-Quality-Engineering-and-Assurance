/**
 * AI-Generated Data-Driven Regression Tests - Utility Functions
 * Tests for formatting, color mapping, and helper utilities
 */

import { formatCurrency, formatDate, formatDateTime, formatFileSize, getRiskColor, getStatusColor, getPriorityColor, getSeverityColor, cn } from '@/lib/utils';
import { utilityTestCases } from '../../tests/data/test-data';

describe('Utility Functions', () => {
  describe('formatCurrency', () => {
    test.each(utilityTestCases.currencyFormatting)(
      'formats $input as $expected',
      ({ input, expected }) => {
        expect(formatCurrency(input)).toBe(expected);
      }
    );
  });

  describe('formatDate', () => {
    it('formats ISO date string to readable format', () => {
      const result = formatDate('2026-03-14');
      expect(result).toContain('Mar');
      expect(result).toContain('2026');
    });

    it('formats full ISO datetime to date only', () => {
      const result = formatDate('2026-03-14T10:30:00Z');
      expect(result).toContain('Mar');
      expect(result).toContain('14');
      expect(result).toContain('2026');
    });
  });

  describe('formatDateTime', () => {
    it('formats ISO string with date and time', () => {
      const result = formatDateTime('2026-03-14T10:30:00Z');
      expect(result).toContain('Mar');
      expect(result).toContain('2026');
    });

    it('includes time component', () => {
      const result = formatDateTime('2026-03-14T14:30:00Z');
      expect(result.length).toBeGreaterThan(10);
    });
  });

  describe('formatFileSize', () => {
    it('formats bytes', () => {
      expect(formatFileSize(500)).toBe('500 B');
    });

    it('formats kilobytes', () => {
      expect(formatFileSize(1024)).toBe('1.0 KB');
      expect(formatFileSize(2560)).toBe('2.5 KB');
    });

    it('formats megabytes', () => {
      expect(formatFileSize(1048576)).toBe('1.0 MB');
      expect(formatFileSize(5242880)).toBe('5.0 MB');
    });
  });

  describe('cn (classNames)', () => {
    it('joins class names', () => {
      expect(cn('foo', 'bar')).toBe('foo bar');
    });

    it('filters out falsy values', () => {
      expect(cn('foo', null, 'bar', undefined, false)).toBe('foo bar');
    });

    it('returns empty string for no classes', () => {
      expect(cn()).toBe('');
    });
  });

  describe('getRiskColor', () => {
    test.each(utilityTestCases.riskColorMapping)(
      'score $score returns class containing $expectedClass',
      ({ score, expectedClass }) => {
        expect(getRiskColor(score)).toContain(expectedClass);
      }
    );
  });

  describe('getStatusColor', () => {
    test.each(utilityTestCases.statusColorMapping)(
      'status "$status" returns class containing $expectedContains',
      ({ status, expectedContains }) => {
        expect(getStatusColor(status)).toContain(expectedContains);
      }
    );
  });

  describe('getPriorityColor', () => {
    it('returns correct color for urgent priority', () => {
      expect(getPriorityColor('urgent')).toContain('bg-red-600');
    });

    it('returns correct color for high priority', () => {
      expect(getPriorityColor('high')).toContain('bg-red-100');
    });

    it('returns correct color for medium priority', () => {
      expect(getPriorityColor('medium')).toContain('bg-yellow');
    });

    it('returns correct color for low priority', () => {
      expect(getPriorityColor('low')).toContain('bg-gray');
    });

    it('returns default for unknown priority', () => {
      expect(getPriorityColor('unknown')).toContain('bg-gray');
    });
  });

  describe('getSeverityColor', () => {
    it('returns correct color for critical severity', () => {
      expect(getSeverityColor('critical')).toContain('bg-red-600');
    });

    it('returns correct color for high severity', () => {
      expect(getSeverityColor('high')).toContain('bg-red-100');
    });

    it('returns correct color for medium severity', () => {
      expect(getSeverityColor('medium')).toContain('bg-yellow');
    });

    it('returns correct color for low severity', () => {
      expect(getSeverityColor('low')).toContain('bg-green');
    });
  });
});
