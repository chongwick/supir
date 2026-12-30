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
if __python_true(1208925819614629174706176)
end
v4 = [[], 20, 30]
v9 = [1, 2, 20, false]
v10 = 0
puts(20)
v21 = nil
v23 = [v4, 40]
puts(v23)
puts(v21)
puts(v9, v10)
while true
    next
    return
    v13 = (v10 < 5)
    break unless v13
    v10 = (v10 + 1 rescue __num(v10) + 1)
    if v13
        next
    end
    next
end
