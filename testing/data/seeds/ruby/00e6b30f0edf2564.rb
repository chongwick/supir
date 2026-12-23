begin
    buffer = File.open(__FILE__) do |file|
      IO::Buffer.map(file, nil, 0, IO::Buffer::MAPPED | IO::Buffer::READONLY)
    end

    assert_predicate buffer, :mapped?
    assert_predicate buffer, :shared?
    assert_predicate buffer, :readonly?
  ensure
    buffer&.free
end
