    f = -> *a { a.last }
    f.ruby2_keywords

    last = f.call(1, 2, a: "a")
    Hash.ruby2_keywords_hash?(last).should == true
