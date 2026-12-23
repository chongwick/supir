    h = { foo: { bar: { baz: 1 } } }
    h.dig(:foo, :bar, :baz).should == 1
    h.dig(:foo, :bar, :nope).should == nil
    h.dig(:foo, :baz).should == nil
    h.dig(:bar, :baz, :foo).should == nil
