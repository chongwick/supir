    h = { foo: { bar: { baz: 42 } } }
    h[:foo].should_receive(:dig).with(:bar, :baz).and_return(42)
    h.dig(:foo, :bar, :baz).should == 42
