              ("a"..).step.class.should == Enumerator
              ("a"..).step(2).take(3).should == %w[a c e]
