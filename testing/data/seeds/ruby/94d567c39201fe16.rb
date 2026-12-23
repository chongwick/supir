        1.coerce(2).should == [2, 1]
        1.coerce(2).map { |i| i.class }.should == [Integer, Integer]
