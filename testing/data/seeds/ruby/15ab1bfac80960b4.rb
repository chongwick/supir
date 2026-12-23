    enum = ENV.delete_if
    enum.each { |k, v| ["foo", "bar"].include?(k) }.should.equal?(ENV)
