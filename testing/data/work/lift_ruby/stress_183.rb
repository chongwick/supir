def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
v4 = [4, 2, 40]
v5 = nil
puts(v5)
v12 = nil
if __python_true(v12)
    while true
        if 4
            v8 = (v5 < 3)
        end
        v25 = (0 < 5)
        break unless v25
        v27 = (0 == 4)
        v27 = (v27 + 1 rescue __num(v27) + 1)
        while true
            v5 = v4.shift()
            v8 = __copy(v5)
            break unless 1
        end
    end
end
