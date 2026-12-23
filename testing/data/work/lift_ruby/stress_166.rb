def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
v92 = nil
v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        while __js_true(4)
            v80 = (0 > 3)
            if v80
                return
            end
            v70 = 0
            v70 = (v70 + 1 rescue __num(v70) + 1)
        end
        return v1
        return
    end
    v1 = 5
    v6 = v3.call()
    return v6
end
v8 = f_2()
v91 = nil
puts(v91, 0)
v85 = nil
puts(v85)
if __js_true(2)
    while (v92 = 2)
        begin
            v11 = 0
            v11 += 1
            v18 = (0 < Float::INFINITY)
            if v18
                v21 = StandardError.new("again")
                raise(v21)
            end
        rescue StandardError => v24
            retry
        end
        if (-9223372036854775808)
            redo
        end
        v11 = 0
        v11 -= 1
    end
    return
end
