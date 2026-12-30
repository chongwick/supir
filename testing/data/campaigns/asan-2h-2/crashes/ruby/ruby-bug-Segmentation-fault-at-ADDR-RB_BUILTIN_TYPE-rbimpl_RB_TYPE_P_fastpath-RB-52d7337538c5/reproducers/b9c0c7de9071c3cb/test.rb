def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
begin
    v2 = IO::Buffer::PAGE_SIZE
    v3 = IO::Buffer.new(v2)
    v6 = v3.slice(2, 8)
    v7 = v3.free()
    begin
        v10 = v6.resize(0)
    rescue StandardError => v12
    end
    v38 = :y
    v14 = (!v38)
    v15 = __assert(v14)
    v16 = IO::Buffer::PAGE_SIZE
    v17 = v3.resize(v16)
    v19 = v3.set_string("abcdefghij")
    v21 = __assert(1)
    v23 = v6.get_string()
    v24 = __assert(v23, "cdefghij")
ensure
    v26 = v3&.null?()
    v27 = (!v26)
    if v27
        v29 = v3&.free()
    end
end
