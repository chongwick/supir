    a = []
    (-2..).each { |x| break if x > 2; a << x }
    a.should == [-2, -1, 0, 1, 2]

    a = []
    (-2...).each { |x| break if x > 2; a << x }
    a.should == [-2, -1, 0, 1, 2]
