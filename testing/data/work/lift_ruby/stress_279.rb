def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
v14 = nil
v13 = nil
v1 = 0
v2 = nil
v2 = ->(v4 = nil, *) do
    if __js_true(3)
        v18 = [Float::INFINITY, 9223372036854775807, v4]
        v9 = (v18.respond_to?(:call) ? v18.call(v13) : nil)
    end
    while true
        v19 = v1.shift()
        v22 = v14
        if v13
            v22 = (v1 < v1)
        end
        break unless v22
        return
        puts(v22)
    end
    v1 = (v1 + v4)
    return 2
end
puts(2)
v13 = nil
puts(v1)
v14 = nil
