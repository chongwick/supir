              ("a"..).step("a").class.should == Enumerator
              ("a"..).step("a").take(3).should == %w[a aa aaa]
