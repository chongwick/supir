    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.invert.default_proc.should == nil
    h[:a] = 1
    h.invert.default_proc.should == nil
