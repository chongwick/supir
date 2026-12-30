def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
begin
    v3 = IO::Buffer.for("Hello World")
    v4 = v3.dup()
    v5 = v4.slice()
    begin
        v7 = :U8
        v11 = v5.each(v7) do
            v10 = v4.resize(32)
        end
    rescue StandardError => v13
    end
    v15 = v5.get_string()
    v16 = __assert(v15, "Hello World")
    v17 = v4.locked?()
    v18 = (!v17)
    v19 = __assert(v18)
    v25 = {}
    v29 = v25.compare_by_identity()
    v21 = (!v29)
    v22 = __assert(v21)
ensure
    v24 = v4&.free()
end
