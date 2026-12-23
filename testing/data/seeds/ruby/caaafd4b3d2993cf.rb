    h = { a: 9, b: 'a', c: -10, d: nil }
    h.values_at.should.is_a?(Array)
    h.values_at.should == []
    h.values_at(:a, :d, :b).should.is_a?(Array)
    h.values_at(:a, :d, :b).should == [9, nil, 'a']
