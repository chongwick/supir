    result = []

    enum = 3.times
    enum.each { |i| result << i }

    result.should == [0, 1, 2]
