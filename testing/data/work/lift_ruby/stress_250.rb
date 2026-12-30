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
v1 = 5
puts(v1)
v22 = (Float::NAN == false)
if v22
    while true
        v1 = (0 - 1)
        while __python_true((10 * 5))
            v17 = Float::NAN
            v17 = (v17 + 1 rescue __num(v17) + 1)
        end
        break
        break unless __js_true(20)
    end
end
