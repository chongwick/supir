    m = /\A\u3042(.)(.)?(.)\z/.match("\u3042\u3043\u3044")

    m.byteoffset(1).should == [3, 6]
    m.byteoffset(3).should == [6, 9]
