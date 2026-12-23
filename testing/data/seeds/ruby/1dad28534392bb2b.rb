        type = Struct.new(:a, :b)
        h = {}
        s = type.new("a", **h)

        s.a.should == "a"
        s.b.should == nil
