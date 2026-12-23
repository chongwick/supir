    m = Module.new
    m.class_eval <<~DOC
        Foo = Data.define(:a)
      DOC

    m::Foo.new("").to_s.should == '#<data a="">'
