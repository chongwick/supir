    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.reject { false }.default_proc.should == nil
    h[:a] = 1
    h.reject { false }.default_proc.should == nil
