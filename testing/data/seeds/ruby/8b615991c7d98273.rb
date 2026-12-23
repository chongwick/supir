    h = { foo: [1, 2, 3] }
    h.dig(:foo, 2).should == 3
