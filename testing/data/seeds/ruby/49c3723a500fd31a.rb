    ("foo" % []).should == "foo"
    -> { "%s" % []     }.should.raise(ArgumentError)
    -> { "%s %s" % [1] }.should.raise(ArgumentError)
