    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    obj = Object.new
    def obj.to_int; 2; end

    m.offset(1r).should == [0, 3]
    m.offset(1.1).should == [0, 3]
    m.offset(obj).should == [3, 6]
