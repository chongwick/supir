      Time.new("2021-12-25 00:00:00.123456789876 +09:00").subsec.should == 0.123456789r
      Time.new("2021-12-25 00:00:00.123456789876 +09:00", precision: nil).subsec.should == 0.123456789876r
      Time.new("2021-12-25 00:00:00 +09:00", precision: 0).subsec.should == 0
      Time.new("2021-12-25 00:00:00.123456789876 +09:00", precision: -1).subsec.should == 0.123456789876r
