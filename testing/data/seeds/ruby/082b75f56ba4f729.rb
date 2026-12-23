    5.5.round(0).should.eql?(6)
    5.7.round(1).should.eql?(5.7)
    1.2345678.round(2).should == 1.23
    123456.78.round(-2).should.eql?(123500) # rounded up
    -123456.78.round(-2).should.eql?(-123500)
    12.345678.round(3.999).should == 12.346
