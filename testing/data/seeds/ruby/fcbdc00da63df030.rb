    ENV.delete("bar")
    ENV.merge!({"foo" => "0"})
    ENV.merge!("bar" => "1") { |key, old, new| fail "Should not get here" }
    ENV["bar"].should == "1"
