    m = "hello".match(/(?<a>hello)(?<b>world)?/)
    m.deconstruct_keys([:a, :b]).should == { a: "hello", b: nil }
