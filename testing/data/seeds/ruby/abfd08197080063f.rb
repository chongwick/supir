    sym = "foo\xA4".b.to_sym
    sym.inspect.should == ':"foo\xA4"'
