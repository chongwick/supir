    h = {a: 1}
    kw = Hash.ruby2_keywords_hash(h)
    h[:a] = 2
    kw[:a].should == 1
