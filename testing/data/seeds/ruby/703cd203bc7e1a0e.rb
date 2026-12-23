    ENV.delete_if { |k, v| ["foo", "bar"].include?(k) }
    ENV["foo"].should == nil
    ENV["bar"].should == nil
