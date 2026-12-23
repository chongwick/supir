    m = /(?<f>foo)(?<b>bar)(?<c>baz)/.match("foobarbaz")

    m.deconstruct_keys([:f, :a, :b]).should == { f: "foo" }
