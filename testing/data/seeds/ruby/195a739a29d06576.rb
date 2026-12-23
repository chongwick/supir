    ENV["foo"] = "bar"
    ENV.rassoc("bar").should == ["foo", "bar"]
