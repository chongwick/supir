    (Float::NAN % 42).should.nan?
    (Float::INFINITY % 42).should.nan?
    (-Float::INFINITY % 42).should.nan?
