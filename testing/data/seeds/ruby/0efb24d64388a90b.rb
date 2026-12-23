    ENV["foo"] = "bar"
    ENV["baz"] = "bar"
    [
        ["foo", "bar"],
        ["baz", "bar"],
    ].should.include?(ENV.rassoc("bar"))
