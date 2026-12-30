def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
end
v6 = Array.new(1000) do |v3|
    v72 = [5, 7]
    next v72
end
v7 = nil
v20 = v6.sort!() do |v9, v10|
    v11 = v7
    v12 = (!v11)
    if v12
        v129 = proc do |v130|
            v131 = v130.to_s()
            next v131
        end
        v11 = v6.slice(0, 500)
    end
    v7 = v11
    v18 = (v9 <=> v10)
    next v18
end
v21 = v6.clear()
v24 = v7[0]
v25 = __assert(v24, "s0")
