    enum = ENV.delete_if
    enum.each { |k, v| ["foo", "bar"].include?(k) }
    ENV["foo"].should == nil
    ENV["bar"].should == nil
