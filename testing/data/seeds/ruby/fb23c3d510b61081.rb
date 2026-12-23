    ENV.delete("bar")
    ENV.merge!({"foo" => "0"})
    ENV.merge!("bar" => "1") { |key, old, new| "Should not use this value" }
    ENV["foo"].should == "0"
    ENV["bar"].should == "1"
