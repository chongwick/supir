    a = [42, { foo: :bar }]
    a.dig(1, :foo).should == :bar
