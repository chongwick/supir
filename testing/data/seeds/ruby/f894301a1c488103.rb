    m = /\A\u3042(.)(.)?(.)\z/.match("\u3042\u3043\u3044")

    m.byteoffset(2).should == [nil, nil]
