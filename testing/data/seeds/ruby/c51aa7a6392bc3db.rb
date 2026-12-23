    s = Set.new(Set.new) { |x| x * x }
    s.size.should.eql?(0)
