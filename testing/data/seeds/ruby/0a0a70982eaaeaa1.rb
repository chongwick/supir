      md = /\b(\d)?\b/.match("THX1138.")
      md.integer_at(1).should == nil
