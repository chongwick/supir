    hash = {}.compare_by_identity
    Hash.ruby2_keywords_hash(hash).compare_by_identity?.should == true
    hash[:a] = 1
    Hash.ruby2_keywords_hash(hash).compare_by_identity?.should == true
