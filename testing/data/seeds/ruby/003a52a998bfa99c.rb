    f1 = -> *a { a.last }
    f1.ruby2_keywords
    f2 = f1.dup

    Hash.ruby2_keywords_hash?(f1.call(1, 2, a: "a")).should == true
    Hash.ruby2_keywords_hash?(f2.call(1, 2, a: "a")).should == true

    f3 = -> *a { a.last }
    f4 = f3.dup
    f3.ruby2_keywords

    Hash.ruby2_keywords_hash?(f3.call(1, 2, a: "a")).should == true
    Hash.ruby2_keywords_hash?(f4.call(1, 2, a: "a")).should == true
