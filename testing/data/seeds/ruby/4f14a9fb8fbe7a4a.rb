    (0...5).should.exclude_end?
    ('A'...'B').should.exclude_end?
    (0.5...2.4).should.exclude_end?
    (0xfffd...0xffff).should.exclude_end?
    Range.new(0, 1, true).should.exclude_end?
