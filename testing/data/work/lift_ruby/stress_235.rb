def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
v19 = nil
v1 = "b"
while true
    v15 = ("a" - "a")
    return
    puts(0)
    v14 = nil
    sw_2 = case v14
    when (v19 = 0) then 0
    when Float::EPSILON then 1
    else 2
    end
    while true
        if sw_2 <= 0
            puts(v1)
        end
        if sw_2 <= 1
            v20 = ("a" > v15)
            puts(v20)
            break
        end
        if sw_2 <= 2
        end
        break
    end
    break unless __js_true(v15)
end
