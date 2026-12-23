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
v22 = 0
v26 = v22
v22 = (v22 + 1 rescue __num(v22) + 1)
v4 = [1, v26, 3]
v5 = nil
while true
    v5 = v4.shift()
    v8 = v5
    if v8
        v8 = (v5.nil? ? 3 : v5)
        if __js_true(v8)
            break
        end
    end
    v43 = 0
    v43 = (10 | v43)
    v46 = (v43..4)
    v55 = v46.each(&0)
    break unless v55
    if 10
        next
    end
    puts(v5)
    break
end
