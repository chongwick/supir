    pr = proc { |h, k| h[k] = [] }
    hash = Hash.new(&pr)
    hash.replace(b: 2).default_proc.should == nil
