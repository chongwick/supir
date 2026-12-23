    hash = Hash.new { |h, k| h[k] = [] }
    Hash[hash].default_proc.should == nil
    hash[:a] = 1
    Hash[hash].default_proc.should == nil
