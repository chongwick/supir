    o = Set.new([1, 2])
    s = Set.new(o) { |e| e + 2 }
    s.size.should.eql?(2)
    s.should.include?(3)
    s.should.include?(4)
