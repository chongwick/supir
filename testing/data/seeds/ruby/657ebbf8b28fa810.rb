    Time.new(2010,4,4,1,59,59,7245).utc_offset.should == 7245
    Time.new(2010,4,4,1,59,59,7245.5).utc_offset.should == Rational(14491,2)
