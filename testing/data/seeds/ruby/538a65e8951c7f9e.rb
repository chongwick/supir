      "\xFF".unpack("R").should == [nil]
      "\xFF".unpack1("R").should == nil
