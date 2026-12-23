    string = "Hello World".freeze
    buffer = IO::Buffer.for(string)
    assert_predicate buffer, :readonly?
