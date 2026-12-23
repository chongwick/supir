    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    m.byteoffset("f").should == [0, 3]
    m.byteoffset("b").should == [3, 6]
