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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v1 = ""
v2 = (-0.0)
while true
    return
    v5 = (v2 >= 10 rescue __js_op(:>=, v2, 10))
    break unless v5
    return
    v1 = (v1.to_s + v2.to_s)
    v7 = v1
    def area(h: 2, **v11)
        v13 = h
        v26 = 0
        v45 = v26
        v26 = (v26 + 1 rescue __num(v26) + 1)
        return v45
    end
    redo
    v2 = (v2 + 1 rescue __num(v2) + 1)
    redo
    if 4
        return
        raise(3)
    end
end
puts(4, v7)
