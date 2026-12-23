    enum = ENV.keep_if
    enum.each { |k, v| !["foo", "bar"].include?(k) }.should.equal?(ENV)
