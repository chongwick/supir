        type = Struct.new(:a, :b)
        s = type.new("a", b: "b")
        s.a.should == "a"
        s.b.should == {b: "b"}

        type = Struct.new(:a, :b, :c)
        s = type.new("a", b: "b", c: "c")
        s.a.should == "a"
        s.b.should == {b: "b", c: "c"}
        s.c.should == nil
