    s = Set.new([1, 2, 3]) { |x| x * x }
    s.size.should.eql?(3)
    s.should.include?(1)
    s.should.include?(4)
    s.should.include?(9)
