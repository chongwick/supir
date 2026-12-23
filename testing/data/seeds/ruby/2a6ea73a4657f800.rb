    c = Class.new
    c.class_eval <<~DOC
        Foo = Data.define(:a)
      DOC

    c::Foo.new("").to_s.should == '#<data a="">'
