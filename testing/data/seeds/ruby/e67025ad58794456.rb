    enum = ENV.keep_if
    enum.each { true }.should.equal?(ENV)
