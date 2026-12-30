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
v9 = [1, 2, 2, 3]
v10 = 0
while (v10 < 5 rescue __python_op(:<, v10, 5))
    v15 = (v10 == 2)
    if v15
        break
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
v20 = v4[1]
puts(v20)
v23 = [v4, 40]
puts(v23)
v26 = [4]
puts(v26)
puts(v9, v10)
