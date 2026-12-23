    barely_positive = 0.0.next_float
    barely_positive.should == 0.0.next_float

    barely_positive.should > 0.0
    barely_positive.should < barely_positive.next_float

    midpoint = barely_positive / 2
    [0.0, barely_positive].should.include? midpoint
