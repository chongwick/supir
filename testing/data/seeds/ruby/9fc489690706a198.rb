      1&.to_s.should == "1"

      -> { 1&.unknown }.should.raise(NoMethodError)
