    hash = Hash.new(1)
    Hash.ruby2_keywords_hash(hash).default.should == 1
    hash[:a] = 1
    Hash.ruby2_keywords_hash(hash).default.should == 1
