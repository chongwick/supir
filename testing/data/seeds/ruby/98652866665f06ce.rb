    h = {a: 1}
    h.instance_variable_set(:@foo, 42)
    kw = Hash.ruby2_keywords_hash(h)
    kw.instance_variable_get(:@foo).should == 42
