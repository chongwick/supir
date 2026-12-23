      ENV.replace("a" => "b", "c" => "d")
      ENV.to_h { |k, v| [k, v.upcase] }.should == { 'a' => "B", 'c' => "D" }
