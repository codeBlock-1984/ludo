import { greetUser } from './greetUser';

// describe('greetUser()', () => {
//   it('returns good morning greeting in the morning', () => {
//     expect(greetUser('Judy')).toEqual('Good morning Judy');
//     expect(greetUser('Judy')).toEqual('Good morning Judy');
//     expect(greetUser('Judy', 1)).toEqual('Good morning Judy');
//   });

//   it('returns good afternoon greeting in the afternoon', () => {
//     expect(greetUser('Judy', 2)).toEqual('Good afternoon Judy');
//     expect(greetUser('Judy', 4)).toEqual('Good afternoon Judy');
//     expect(greetUser('Judy', 6)).toEqual('Good afternoon Judy');
//   });

//   it('returns good evening greeting in the evening', () => {
//     expect(greetUser('Judy', 7)).toEqual('Good evening Judy');
//     expect(greetUser('Judy', 8)).toEqual('Good evening Judy');
//     expect(greetUser('Judy', 9)).toEqual('Good evening Judy');
//   });

//   it('returns good night greeting in the night', () => {
//     expect(greetUser('Judy', 0)).toEqual('Good night Judy');
//     expect(greetUser('Judy', 1)).toEqual('Good night Judy');
//     expect(greetUser('Judy', 3)).toEqual('Good night Judy');
//   });
// });

describe('greetUser()', () => {
  let dateSpy: jest.SpyInstance<
    ReturnType<Date['getHours']>,
    Parameters<Date['getHours']>
  >;

  let consoleSpy: jest.SpyInstance<
    ReturnType<Console['error']>,
    Parameters<Console['error']>
  >;

  beforeAll(() => {
    dateSpy = jest.spyOn(Date.prototype, 'getHours');
    consoleSpy = jest.spyOn(console, 'error');
  });

  it('returns good morning greeting in the morning', () => {
    dateSpy
      .mockReturnValueOnce(0)
      .mockReturnValueOnce(3)
      .mockReturnValueOnce(11);
    expect(greetUser('Judy')).toEqual('Good morning Judy');
    expect(greetUser('Judy')).toEqual('Good morning Judy');
    expect(greetUser('Judy')).toEqual('Good morning Judy');
    expect(dateSpy).toBeCalledTimes(3);
  });

  it('returns good afternoon greeting in the afternoon', () => {
    dateSpy
      .mockReturnValueOnce(12)
      .mockReturnValueOnce(14)
      .mockReturnValueOnce(16);
    expect(greetUser('Judy')).toEqual('Good afternoon Judy');
    expect(greetUser('Judy')).toEqual('Good afternoon Judy');
    expect(greetUser('Judy')).toEqual('Good afternoon Judy');
  });

  it('returns good evening greeting in the evening', () => {
    dateSpy
      .mockReturnValueOnce(17)
      .mockReturnValueOnce(18)
      .mockReturnValueOnce(19);
    expect(greetUser('Judy')).toEqual('Good evening Judy');
    expect(greetUser('Judy')).toEqual('Good evening Judy');
    expect(greetUser('Judy')).toEqual('Good evening Judy');
  });

  it('returns good night greeting in the night', () => {
    dateSpy
      .mockReturnValueOnce(20)
      .mockReturnValueOnce(22)
      .mockReturnValueOnce(23);
    expect(greetUser('Judy')).toEqual('Good night Judy');
    expect(greetUser('Judy')).toEqual('Good night Judy');
    expect(greetUser('Judy')).toEqual('Good night Judy');
  });

  it('returns -- if no hour matches (error)', () => {
    dateSpy
      .mockReturnValueOnce(45)
      .mockReturnValueOnce(39)
      .mockReturnValueOnce(90);
    expect(greetUser('Judy')).toEqual('--');
    expect(greetUser('Judy')).toEqual('--');
    expect(greetUser('Judy')).toEqual('--');
    expect(consoleSpy).toBeCalledTimes(3);
    expect(consoleSpy).toBeCalledWith(
      'An error occurred computing greeting'
    );
  });
});
