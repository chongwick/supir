    evals = 0
    -> {
      case (evals += 1; [0, 1])
      in [0]
      end
    }.should.raise(NoMatchingPatternError, /\[0, 1\]/)
    evals.should == 1
