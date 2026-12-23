    h = { foo: { bar: { baz: 1 } } }
    h.dig(:foo, :zot, :xyz).should == nil
