    m = "hello".match(/(?<a>hello)(?<b>world)?/)
    m.deconstruct_keys(nil).should == { a: "hello", b: nil }
