    m = /(?<f>foo)(?<b>bar)/.match("foobar")

    m.deconstruct_keys([:f]).should == { f: "foo" }
