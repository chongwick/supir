    a = []
    until ()
      a << :body_evaluated
      break
    end
    a.should == [:body_evaluated]
