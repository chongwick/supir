        "hello".tr!("e" => "EH! ", "o" => "OH!", "l" => "").should == "hEH! OH!"
        "h€llø".tr!("€" => "e", "ø" => "o").should == "hello"
