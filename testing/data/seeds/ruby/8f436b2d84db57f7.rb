      md = /\w+/.match("0c")
      md.integer_at(0).should == 0
      md.integer_at(0, 16).should == 12
