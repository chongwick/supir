      md = /(\d{4})(\d{2})(\d{2})/.match("20260308")
      md.integer_at(0).should == 20260308
      md.integer_at(1).should == 2026
      md.integer_at(2).should == 3
