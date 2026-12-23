      kwargs = {a: 1}
      -> do
        case kwargs
        in {b: 2}
        end
      end.should.raise(NoMatchingPatternKeyError, message: "key not found: :b")

      NoMatchingPatternKeyError.superclass.should == NoMatchingPatternError
