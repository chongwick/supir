      false&.to_s.should == "false"

      -> { false&.unknown }.should.raise(NoMethodError)
