        previous = GC.config
        GC.config(foo: "bar")
        GC.config.should == previous
