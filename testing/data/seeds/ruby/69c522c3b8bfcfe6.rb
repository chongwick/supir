    h = { "foo" => 1, "bar" => 2 }
    h.default_proc.should == nil
    h.send(:initialize) { |_, k| k * 2 }
    h.default_proc.should_not == nil
    h["a"].should == "aa"
