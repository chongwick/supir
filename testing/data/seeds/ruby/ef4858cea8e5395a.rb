    result = []
    (0..Float::INFINITY).lazy.with_index { |i, idx| result << [i * 2, idx] }.first(3)
    result.should == [[0,0],[2,1],[4,2]]
