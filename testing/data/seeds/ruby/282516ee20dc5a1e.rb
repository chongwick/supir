    ENV["foo"] = "0"
    begin
      ENV.merge!({Object.new => "1", "foo" => "2"})
    rescue TypeError
    ensure
      ENV["foo"].should == "0"
    end
