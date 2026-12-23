    pr = proc { |h, k| h[k] = [] }
    h = Hash.new(&pr)
    h.select { true }.default_proc.should == nil
    h[:a] = 1
    h.select { true }.default_proc.should == nil
