    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    m.deconstruct_keys(nil).should == { f: "foo", b: "bar" }
