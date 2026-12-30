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
v64 = nil
v4 = [10, v64, 30]
v9 = [1, [], 2, 3]
v10 = 0
v20 = v4[1]
puts(v20)
v90 = self
v23 = [v90, 40]
puts(v23)
v26 = [4]
puts(v26)
puts(v9, v10)
while true
    break
    v13 = (v10 < 5 rescue __python_op(:<, v10, 5))
    break unless v13
    v15 = (v10 == 2)
    if v15
        break
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
