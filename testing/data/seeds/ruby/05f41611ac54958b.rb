    ENV["foo"] = "bar"
    ENV.delete("foo") { |name| fail "Should not happen" }
    ENV["foo"].should == nil
