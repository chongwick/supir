    value = "bar"
    ENV.send(:[]=, "foo", value).should.equal?(value)
