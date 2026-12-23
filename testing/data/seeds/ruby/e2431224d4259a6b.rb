    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.merge(b: 1, d: 2).default_proc.should == pr
