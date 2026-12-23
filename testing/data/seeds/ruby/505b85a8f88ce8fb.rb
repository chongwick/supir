    string = +"Hello World"

    buffer = IO::Buffer.for(string, &:freeze)
    assert_predicate buffer, :null?

    # The string is no longer locked by the buffer:
    assert_equal "Hello World!", string << "!"
