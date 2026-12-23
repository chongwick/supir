    obj = Class.new {
      ruby2_keywords def m(*args)
        args.last
      end
    }.new
    Hash.ruby2_keywords_hash?(obj.m(a: 1)).should == true
