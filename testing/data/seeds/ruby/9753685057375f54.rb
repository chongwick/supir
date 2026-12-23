    ENV.merge!({"foo" => "0", "bar" => "3"})
    a = []
    ENV.merge!({"foo" => "1", "bar" => "4"}) do |key, old, new|
      a << [key, old, new]
      new
    end
    a[0].should == ["foo", "0", "1"]
    a[1].should == ["bar", "3", "4"]
