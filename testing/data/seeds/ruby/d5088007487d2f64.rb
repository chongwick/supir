        s = "hello"
        s.tr!({}).should == nil
        s.should == "hello"

        s = "hello"
        s.tr!("€" => "", "Ø" => "").should == nil
        s.should == "hello"
