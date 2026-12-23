    enum = (0..2).lazy.with_index.map { |i, idx| [i, idx] }
    result = []
    enum.each { |i, idx| result << [i, idx] }
    enum.each { |i, idx| result << [i, idx] }
    result.should == [[0,0], [1,1], [2,2], [0,0], [1,1], [2,2]]
