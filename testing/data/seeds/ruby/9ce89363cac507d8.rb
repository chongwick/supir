    barely_negative = 0.0.prev_float
    barely_negative.should == 0.0.prev_float

    barely_negative.should < 0.0
    barely_negative.should > barely_negative.prev_float

    midpoint = barely_negative / 2
    [0.0, barely_negative].should.include? midpoint
