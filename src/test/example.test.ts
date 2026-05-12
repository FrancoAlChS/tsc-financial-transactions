describe('Example Test', () => {
  it('should sum two numbers correctly', () => {
    expect(1 + 2).toBe(3);
  });

  it('should verify strings', () => {
    const text = 'Hello Jest';
    expect(text).toContain('Jest');
  });
});
