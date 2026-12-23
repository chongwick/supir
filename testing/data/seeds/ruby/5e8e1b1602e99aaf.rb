    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.transform_values(&:succ).default_proc.should == nil
    h[:a] = 1
    h.transform_values(&:succ).default_proc.should == nil
