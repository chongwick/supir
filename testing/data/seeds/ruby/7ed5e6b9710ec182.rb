    ENV["foo"] = "0"
    begin
      ENV.merge!({"foo" => "2", Object.new => "1"})
    rescue TypeError
    ensure
      ENV["foo"].should == "2"
    end
