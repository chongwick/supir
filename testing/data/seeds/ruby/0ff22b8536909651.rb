    ENV.merge!({"foo" => "0", "bar" => "3"})
    ENV.merge!({"foo" => "1", "bar" => "4"}) do |key, old, new|
      (new.to_i + 1).to_s
    end
    ENV["foo"].should == "2"
    ENV["bar"].should == "5"
