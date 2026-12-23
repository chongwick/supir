    ENV["foo"] = "bar"
    enum = ENV.reject
    enum.should.instance_of?(Enumerator)
    enum.each { |k, v| k == "foo"}
    ENV["foo"] = nil
