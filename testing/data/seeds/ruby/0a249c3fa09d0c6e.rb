    result = []
    5.downto(6) { |x| result << x }
    result.should == []
