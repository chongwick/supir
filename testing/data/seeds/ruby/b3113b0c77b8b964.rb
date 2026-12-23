    pr = proc { |h, k| h[k] = [] }
    hash = Hash.new(&pr)
    { a: 1 }.replace(hash).default_proc.should == pr
