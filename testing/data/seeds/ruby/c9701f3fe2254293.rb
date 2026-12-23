      "\xFF".unpack("r").should == [nil]
      "\xFF".unpack1("r").should == nil
