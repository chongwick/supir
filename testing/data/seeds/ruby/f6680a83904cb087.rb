    result = []
    5.downto(2) { |x| result << x }
    result.should == [5, 4, 3, 2]
