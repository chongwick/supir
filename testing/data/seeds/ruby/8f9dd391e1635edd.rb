              ("a".."z").step("a").class.should == Enumerator
              ("a".."z").step("a").take(4).should == %w[a aa aaa aaaa]
