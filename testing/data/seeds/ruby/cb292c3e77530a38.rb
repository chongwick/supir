    s = Set.new { |x| x * x }
    s.size.should.eql?(0)
    s.should.eql?(Set.new)
