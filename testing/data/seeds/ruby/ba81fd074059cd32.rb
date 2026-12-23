    klass = Class.new(Hash)
    h = klass.new
    h[:bar] = 12
    h[:foo] = 42
    r = h.slice(:foo)
    r.should == {foo: 42}
    r.class.should == Hash
