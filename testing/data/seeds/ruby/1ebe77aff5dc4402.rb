    Encoding.default_internal = Encoding::IBM437

    pair = ENV.shift
    pair.first.encoding.should.equal?(Encoding::IBM437)
    pair.last.encoding.should.equal?(Encoding::IBM437)
