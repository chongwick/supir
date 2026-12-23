    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.slice(:a).default_proc.should == nil
    h[:a] = 1
    h.slice(:a).default_proc.should == nil
