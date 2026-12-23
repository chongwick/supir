    string = "Hello World"
    buffer = IO::Buffer.for(string)
    assert_predicate buffer, :readonly?
