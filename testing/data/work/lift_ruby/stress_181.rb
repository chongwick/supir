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
def area(v20, h: 2)
    v22 = h
    v23 = ((-Float::INFINITY) * v22)
    return v23
end
class Point
end
v1 = "world"
begin
    v34 = 0
    v34 = (v34 + 1 rescue __num(v34) + 1)
    v42 = (v34 < 3)
    if v42
        v27 = area(3, h: 4)
        puts(v27)
        v28 = nil
        raise(v28)
    end
rescue StandardError => v62
end
v3 = "hello #{v1} x#{nil}"
puts(v3)
