import { main } from '../src/index';

describe('Main Application', () => {
  it('should run without errors', async () => {
    const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

    await main();

    expect(consoleSpy).toHaveBeenCalledWith(
      expect.stringContaining('Welcome to Daniel - Blackbox AI Projects!')
    );

    consoleSpy.mockRestore();
  });
});
