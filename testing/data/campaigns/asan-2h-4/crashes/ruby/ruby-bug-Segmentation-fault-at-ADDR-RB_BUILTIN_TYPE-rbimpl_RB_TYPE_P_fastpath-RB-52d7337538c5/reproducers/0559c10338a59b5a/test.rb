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
    v13 = v6.valid?()
    v14 = (!v13)
    v15 = __assert(v14)
    v16 = IO::Buffer::PAGE_SIZE
    v17 = v3.resize(v16)
    v19 = v3.set_string("abcdefghij")
    v20 = v6.valid?()
    v21 = __assert(v20)
    v23 = v6.get_string()
    v24 = __assert(v23, "cdefghij")
ensure
    v34 = __assert(nil, nil)
    if v34
        v29 = v3&.free()
    end
end
