    Range.new(1, 2).should.frozen?
    Range.new(1, nil).should.frozen?
    Range.new(nil, 1).should.frozen?
