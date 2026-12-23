    m = "hello!".match(/(?<a>hello)(?<b>world)?(?<c>!)/)
    m.deconstruct_keys([:b, :c, :a]).should == { b: nil, c: "!", a: "hello" }
