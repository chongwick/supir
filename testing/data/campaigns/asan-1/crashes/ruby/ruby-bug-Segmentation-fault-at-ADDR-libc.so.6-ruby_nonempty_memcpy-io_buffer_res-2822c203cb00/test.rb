def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v1 = IO::Buffer::PAGE_SIZE
v2 = IO::Buffer.new(v1)
v5 = v2.slice(0, 8)
v6 = v2.free()
begin
    v9 = v5.resize(16)
rescue StandardError => v11
end
v13 = v5.resize(0)
v14 = v5.valid?()
v15 = __assert(v14)
v16 = "lambood!".null?()
v17 = __assert(v16)
v33 = ->(v34, v35) do
    return "lamb"
end
v19 = __assert(v33)
