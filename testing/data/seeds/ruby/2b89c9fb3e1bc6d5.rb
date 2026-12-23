    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    obj = Object.new
    def obj.to_int; 2; end

    m.byteoffset(1r).should == [0, 3]
    m.byteoffset(1.1).should == [0, 3]
    m.byteoffset(obj).should == [3, 6]
