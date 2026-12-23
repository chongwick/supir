    pr = proc { |h, k| h[k] = [] }
    hash = Hash.new(&pr)
    Hash.ruby2_keywords_hash(hash).default_proc.should == pr
    hash[:a] = 1
    Hash.ruby2_keywords_hash(hash).default_proc.should == pr
