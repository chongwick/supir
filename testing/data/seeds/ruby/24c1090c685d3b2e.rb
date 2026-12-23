    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    m.offset("f").should == [0, 3]
    m.offset("b").should == [3, 6]
