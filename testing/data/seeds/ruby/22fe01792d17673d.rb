    klass = Class.new(Hash)
    h = klass.new
    h[:foo] = 42
    r = h.transform_values{|v| 2 * v}
    r[:foo].should == 84
    r.class.should == Hash
