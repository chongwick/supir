    (-2..2).should_not.exclude_end?
    ('A'..'B').should_not.exclude_end?
    (0.5..2.4).should_not.exclude_end?
    (0xfffd..0xffff).should_not.exclude_end?
    Range.new(0, 1).should_not.exclude_end?
