import { fizzBuzz } from './fizzbuzz';

describe('fizzBuzz (only words, no numbers)', () => {
  it('should include Fizz for multiples of 3', () => {
    expect(fizzBuzz(3)).toEqual(['Fizz']);
  });

  it('should include Buzz for multiples of 5', () => {
    expect(fizzBuzz(5)).toEqual(['Fizz', 'Buzz']);
  });

  it('should include FizzBuzz for multiples of 15', () => {
    expect(fizzBuzz(15)).toContain('FizzBuzz');
  });

  it('should generate only words up to 20', () => {
    expect(fizzBuzz(20)).toEqual([
      'Fizz',
      'Buzz',
      'Fizz',
      'Fizz',
      'Buzz',
      'Fizz',
      'FizzBuzz',
      'Fizz',
      'Buzz'
    ]);
  });
});
