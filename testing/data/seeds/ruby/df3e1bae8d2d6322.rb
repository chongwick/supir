      str = +"abc"
      $-0 = str
      $-0.should.frozen?
      $-0.should == str
