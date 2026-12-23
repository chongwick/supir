    h = {a: 1}.freeze
    kw = Hash.ruby2_keywords_hash(h)
    Hash.ruby2_keywords_hash?(h).should == false
    Hash.ruby2_keywords_hash?(kw).should == true
    kw.should == h
