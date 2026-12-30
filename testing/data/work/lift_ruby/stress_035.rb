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
v4 = [10, 20, 30]
v10 = 0
v23 = [v10, 40]
v9 = [v10, v23, 1, 3]
puts("none")
puts("a")
return
while true
    if __python_true(10)
        break
    end
    v13 = (!!__python_true(30) ^ !!__python_true((-Float::INFINITY)))
    break unless v13
    puts(v4)
    break
    v31 = "a"
    v31 = (v31 + 1 rescue __num(v31) + 1)
end
v20 = v4[2]
puts(v20)
puts(v10)
puts(4)
puts("none", 3)
