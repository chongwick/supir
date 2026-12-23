    [1.0, Float::INFINITY].sum.should == Float::INFINITY
    [1.0, -Float::INFINITY].sum.should == -Float::INFINITY
    [1.0, Float::NAN].sum.should.nan?

    [Float::INFINITY, 1.0].sum.should == Float::INFINITY
    [-Float::INFINITY, 1.0].sum.should == -Float::INFINITY
    [Float::NAN, 1.0].sum.should.nan?

    [Float::NAN, Float::INFINITY].sum.should.nan?
    [Float::INFINITY, Float::NAN].sum.should.nan?

    [Float::INFINITY, -Float::INFINITY].sum.should.nan?
    [-Float::INFINITY, Float::INFINITY].sum.should.nan?

    [Float::INFINITY, Float::INFINITY].sum.should == Float::INFINITY
    [-Float::INFINITY, -Float::INFINITY].sum.should == -Float::INFINITY
    [Float::NAN, Float::NAN].sum.should.nan?
