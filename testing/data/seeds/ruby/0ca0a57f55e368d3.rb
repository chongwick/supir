    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.except(:a).default_proc.should == nil
    h[:a] = 1
    h.except(:a).default_proc.should == nil
