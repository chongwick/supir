    enum = ENV.delete_if
    enum.each { false }.should.equal?(ENV)
