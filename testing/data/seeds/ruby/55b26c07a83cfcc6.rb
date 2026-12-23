      str = +"abc"
      $/ = str
      $/.should.frozen?
      $/.should == str
