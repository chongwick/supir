    pr = proc { |h, k| h[k] = [] }
    hash = Hash.new(&pr)
    hash.compact.default_proc.should == pr
    hash[:a] = 1
    hash.compact.default_proc.should == pr
