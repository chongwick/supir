    m = /foo.+/.match("foobar")

    m.deconstruct_keys(nil).should == {}
