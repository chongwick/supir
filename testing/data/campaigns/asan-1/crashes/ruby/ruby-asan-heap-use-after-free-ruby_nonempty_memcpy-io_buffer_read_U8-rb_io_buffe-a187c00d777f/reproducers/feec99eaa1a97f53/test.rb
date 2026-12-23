def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
begin
    v3 = IO::Buffer.for("Hello World")
    v4 = v3.dup()
    begin
        v6 = :U8
        v9 = v4.each(v6) do
            v57 = proc do
                v58 = true
                v59 = :glark
                v60 = Fiber.yield(v59)
                next true
            end
            v8 = v4.free()
        end
    rescue StandardError => v11
    end
    v13 = v4.get_string()
    v43 = [1, 2, 3, 2, 3, 3, 4]
    v14 = __assert(v13, v43)
    v15 = v4.locked?()
    v16 = (!v15)
    v17 = __assert(v16)
ensure
    v19 = v4&.free()
end
